# VORLYNTA Public API Identity — Prelaunch Draft

**Status:** Experimental preview label only. No general-purpose AI inference API is currently offered under this name.  
**Working public label:** **VORLYNTA Logic Preview API**  
**Original technical route:** `POST /api/quick-analyze`  
**Historical implementation identity:** MorningStar RC1 Answer Generator & Evidence Exporter  
**Framework attribution:** MorningStar First-Principles Framework  
**Creator:** 陳晨星（MorningStarKaLis）

## What exists today

The official website contains a single-proposition exploratory analysis feature. Its current implementation calls Gemini using a server-side API key and returns an exploratory result for a single question/proposition. It is not a general-purpose model API, model-hosting service, public SDK, or production API with a published service-level agreement.

The public display name **VORLYNTA Logic Preview API** may be used only to identify this specific experimental endpoint and feature.

## What must remain unchanged in this brand draft

- Route: `POST /api/quick-analyze`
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
- Existing backend route: **`POST /api/quick-analyze`**
- Original reasoning framework: **MorningStar First-Principles Framework**
- Creator: **陳晨星**
