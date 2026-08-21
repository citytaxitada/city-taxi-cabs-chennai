# Canonical Two-Brand Entity — Blocking Facts Resolution Audit v1.0

Generated 2026-08-21 · AUDIT ONLY. No production, schema, MCP, GBP, domain, redirect or reputation values were changed.

Scope: resolve only the five implementation-blocking facts listed in `audits/canonical-two-brand-entity-v1/09-implementation-readiness.csv`.

---

## Headline

The single largest unknown in the prior audit is now closed: **Google holds two distinct place entities, not one.**

| Listing | Name | CID | Website | Rating |
| --- | --- | --- | --- | --- |
| A | City Cabs Chennai | 15051048667743216335 | cabschennai.in | 4.8 |
| B | City Taxi | 9201766021430856008 | citytaxi.co.in | 4.9 |

Feature ids `0x3a526532bf3eeee7:0xd0e01104f9f362cf` and `0x3a525f526a6c22bd:0x7fb33d7185a54948` confirm two separate entities. Neither panel declares any relationship to the other.

This reclassifies the reputation conflict. The 4.8 vs 4.9 split is **explained**: each figure belongs to a different Google entity. The `1264` review count is **not** explained — no live Google surface exposes a review count for either listing.

## Blocker status

| # | Blocker | Status | Still blocking |
| --- | --- | --- | --- |
| 1 | Name / website / address on CID 15051048667743216335 | PARTIALLY RESOLVED | YES |
| 2 | Whether a second Google listing exists for City Taxi | **RESOLVED** | NO |
| 3 | Provenance of 4.9 / 1264 | PARTIALLY RESOLVED | YES |
| 4 | The operating address of record | UNRESOLVED | YES |
| 5 | Whether citytaxi.co.in is editable by the owner | UNRESOLVED (NOT TESTABLE) | YES |

### 1 — PARTIALLY RESOLVED
The claimed CID resolves to a listing titled **City Cabs Chennai**, category Taxi service, website **cabschennai.in**, rating 4.8. The cabschennai.in CID claim is therefore accurate. However the listing publishes **no address and no phone** — the panel still prompts "Add missing information" and "Add place's phone number" — and no review count is readable. The address element of this blocker stands.

### 2 — RESOLVED
A separate, independently addressed **City Taxi** listing exists at the Pazhavanthangal address with its own landline `+91 44 2794 5579` and an owner post about Sri City / Tada passengers travelling to Chennai. Duplicate-resolution, not single-entity naming, is the real problem class.

### 3 — PARTIALLY RESOLVED
`4.9` is a real, live Google value — it is the rating displayed on listing B. `1264` could not be traced: the signed-out Maps view exposes no review count on either listing, and citytaxi.co.in binds no CID or Place ID that would let the figure be checked against a listing. The same JSON-LD block still emits the unrendered `!PHONE_NUMBER!` token, so a template default remains a live possibility.

### 4 — UNRESOLVED
Public evidence now shows two active listings at two different address states (one with a full Pazhavanthangal address, one with none). No registration or tax document naming an operating address is published on either domain. This is owner-only knowledge and no public probe can substitute for it.

### 5 — UNRESOLVED / NOT TESTABLE
citytaxi.co.in is a Cloudflare-fronted PHP application setting `PHPSESSID`, with no WordPress, Wix, Shopify or Squarespace fingerprint. Edit access is not a publicly observable property. The persistence of unrendered template tokens is consistent with limited or unexercised edit control but proves nothing either way.

## MCP identity check (read-only)

`get_business_profile`, `get_branch_locations`, `get_business_reputation` and `get_service_area` all resolve to one canonical identity — City Cabs Chennai, Anna Nagar West 600101, `+91 84282 97982`, `cabschennai.in`, 4.8 / 76 bound to CID 15051048667743216335. Internally consistent, unchanged, and correctly excluding the alternate brand under Option A. The reputation binding is now externally corroborated: the CID it names does resolve to the City Cabs Chennai listing.

## Implementation gate

**NOT READY — DO NOT IMPLEMENT**

Four of five blockers remain unresolved or partial. Two of them (the operating address of record, and edit access to citytaxi.co.in) cannot be closed by any further public probing — they require owner input or an official document.

## What must not change

No CID or Place ID references; no GBP merge, split, edit or address addition; no address value in schema, GBP or `businessFacts.ts`; no rating or review-count value on either domain; no `sameAs`, `brand` or `parentOrganization` declaration; no redirect between the domains; no MCP identity change; no phone change.

---

NO PRODUCTION CHANGES MADE.
NO SCHEMA CHANGES MADE.
NO MCP CHANGES MADE.
NO GOOGLE PROFILE CHANGES MADE.
NO REPUTATION VALUES CHANGED.

STOP.
