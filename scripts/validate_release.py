#!/usr/bin/env python3
"""Offline SQLite migration and release-boundary checks; no production credentials required."""
from pathlib import Path
import sqlite3
import json
import re

ROOT = Path(__file__).resolve().parents[1]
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
    "0011_rc9_candidate_inventory.sql",
]


def wrangler_migration_sort_key(name: str) -> tuple[int, int, str]:
    """Mirror Wrangler's D1 migration order for this flat directory."""
    leading = name.split("/", 1)[0].split("_", 1)[0]
    try:
        number = int(leading, 10)
    except ValueError:
        return (1, 0, name)
    return (0, number, name)


migration_dir = ROOT / "migrations"
actual_migrations = sorted(
    (p.name for p in migration_dir.glob("*.sql") if p.is_file()),
    key=wrangler_migration_sort_key,
)
if actual_migrations != MIGRATIONS:
    raise SystemExit(
        "FAIL: complete migration manifest/order mismatch.\\n"
        f"Expected: {', '.join(MIGRATIONS)}\\n"
        f"Actual:   {', '.join(actual_migrations)}"
    )
print("PASS: exact twelve-file migration manifest in Wrangler order (0001 tie resolved lexicographically)")

db = sqlite3.connect(":memory:")
db.execute("PRAGMA foreign_keys=ON")
for name in MIGRATIONS:
    path = ROOT / "migrations" / name
    if not path.is_file():
        raise SystemExit(f"FAIL: missing migration {path}")
    try:
        db.executescript(path.read_text(encoding="utf-8"))
    except sqlite3.Error as exc:
        raise SystemExit(f"FAIL: {name}: {exc}") from exc
    print(f"PASS: {name}")

tables = {row[0] for row in db.execute("SELECT name FROM sqlite_master WHERE type='table'")}
audit_index = db.execute("SELECT 1 FROM sqlite_master WHERE type='index' AND name='idx_audit_log_security_dedupe'").fetchone()
if not audit_index:
    raise SystemExit("FAIL: security audit lookup index is missing")
print("PASS: security audit lookup index")
audit_dedupe_sql = """
INSERT INTO audit_log (id,actor_user_id,action,target_type,target_id,detail_json,created_at)
SELECT ?,?,?,?,?,?,? WHERE NOT EXISTS (
 SELECT 1 FROM audit_log WHERE actor_user_id IS ? AND action=? AND target_type IS ? AND target_id IS ? AND created_at>?
)
"""
dedupe_now = "2026-11-28T03:00:00.000Z"
dedupe_cutoff = "2026-11-28T02:45:00.000Z"
dedupe_key = "test-only-auth-identity-sha256"
def insert_deduped_security_event(event_id):
    return db.execute(audit_dedupe_sql, (
        event_id, None, "admin.login.rate_limited", "auth_identity", dedupe_key,
        '{"threshold":8,"window_minutes":15}', dedupe_now,
        None, "admin.login.rate_limited", "auth_identity", dedupe_key, dedupe_cutoff,
    )).rowcount
first_event = insert_deduped_security_event("test-security-audit-first")
duplicate_event = insert_deduped_security_event("test-security-audit-duplicate")
if first_event != 1 or duplicate_event != 0:
    raise SystemExit(f"FAIL: audit deduplication must insert once; got first={first_event}, duplicate={duplicate_event}")
print("PASS: atomic audit event deduplication (one insert, duplicate suppressed)")
required = {
    "schema_migrations", "users", "sessions", "products", "orders", "licenses",
    "skill_releases", "model_members", "model_sessions", "model_products",
    "model_orders", "model_licenses", "model_api_keys", "model_artifacts",
    "model_api_usage", "commercial_rights_assets", "commercial_rights_reviews",
    "admin_mfa_state", "release_gate_records", "retention_policy_records",
    "privacy_requests", "consent_receipts", "model_api_quotas",
}
missing = sorted(required - tables)
if missing:
    raise SystemExit("FAIL: missing tables: " + ", ".join(missing))

