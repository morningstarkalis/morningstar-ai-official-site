# MorningStar AI Official Website

Bilingual Traditional Chinese / English website and Cloudflare Workers backend.

## Stack
- Cloudflare Workers + Static Assets
- Cloudflare D1 database: `morningstar-membership`
- GitHub Workers Builds on `main`
- Private package bytes stored in D1 for the current 38 KB package; migrate to a private R2 bucket when package size or downloads warrant it.

## Modules
- Public theory, research, and bilingual landing page
- Member registration and sign-in
- HttpOnly, Secure, SameSite=Lax session cookies; server-side session hashes
- Manual email verification by administrator (email delivery provider not configured)
- Personal/research license request, manual order review, license issuance
- Authenticated package download with SHA-256 verification
- Admin bootstrap, member verification, order review, package upload, audit log
- Commercial terms publication is gated and disabled by default pending rights review

## Deploy
Cloudflare Workers Builds settings:
- Git repository: `morningstarkalis/morningstar-ai-official-site`
- Production branch: `main`
- Deploy command: `npx wrangler deploy`
- Root directory: `/`
- Config: `wrangler.jsonc`
- Static assets: `public/`
- Worker API routes: `/api/*`
- D1 binding: `DB`

## First administrator setup
1. In Cloudflare Dashboard, open Worker `morningstar-ai-official-site`.
2. Settings → Variables and Secrets → Production → Add secret.
3. Name: `ADMIN_BOOTSTRAP_TOKEN`. Value: generate at least 32 random bytes (64+ hex characters). Never commit it to GitHub.
4. Deploy the new version.
5. Open the site, create an account only if desired, then use **First administrator setup**. The bootstrap token can be used exactly once. Bootstrap creates the initial admin account and signs it in.
6. Delete or rotate the bootstrap secret after successful initialization.

## Customer workflow
1. Customer registers and signs in.
2. Administrator verifies the customer email (manual; email sending is not yet configured).
3. Customer accepts the original-work license notice and submits a personal/research request.
4. Administrator reviews payment/reference separately and approves/rejects the order.
5. On approval a license is issued. The license key is displayed once to the administrator; the member account has the entitlement and authenticated download.
6. Download requests require a valid session, verified email, and active license. Files are not publicly linked.

## Commercial licensing
Commercial licensing is **disabled by default**. The original work notice is CC BY-NC-ND 4.0 and is not automatically relicensed for commercial use. Before enabling commercial requests, the rights holder must confirm ownership/authorization for commercial additions, exclude non-commercial original content and third-party material, and publish final terms in the administrator console. This workflow is an operational gate, not legal advice. Obtain qualified legal review before taking money.

## Payment and email
- No payment provider is connected. Orders are manual-review requests only; this site does not collect card data or claim that payment is completed.
- No transactional email provider is connected. Email verification is currently performed manually by an administrator.
- Do not enter card numbers, passwords, or secrets into the optional order reference field.

## Security notes / production gate
- Passwords are PBKDF2-HMAC-SHA256 hashes with unique random salts (31,000 iterations); this is a starter configuration optimized for the Workers Free CPU budget, not a substitute for an independent security audit or a dedicated identity provider.
- Sessions are random 256-bit opaque tokens; only SHA-256 hashes are stored in D1.
- Same-origin JSON POST requests, parameterized D1 queries, upload size limits, SHA-256 validation, no-store protected downloads, and admin audit logs are implemented.
- Add managed email verification, password reset, MFA/passkeys, stronger rate limiting, payment-provider webhooks, privacy policy, terms, and security testing before public commercial launch.
- D1 Free plan current limits apply; package storage is capped at 1 MiB per upload in this starter implementation. Move artifacts to private R2 for larger files. R2 is not enabled in the current Cloudflare account connection.

## Repository
https://github.com/morningstarkalis/morningstar-ai-official-site


## Creator music

- All streaming platforms: https://goto.ss/a/fast-lane-taiwan

**Chenxing Chen (Morning Star KaLis / Taiwan KaLis)** is also an independent music artist. The release **Fast Lane Taiwan** is listed by the creator as globally released on 2026-11-30.

- Official website music section: https://morningstar-ai-official-site.morningstarkalis.workers.dev/#music
- Spotify: https://open.spotify.com/album/4487WtsIal6LzN3ZUoyICv
- Apple Music: https://music.apple.com/album/6836258171
- YouTube Music: https://music.youtube.com/playlist?list=OLAK5uy_mY-2TH0FctlSKl_vU_8pPfMoeSK4wBoEc
- KKBOX: https://www.kkbox.com/album/TZWfUDqfIu_YfjzKT3
- LINE MUSIC (TW): https://music-tw.line.me/album/8163142
- JOOX: https://joox.com/album/e4cvJUxPnFs8845E80I0sQ==
- Deezer: https://www.deezer.com/album/1148211061
- TIDAL: https://tidal.com/browse/album/579594306
- FLO: https://www.music-flo.com/detail/album/467397398/albuminfo
- LINE MUSIC (JP): https://music.line.me/webapp/album/mb0000000005fd9f48

A Spotify album embed is available on the official website; visitors must initiate playback, and platform/account/region restrictions may apply.


## P0 — Repository visibility and release status (2026-11-30)

