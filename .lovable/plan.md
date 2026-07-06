# Phase 3 Authority Engineering — Revised Plan (v2)

Reviewed as: Principal Architect + Senior Technical SEO + Search Quality + Entity SEO + Release Reviewer. Evidence: DA reports (Moz 5 / Ahrefs DR 6 / 5 linking domains), engineering-v1 audit (78/93), `index.html` schema, `src/lib/entityGraph.ts`, `src/data/eeatFacts.ts`, `/service-network`, `/about`, `/blog`, `/travel-guide`, `MARKETING_CHECKLIST.md`.

**All three of the user's additions are approved and integrated.** Each fits the existing architecture cleanly, has zero regression risk, and materially raises trust and maintainability without adding pages.

---

## 1. Per-proposal decisions (short form)

| Proposal | Decision |
|---|---|
| `/about/authority` new URL | **Reject** — merge into `/about#authority` |
| `/about/official-profiles` new URL | **Approve** — data-driven from single source |
| `/why-trust-us` new URL | **Reject** — merge into `/about#trust`, expand `EEATBlock` |
| `/resources` new URL | **Approve** — lean topical index over existing `/blog` + `/travel-guide` |
| `/service-coverage` new URL | **Reject** — 90% duplicate of `/service-network`; extend that page in place with tabs |
| Organization schema enrichment (facts-only) | **Approve** |
| Entity graph sub-service `@id`s | **Approve** |
| Footer link additions | **Approve** — Footer only, Header untouched (memory) |
| Sitemap + prerender updates | **Approve** |
| Audit refresh | **Approve** |
| **NEW — `src/data/businessFacts.ts` registry** | **Approve** |
| **NEW — Editorial & Content Governance section** | **Approve** |
| **NEW — Content Freshness Registry `src/data/contentFreshness.ts`** | **Approve** |

Net: 2 new URLs (down from 5), 3 new single-source data files, 1 expanded page (`/about`), 1 extended hub (`/service-network`).

---

## 2. Three approved additions — how they fit

### 2a. Business Facts Registry — `src/data/businessFacts.ts`
**Why it fits perfectly:** the project already has three overlapping fact sources — `eeatFacts.ts`, `src/lib/mcp/tools/get-business-info.ts`, and inline strings in `index.html` schema, `Footer.tsx`, `Contact.tsx`, `AboutSection.tsx`, `ServiceNetwork.tsx`, `EEATBlock.tsx`. This is exactly the factual-drift risk the user names.

**Shape (final):**
```ts
export const businessFacts = {
  legalName, brandName,
  founded: 2015, foundersName,
  headquarters: { street, locality, city, state, pincode, country, lat, lng },
  branches: [...],                    // Anna Nagar HQ, Sri City, Airport desk (if real)
  phone, whatsapp, email, website,
  gstin, aitpNumber, rtoRegistration, msmeUdyam?,     // only fields with real values
  serviceAreas: [...],                // pulled from existing tnIndexableDistricts + chennaiLocalities keys
  fleetTypes: [...],                  // from fleetSchemas.ts
  paymentMethods: ["UPI","Card","NetBanking","Cash","CorporateInvoice"],
  languages: ["English","Tamil","Telugu","Hindi"],
  hoursOfOperation: "24/7 reservations; office 09:00–21:00 IST",
  sameAs: [...],                      // single source of truth also driving Organization.sameAs
  lastVerified: "YYYY-MM-DD",
} as const;
```

**Consumers refactored to import from it (no behavior change, no new UI):**
- `src/data/eeatFacts.ts` — re-exports overlapping fields from `businessFacts`, keeps EEAT-specific fields (SOPs, KPIs) local
- `index.html` — Organization/LocalBusiness schema populated from `businessFacts` at build time via a small helper in `scripts/vite-plugin-prerender.mjs`
- `src/components/Footer.tsx`, `src/pages/Contact.tsx`, `src/components/AboutSection.tsx`, `src/pages/ServiceNetwork.tsx`, `src/components/seo/EEATBlock.tsx`, `src/lib/mcp/tools/get-business-info.ts`
- `src/data/officialProfiles.ts` reads `sameAs` from `businessFacts`

**Guardrails:** no fabricated fields (empty/absent > invented). Values must be verifiable against public records or the user's confirmation.

