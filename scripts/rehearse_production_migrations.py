#!/usr/bin/env python3
"""Offline rehearsal of the Production D1 migration chain against a verified SQL export.

This tool is intentionally local-only:
- It reads the supplied SQL export and the repository's eleven migration files, including both distinct 0001 files.
- It verifies the export's expected byte length and SHA-256 before parsing it.
- It restores the export into an in-memory SQLite database.
- It applies migrations in the same filename order and records Wrangler-style
  d1_migrations rows in the in-memory database.
- It never connects to Cloudflare, reads credentials, writes the source backup,
  or modifies any remote database.

A successful result is a local SQLite rehearsal only, not Production approval.
"""

from __future__ import annotations

import argparse
import hashlib
import sqlite3
import sys
from pathlib import Path

EXPECTED_BACKUP_SIZE = 179_658
EXPECTED_BACKUP_SHA256 = (
    "3443AC11D1136BF5EE89D9BDAAB28C749EB09AAE0CF32B76DEEDE5193A2EB36A"
)

MIGRATIONS = [
    "0001_initial.sql",
    "0001_membership.sql",
    "0002_two_product_lines.sql",
    "0003_rights_and_model_controls.sql",
    "0004_rc7_rights_inventory.sql",
    "0005_release_gates_and_retention.sql",
    "0006_model_api_quotas_and_legal_review.sql",
    "0007_model_artifact_review_evidence.sql",
    "0008_atomic_model_api_quota_counters.sql",
    "0009_security_audit_indexes.sql",
    "0010_rc8_candidate_inventory.sql",
]

PRESERVED_TABLES = [
    "users",
    "sessions",
    "orders",
    "licenses",
    "product_artifacts",
    "settings",
    "audit_log",
    "auth_attempts",
    "legal_documents",
]

REQUIRED_TABLES = {
    "schema_migrations",
    "users",
    "sessions",
    "products",
    "orders",
    "licenses",
    "audit_log",
    "commercial_package_manifests",
    "commercial_rights_assets",
    "commercial_rights_reviews",
    "skill_releases",
    "model_members",
    "model_sessions",
    "model_products",
    "model_legal_documents",
    "model_orders",
    "model_licenses",
    "model_api_keys",
    "model_artifacts",
    "model_api_usage",
    "model_api_quotas",
    "admin_mfa_state",
    "release_gate_records",
    "retention_policy_records",
    "privacy_requests",
    "consent_receipts",
}


class RehearsalError(RuntimeError):
    pass


def require(condition: bool, message: str) -> None:
    if not condition:
        raise RehearsalError(message)


def scalar(conn: sqlite3.Connection, sql: str, params: tuple = ()):
    row = conn.execute(sql, params).fetchone()
    return row[0] if row else None


def table_names(conn: sqlite3.Connection) -> set[str]:
    return {
        row[0]
        for row in conn.execute(
            "SELECT name FROM sqlite_schema WHERE type='table' AND name NOT LIKE 'sqlite_%'"
        )
    }


def row_count(conn: sqlite3.Connection, table: str) -> int:
    # Table names are selected only from the fixed allowlist in this script.
    return int(scalar(conn, f'SELECT COUNT(*) FROM "{table}"'))


def read_and_verify_backup(path: Path) -> str:
    require(path.is_file(), f"Backup file does not exist: {path}")
    payload = path.read_bytes()
    actual_size = len(payload)
    actual_hash = hashlib.sha256(payload).hexdigest().upper()

    require(
        actual_size == EXPECTED_BACKUP_SIZE,
        f"Backup byte length mismatch: expected {EXPECTED_BACKUP_SIZE}, got {actual_size}",
    )
    require(
        actual_hash == EXPECTED_BACKUP_SHA256,
        "Backup SHA-256 mismatch. Do not continue with this file.",
    )

    try:
        return payload.decode("utf-8-sig")
    except UnicodeDecodeError as exc:
        raise RehearsalError("Backup is not valid UTF-8 SQL text.") from exc


