# Final 60/60 Commercial + AEO + GEO + SEO + Schema + Prerender + Booking Audit (Audit Only)

No changes to code, data, content, database, metadata, prerender, booking logic or config. Output is a report only.

## Scope
Exactly the 60 URLs in the brief, plus every connected relationship: reverse routes, hubs/spokes, service-location links, fare pages, booking pins and quotation inclusions that use these facts.

## Evidence sources (all read-only)
1. **Canonical authority**: canonicalFacts, bangaloreFacts, sullurupetaFacts, Pondicherry/Sri City/Nellore/Tirupati fact files, allRoutes, fareDestinations, locality airport facts, regionalAuthority.
2. **Current build output**: the existing `dist/` from the last successful build (raw HTML per URL: title, meta, H1, first answer, FAQs, JSON-LD, canonical, links).
3. **Live production**: fetch each of the 60 URLs from https://cabschennai.in and diff against `dist/` (detects unpublished changes).
4. **Rendered page**: headless browser on the preview for visible hero/first answer, fare tables, CTAs, and hydration parity with raw HTML.
5. **Booking/quotation**: call the pinned-fare resolver and pricing engine in a throwaway script under /tmp for each route and its reverse; compare with advertised fares and inclusions.
6. **AI data surfaces**: llms.txt and MCP tool outputs (via the existing read-only loader).
7. **Search data**: latest 90-day GSC for the 60 URLs if accessible; AI citation marked "not observed" where no live observation exists (no speculation).

## Checks per URL (brief sections 3–17)
Commercial truth, distance/duration/route, AEO direct answer + FAQ parity, GEO entity type (office vs service area vs corridor; Gummidipoondi never LocalBusiness; Kerala drop-off only; Sri City client caveat), SEO (title ≤60, desc ≤160, single H1, self canonical, internal links), schema (Offer prices, FAQPage parity, duplicate IDs, LocalBusiness misuse), prerender parity, booking, quotation, relationship graph, sitewide stale-value scan (Bangalore banned values, old Sullurupeta/Pondicherry/Nellore figures, etc.), broken CTAs/links.

## Verification gates
Run read-only: vitest suite, typecheck, `audit-p0-truth-sync`, `audit-commercial-facts`, `validate-prerender` against existing `dist/`. **Production build is not run** (standing rule: audit-only prohibits builds); the last build result is reported with its timestamp, and the gate is marked accordingly.

## Known open items to carry in
- Unpinned route "from" fares vs engine quotes (marketing vs booking drift).
- Innova/Crysta and Tempo values engine-derived on fare pages.
- Tempo ₹25/km vs ₹24/km wording.
These will be marked FAIL if a confirmed contradiction, or CONDITIONAL only if purely awaiting owner confirmation with no published conflict.

## Deliverable
Report in chat following the brief's Parts A–N: executive summary, full 60-row matrix (no blank cells, one status each: PASS/CONDITIONAL/FAIL/N/A), findings per category with authority source and severity, weighted scorecard, verification results, and the final decision ("60/60 PASS — READY" or "NOT COMPLETE — blockers listed"), plus smallest suggested fix batches. Methodology kept reusable for future batches.