**The two repositories have different purposes and visibility:**
- `morningstarkalis/MorningStar-First-Principles` is the **Private** core/source repository.
- `morningstarkalis/morningstar-ai-official-site` is the **Public** website/build repository. Its branches and Git history are publicly readable.
- The Pages allow-list publishes only the historical `v3.1.0/index.html` page. The Worker asset directory separately excludes `release-parts/` through `public/.assetsignore`. These controls limit deployed static output; they do **not** make the public GitHub repository or its branches private.
- **RC9 source exposure:** the same 18 Base64 package parts (`public/release-parts/rc9/part00.txt`–`part17.txt`) are present in both public branches `feature/two-product-lines-public-nc` and `publish/benchmark-2026-11-30`. All 18 corresponding Git blob SHAs match exactly across the two branches, so either branch contains the same reconstructable RC9 candidate archive. A Pages or Worker 404 does not hide these public GitHub files or erase Git history.
- **RC8:** candidate only; package SHA-256 `855fc42fed9f987555a0527a413bfc12c21c0e4b88504a04eafeca41cb3af303`; 18/18 file-level rights records remain `pending_review`. The isolated Preview inventory has no public file path or rights approval.
- **RC9:** integrity-verified candidate only; package SHA-256 `cc878c636e46b35665d7089f975ae1f50d0fcae52e4da03fad1ac9b3877dc1c3`; 19/19 file-level rights records remain `pending_review`. RC9-specific source comparison and its rights/security/installation/release gates remain incomplete.
- Neither RC8 nor RC9 is a Stable release or an approved public download. Do not distribute either candidate ZIP as a formal release.
- The only currently listed free public download is the historical **v3.1.0 single-file `SKILL.md`**, not an installable ZIP. It is 10,211 bytes with SHA-256 `d5405cb7e55a7ff99e67089b3da52f24d7dea27df7513d8bba9cc7a7adeb3e3`; its historical CC BY 4.0 notice remains unchanged.

**Release wording rule:** use “candidate / review pending” for RC8 and RC9 until each version independently passes its rights-scope, test, security/installation and release-approval gates. A checksum or package-integrity pass does not constitute rights clearance.
## Free public MorningStar Skill

- **Currently listed public download:** [MorningStar Skill v3.1.0](https://morningstar-skill-v3-1.pages.dev/v3.1.0/) — one `SKILL.md` file only (10,211 bytes; SHA-256 `d5405cb7e55a7ff99e67089b3da52f24d7dea27df7513d8bba9cc7a7adeb3e3`), not a ZIP.
- **Historical license:** CC BY 4.0, governed by the exact notice shipped with v3.1.0. This historical grant is not retroactively changed by later candidate versions.
- **Current candidate status:** v3.1.2 RC8/RC9 are candidates, not published stable downloads. No RC8/RC9 package link is presented as public.
- **Authorship and license register:** [Public HTML register](https://morningstar-ai-official-site.morningstarkalis.workers.dev/authors-and-cc.html) · [Source Markdown](https://github.com/morningstarkalis/morningstar-ai-official-site/blob/main/AUTHORS_AND_CC_ATTRIBUTION.md)

The register separates author-controlled expression, individual WordPress articles and their CC BY-NC-SA 4.0 notices, disclosed AI-collaboration clues, the inherited AC-01 module and its independent CC BY-NC-ND 4.0 notice, third-party material, tool-generated metadata, and historical releases. No blanket relicensing or package-wide rights clearance is claimed.

## Primary First-Principles Entry

The official homepage now leads visitors through a deliberate sequence:

1. **Understand the foundational idea first:** “Reality precedes theory. Existence precedes description.”
2. **Explore the next MorningStar proposition:** “Creation precedes learning; learning depends on creation.”
3. **Then experience the practical tool:** the currently published free MorningStar Skill v3.1.0.
4. **Continue to evidence and research:** review experiment design, validation status, and research materials.

The dedicated bilingual First-Principles page presents Chen Chenxing's original argument from objective reality as its lead entry. The homepage hero, primary navigation, overview cards, and theory section all direct visitors to this argument before introducing the Skill. The free Skill section follows the theory section immediately; experiments and research follow the practical entry point. Creator music is placed after the main research and product journey.

- **Primary argument:** https://morningstar-ai-official-site.morningstarkalis.workers.dev/first-principles.html#objective-reality
- **Homepage foundation feature:** https://morningstar-ai-official-site.morningstarkalis.workers.dev/#theory-core
- **Next proposition — creation and learning:** https://morningstar-ai-official-site.morningstarkalis.workers.dev/first-principles.html#creation-learning
- **Published free Skill v3.1.0:** https://morningstar-skill-v3-1.pages.dev/v3.1.0/
- **Homepage source:** [public/index.html](https://github.com/morningstarkalis/morningstar-ai-official-site/blob/main/public/index.html)
- **First-Principles page source:** [public/first-principles.html](https://github.com/morningstarkalis/morningstar-ai-official-site/blob/main/public/first-principles.html)
- **Originator:** Chen Chenxing (MorningStarKaLis)
- **Framework:** MorningStar First-Principles Framework

The Einstein passage remains framed as a rhetorical question, not as an attribution that Einstein claimed mathematics and physics created the world. The v3.1.0 Skill remains separately identified as the published free edition; candidate versions are not presented as stable downloads.
