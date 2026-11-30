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

The Pages output must not include the repository root, source code, migrations, D1 SQL, administration pages, internal Worker assets, RC8/RC9 package chunks, or candidate package reconstruction tools. Those files may remain in the Git repository for review and controlled Worker operation, but they must not become static Pages assets by virtue of setting the Pages output directory to the repository root.

## Important visibility boundary

This build allow-list prevents Cloudflare Pages production and preview deployments from publishing non-allowlisted files. It does **not** make a public GitHub repository or its public branches private. Files committed to a public branch remain viewable through GitHub according to the repository's public visibility. This policy is a deployment boundary, not a confidentiality or access-control boundary.

## Historical release boundary

The published v3.1.0 page retains its existing CC BY 4.0 notice and SKILL.md link. Later candidates remain candidates; this Pages build policy does not grant rights, change package licenses, approve Stable releases, or enable a new download endpoint.

## P0 visibility facts recorded on 2026-11-30

The repository containing this Pages project, `morningstarkalis/morningstar-ai-official-site`, is Public. The separate core/source repository `morningstarkalis/MorningStar-First-Principles` is Private. Do not describe the core repository as a public source branch.

The same 18 RC9 Base64 parts are present in both public website repository branches `feature/two-product-lines-public-nc` and `publish/benchmark-2026-11-30` at `public/release-parts/rc9/part00.txt` through `part17.txt`. All 18 corresponding Git blob SHAs match exactly across the two branch trees. The Pages allow-list keeps those parts out of Pages assets, and `public/.assetsignore` keeps them out of Worker static-asset uploads; neither control removes them from GitHub, restricts public branches, or erases Git history. Treat this as a separate source-repository exposure requiring an explicit repository/history remediation decision.

The only currently listed Pages public release is v3.1.0's single `SKILL.md` (10,211 bytes; SHA-256 `d5405cb7e55a7ff99e67089b3da52f24d7dea27df7513d8bba9cc7a7adeb3e3`). RC8 and RC9 remain candidates with all 18 and 19 file-level rights records respectively pending review. Do not call either candidate a formal public release or enable a public package link until its own rights, test, security/installation, and release gates pass.

The Worker static-assets directory is `public/`; its root `.assetsignore` must exclude `release-parts/` as an independent upload guard. Pages output allow-list and Worker `.assetsignore` protect two different deployment paths. Neither is a confidentiality control for the Public GitHub repository.