### 2b. Editorial & Content Governance section
**Where it lives:** dedicated section on expanded `/about` (`#editorial`) rendered from a new tiny data file `src/data/editorialPolicy.ts` so it can also be referenced by schema.

**Section covers (from the user's list, verbatim):**
1. Who reviews content (name + role from `businessFacts.founder` + editorial team roles)
2. How route information is verified (Google Maps distance/time cross-check, driver logs, seasonal reruns)
3. When pages are reviewed (cadence: routes 90d, localities 180d, districts 180d, fares 30d, blog on-publish + 180d re-check)
4. How fare information is maintained (source: pricing engine `src/data/*`, fuel-index review monthly, publisher = admin panel)
5. How locality data is updated (source references, on-ground verification cycle)
6. How inaccuracies are corrected (contact channel, correction SLA, versioning note)

**Schema:** emit `Article` with `@type: "AboutPage"` node linked via `mainContentOfPage`; also expose an `editorialPolicy` URL fragment on `Organization` (`Organization.publishingPrinciples`).

**Trust signal impact:** materially increases EEAT + AI citation eligibility (Perplexity/AIO both weight editorial-policy pages when disambiguating attribution).

### 2c. Content Freshness Registry — `src/data/contentFreshness.ts`
**Why it fits:** we already have `scripts/audit-freshness.mjs` grepping for `lastReviewed:` across data files, plus `scripts/refresh-blog-freshness.mjs` bumping blog `dateModified`. What's missing is a **single indexed registry** the audit and page components can both read, plus a `nextReviewDue` field the audit can act on before staleness ships.

**Shape:**
```ts
export interface FreshnessRecord {
  id: string;                    // stable page/data key: "route:chennai-pondicherry", "locality:anna-nagar", "district:tirupati", "page:/about"
  url?: string;                  // for pages
  lastReviewed: string;          // ISO
  reviewedBy: string;            // person or process id
  reviewMethod: "manual" | "auto-fare-bump" | "auto-blog-bump" | "field-verified";
  nextReviewDue: string;         // ISO — internal only, drives audit
  notes?: string;                // internal only
}
export const contentFreshness: FreshnessRecord[] = [ ... ];
```

**Consumers:**
- `src/components/TimestampBadge.tsx` — accepts an optional `pageId` prop, reads real `lastReviewed` from registry instead of the current 15-day rolling milestone (fixes a subtle EEAT credibility issue: the badge currently shows a synthetic date, not a real review date)
- `scripts/audit-freshness.mjs` — extended to read the registry, output `nextReviewDue` alerts, keep existing `lastReviewed:`-string scanning as fallback
- `scripts/refresh-blog-freshness.mjs` — writes entries to the registry when it bumps
- New audit output `audits/content-freshness-report.csv` with columns: `id, url, lastReviewed, ageDays, nextReviewDue, dueInDays, status`
- Optional (later): expose only `lastReviewed` publicly on page templates; `reviewedBy` and `nextReviewDue` stay internal

**Impact:** replaces synthetic "Updated on" timestamps with truthful ones (EEAT-positive), gives operators a clear queue of pages to re-verify, and lets AI crawlers see stable, real `dateModified` values.

---

## 3. Final build list (execution order)

1. **`src/data/businessFacts.ts`** — single source of truth, no consumers touched yet
2. **`src/data/officialProfiles.ts`** — reads `sameAs` from `businessFacts`
3. **`src/data/editorialPolicy.ts`** — governance content data
4. **`src/data/contentFreshness.ts`** — initial registry populated from existing `lastReviewed:` strings + `sitemap-priority.xml` lastmods
5. **`src/lib/entityGraph.ts`** — add sub-service `@id`s (`#service-airport`, `#service-outstation`, `#service-corporate`, `#service-pilgrimage`, `#service-medical`, `#service-hotel-transfer`, `#service-college`, `#service-industrial`, `#service-tour`, `#service-oneway`, `#service-rental`)
6. **Refactor existing consumers to read `businessFacts`** (no behavior change): `eeatFacts.ts`, `Footer.tsx`, `Contact.tsx`, `AboutSection.tsx`, `ServiceNetwork.tsx`, `EEATBlock.tsx`, `src/lib/mcp/tools/get-business-info.ts`
7. **Enrich Organization schema in `index.html`** from `businessFacts` (broader `sameAs`, `founder` Person, `foundingDate`, `subOrganization`, `hasOfferCatalog`, `publishingPrinciples` → `/about#editorial`). Leave `award`/`memberOf` empty until real.
8. **Expand `/about` in place** with new sections `#authority`, `#trust`, `#editorial`, `#methodology`, `#coverage-governance`, `#fleet-transparency`. Emit `AboutPage` + `Person(Founder)` schema referencing existing `@id`s.
9. **Create `/about/official-profiles`** — renders `officialProfiles`, emits `ItemList`, no duplicate ratings.
10. **Create `/resources`** — lean `CollectionPage` + `ItemList` indexing existing `/blog` + `/travel-guide` by topic (Airport, Festival Traffic, Temple Routes, Industrial Corridor, Corporate, Medical). No new long-form content.
11. **Extend `/service-network` in place** with airport / railway / hospital / university / IT-park / hotel tabs sourced from existing `chennaiLocalities`, `districtKnowledge`, `sriCityHubPages`, `areaEntities`.
12. **Update `src/components/TimestampBadge.tsx`** to accept `pageId` and read real dates from `contentFreshness` registry.
13. **Footer** — add "Trust & Authority" column: `/about#authority`, `/about#trust`, `/about#editorial`, `/about/official-profiles`, `/resources`, `/service-network`.
14. **Sitemap** — add `/about/official-profiles` and `/resources` to `sitemap-priority.xml` via `scripts/generate-sitemaps.mjs`; add `/about#editorial` to prerender manifest.
15. **`scripts/audit-freshness.mjs`** — extend to read `contentFreshness.ts`, emit `nextReviewDue` warnings; write `audits/content-freshness-report.csv`.
16. **Refresh audit CSVs** (`indexation-priority`, `freshness-report`, `schema-validation`, `snippet-length`, `entity-audit`) and write `audits/phase3-authority-engineering-report.md` with the honest expected-impact numbers below.

Each step is independently deployable, additive, and revertible. Existing route URLs, schema `@id`s, and prerender behavior are preserved.

---

## 4. Honest expected impact (unchanged from v1 review)

### On-site (Phase 3 alone, 3–6 months)
- Indexed URLs: +5–8
- Rich Result eligibility: +8–12%
- Engineering-v1 scorecard rows 09/10/11/22: 88→~95, 68→~80, 85→~92, current→~92
- Perplexity / Gemini / AIO citation eligibility on brand queries: **meaningful lift** (entity + editorial policy + real freshness)
- **Moz DA / Ahrefs DR: essentially unchanged (+1 at most)** — link graph unchanged
- GSC head-term positions: neutral; small lift on long-tails via internal links

### Off-site (requires `MARKETING_CHECKLIST.md` execution, not code)
- Moz DA 5 → **12–15**, Ahrefs DR 6 → **11–14**
- Referring domains 5 → **25–35**
- Head-term SERP position — link parity work

**Clear separation:** engineering makes the site a better *target* for links, editorial policy and business-facts registry raise AI trust/citation odds. Neither creates referring domains. Off-site work is the sole lever for DA/DR.

---

## 5. Technical validation

- No duplicate pages (dropped `/service-coverage`, folded `/why-trust-us` and `/about/authority` into `/about`)
- No canonical conflicts
- No new schema `@id`s that shadow existing ones; new `@id`s are additive sub-services
- No CWV regression risk — new pages are static, data-driven
- No changes to Header, canonical rules, sitemap-index structure, or existing route URLs
- Existing memory constraints respected: single `AggregateRating` (kept in `index.html` only), non-www canonical, `has_role` pattern untouched, header nav order untouched, 1400px container, no brand-border on default cards
- MCP surface: `get_business_info` tool automatically stays truthful because it now reads `businessFacts.ts`

---

## 6. Out of scope (postponed until real)
- Awards, memberships, media mentions, corporate-client logos
- First-party research / original data publications (blocks on user committing to monthly refresh)
- `sameAs` entries for JustDial / Sulekha / IndiaMART / MSME / Wikidata (block on marketing profile creation)

---

Approve to switch to build mode and execute steps 1–16 in order. Zero source files change until approval.
