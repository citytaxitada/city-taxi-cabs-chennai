# CabsChennai.in — AI Search & Indexability Enhancement, Phase 1

Phase 1 ships the highest-impact, lowest-regression slice of your 20-section spec. Phase 2 (locality/district/taluk content expansion) is deferred and scoped at the end so we can verify Phase 1 in GSC first.

**Guardrail:** every change is purely additive. No rewrites of `DynamicRoutePage`, `RoutePageTemplate`, `LocalityPage`, `TNLocationPage`, `FareClusterPage`. New components render *alongside* existing ones; new schema is appended; no existing markup, prices, fares, or copy changes.

---

## What ships in Phase 1

### 1. Destination Knowledge Pack (Spec §2, §3, §10, §11)

A new hand-curated data file `src/data/destinationKnowledge.ts` covering **18 priority destinations**:

Pondicherry, Tirupati, Bangalore, Sri City, Vellore, Kanchipuram, Mahabalipuram, Madurai, Coimbatore, Trichy, Salem, Chidambaram, Tanjavur, Kumbakonam, Rameswaram, Gummidipoondi, Kavaraipettai, Ponneri.

Per destination, factual fields:

- highway + road condition + weekend/festival traffic pattern
- fuel stops + EV charging + toll plaza names + food/tea stops
- temple timings, dress code, entry tickets (where applicable)
- tourist attractions, suggested trip duration, nearby destinations
- emergency hospitals, police helpline, railway/airport/bus connectivity
- family / senior / child travel tips
- 10 destination-specific FAQs (best season, parking, night driving, alternate routes, etc.)

All factual — no AI generation, no hallucination risk. Pricing untouched (lives in `routeContent.ts`).

### 2. Two new reusable render blocks

- `src/components/destination/DestinationKnowledgeBlock.tsx` — renders the knowledge pack as semantic `<section>`s with H2/H3 hierarchy, comparison tables, quick-fact bullets, and AI-citation-friendly answer paragraphs.
- `src/components/destination/DestinationFAQBlock.tsx` — renders the 10 unique FAQs with inline `FAQPage` JSON-LD.

Wired into `RoutePageTemplate.tsx` (1 line each, conditionally rendered only when the route slug has a knowledge entry — all other routes unchanged).

### 3. Entity @id Graph (Spec §7, §8)

New `src/lib/entityGraph.ts` exporting canonical `@id` URIs:

```text
https://cabschennai.in/#organization
https://cabschennai.in/#localbusiness
https://cabschennai.in/#website
https://cabschennai.in/{path}#webpage
https://cabschennai.in/{path}#breadcrumb
https://cabschennai.in/{path}#service
```

Helpers: `orgRef()`, `localBusinessRef()`, `webPageRef(path)`, `serviceRef(path)`, plus a `buildLinkedGraph()` composer that returns `{ "@context": "schema.org", "@graph": [...] }` with proper `isPartOf` / `mainEntity` / `provider` cross-refs.

Adopted in: `index.html` (Organization+LocalBusiness+WebSite become the canonical anchors), and the **3 new** Phase 1 blocks. Existing per-page schema on the 40 other files is left intact — they'll be migrated opportunistically in later patches, no big-bang refactor.

### 4. Contextual Internal Linking (Spec §12)

Extend `src/data/internalLinksMap.ts` and update `RelatedRoutes.tsx` so anchor text is contextual instead of "Book Now":

- "Book Chennai to Tirupati taxi ₹4,500"
- "Reserve Mahabalipuram day-trip cab"
- "Corporate cab to Sri City"

No new components — drop-in replacement of the anchor string template.

### 5. Indexability + AEO Audit Script (Spec §16, §20)

New `scripts/audit-aeo-readiness.mjs` — runs against built `dist/`:

- title length, description length, H1 presence, canonical self-reference
- JSON-LD parse + required types per page-class (WebPage/Service/FAQPage/Breadcrumb)
- word count, FAQ count, internal-link count, unique-vs-template ratio
- emits `audits/aeo-readiness.csv` with per-URL 0-100 score

Run via existing `bunx tsx` pattern; no CI wiring (manual).

### 6. Speakable + small schema hardening (Spec §8)

- Add `SpeakableSpecification` to the new WebPage nodes (cssSelector targets `h1` + `.destination-quick-facts`).
- Add `ImageObject` `@id` references where hero images exist.
- Verify no duplicate `aggregateRating` regression (we cleaned this in an earlier patch).

---

## What is **explicitly NOT** in Phase 1

Deferred to Phase 2 (separate plan after Phase 1 ships and we see GSC movement):

- Locality page expansion (§4) — 30 Chennai localities
- TN district enrichment (§5) — 38 districts
- Taluk uniqueness pass (§6) — ~150 taluks
- Migrating the remaining 40 page files onto the @id graph
- VideoObject schema (§8) — no videos exist yet
- Hreflang expansion (§16) — single-language site today

Also not in scope (already shipped / already good):

- Performance / Core Web Vitals (§19) — handled in the recent LCP/FCP patch
- Canonical strategy (§14) — already self-canonical on [https://cabschennai.in](https://cabschennai.in)
- Sitemap auto-gen (§15) — already in place with 142 URLs
- AggregateRating / Review consolidation (§8) — already fixed

---

## Files touched (Phase 1)

**New (6):**

- `src/data/destinationKnowledge.ts`
- `src/components/destination/DestinationKnowledgeBlock.tsx`
- `src/components/destination/DestinationFAQBlock.tsx`
- `src/lib/entityGraph.ts`
- `scripts/audit-aeo-readiness.mjs`
- `audits/aeo-readiness.csv` (generated)

**Modified (4):**

- `src/pages/routes/RoutePageTemplate.tsx` — 2 conditional renders
- `src/data/internalLinksMap.ts` — contextual anchor template
- `src/components/routes/RelatedRoutes.tsx` — use new template
- `index.html` — swap Organization/LocalBusiness/WebSite blocks to `@graph` format with `@id`

**Untouched:** all 60+ page files, all existing schema, all pricing data, all booking flow, all admin, all edge functions.

---

## Verification (Spec §20)

After ship:

1. Run `bunx tsx scripts/audit-aeo-readiness.mjs` → review `audits/aeo-readiness.csv`. Target: priority-15 routes score ≥85.
2. Lovable SEO scan (`trigger_scan`) → confirm zero new failing findings.
3. Google Rich Results Test on 3 sample URLs → confirm WebPage + FAQPage + Breadcrumb all parse.
4. GSC URL Inspection on 5 priority routes → request re-indexing.
5. Track GSC CTR + Impressions for the 15 priority routes over 14 days.

---

## Risk register


| Risk                                     | Mitigation                                                                                     |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------- |
| New JSON-LD breaks existing Rich Results | New schema additive; existing per-page schema untouched. Rich Results Test before publish.     |
| Knowledge block adds CLS                 | Components have reserved min-heights, render below the fold.                                   |
| Knowledge pack factual error             | Hand-curated by you-approved sources only; no AI generation. Easy to edit one file to correct. |
| Bundle size bloat                        | Knowledge pack is ~30KB JSON, tree-shaken per-route via dynamic key lookup; no global import.  |


---

## Phase 2 preview (do NOT implement yet)

Once Phase 1 shows GSC improvement (CTR uplift on the 15 priority routes, or impressions on AI Overviews), Phase 2 will:

- Expand `destinationKnowledge.ts` to 30 localities + 38 districts
- Migrate remaining 40 page files onto the `@id` graph
- Add a content-uniqueness scoring pass with admin review queue

Approve this plan and I'll ship Phase 1 in a single pass.