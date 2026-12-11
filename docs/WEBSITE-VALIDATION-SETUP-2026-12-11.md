# Website validation setup — 2026-12-11

This change adds a repository-owned GitHub Actions check because the repository had no `.github/workflows/` directory and therefore no GitHub Actions workflow had run for the VORLYNTA website integration PR.

The workflow runs:
1. Static-site checks for required pages, title/canonical metadata, local link targets, fragment IDs, founder attribution, trademark working-name notice, opt-in membership loading, historical API-status disclosure, Google Play Books link, draft legal-page labels and sitemap targets.
2. A Cloudflare Wrangler 4.173.1 dry-run build of the Worker and `public/` static assets. This compiles the exact checked-out PR revision without deploying to Production.

Cloudflare Workers Builds had already created isolated Preview deployments for the branch. The Worker-level Cloudflare Access app restricts previews belonging to the production Worker to the owner's Google account. The Preview itself is therefore not treated as publicly reachable until an authenticated browser smoke test is completed. This workflow intentionally does not relax Access or alter production settings.

No secrets are required for this CI workflow. It does not deploy, change D1, mutate Cloudflare bindings, or publish VORLYNTA to Production.
