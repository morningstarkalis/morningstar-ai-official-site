# Cloudflare Pages Output Policy

The `morningstar-skill-v3-1` Pages project is a version-page host, not a mirror of the complete Git repository.

## Allowlisted output

Cloudflare Pages is configured to run:

```sh
node scripts/build-pages-site.mjs
```

with `dist` as its output directory. The script recreates `dist` from an explicit allow-list and currently publishes only:

- `/v3.1.0/index.html`

The build fails if the published v3.1.0 page is missing its original SKILL.md link or its authorship/Creative Commons register link.

## Excluded from Pages deployments

The Pages output must not include the repository root, source code, migrations, D1 SQL, administration pages, internal Worker assets, unapproved candidate package fragments, or candidate package reconstruction tools. Those files may remain in the Git repository for review and controlled Worker operation, but they must not become static Pages assets by virtue of setting the Pages output directory to the repository root.

## Important visibility boundary

This build allow-list prevents Cloudflare Pages production and preview deployments from publishing non-allowlisted files. It does **not** make a public GitHub repository or its public branches private. Files committed to a public branch remain viewable through GitHub according to the repository's public visibility. This policy is a deployment boundary, not a confidentiality or access-control boundary.

## Historical release boundary

The published v3.1.0 page retains its existing CC BY 4.0 notice and SKILL.md link. Later candidates remain candidates; this Pages build policy does not grant rights, change package licenses, approve Stable releases, or enable a new download endpoint.
