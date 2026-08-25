# Commercial Conflicts

| # | Source | Current value | Canonical value | Action | Verification |
|---|---|---|---|---|---|
| C-1 | `allRoutes.ts` / `routeContent.ts` / prerendered Hosur page | Chennai→Hosur 45 km, 1 hour, sedan ₹1,500 / SUV ₹2,200 | **305 km** (owner-confirmed 2026-08-25) | Distance set to 305 km, duration 5.5 h; fares re-derived from `pricing.ts` at 305 km (sedan ₹5,200 / SUV ₹7,500 / maxi ₹16,100); pinned `CHENNAI_HOSUR: 305` in `PUBLISHED_DISTANCES` | audit-commercial-facts 41/41, snapshot updated |
| C-2 | `supabase/functions/chatbot/index.ts` | Hosur 310 km, sedan 5000-5800 | 305 km, 5,200-5,900 | Corrected | grep verified |
| C-3..C-12 | `llms.txt` route lines | Tirupati 140, Nellore 175, Sri City 90, Mahabalipuram 58, Coimbatore 500, Rameswaram 575, Kodaikanal 525, Ooty 555, Hyderabad 625, Tirunelveli 625 | 135 / 180 / 100 / 60 / 510 / 580 / 465 / 560 / 630 / 620 | Aligned to canonicalFacts | reported drift 10 → 0 |

Immutable owner-confirmed values verified unchanged:
Pondicherry 150 km · ₹3,200 / ₹4,800 / ₹5,500 — MAA→Sri City 90 km · ₹3,000 / ₹4,500 / ₹5,500,
all-inclusive. No other fare or distance was altered.
