## Goal

1. Fix mismatched pricing in the Pondicherry blog TL;DR and align it sitewide (canonical: ₹3,000+ sedan, 150 km via ECR, ~3.5 h — sourced from `ChennaiToPondicherryTaxi.tsx` line 67).
2. Massively expand the Pondicherry blog with tourist blocks, distances from Pondy city, luxury hotels, beaches, honeymoon spots, etc.
3. Enrich every other existing blog post with stronger destination detail + "City Cabs takes you there safely" voice.
4. Add a brand-new long-form post: **"How to Reach Chennai to Sri City — Distance, Transport & KREA University Travel Guide"**.
5. Strengthen AEO/GEO/AI-search schema on every blog post.

---

## Phase 1 — Fix pricing & expand Pondicherry blog (`best-time-to-visit-pondicherry-from-chennai`)

Edit `src/data/blogPosts.ts` only.

**TL;DR rewrite** (the user's screenshot block):
- `Cab fare from Chennai (150 km via ECR, ~3.5h): Sedan ₹3,000+ · SUV ₹4,500 · Tempo ₹11,600` (replaces `₹2,500 one-way sedan year-round` and the wrong `165 km, 3h`).
- Keep best-months / avoid / cheapest-hotels / peak-event lines but tighten copy.

**Add new H2 sections to the post** (each with body + bullet list, contributing ~1,500 fresh words):
1. **Top Tourist Blocks in Pondicherry — with distance from Pondy bus stand** (White Town 0.5 km · Promenade 0.8 km · Sri Aurobindo Ashram 1 km · Auroville 12 km · Paradise Beach via Chunnambar 8 km · Serenity Beach 8 km · Rock Beach 1 km · Botanical Garden 2 km · Bharathi Park 0.6 km · Manakula Vinayagar Temple 0.9 km · Pichavaram backwaters 50 km · Chidambaram Temple 60 km · Mahabalipuram detour 95 km).
2. **Luxury Hotels & Boutique Cottages** (Le Pondy, Palais de Mahe, La Villa, Maison Perumal–CGH, Promenade Hotel, Dune Eco Beach Village, Windflower Resort, Anandha Inn, Villa Shanti) with star tier, signature feature and price band.
3. **Best Beaches & Swimming Pool Resorts** (which beaches are swimmable, lifeguard flag rules, top resorts with pools open to day-guests).
4. **Honeymoon & Couples' Places** (Auroville Matrimandir viewing, Paradise Beach sunset boat, French Quarter heritage walks, Le Dupleix candlelight dining, Dune private villas).
5. **"How City Cabs gets you there safely"** — ECR vs NH-32, driver bata, FASTag, 24/7 dispatch, female-traveller safe-drop protocol, child seats on request. Reinforces brand promise.
6. Append 4 new FAQs (luxury hotels, best swimming beach, honeymoon itinerary, child-safe cab options).

---

## Phase 2 — Align pricing & enrich the other 4 existing posts

In `src/data/blogPosts.ts`:
- **`top-10-tourist-destinations-near-chennai`** — update Pondicherry section/FAQs from `₹2,500–₹2,800` → `₹3,000+` and `165 km / 3h` → `150 km via ECR / 3.5h`. Also nudge other route prices to match canonical tariff where I find drift (Tirupati, Mahabalipuram, Yelagiri) — read `routeContent.ts`/`allRoutes.ts` first to source the correct numbers, then patch only the drifted figures (no invented prices).
- Across **all 5 posts**: add a short trailing line per major section in the brand voice — "City Cabs Chennai will take you there safely and on time, so the memories — not the logistics — stay with you." Vary phrasing so it doesn't feel templated.
- Bump `dateModified` on every edited post to today.

---

## Phase 3 — New blog post: Sri City / KREA travel guide

Add a 6th entry to `blogPosts` array.

- **slug**: `chennai-to-sri-city-cab-guide-krea-university`
- **title (<60)**: `Chennai to Sri City Cab Guide ₹2,800 | KREA Transfers`
- **description (<160)**: `How to reach Sri City from Chennai — distance, transport options, KREA University student & parent transfers, MGR Central & airport pickups.`
- **category**: `Routes & Transfers`
- **keywords**: chennai to sri city cab, krea university transport, sri city taxi, mgr central to sri city, chennai airport to sri city, krea student safety
- **Sections**:
  1. *Sri City at a glance* — 55 km north of Chennai on NH-16, SEZ + KREA campus.
  2. *Distance & transport options* — train (Sullurupeta station), APSRTC bus, private cab, ride-share gaps. Why cab wins (fixed price, no hidden charges, door-to-door).
  3. *Fixed-fare cab pricing from City Cabs* — Sri City Local, Chennai Airport (MAA) ↔ Sri City ₹2,800+, MGR Central Railway Station ↔ Sri City, T Nagar / Anna Nagar / OMR pickups. Toll/permit pass-through, no surge.
  4. *KREA University student travel — full section* — semester-start arrivals, MGR Central pickups for inter-state students, parent-visit shuttles, exam-week back-to-home runs, 24/7 dispatch.
  5. *Female-student safety protocol* — verified background-checked drivers, GPS live-share, female-passenger safe-drop confirmation call, escort-on-request, parent invoice copy, 11 years operating this route since IFMR opened at Sri City in 2015 (later renamed KREA University).
  6. *Major Chennai pickup points covered* — MAA Airport T1/T4, MGR Chennai Central, Egmore, Koyambedu CMBT, OMR tech corridor, Anna Nagar, Velachery.
  7. *Booking checklist for parents abroad* — GST invoice, advance booking window, WhatsApp confirmation, payment options (UPI, card, international).
  8. *"How City Cabs takes you there safely"* — service promise close.
- **6–8 FAQs** covering: distance/time, cheapest mode, train vs cab, KREA student discounts, late-night airport pickups, female-safety, GST invoice, advance booking.
- **relatedRoutes**: `/sri-city`, `/sri-city-corporate-cab`, `/sullurupeta`, `/airport-transfers`, `/chennai-to-tirupati-cab`.

---

## Phase 4 — AEO/GEO/AI-search schema enhancements

Edit `src/pages/BlogArticle.tsx` `buildSchemaGraph()`:

1. **`Article` → `TravelGuide` `@type` where category is `Destinations` or `Routes & Transfers`** (better AI-search categorisation; falls back to Article).
2. Add **`about: [{ "@type": "Place", name, geo }]`** array on the Article node — populated from a new optional `places?: { name: string; lat: number; lng: number }[]` field on `BlogPost` (Pondicherry, Sri City, KREA, etc.). Reuses existing geo coords where present in `seoConfig.ts` / locality data; otherwise hard-coded city-centre coords with comment.
3. Add **`mentions`** array for destinations referenced (Auroville, Paradise Beach, MGR Chennai Central, etc.) as `TouristAttraction` / `TrainStation` `Place` nodes — boosts AI entity graph linking.
4. Add **`HowTo` schema** for the Sri City post (steps mirror sections 2–3) — Google rich result eligible.
5. Add **`audience: { "@type": "Audience", audienceType: "Students" / "Travelers" / "Families" }`** per post.
6. Add **`spatialCoverage` + `contentLocation`** on `WebPage` for geo-AI grounding.
7. Extend `speakable.cssSelector` to include `.section-summary` so AI voice assistants read the brand-promise sentences.

All additions are JSON-LD only — no UI/CSS changes. Validate via `node -e` JSON.parse smoke test on the rendered schema for each post.

---

## Files touched

- `src/data/blogPosts.ts` (edit 4 posts, add 1 post, add optional `places` + `audience` fields to the interface)
- `src/pages/BlogArticle.tsx` (`buildSchemaGraph` enrichment only — no markup change)

## Files NOT touched

- `index.html` (sitewide schemas already shipped last loop)
- `ChennaiToPondicherryTaxi.tsx` / route pages — they are the canonical source of pricing; blog aligns to them, not vice-versa
- `SriCity.tsx` / `SriCityCorporateCab.tsx` — only the new blog post complements them
- `public/sitemap-pages.xml` will auto-include the new blog slug via the existing `blogPosts.ts` source in `scripts/generate-sitemaps.mjs` (verify after edit; if not auto-wired, add the one new entry and rerun `refresh-sitemap-index.mjs`)

## Validation

1. `node -e` parse the rendered JSON-LD for every blog slug (catch HowTo/TravelGuide typos).
2. `rg -n "2,500|₹2500|165 km" src/data/blogPosts.ts` — must return zero hits when done.
3. `node scripts/validate-sitemap.mjs` after sitemap refresh.
4. Word-count check on the new Sri City post: must clear 1,500 words.

## Risk

Low. Content-only + JSON-LD additive. No component/CSS/routing changes. Rollback = revert two files.