rc7 = db.execute("SELECT status,file_path,sha256 FROM skill_releases WHERE version='3.1.2-rc.7'").fetchone()
if not rc7 or rc7[0] != "candidate" or rc7[1] is not None:
    raise SystemExit(f"FAIL: RC7 must remain a non-downloadable candidate, got {rc7!r}")

pending = db.execute("""
 SELECT COUNT(*), SUM(CASE WHEN status='pending_review' THEN 1 ELSE 0 END)
 FROM commercial_rights_assets WHERE product_version='3.1.2-rc.7'
""").fetchone()
if not pending[0] or pending[0] != pending[1]:
    raise SystemExit(f"FAIL: RC7 assets must all remain pending rights review, got {pending!r}")

rc8 = db.execute("SELECT status,file_path,sha256 FROM skill_releases WHERE version='3.1.2-rc.8'").fetchone()
if not rc8 or rc8[0] != "candidate" or rc8[1] is not None or rc8[2] != "855fc42fed9f987555a0527a413bfc12c21c0e4b88504a04eafeca41cb3af303":
    raise SystemExit(f"FAIL: RC8 must remain the exact non-downloadable candidate, got {rc8!r}")

pending_rc8 = db.execute("""
 SELECT COUNT(*), SUM(CASE WHEN status='pending_review' THEN 1 ELSE 0 END)
 FROM commercial_rights_assets WHERE product_version='3.1.2-rc.8'
""").fetchone()
if pending_rc8 != (18, 18):
    raise SystemExit(f"FAIL: RC8 must have 18 pending file-level rights records, got {pending_rc8!r}")

manifest_rc8 = db.execute("""
 SELECT package_sha256,file_count,checksums_manifest_verified
 FROM commercial_package_manifests WHERE product_version='3.1.2-rc.8'
""").fetchone()
if manifest_rc8 != ("855fc42fed9f987555a0527a413bfc12c21c0e4b88504a04eafeca41cb3af303", 18, 1):
    raise SystemExit(f"FAIL: RC8 exact package integrity record missing or incorrect, got {manifest_rc8!r}")

product_rc8 = db.execute("""
 SELECT status,commercial_enabled,original_sha256,file_name,file_size
 FROM products WHERE id='morningstar-skill-public-rc8'
""").fetchone()
if product_rc8 != ("archived", 0, "855fc42fed9f987555a0527a413bfc12c21c0e4b88504a04eafeca41cb3af303", "MorningStar-Skill-v3.1.2-rc.8-Public-NC-Installable.zip", 41645):
    raise SystemExit(f"FAIL: RC8 must remain archived/non-commercial-disabled until publication gates pass, got {product_rc8!r}")

reviews_rc8 = db.execute("SELECT COUNT(*) FROM commercial_rights_reviews WHERE product_version='3.1.2-rc.8'").fetchone()[0]
if reviews_rc8:
    raise SystemExit(f"FAIL: no RC8 rights review may be pre-approved by this inventory migration, got {reviews_rc8}")

rc9 = db.execute("SELECT status,file_path,sha256 FROM skill_releases WHERE version='3.1.2-rc.9'").fetchone()
if rc9 != ("candidate", None, "cc878c636e46b35665d7089f975ae1f50d0fcae52e4da03fad1ac9b3877dc1c3"):
    raise SystemExit(f"FAIL: RC9 must remain the exact non-downloadable candidate, got {rc9!r}")
pending_rc9 = db.execute("""
 SELECT COUNT(*), SUM(CASE WHEN status='pending_review' THEN 1 ELSE 0 END)
 FROM commercial_rights_assets WHERE product_version='3.1.2-rc.9'
""").fetchone()
if pending_rc9 != (19, 19):
    raise SystemExit(f"FAIL: RC9 must have 19 pending file-level rights records, got {pending_rc9!r}")
