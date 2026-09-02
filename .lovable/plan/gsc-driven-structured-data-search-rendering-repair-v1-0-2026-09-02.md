# GSC-Driven Structured Data & Search Rendering Repair v1.0

Evidence collected before this plan: live Search Console performance, indexing and
URL-inspection calls; a live search-appearance query; and a rendered-DOM structured-data
scan of six representative pages. Every claim below is labelled.

## What Search Console actually reports

**VERIFIED (live, 2026-08-02 → 2026-08-29, property `https://cabschennai.in/`):**

- 455 clicks, 59,116 impressions, CTR 0.77%, avg position 12.0. Prior 28 days: 421 / 50,364.
Impressions up 8,752, clicks nearly flat — an impression-rich, click-poor profile.
- Homepage: Submitted and indexed, Google canonical = user canonical, crawled as MOBILE.
- `/tariff` and `/sri-city`: PASS, indexed, canonical agrees, no canonical conflict.
- `/sri-city` — 4,954 impressions, 11 clicks (0.22% CTR). `/airport-transfers` — 2,524
impressions, 12 clicks (0.48%). These are the weakest snippet performers on the site.

**VERIFIED — the decisive rich-result evidence:**

- Search appearance for the whole property returns exactly **one** row: `TRANSLATED_RESULT`
(9 clicks / 605 impressions). No breadcrumb, review, FAQ, product or merchant appearance
exists.
- URL Inspection on `/tariff` and `/sri-city` detects exactly **one** rich result type:
`Breadcrumbs`, and its item is reported as **"Unnamed item"** — Google parsed the
BreadcrumbList but could not resolve a name for the item.

**NOT DETERMINABLE:** the Search Console API exposes no Enhancements, Merchant listings or
Product snippets reports. Their absence here is an API limitation, not proof of clean state.

**NOT APPLICABLE:** Merchant listings. No Merchant Center link, no retail products, no
`sku`/`gtin`/`mpn` anywhere in the repo (VERIFIED by search). Nothing will be manufactured.

## What the code actually does

**VERIFIED by rendered-DOM scan** (every page ships 4 JSON-LD blocks, 0 unparsable):


| Page                           | Duplicated `@id` occurrences                                                                                                                                                    |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/sri-city`                    | `#localbusiness` ×4, `/sri-city#localbusiness` ×3, `#servicearea` ×3, `/sri-city#organization` ×2, `/sri-city#website` ×2, `#organization` ×2, `#brand` ×2, `#reserveaction` ×2 |
| `/airport-transfers`           | `#localbusiness` ×4, `/airport-transfers#localbusiness` ×2, `#servicearea` ×3                                                                                                   |
| `/chennai-to-pondicherry-taxi` | `#organization` ×3, `…#breadcrumb` ×2, `…#hero-image` ×2, `…#localbusiness` ×2                                                                                                  |
| `/tamil-nadu/kanchipuram`      | `#organization` ×5, `…#breadcrumb` ×2, `…#localbusiness` ×2                                                                                                                     |


Two distinct defects sit inside those numbers:

1. **Page-scoped clones of sitewide entities.** Pages mint `/{route}#localbusiness`,
  `/{route}#organization`, `/{route}#website` alongside the sitewide `/#localbusiness`,
   `/#organization`, `/#website`. Same real-world entity, different `@id` — the exact
   fragmentation the entity-graph module was written to prevent.
2. **BreadcrumbList declared twice with the same `@id**` on route and TN-location pages.
  This is the most probable cause of Google's **"Unnamed item"** breadcrumb reading.

**VERIFIED elsewhere:**

- 53 files reference LocalBusiness; 48 reference FAQPage; ~27 emit Offer nodes.
- `scripts/vite-plugin-prerender.mjs` hardcodes **431 rupee fare strings** and dozens of
distances inside 18 route FAQ blocks — a second fare authority independent of
`canonicalFacts.ts` and the pricing engine.
- `/tamil-nadu/kanchipuram`: prerender title is `Cabs in Kanchipuram | … ₹1,400`; the live
hydrated title is `Chennai Airport to Kanchipuram Cab | One-Way Taxi Service`. Title
conflict between the two layers.
- Five Pondicherry pages type their service as `["Product", "Service"]`.
- **Review markup is already compliant** — no `Review`/`AggregateRating` in any emitted
JSON-LD; `ratingConfig.ts` restricts the 4.8/76 GBP claim to visible copy. **No change.**
- One canonical, one title, one description per page. **No canonical or HTTPS defect found.**
- Hreflang is a self-referencing `en-IN` + `x-default` only. Correct for a single-language
site. **No change.**

