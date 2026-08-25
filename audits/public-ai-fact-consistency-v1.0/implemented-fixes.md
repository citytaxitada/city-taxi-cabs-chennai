# Implemented Fixes

1. `src/data/allRoutes.ts` — Hosur 45 km/1 h → **305 km / 5.5 h**; fares re-derived
   from `src/lib/pricing.ts` (sedan ₹5,200-5,900, SUV ₹7,500-8,400, maxi ₹16,100-18,000).
2. `src/data/canonicalFacts.ts` — added `PUBLISHED_DISTANCES.CHENNAI_HOSUR = 305`
   (owner-confirmed) so the distance is `PUBLISHED_ROUTE_DISTANCE`.
3. `src/data/routeContent.ts` — Hosur narrative, highlight and FAQ figures corrected.
4. `supabase/functions/chatbot/index.ts` — Hosur knowledge line corrected to 305 km.
5. `public/llms.txt` — 10 route distances aligned to canonical facts.
6. Kerala over-claim wording repaired in `index.html`, `Hero.tsx`, `FAQ.tsx`,
   `FAQPage.tsx`, `Services.tsx`, `ServicesPage.tsx`, `About.tsx`, `Contact.tsx`,
   `OutstationTaxiChennai.tsx`, `TempoTravellerChennai.tsx`, `serviceNetworkContent.ts`.
7. JSON-LD `areaServed` Kerala → Puducherry in `Index.tsx`, `OutstationTaxiChennai.tsx`,
   `DropTaxiChennai.tsx`.
8. `SEOHead.snapshot.test.tsx.snap` — regenerated for the corrected Hosur fare.

Not touched (already correct): sitemaps, robots.txt, MCP tools and transport, booking
flow, pricing engine, Sri City authority/branch data, core/corridor classification.
