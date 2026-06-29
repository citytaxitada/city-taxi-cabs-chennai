## Goal

Lift CTR on the 10 clusters you listed from ~0% toward 3-8% (realistic for positions 6-15) by:

1. Rewriting titles/descriptions to match the **exact queries** users type.
2. Weaving those queries naturally into visible body copy + FAQs so Google ranks the page for them and shows rich snippets.

I parsed your GSC export (last 90 days, 1000 queries). Two distinct problems show up:


| Pattern                             | Clusters                                                                          | Problem                                                                   | Fix focus                                 |
| ----------------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ----------------------------------------- |
| **High rank, low CTR** (pos 6-10)   | Sri City, Sullurupeta, Mahabalipuram (distance queries), Airport distance queries | Snippet doesn't match query intent (distance, fare, "to chennai airport") | Title/desc rewrite + distance/fare tables |
| **Low rank, no clicks** (pos 30-50) | Pondicherry, Tirupati, Kanchipuram, Airport branded                               | Page exists but Google ranks it page 3-5                                  | Body expansion + internal links + FAQ     |


## Top zero-CTR queries I'll target (by cluster)

- **Sri City** (681 impr / 1 click): `chennai to sri city distance`, `sri city to chennai`, `sri city cab service`, `krea university nearest airport`, `chennai airport to sri city tada distance`, `tada railway station to sri city`
- **Pondicherry** (1,259 impr / 0 clicks): `chennai to pondicherry cab/taxi/cab fare/one way drop taxi/taxi price`, `taxi from chennai to puducherry`, `perungudi/thiruvanmiyur to pondicherry distance`
- **Tirupati** (564 impr / 0 clicks): `chennai to tirupati taxi/cab/cab fare/cab booking`, `cab from chennai to tirupati`, `chennai airport to tirupati taxi fare`
- **Airport** (1,536 impr / 0 clicks): `velachery/porur/chromepet/pallikaranai/thiruvanmiyur/sholinganallur to chennai airport distance`, `chennai airport taxi fare`, `city airport taxis`
- **Mahabalipuram** (243 impr): `perungudi/medavakkam/mylapore/besant nagar/adyar to mahabalipuram distance`, `chennai airport to mahabalipuram taxi/distance`
- **Gummidipoondi** (100 impr): `gummidipoondi ↔ sri city distance`, `anna nagar to gummidipoondi`
- **Sullurupeta** (29 impr): `sullurupeta to chennai airport distance`, `sricity to sullurupeta distance`
- **Nellore** (15 impr): `chennai to nellore distance by car`
- **Kanchipuram** (117 impr): `chennai to kanchipuram cabs/taxi/car rental/car package`, `chennai airport to kanchipuram`, `kanchipuram to sricity distance`
- **Tada** — folded into Sri City (covered above)

## What I'll change

### Patch A — Metadata rewrites (low risk, fast)

Rewrite `<title>` (≤60c) and `<meta description>` (≤160c) on the 10 cluster URLs in both `src/config/seoConfig.ts` AND `scripts/vite-plugin-prerender.mjs` STATIC_PAGE_META (so the prerendered HTML and Helmet both ship matching tags). Each rewrite leads with the highest-impression query for that page + a fare anchor + WhatsApp/24x7 hook.

Example (Sri City):

- Before: `Chennai to Sri City Taxi ₹14/km | 24/7 Cab · Krea, Tada`
- After: `Chennai to Sri City Taxi ₹3,000 | 90 km · Tada, Krea 24/7`
- Desc: `Chennai to Sri City distance 90 km / 2 hrs. Sedan ₹3,000 one-way · SUV ₹4,500. Tada railway, Krea Univ, airport pickup. WhatsApp 84282 97982.`

### Patch B — Query-aligned content blocks (the actual ranking lever)

Per page, add one new visible section (~200-300 words) that answers the exact zero-click queries, plus 4-6 FAQs. Built as a small reusable component so layout stays consistent and we don't touch business logic:

- `src/components/seo/QueryIntentBlock.tsx` — accepts `{ heading, distanceRows[], fareRows[], paragraphs[] }`. Renders a distance table, fare table, and 2-3 short paragraphs naturally containing the target queries.
- `src/components/seo/QueryFAQBlock.tsx` — renders 4-6 FAQ accordions + emits `FAQPage` JSON-LD (project already uses FAQPage elsewhere; it still feeds AI Overviews even after rich-result deprecation).