manifest_rc9 = db.execute("""
 SELECT package_sha256,file_count,checksums_manifest_verified
 FROM commercial_package_manifests WHERE product_version='3.1.2-rc.9'
""").fetchone()
if manifest_rc9 != ("cc878c636e46b35665d7089f975ae1f50d0fcae52e4da03fad1ac9b3877dc1c3", 19, 1):
    raise SystemExit(f"FAIL: RC9 exact package integrity record missing or incorrect, got {manifest_rc9!r}")
product_rc9 = db.execute("""
 SELECT status,commercial_enabled,original_sha256,file_name,file_size
 FROM products WHERE id='morningstar-skill-public-rc9'
""").fetchone()
if product_rc9 != ("archived", 0, "cc878c636e46b35665d7089f975ae1f50d0fcae52e4da03fad1ac9b3877dc1c3", "MorningStar-Skill-v3.1.2-rc.9-Public-NC-Installable.zip", 49085):
    raise SystemExit(f"FAIL: RC9 must remain archived/non-commercial-disabled until publication gates pass, got {product_rc9!r}")
reviews_rc9 = db.execute("SELECT COUNT(*) FROM commercial_rights_reviews WHERE product_version='3.1.2-rc.9'").fetchone()[0]
if reviews_rc9:
    raise SystemExit(f"FAIL: no RC9 rights review may be pre-approved by this inventory migration, got {reviews_rc9}")

model = db.execute("SELECT status,commercial_enabled FROM model_products WHERE id='morningstar-ai-model-series'").fetchone()
if model != ("draft", 0):
    raise SystemExit(f"FAIL: Model Series must remain disabled by default, got {model!r}")

# The schema deliberately contains no administrator, member, order, license or consent seed data.
for table in ("users", "model_members", "orders", "model_orders", "licenses", "model_licenses", "consent_receipts"):
    count = db.execute(f"SELECT COUNT(*) FROM {table}").fetchone()[0]
    if count:
        raise SystemExit(f"FAIL: unexpected seed data in {table}: {count}")

# Verify a second application is safe and does not duplicate release or rights records.
before = (
    db.execute("SELECT COUNT(*) FROM skill_releases").fetchone()[0],
    db.execute("SELECT COUNT(*) FROM commercial_rights_assets WHERE product_version='3.1.2-rc.7'").fetchone()[0],
    db.execute("SELECT COUNT(*) FROM skill_releases WHERE version='3.1.2-rc.8'").fetchone()[0],
    db.execute("SELECT COUNT(*) FROM commercial_rights_assets WHERE product_version='3.1.2-rc.8'").fetchone()[0],
    db.execute("SELECT COUNT(*) FROM commercial_package_manifests WHERE product_version='3.1.2-rc.8'").fetchone()[0],
    db.execute("SELECT COUNT(*) FROM skill_releases WHERE version='3.1.2-rc.9'").fetchone()[0],
    db.execute("SELECT COUNT(*) FROM commercial_rights_assets WHERE product_version='3.1.2-rc.9'").fetchone()[0],
    db.execute("SELECT COUNT(*) FROM commercial_package_manifests WHERE product_version='3.1.2-rc.9'").fetchone()[0],
)
for name in MIGRATIONS[:5] + [MIGRATIONS[-1]]:
    db.executescript((ROOT / "migrations" / name).read_text(encoding="utf-8"))
after = (
    db.execute("SELECT COUNT(*) FROM skill_releases").fetchone()[0],
    db.execute("SELECT COUNT(*) FROM commercial_rights_assets WHERE product_version='3.1.2-rc.7'").fetchone()[0],
    db.execute("SELECT COUNT(*) FROM skill_releases WHERE version='3.1.2-rc.8'").fetchone()[0],
    db.execute("SELECT COUNT(*) FROM commercial_rights_assets WHERE product_version='3.1.2-rc.8'").fetchone()[0],
    db.execute("SELECT COUNT(*) FROM commercial_package_manifests WHERE product_version='3.1.2-rc.8'").fetchone()[0],
    db.execute("SELECT COUNT(*) FROM skill_releases WHERE version='3.1.2-rc.9'").fetchone()[0],
    db.execute("SELECT COUNT(*) FROM commercial_rights_assets WHERE product_version='3.1.2-rc.9'").fetchone()[0],
    db.execute("SELECT COUNT(*) FROM commercial_package_manifests WHERE product_version='3.1.2-rc.9'").fetchone()[0],
)
if before != after:
    raise SystemExit(f"FAIL: RC7/RC8/RC9 candidate inventory migrations are not idempotent: before={before}, after={after}")
