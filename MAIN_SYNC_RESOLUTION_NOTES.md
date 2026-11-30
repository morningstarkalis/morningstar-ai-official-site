# Main-to-Feature Merge Resolution Notes — 2026-11-30

## Source commits
- First parent (two-product-line Feature branch): 585ae3a4123c4bf0c3b3d126336871d7ad72178c
- Second parent (current Main): 1a8c1f416aad5df3a3ab78bea3bf6067f0fdf51e
- Merge base: d279805ecd85c7c98d759f37cc343d7731bd3b6d

## Website changes preserved and integrated
- Kept the Feature branch's two-product-line information architecture and account separation.
- Kept the current MK / AI visual mark from Main.
- Added Main's first-principles essay page as public/first-principles.html and linked it from the Feature homepage navigation.
- Added the 20% after-tax net-profit education commitment for the MorningStar Skill Commercial Download Center, in both a page banner and the Skill section.
- Retained the public Skill / private Model Series boundary and all existing disabled-state notices.

## Static asset and Worker routing resolution
The Feature branch's Worker sends non-API requests to env.ASSETS.fetch(request). Its Wrangler configuration binds ./public as static assets and sends only /api/* through the Worker first. The first-principles page is therefore served as a static asset by the existing Feature architecture.

Main's generated src/site-pages.js module and Worker-side page-routing change were not carried over because they duplicate the existing static-asset route and conflict with the Feature Worker's import and routing structure. No production resource binding was changed.

## External font cleanup
The incoming first-principles page referenced Google Fonts. That import was removed and system-font stacks are used instead, preserving the site's earlier no-third-party-font-request decision. Bibliographic links to the cited research and public agencies remain normal outbound links.

## Validation boundary
Static source checks passed before this merge commit was created. This note does not claim GitHub Actions, Workers Builds, Staging runtime acceptance, Production D1 migration, or Production Worker deployment has passed.

## Follow-up sync — current Main as of 2026-11-30

After the original sync to Main commit `1a8c1f416aad5df3a3ab78bea3bf6067f0fdf51e`, Main advanced to `ad19cf2612084d5be2c50f9068889e7b65d1ec2c` with creator-music and profile-introduction updates. The Free Skill feature branch has now incorporated those Main-owned content changes without replacing the two-product-line architecture:

- `public/index.html`: added the current Main `#music` section, the Spotify album player, the universal distributor link, all supplied streaming links, matching responsive CSS, and the Music navigation link.
- `README.md`: appended the current Main creator-music section while preserving this branch's product/release documentation.
- `GITHUB_PROFILE_BIO.md`: copied the current Main file, including the short ready-to-paste Bio and full creator introduction.

The branch changes were committed separately on 2026-11-30. These commits are source synchronization only: they do not deploy Production, publish a Skill ZIP, change D1 state, or enable any release/download route. The current Main commit is recorded as a merge parent in the branch history after the content sync is complete.
