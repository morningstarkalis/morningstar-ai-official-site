# VORLYNTA Public API Identity — Prelaunch Draft

**Status:** Specification-only; no current official-site endpoint is verified. The production `main` version of `src/worker.js` was checked on 2026-12-11 and contains neither `POST /api/quick-analyze` nor a `GEMINI_API_KEY` reference.  
**Working display label:** **VORLYNTA Logic Preview** (historical specification label only; not an active API product)  
**Original technical route:** `POST /api/quick-analyze`  
**Historical implementation identity:** MorningStar RC1 Answer Generator & Evidence Exporter  
**Framework attribution:** MorningStar First-Principles Framework  
**Creator:** 陳晨星（MorningStarKaLis）

## What exists today

Historical MorningStar RC1 documentation describes a single-proposition exploratory analysis feature. However, the current official-site production Worker source was inspected on 2026-12-11 and contains neither the documented `POST /api/quick-analyze` route nor a `GEMINI_API_KEY` reference. The official website therefore does not currently claim to host or operate this endpoint. The external application's source, deployment, provider key, billing and quotas have not been independently verified in this website review.

The display label **VORLYNTA Logic Preview** may be used only to identify the historical feature specification. Do not label it an active API service.

## What must remain unchanged in this brand draft

- Historical specification route only: `POST /api/quick-analyze`; it is not present in the current official-site Worker source.
- Existing Worker/service name, deployment URL, runtime bindings and provider configuration.
- Server-side secret handling; the provider key must never be exposed in frontend code, URLs, browser storage or public repositories.
- Existing request/response contract, benchmark isolation, evidence records and stored results.
- Historical MorningStar release references and source documentation.

## Public limitations that must remain visible

- Experimental preview; no general availability guarantee.
- No verified billing, quota, rate-limit or spending-cap guarantee.
- No published uptime or support SLA.
- Not a separately trained VORLYNTA model or foundation model.
- Single-proposition analysis is excluded from the formal 120-response benchmark and must not be counted as a benchmark result.
- The name VORLYNTA remains subject to global trademark clearance; no registration or exclusivity is claimed.

## Future general-purpose API launch gate

Do not use the product name **VORLYNTA AI API** or advertise a general model endpoint until the service has a separately documented and tested API contract, authentication model, key management, access scopes, privacy/data-retention rules, rate limits, quotas, pricing, support terms, uptime monitoring, error semantics, model/provider disclosures, versioning and developer documentation.

## Brand relationship

- Parent product identity (working name): **VORLYNTA AI**
- Experimental single-question feature: **VORLYNTA Logic Preview**
- Historical feature specification route (not verified as deployed): **`POST /api/quick-analyze`**
- Original reasoning framework: **MorningStar First-Principles Framework**
- Creator: **陳晨星**