print("PASS: idempotent base migrations (including both 0001 files) and additive ALTER TABLE migrations 0006-0008 applied once")
quota_columns = {row[1] for row in db.execute("PRAGMA table_info(model_api_quotas)")}
for column in ("daily_window", "daily_requests_used", "monthly_window", "monthly_input_units_used", "monthly_output_units_used"):
    if column not in quota_columns:
        raise SystemExit("FAIL: missing atomic quota column: " + column)
print(f"PASS: required tables ({len(required)})")
print(f"PASS: RC7 historical candidate remains non-downloadable; {pending[0]} rights assets pending")
print(f"PASS: RC8 exact candidate remains non-downloadable; {pending_rc8[0]} rights assets pending")
print(f"PASS: RC9 exact candidate remains non-downloadable; {pending_rc9[0]} rights assets pending")
print("PASS: Model Series disabled by default")
print("PASS: no seeded identities, orders, licenses or consent receipts")

html = (ROOT / "public" / "index.html").read_text(encoding="utf-8")
worker = (ROOT / "src" / "worker.js").read_text(encoding="utf-8")
if "MorningStar AI Model Series" not in html or "MorningStar Skill" not in html:
    raise SystemExit("FAIL: both product lines must be represented on the site")
if "v3.1.2-rc.8" not in html or 'id="skill-release-status"' not in html or "fetch('/api/public/skill/releases'" not in html or "RC7" in html:
    raise SystemExit("FAIL: public Skill page must render the live release catalog, identify RC8, and must not show stale RC7 copy")
if "fonts.googleapis.com" in html or "fonts.gstatic.com" in html:
    raise SystemExit("FAIL: third-party Google Fonts request still present")
if 'path === "/api/public/skill/releases"' not in worker:
    raise SystemExit("FAIL: public Skill release catalog route missing")
if 'path.startsWith(publicDownloadPrefix)' not in worker:
    raise SystemExit("FAIL: public Skill download route missing")

# Prevent direct static-asset access from bypassing exact-version publication gates.
if 'path.startsWith("/releases/skill/")' not in worker or 'served only through the public release endpoint' not in worker:
    raise SystemExit("FAIL: direct Skill archive paths must be blocked by Worker routing")
if 'path.startsWith("/release-parts/")' not in worker or 'Release package parts are internal assets' not in worker:
    raise SystemExit("FAIL: direct base64 package part access must be blocked")
for config_name in ("wrangler.jsonc", "wrangler.staging.jsonc"):
    config = json.loads((ROOT / config_name).read_text(encoding="utf-8"))
    if "/release-parts/*" not in config.get("assets", {}).get("run_worker_first", []):
        raise SystemExit(f"FAIL: {config_name} must route internal release parts through the Worker")
if 'RC9_PUBLIC_SHA256 = "cc878c636e46b35665d7089f975ae1f50d0fcae52e4da03fad1ac9b3877dc1c3"' not in worker or "RC9_PART_COUNT = 18" not in worker:
    raise SystemExit("FAIL: RC9 package assembler must pin the expected package hash and all 18 parts")
for config_name in ("wrangler.jsonc", "wrangler.staging.jsonc"):
    config = json.loads((ROOT / config_name).read_text(encoding="utf-8"))
    worker_first = config.get("assets", {}).get("run_worker_first", [])
    if "/releases/skill/*" not in worker_first:
        raise SystemExit(f"FAIL: {config_name} must route Skill ZIP paths through the Worker")