## The plan

### P0 — one entity, one `@id`

Retire every page-scoped clone of a sitewide entity. Pages reference
`https://cabschennai.in/#localbusiness`, `/#organization`, `/#website` by `@id` through the
existing `entityGraph.ts` helpers instead of redeclaring them. Page-specific nodes
(`#webpage`, `#service`, `#offer`, `#faq`, `#place`, `#hero-image`) stay — they are genuinely
per-page.

### P0 — one BreadcrumbList per page

Remove the duplicate emission so each page declares `…#breadcrumb` exactly once, with a
`name` on every `ListItem` and absolute canonical `item` URLs matching the page's own
canonical. Hierarchy follows the real site architecture; no invented parents, no circular
paths. This targets the "Unnamed item" finding directly.

### P1 — one fare and distance authority

Route the prerendered FAQ fares and distances through `canonicalFacts.ts` / the pricing
engine instead of hardcoded strings, so the prerendered HTML, the hydrated page, the
JSON-LD and the FAQ text all state the same number. Where a route has no canonical entry
(Kanchipuram is one), the existing value is **preserved and recorded as NOT VERIFIED** — it
will not be silently changed and no distance will be invented. The pricing engine itself is
not touched.

### P1 — FAQ text and markup must agree

Each page keeps one `FAQPage` node whose question and answer text is character-identical to
the visible FAQ. Duplicate and contradictory questions are removed.

### P1 — Kanchipuram title conflict

Align the prerendered and hydrated title for `/tamil-nadu/kanchipuram` so one intent is
stated. Same check applied across the other 17 prerendered routes.

### P2 — Product markup review

`["Product", "Service"]` on five Pondicherry pages: no Merchant Center, no product
identifiers, and GSC detects no Product rich result on any page. Recommendation is to drop
`Product` and keep `Service` + `Offer`, which is the honest type for a taxi trip. Flagged as
a decision point, not executed silently.

### P2 — image metadata

Fix missing or inaccurate `alt` text and add width/height where absent. No file renames, no
recompression, no new `ImageObject` nodes beyond the existing per-page hero.

### Explicitly not doing

Booking flow, pricing engine, database, MCP, payments, auth, analytics, funnel tracking, the
critical rendering path, canonicals, HTTPS, hreflang, redirects, new pages, new content,
review markup, fake products, fake identifiers, fake ratings.

## Validation

Re-run the rendered-DOM scan across the same six pages plus route, locality, tariff and
airport templates, and require: one `FAQPage`, one `BreadcrumbList`, zero page-scoped
duplicates of sitewide entities, zero repeated `@id` declarations. Then the existing test
suite (103 tests), the pricing-consistency and schema-validation audit scripts, a production
build with a bundle-size comparison, and a Rich Results check on representative URLs.

Search Console re-inspection after the change reads Google's stored index, not a live test,
so the breadcrumb "Unnamed item" verdict will only clear after Google recrawls. No
rich-result eligibility or ranking outcome is promised.

## Deliverable

A full report under `audits/gsc-structured-data-repair-v1.0/` covering all 27 requested
sections, with every conclusion labelled OBSERVED / VERIFIED / INFERRED / NOT DETERMINABLE /
EXTERNAL-OWNER-VERIFICATION-REQUIRED / NOT APPLICABLE.  
  
Add this exact requirement to the plan

Place it immediately before **“PHASE 3 — DUPLICATE STRUCTURED DATA AUDIT”**:

```

```

```
GLOBAL JSON-LD GENERATOR RULE:
Before making any implementation change, trace every shared component, helper, generator and template that emits LocalBusiness, Organization, WebSite, WebPage, BreadcrumbList, FAQPage, Offer, Product, Review, AggregateRating and ImageObject JSON-LD across the entire 244-page/prerendered surface.

Fix duplication at the underlying shared generator/source wherever possible, rather than applying page-specific patches.

After the fix, prove by rendered-DOM scan that the corrected generator produces one coherent entity graph across representative route, locality, tariff, airport and service templates and that no alternate generator still emits duplicate @id declarations.
```

### Also make one priority adjustment

Change:

> **P1 — one fare and distance authority**

to:

> **P0/P1 BLOCKER — one fare and distance authority**

Reason: the discovery of **431 hardcoded fare strings in** `vite-plugin-prerender.mjs` means this isn't merely a cosmetic SEO issue. It can recreate the exact commercial inconsistency problems we've already spent time eliminating.