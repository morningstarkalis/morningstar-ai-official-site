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

The Pages output must not include the repository root, source code, migrations, D1 SQL, administration pages, internal Worker assets, candidate package chunks, or candidate package reconstruction tools. Those files may remain in the Git repository for review and controlled Worker operation, but they must not become static Pages assets by virtue of setting the Pages output directory to the repository root.

## Important visibility boundary

This build allow-list prevents Cloudflare Pages production and preview deployments from publishing non-allowlisted files. It does **not** make a public GitHub repository or its public branches private. Files committed to a public branch remain viewable through GitHub according to the repository's public visibility. This policy is a deployment boundary, not a confidentiality or access-control boundary.

## Historical release boundary

The published v3.1.0 page retains its existing CC BY 4.0 notice and SKILL.md link. Later candidates remain candidates; this Pages build policy does not grant rights, change package licenses, approve Stable releases, or enable a new download endpoint.

## P0 visibility facts recorded on 2026-12-01

The repository containing this Pages project, `morningstarkalis/morningstar-ai-official-site`, is Public. The separate core/source repository `morningstarkalis/MorningStar-First-Principles` is Private.

The previously identified RC9 package-part files were removed from the two affected branch tips by ref rewrites. A recursive path audit of the 11 currently listed public branch trees found no matching package-part paths or RC9 reconstruction assets in those current trees. This is not proof of absolute historical erasure: unreachable Git objects, caches, forks, mirrors, clones, screenshots, archives and previously downloaded copies may persist. Do not describe a branch-tree audit as a full Git-object, fork or cache purge.

The only currently listed Pages public release remains v3.1.0's single `SKILL.md` (10,211 bytes; SHA-256 `d5405cb7e55a7ff99e67089b3da52f24d7dea27df7513d8bba9cc7a7adeb3e3`). Its historical CC BY 4.0 notice remains unchanged.

RC8 remains a candidate only (ZIP SHA-256 `855fc42fed9f987555a0527a413bfc12c21e0c4b88504a04eafeca41cb3af303`). Its 18 archive members are classified as N=2 technical/tool-metadata items, M=14 mixed/pending rights-scope items, and K=2 inherited AC-01 items retained under their separate notice. These categories are not package-wide rights clearance. Do not call RC8 a Stable release or enable a public package link until its own rights, security/installation, and release gates pass.

The Worker static-assets directory is `public/`; its root `.assetsignore` must exclude internal candidate-package paths as an independent upload guard. Pages output allow-list and Worker `.assetsignore` protect two different deployment paths. Neither is a confidentiality control for the Public GitHub repository.