if 'SELECT DISTINCT product_id FROM commercial_rights_assets WHERE product_version=? ORDER BY product_id' not in worker:
    raise SystemExit("FAIL: rights review must map the package to its exact registered product")
if '"morningstar-skill-public-rc7",version,sha' in worker:
    raise SystemExit("FAIL: RC8 rights review must not be hard-coded to the RC7 product")
if r'+\.zip$' not in worker:
    raise SystemExit("FAIL: asset attachment regex must match a .zip suffix with exactly one regex escape")
if 'release.status!=="published"' not in worker:
    raise SystemExit("FAIL: public download must reject non-published releases")
if 'readSkillArchive(env, release.file_path, version, url.origin)' not in worker:
    raise SystemExit("FAIL: publish path must use the exact-version verified internal archive assembler")
if 'digestBytes(bytes)!==release.sha256' not in worker:
    raise SystemExit("FAIL: public download must verify SHA-256")
if 'path === "/api/orders" && method === "POST") return fail(410' not in worker:
    raise SystemExit("FAIL: legacy Skill order creation must be retired")
if 'path === "/api/auth/register" && method === "POST") return fail(410' not in worker:
    raise SystemExit("FAIL: public Skill must not require member registration")
if "/api/admin/commercial/publish" in worker:
    raise SystemExit("FAIL: legacy Skill commercial publishing endpoint must not exist")
if '<section id="account">' in html or "ms-auth-form" in html:
    raise SystemExit("FAIL: legacy Skill member portal must be removed")
admin = (ROOT / "public" / "admin.html").read_text(encoding="utf-8")
if "X-Admin-TOTP" not in admin or "/api/admin/overview" not in admin:
    raise SystemExit("FAIL: admin console must use MFA-protected admin endpoints")
if "ADMIN_TOTP_SECRET" not in admin or "localStorage" in admin:
    raise SystemExit("FAIL: admin console must explain MFA setup and must not persist credentials")
if "path.startsWith(\"/api/model/\")" not in worker or 'env.MODEL_SERIES_ENABLED!=="true"' not in worker:
    raise SystemExit("FAIL: Model Series member routes must remain feature-gated")
if "skill.release.published" not in worker or "requireAdminMfa" not in worker:
    raise SystemExit("FAIL: release publication must be MFA-gated and audited")
import subprocess
import tempfile
if "<script>" not in admin or "</script>" not in admin:
    raise SystemExit("FAIL: admin console script block not found")
admin_script = admin.split("<script>", 1)[1].split("</script>", 1)[0]
with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8", delete=False) as tmp:
    tmp.write(admin_script)
    temp_script = tmp.name
try:
    checked = subprocess.run(["node", "--check", temp_script], capture_output=True, text=True)
    if checked.returncode:
        raise SystemExit("FAIL: admin console JavaScript syntax: " + checked.stderr)
finally:
    Path(temp_script).unlink(missing_ok=True)
model_portal = (ROOT / "public" / "model.html").read_text(encoding="utf-8")
if 'href="/model.html"' not in html or "MorningStar AI Model Series" not in model_portal:
    raise SystemExit("FAIL: public site must link to the separate Model Series portal")
if "/api/model/auth/register" not in model_portal or "/api/model/api-keys" not in model_portal or "/api/model/artifacts" not in model_portal:
    raise SystemExit("FAIL: Model Series portal is missing member, API-key or private-artifact flows")
if "<script>" not in model_portal or "</script>" not in model_portal:
    raise SystemExit("FAIL: Model Series portal script block not found")
model_script = model_portal.split("<script>", 1)[1].split("</script>", 1)[0]
with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8", delete=False) as tmp:
    tmp.write(model_script)
    model_temp_script = tmp.name