def wrangler_migration_sort_key(name: str) -> tuple[int, int, str]:
    """Mirror Wrangler's compareMigrationPaths() for this flat SQL directory.

    Wrangler sorts by the leading integer in the filename; ties fall back to
    lexicographical filename order. Unnumbered files sort after numbered files.
    """
    first_segment = name.split("/", 1)[0]
    leading = first_segment.split("_", 1)[0]
    try:
        number = int(leading, 10)
    except ValueError:
        return (1, 0, name)
    return (0, number, name)


def validate_source_manifest(migrations_dir: Path) -> None:
    actual = sorted(
        (p.name for p in migrations_dir.glob("*.sql") if p.is_file()),
        key=wrangler_migration_sort_key,
    )
    require(
        actual == MIGRATIONS,
        "Migration manifest mismatch.\n"
        f"Expected: {', '.join(MIGRATIONS)}\n"
        f"Actual:   {', '.join(actual)}",
    )


def apply_migration(conn: sqlite3.Connection, path: Path) -> None:
    sql = path.read_text(encoding="utf-8-sig")
    # The migration SQL and Wrangler's tracking insert are executed together
    # inside one local SQLite transaction for each migration.
    safe_name = path.name.replace("'", "''")
    batch = (
        "BEGIN;\n"
        + sql
        + "\nINSERT INTO d1_migrations (name) VALUES ('"
        + safe_name
        + "');\nCOMMIT;"
    )
    try:
        conn.executescript(batch)
    except sqlite3.Error as exc:
        if conn.in_transaction:
            conn.rollback()
        raise RehearsalError(f"Migration failed locally: {path.name}: {exc}") from exc


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Restore a verified Production D1 export in memory and rehearse all eleven Wrangler migrations (two files share prefix 0001)."
    )
    parser.add_argument(
        "backup",
        type=Path,
        help="Path to MorningStar-Production-D1-before-vNext-2026-11-30.sql",
    )
    parser.add_argument(
        "--migrations-dir",
        type=Path,
        default=Path(__file__).resolve().parents[1] / "migrations",
        help="Migration directory (defaults to this repository's migrations folder).",
    )
    args = parser.parse_args()

    conn: sqlite3.Connection | None = None
    try:
        validate_source_manifest(args.migrations_dir)
        backup_sql = read_and_verify_backup(args.backup)

        conn = sqlite3.connect(":memory:")
        conn.execute("PRAGMA foreign_keys=OFF")
        try:
            conn.executescript(backup_sql)
        except sqlite3.Error as exc:
            raise RehearsalError(
                "The SQL export could not be restored into local SQLite. "
                f"No remote database was contacted. SQLite error: {exc}"
            ) from exc

        # Production preflight expectations recorded by the operator's
        # read-only D1 checks immediately before this rehearsal.
        tables_before = table_names(conn)
        require(
            "schema_migrations" not in tables_before,
            "Backup unexpectedly contains schema_migrations; investigate before proceeding.",
        )
        require(
            "d1_migrations" not in tables_before,
            "Backup unexpectedly contains d1_migrations; investigate before proceeding.",
        )
        require(
            REQUIRED_TABLES.intersection(tables_before)
            >= {
                "users",
                "sessions",
                "products",
                "orders",
                "licenses",
                "audit_log",
                "commercial_package_manifests",
                "commercial_rights_assets",
                "commercial_rights_reviews",
            },
            "Backup schema does not match the verified Production baseline.",
        )

        initial_products = {
            row[0]: (row[1], row[2])
            for row in conn.execute(
                "SELECT id,status,commercial_enabled FROM products"
            )
        }
        require(
            initial_products.get("morningstar-skill-v3") == ("available", 0),
            "Existing Skill v3.0.0 product does not match the recorded baseline.",
        )
        require(
            initial_products.get("morningstar-skill-v3-1-0-free") == ("available", 0),
            "Existing Skill v3.1.0 product does not match the recorded baseline.",
        )
        # 0001_membership.sql contains three INSERT OR IGNORE seed statements.
        # The same IDs must already exist in the exported Production baseline,
        # otherwise this rehearsal would add legacy seed rows and must stop.
        require(
            scalar(conn, "SELECT COUNT(*) FROM products WHERE id='morningstar-skill-v3'") == 1,
            "Legacy 0001_membership seed product is absent from the backup.",
        )
        membership_seed_legal_docs = scalar(
            conn,
            "SELECT COUNT(*) FROM legal_documents WHERE id IN (?, ?)",
            ("ms-original-license-v3", "ms-commercial-terms-v0.1"),
        )
        require(
            membership_seed_legal_docs == 2,
            "One or more 0001_membership seed legal-document IDs are absent from the backup.",
        )
        print("PASS: all three 0001_membership INSERT OR IGNORE seed IDs already exist")

        expected_membership_indexes = {
            "idx_sessions_user": ["user_id"],
            "idx_orders_user": ["user_id", "created_at"],
            "idx_orders_status": ["status", "created_at"],
            "idx_licenses_user": ["user_id", "status"],
            "idx_auth_attempts": ["email_key", "attempted_at"],
        }
        for index_name, expected_columns in expected_membership_indexes.items():
            actual_columns = [
                row[2]
                for row in conn.execute(
                    f"PRAGMA index_info('{index_name}')"
                )
            ]
            require(
                actual_columns == expected_columns,
                f"Existing Production baseline index {index_name} mismatch: {actual_columns!r}",
            )
        print("PASS: all five legacy 0001_membership indexes already exist with expected columns")

        require(
            row_count(conn, "commercial_rights_assets") == 26,
            "Existing rights-asset count differs from the recorded Production baseline of 26.",
        )

        preserved_before = {
            table: row_count(conn, table) for table in PRESERVED_TABLES
        }
        product_count_before = row_count(conn, "products")
        rights_manifest_before = row_count(conn, "commercial_package_manifests")
        rights_reviews_before = row_count(conn, "commercial_rights_reviews")

        # The current Wrangler migration tracking table definition.
        conn.executescript(
            """
            CREATE TABLE d1_migrations (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT UNIQUE,
                applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
            );
            """
        )
        conn.execute("PRAGMA foreign_keys=ON")
        require(
            scalar(conn, "PRAGMA foreign_keys") == 1,
            "SQLite foreign-key enforcement could not be enabled.",
        )

        for filename in MIGRATIONS:
            apply_migration(conn, args.migrations_dir / filename)
            print(f"PASS: {filename}")

        # 1. Migration tracking is complete and ordered.
        applied = [
            row[0]
            for row in conn.execute(
                "SELECT name FROM d1_migrations ORDER BY id"
            )
        ]
        require(applied == MIGRATIONS, "Wrangler-style migration tracking mismatch.")
        print("PASS: all eleven Wrangler migration records are present and ordered")

        schema_versions = {
            row[0]
            for row in conn.execute("SELECT version FROM schema_migrations")
        }
        expected_schema_versions = {
            "0001_initial",
            "0002_two_product_lines",
            "0003_rights_and_model_controls",
            "0004_rc7_rights_inventory",
            "0005_release_gates_and_retention",
            "0006_model_api_quotas_and_legal_review",
            "0007_model_artifact_review_evidence",
            "0008_atomic_model_api_quota_counters",
            "0010_rc8_candidate_inventory",
        }
        require(
            expected_schema_versions.issubset(schema_versions),
            "Project schema_migrations entries are incomplete.",
        )
        # 0001_membership intentionally has no custom schema_migrations row;
        # Wrangler records it separately by filename in d1_migrations.
        require(
            "0001_membership" not in schema_versions,
            "Unexpected custom schema_migrations entry for 0001_membership; investigate.",
        )
        # 0009 intentionally does not insert a schema_migrations row.
        require(
            "0009_security_audit_indexes" not in schema_versions,
            "Unexpected custom schema_migrations entry for 0009; investigate.",
        )
        print("PASS: project schema_migrations records match the migration SQL")

        # 2. Existing account, order, license and audit rows must remain unchanged.
        preserved_after = {
            table: row_count(conn, table) for table in PRESERVED_TABLES
        }
        require(
            preserved_before == preserved_after,
            "One or more pre-existing identity, session, order, license, artifact, setting, "
            "audit or legal-document row counts changed.",
        )
        require(
            row_count(conn, "products") == product_count_before + 2,
            "Expected exactly two new candidate product rows (RC7 and RC8).",
        )
        require(
            row_count(conn, "commercial_package_manifests")
            == rights_manifest_before + 2,
            "Expected exactly two additional package manifests (RC7 and RC8).",
        )
        require(
            row_count(conn, "commercial_rights_reviews") == rights_reviews_before,
            "Migration unexpectedly created or changed rights-review decisions.",
        )
        print("PASS: pre-existing user/session/order/license/audit/legal row counts preserved")

        # 3. Catalog state and release status.
        product_30 = conn.execute(
            "SELECT status,commercial_enabled FROM products WHERE id='morningstar-skill-v3'"
        ).fetchone()
        product_31 = conn.execute(
            "SELECT status,commercial_enabled FROM products WHERE id='morningstar-skill-v3-1-0-free'"
        ).fetchone()
        rc7_product = conn.execute(
            "SELECT status,commercial_enabled FROM products WHERE id='morningstar-skill-public-rc7'"
        ).fetchone()
        release = conn.execute(
            "SELECT status,file_path FROM skill_releases WHERE version='3.1.2-rc.7'"
        ).fetchone()
        require(product_30 == ("archived", 0), "Skill v3.0.0 must be archived with commerce disabled.")
        require(product_31 == ("available", 0), "Skill v3.1.0 catalog state must remain unchanged.")
        require(rc7_product == ("archived", 0), "RC7 candidate product must remain archived and non-commercial.")
        require(release == ("candidate", None), "RC7 must remain a candidate without a public file path.")

        rc7_assets = conn.execute(
            """
            SELECT COUNT(*),
                   SUM(CASE WHEN status='pending_review'
                             AND commercial_use_allowed=0
                             AND redistribution_allowed=0
                            THEN 1 ELSE 0 END)
            FROM commercial_rights_assets
            WHERE product_version='3.1.2-rc.7'
            """
        ).fetchone()
        require(
            rc7_assets == (18, 18),
            f"RC7 must have exactly 18 pending, non-commercial rights assets; got {rc7_assets!r}.",
        )
        total_rights_assets = row_count(conn, "commercial_rights_assets")
        require(
            total_rights_assets == 62,
            f"Expected 26 existing plus 18 RC7 and 18 RC8 rights assets (62 total); got {total_rights_assets}.",
        )
        print("PASS: Skill catalog effect is explicit; RC7 remains candidate-only with 18 pending assets")
        print("PASS: existing 26 rights assets plus 18 RC7 and 18 RC8 entries are retained (62 total)")
        rc8_product = conn.execute(
            "SELECT status,commercial_enabled,original_sha256,file_name,file_size FROM products WHERE id='morningstar-skill-public-rc8'"
        ).fetchone()
        require(
            rc8_product == (
                "archived", 0,
                "855fc42fed9f987555a0527a413bfc12c21c0e4b88504a04eafeca41cb3af303",
                "MorningStar-Skill-v3.1.2-rc.8-Public-NC-Installable.zip", 41645
            ),
            f"RC8 product metadata/state mismatch: {rc8_product!r}",
        )
        rc8_release = conn.execute(
            "SELECT status,file_path,sha256 FROM skill_releases WHERE version='3.1.2-rc.8'"
        ).fetchone()
        require(
            rc8_release == (
                "candidate", None,
                "855fc42fed9f987555a0527a413bfc12c21c0e4b88504a04eafeca41cb3af303"
            ),
            f"RC8 must remain the exact non-downloadable candidate: {rc8_release!r}",
        )
        rc8_assets = conn.execute(
            """
            SELECT COUNT(*),
                   SUM(CASE WHEN status='pending_review'
                             AND commercial_use_allowed=0
                             AND redistribution_allowed=0
                            THEN 1 ELSE 0 END)
            FROM commercial_rights_assets WHERE product_version='3.1.2-rc.8'
            """
        ).fetchone()
        require(rc8_assets == (18, 18), f"RC8 must have 18 pending rights assets: {rc8_assets!r}")
        rc8_manifest = conn.execute(
            """
            SELECT package_sha256,file_count,checksums_manifest_verified
            FROM commercial_package_manifests WHERE product_version='3.1.2-rc.8'
            """
        ).fetchone()
        require(
            rc8_manifest == (
                "855fc42fed9f987555a0527a413bfc12c21c0e4b88504a04eafeca41cb3af303",
                18, 1
            ),
            f"RC8 package manifest missing or incorrect: {rc8_manifest!r}",
        )
        rc8_reviews = scalar(
            conn,
            "SELECT COUNT(*) FROM commercial_rights_reviews WHERE product_version='3.1.2-rc.8'",
        )
        require(rc8_reviews == 0, f"RC8 must have no approved/review record: {rc8_reviews}")
        print("PASS: RC8 exact package identity and candidate-only catalog state")
        print("PASS: RC8 has 18 pending rights assets and one matching integrity manifest")
        print("PASS: no RC8 rights approval or public download is seeded")

        # 4. Model Series remains a disabled draft with no member entitlements.
        model_product = conn.execute(
            "SELECT status,commercial_enabled FROM model_products WHERE id='morningstar-ai-model-series'"
        ).fetchone()
        require(model_product == ("draft", 0), "Model Series product must remain draft and disabled.")
        for table in (
            "model_members",
            "model_sessions",
            "model_orders",
            "model_licenses",
            "model_api_keys",
            "model_api_quotas",
            "model_artifacts",
            "model_api_usage",
            "consent_receipts",
            "release_gate_records",
            "retention_policy_records",
        ):
            require(row_count(conn, table) == 0, f"Unexpected seeded rows in {table}.")
        require(
            row_count(conn, "model_legal_documents") == 0,
            "No Model Series legal document may be pre-published by this migration chain.",
        )
        print("PASS: Model Series is draft/disabled; no model members, orders, licenses, keys or legal docs seeded")

        # 5. Structural checks.
        tables_after = table_names(conn)
        missing = sorted(REQUIRED_TABLES - tables_after)
        require(not missing, "Missing post-migration tables: " + ", ".join(missing))
        index_exists = scalar(
            conn,
            "SELECT COUNT(*) FROM sqlite_schema WHERE type='index' AND name='idx_audit_log_security_dedupe'",
        )
        require(index_exists == 1, "Migration 0009 security audit index is missing.")

        index_columns = [
            row[2]
            for row in conn.execute("PRAGMA index_info('idx_audit_log_security_dedupe')")
        ]
        require(
            index_columns
            == ["actor_user_id", "action", "target_type", "target_id", "created_at"],
            f"Security audit index columns mismatch: {index_columns!r}",
        )
        fk_errors = list(conn.execute("PRAGMA foreign_key_check"))
        require(not fk_errors, f"Foreign-key check returned {len(fk_errors)} issue(s).")
        integrity = scalar(conn, "PRAGMA integrity_check")
        require(integrity == "ok", f"SQLite integrity_check returned: {integrity!r}.")
        print("PASS: required tables, audit index, foreign keys and SQLite integrity checks")

        print("\n=== OFFLINE REHEARSAL SUMMARY ===")
        print(f"Backup bytes: {EXPECTED_BACKUP_SIZE}")
        print(f"Backup SHA256: {EXPECTED_BACKUP_SHA256}")
        print(f"SQLite version: {sqlite3.sqlite_version}")
        print(f"SQLite tables after migration (includes D1 tracking/internal tables): {len(tables_after)}")
        print(f"Existing protected-row counts preserved: {len(PRESERVED_TABLES)} tables")
        print("Wrangler migration sequence: 0001_initial, 0001_membership, 0002 through 0010 (11 files)")
        print("Result: PASS (local in-memory rehearsal only)")
        print("Production database, Worker, secrets and GitHub main branch were not accessed.")
        return 0

    except (OSError, sqlite3.Error, RehearsalError) as exc:
        print(f"\nFAIL: {exc}", file=sys.stderr)
        print("No Production database or Worker was contacted.", file=sys.stderr)
        return 1
    finally:
        if conn is not None:
            conn.close()


if __name__ == "__main__":
    raise SystemExit(main())