Wire these into:

- `src/pages/SriCity.tsx` (distances from Chennai/airport/Tada/Krea; fare matrix)
- `src/pages/Sullurupeta.tsx` (distances to Chennai airport, Sri City)
- `src/pages/AirportTransfers.tsx` (distance matrix: Velachery, Porur, Chromepet, Pallikaranai, Thiruvanmiyur, Sholinganallur, OMR, T.Nagar → MAA, with fare + drive time)
- `src/pages/ChennaiToTirupatiCab.tsx` (fare/distance/booking FAQ)
- `src/pages/ChennaiToPondicherryTaxi.tsx`, `PondicherryToChennaiTaxi.tsx`, `ChennaiToPondicherryOneWay.tsx`, `ChennaiAirportToPondicherryTaxi.tsx` (one shared block configured per page)
- `src/pages/LocalityPage.tsx` or new Mahabalipuram landing — distance micro-blocks from Perungudi/Medavakkam/Mylapore/Besant Nagar/Adyar → Mahabalipuram (extend existing `LocalityAirportDistance.tsx` pattern)
- Kanchipuram: new `src/pages/ChennaiToKanchipuramTaxi.tsx` landing (currently only generic district hub exists; that's why it ranks pos 46+)
- Gummidipoondi & Nellore: add micro-sections to existing `/tamil-nadu/thiruvallur` and Sri City pages (Gummidipoondi↔Sri City), and a new `/chennai-to-nellore-taxi` mini-landing

### Patch C — Internal links to lift ranking

The Pondicherry/Tirupati/Kanchipuram pages sit at position 30-50 mainly due to weak internal link equity. Extend `src/data/internalLinksMap.ts` so:

- Home, `/routes`, `/tariff`, `/airport-transfers` link to each cluster's primary URL with the **money keyword** as anchor text (e.g. "Chennai to Pondicherry taxi from ₹3,000").
- Each cluster page cross-links to siblings (Sri City ↔ Sullurupeta ↔ Tada; Pondicherry pages cross-link via existing `RelatedFareLinks.tsx`).

### Patch D — Prerender + sitemap touch

- Run sitemap script to bump `lastmod` to today on the 10 cluster URLs → triggers Google recrawl.
- For the new Kanchipuram + Nellore landings: register routes in `src/App.tsx`, add to `scripts/generate-sitemaps.mjs`, and `scripts/vite-plugin-prerender.mjs`.

## What stays untouched (per "do not affect the project")

- No URL changes to existing live pages
- No layout/theme/component restructure
- No schema removed; only FAQPage added for new FAQ blocks
- No edits to `src/integrations/supabase/client.ts`, `.env`, `supabase/config.toml`, pricing engine, booking flow
- No changes to the indexable-districts allowlist (Kanchipuram already allowlisted; new landing is an override route)

## Files touched (summary)

- **Edit**: `src/config/seoConfig.ts`, `scripts/vite-plugin-prerender.mjs`, `src/data/internalLinksMap.ts`, `src/App.tsx`, `scripts/generate-sitemaps.mjs`, 8 existing page files
- **New**: `src/components/seo/QueryIntentBlock.tsx`, `src/components/seo/QueryFAQBlock.tsx`, `src/data/clusterQueryIntent.ts` (single config file holding all distance/fare/FAQ data per cluster — easy to edit later), `src/pages/ChennaiToKanchipuramTaxi.tsx`, `src/pages/ChennaiToNelloreTaxi.tsx`, `src/pages/MahabalipuramTaxi.tsx`

## Expected impact (28-day window after recrawl)

- Sri City / Sullurupeta / Airport distance queries (pos 6-10): CTR 0% → 4-7% → ~+40-80 clicks/mo
- Pondicherry / Tirupati / Kanchipuram (pos 30-50): rank lift to pos 12-20 → first impressions of clicks → ~+30-60 clicks/mo
- Combined: realistic +70-140 clicks/mo on top of current ~3.3/day baseline

## Ship order

1. Patch A (metadata) + Patch C (links) + Patch D (sitemap) — single deploy, immediate recrawl signal
2. Patch B (content blocks + new landings) — second deploy 24-48h later

Once you approve, I'll execute end-to-end in build mode and hand back the URL list to re-submit in GSC.