try:
    checked = subprocess.run(["node", "--check", model_temp_script], capture_output=True, text=True)
    if checked.returncode:
        raise SystemExit("FAIL: Model Series portal JavaScript syntax: " + checked.stderr)
finally:
    Path(model_temp_script).unlink(missing_ok=True)
print("PASS: Model Series portal JavaScript syntax")
print("PASS: admin console JavaScript syntax")
if 'path==="/api/model/auth/register"&&method==="POST"' not in worker or 'env.MODEL_SERIES_ENABLED!=="true"' not in worker:
    raise SystemExit("FAIL: Model Series registration must be feature-gated")
if 'env.MODEL_INFERENCE' not in worker or 'env.MODEL_ARTIFACTS' not in worker:
    raise SystemExit("FAIL: inference and private artifact dependencies must be explicit")
for gate in ("PROCESSOR_DPA_REVIEWED", "CROSS_BORDER_REVIEWED", "PRIVACY_RETENTION_APPROVED", "CONSUMER_TERMS_REVIEWED"):
    if gate not in worker:
        raise SystemExit("FAIL: missing mandatory Model Series governance gate: " + gate)
if 'licenseScopes.includes(scope)' not in worker:
    raise SystemExit("FAIL: API key scopes must remain bounded by the commercial license")
if "daily_requests_used=CASE WHEN daily_window" not in worker or "monthly_input_units_used+?" not in worker:
    raise SystemExit("FAIL: inference quotas must use atomic database counters")
if "WHERE model_license_id=? AND (daily_window IS NULL" not in worker:
    raise SystemExit("FAIL: API quota reservation must be keyed to the license")
if 'X-Admin-TOTP' not in admin or 'model/legal-documents' not in admin or 'model/orders/' not in admin:
    raise SystemExit("FAIL: admin console must expose MFA-protected Model Series governance controls")
prod_cfg = json.loads((ROOT / "wrangler.jsonc").read_text(encoding="utf-8"))
stage_cfg = json.loads((ROOT / "wrangler.staging.jsonc").read_text(encoding="utf-8"))
prod_db = prod_cfg["d1_databases"][0]
stage_db = stage_cfg["d1_databases"][0]
if prod_db["database_id"] == stage_db["database_id"] or prod_cfg["name"] == stage_cfg["name"]:
    raise SystemExit("FAIL: staging Worker must use a different Worker name and D1 database")
if prod_db.get("migrations_dir") != "./migrations" or stage_db.get("migrations_dir") != "./migrations":
    raise SystemExit("FAIL: both Wrangler configs must declare the migrations directory")
for flag in ("MODEL_SERIES_ENABLED", "MODEL_ORDER_REQUESTS_ENABLED", "PROCESSOR_DPA_REVIEWED", "CROSS_BORDER_REVIEWED", "PRIVACY_RETENTION_APPROVED", "CONSUMER_TERMS_REVIEWED"):
    if stage_cfg.get("vars", {}).get(flag) != "false":
        raise SystemExit("FAIL: staging must keep Model Series activation flag false: " + flag)
print("PASS: production/staging Wrangler config isolation")
book_page = (ROOT / "public" / "book.html").read_text(encoding="utf-8")
book_catalog = (ROOT / "BOOK_CATALOG.md").read_text(encoding="utf-8")
if '<a href="#book"' not in html or '<section id="book">' not in html or 'href="/book.html"' not in html:
    raise SystemExit("FAIL: homepage must expose a publication section and book details page")
if "邏輯無間：晨星起源" not in book_page or "Google Play 圖書出版者後台" not in book_page:
    raise SystemExit("FAIL: book page must contain the sourced title and publisher-console source")
if "不能證明本書已通過審核" not in book_page or "ISBN" not in book_page or "不列出未經驗證" not in book_page:
    raise SystemExit("FAIL: book page must disclose review uncertainty and missing metadata")
if "邏輯無間：晨星起源" not in book_catalog or "public store listing not verified" not in book_catalog:
    raise SystemExit("FAIL: repository book catalog must preserve evidence scope")
if "GGKEY:" in book_page or "GGKEY:" in book_catalog or "store/books/details" in book_page:
    raise SystemExit("FAIL: do not publish internal book IDs or invent a public store URL")
print("PASS: sourced book page, homepage integration and publication evidence boundaries")
if r'+\.zip$' not in worker:
    raise SystemExit("FAIL: asset attachment regex must match a .zip suffix with exactly one regex escape")
if 'release.status!=="published"' not in worker:
    raise SystemExit("FAIL: public download must reject non-published releases")
if 'digestBytes(bytes)!==release.sha256' not in worker:
    raise SystemExit("FAIL: public download must verify SHA-256")
if 'path === "/api/orders" && method === "POST") return fail(410' not in worker:
    raise SystemExit("FAIL: legacy Skill order creation must be retired")
if 'path === "/api/auth/register" && method === "POST") return fail(410' not in worker:
    raise SystemExit("FAIL: public Skill must not require member registration")
if "/api/admin/commercial/publish" in worker:
    raise SystemExit("FAIL: legacy Skill commercial publishing endpoint must not exist")
if '<section id="account">' in html or "ms-auth-form" in html:
    raise SystemExit("FAIL: legacy Skill member portal must be removed")
admin = (ROOT / "public" / "admin.html").read_text(encoding="utf-8")
if "X-Admin-TOTP" not in admin or "/api/admin/overview" not in admin:
    raise SystemExit("FAIL: admin console must use MFA-protected admin endpoints")
if "ADMIN_TOTP_SECRET" not in admin or "localStorage" in admin:
    raise SystemExit("FAIL: admin console must explain MFA setup and must not persist credentials")
if "path.startsWith(\"/api/model/\")" not in worker or 'env.MODEL_SERIES_ENABLED!=="true"' not in worker:
    raise SystemExit("FAIL: Model Series member routes must remain feature-gated")
if "skill.release.published" not in worker or "requireAdminMfa" not in worker:
    raise SystemExit("FAIL: release publication must be MFA-gated and audited")
import subprocess
import tempfile
if "<script>" not in admin or "</script>" not in admin:
    raise SystemExit("FAIL: admin console script block not found")
admin_script = admin.split("<script>", 1)[1].split("</script>", 1)[0]
with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8", delete=False) as tmp:
    tmp.write(admin_script)
    temp_script = tmp.name
try:
    checked = subprocess.run(["node", "--check", temp_script], capture_output=True, text=True)
    if checked.returncode:
        raise SystemExit("FAIL: admin console JavaScript syntax: " + checked.stderr)
finally:
    Path(temp_script).unlink(missing_ok=True)
model_portal = (ROOT / "public" / "model.html").read_text(encoding="utf-8")
if 'href="/model.html"' not in html or "MorningStar AI Model Series" not in model_portal:
    raise SystemExit("FAIL: public site must link to the separate Model Series portal")
if "/api/model/auth/register" not in model_portal or "/api/model/api-keys" not in model_portal or "/api/model/artifacts" not in model_portal:
    raise SystemExit("FAIL: Model Series portal is missing member, API-key or private-artifact flows")
if "<script>" not in model_portal or "</script>" not in model_portal:
    raise SystemExit("FAIL: Model Series portal script block not found")
model_script = model_portal.split("<script>", 1)[1].split("</script>", 1)[0]
with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8", delete=False) as tmp:
    tmp.write(model_script)
    model_temp_script = tmp.name
try:
    checked = subprocess.run(["node", "--check", model_temp_script], capture_output=True, text=True)
    if checked.returncode:
        raise SystemExit("FAIL: Model Series portal JavaScript syntax: " + checked.stderr)
finally:
    Path(model_temp_script).unlink(missing_ok=True)
print("PASS: Model Series portal JavaScript syntax")
print("PASS: admin console JavaScript syntax")
if 'path==="/api/model/auth/register"&&method==="POST"' not in worker or 'env.MODEL_SERIES_ENABLED!=="true"' not in worker:
    raise SystemExit("FAIL: Model Series registration must be feature-gated")
if 'env.MODEL_INFERENCE' not in worker or 'env.MODEL_ARTIFACTS' not in worker:
    raise SystemExit("FAIL: inference and private artifact dependencies must be explicit")
for gate in ("PROCESSOR_DPA_REVIEWED", "CROSS_BORDER_REVIEWED", "PRIVACY_RETENTION_APPROVED", "CONSUMER_TERMS_REVIEWED"):
    if gate not in worker:
        raise SystemExit("FAIL: missing mandatory Model Series governance gate: " + gate)
if 'licenseScopes.includes(scope)' not in worker:
    raise SystemExit("FAIL: API key scopes must remain bounded by the commercial license")
if "daily_requests_used=CASE WHEN daily_window" not in worker or "monthly_input_units_used+?" not in worker:
    raise SystemExit("FAIL: inference quotas must use atomic database counters")
if "WHERE model_license_id=? AND (daily_window IS NULL" not in worker:
    raise SystemExit("FAIL: API quota reservation must be keyed to the license")
if 'X-Admin-TOTP' not in admin or 'model/legal-documents' not in admin or 'model/orders/' not in admin:
    raise SystemExit("FAIL: admin console must expose MFA-protected Model Series governance controls")
prod_cfg = json.loads((ROOT / "wrangler.jsonc").read_text(encoding="utf-8"))
stage_cfg = json.loads((ROOT / "wrangler.staging.jsonc").read_text(encoding="utf-8"))
prod_db = prod_cfg["d1_databases"][0]
stage_db = stage_cfg["d1_databases"][0]
if prod_db["database_id"] == stage_db["database_id"] or prod_cfg["name"] == stage_cfg["name"]:
    raise SystemExit("FAIL: staging Worker must use a different Worker name and D1 database")
if prod_db.get("migrations_dir") != "./migrations" or stage_db.get("migrations_dir") != "./migrations":
    raise SystemExit("FAIL: both Wrangler configs must declare the migrations directory")
for flag in ("MODEL_SERIES_ENABLED", "MODEL_ORDER_REQUESTS_ENABLED", "PROCESSOR_DPA_REVIEWED", "CROSS_BORDER_REVIEWED", "PRIVACY_RETENTION_APPROVED", "CONSUMER_TERMS_REVIEWED"):
    if stage_cfg.get("vars", {}).get(flag) != "false":
        raise SystemExit("FAIL: staging must keep Model Series activation flag false: " + flag)
print("PASS: production/staging Wrangler config isolation")
book_page = (ROOT / "public" / "book.html").read_text(encoding="utf-8")
book_catalog = (ROOT / "BOOK_CATALOG.md").read_text(encoding="utf-8")
if '<a href="#book"' not in html or '<section id="book">' not in html or 'href="/book.html"' not in html:
    raise SystemExit("FAIL: homepage must expose a publication section and book details page")
if "邏輯無間：晨星起源" not in book_page or "Google Play 圖書出版者後台" not in book_page:
    raise SystemExit("FAIL: book page must contain the sourced title and publisher-console source")
if "不能證明本書已通過審核" not in book_page or "ISBN" not in book_page or "不列出未經驗證" not in book_page:
    raise SystemExit("FAIL: book page must disclose review uncertainty and missing metadata")
if "邏輯無間：晨星起源" not in book_catalog or "public store listing not verified" not in book_catalog:
    raise SystemExit("FAIL: repository book catalog must preserve evidence scope")
if "GGKEY:" in book_page or "GGKEY:" in book_catalog or "store/books/details" in book_page:
    raise SystemExit("FAIL: do not publish internal book IDs or invent a public store URL")
print("PASS: sourced book page, homepage integration and publication evidence boundaries")
print("PASS: static product separation, release guards, admin MFA and Model Series fail-closed checks")
