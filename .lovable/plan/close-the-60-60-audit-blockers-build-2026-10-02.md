# Close the 60/60 Audit Blockers (Build)

Fix only the confirmed blockers, then run the full verification gate. No new URL batch, no redesign.

## 1. Bangalore truth everywhere

Confirmed facts: 330 km, about 6 hours; Sedan ₹6,500, SUV ₹9,500, Innova Crysta ₹11,640, Tempo Traveller ₹21,500; one-way, all-inclusive on the standard route.

- **Popular Routes card**: change Bangalore from "350 km" to 330 km in the shared card list, so every page that shows it is fixed. Then check every page that uses it.
- **Area pages** (Porur, Guindy, Nungambakkam, Royapuram, Kolathur, Perungudi): replace the area-specific Bangalore figures (345/355/360/340 km, ₹6,600/₹6,800/₹7,000, the "₹6,500–7,500, toll extra" answer) with the confirmed facts. Where possible these read from the single Bangalore fact source, so they can't drift. No new area-specific prices.
- Re-scan the whole project and generated pages for any banned value (350 km for Bangalore, ₹4,900, ₹8,600, ₹4,200 as a Bangalore fare, any other competing Bangalore fare).

## 2. Title and description length

- Shorten titles to 60 characters or fewer on: /, /tariff, /gummidipoondi, /night-taxi-chennai.
- Shorten descriptions to 160 characters or fewer on: /one-way-cab-chennai, /chennai-airport-to-pondicherry-taxi, /gummidipoondi, /sri-city-corporate-cab, /sri-city-employee-transport.
- Keep the main search intent and the confirmed prices. Edit both the in-app page tags and the pre-generated page tags so they match, and update the social sharing title/description to match.

## 3. Values that must stay as they are

- ₹3,200 Sullurupeta → Tirupati
- ₹4,200 Airport → Tirumala
- 350 km Tirupati darshan package limit
- Missing FAQ data on 21 pages is not treated as a failure.
- Gummidipoondi stays a service area with stationed fleet, never shown as a walk-in branch or local business.

## 4. Verification gate (all must pass)

- Automated tests, plus new checks for the Popular Routes 330 km and the six area pages.
- Fare-truth audit and commercial-facts audit.
- Type check.
- Fresh production build.
- Check of the pre-generated pages.
- Booking and quotation checks for Bangalore in both directions, for Sedan, SUV, Crysta and Tempo: fixed fare wins over per-km, 330 km, all-inclusive. Same check for the other pinned routes among the 60 (Pondicherry, Sri City, Tirupati, Nellore, Sullurupeta, Gummidipoondi).
- For each changed page, compare the pre-generated page with what the browser shows: H1, first answer, fares, schema prices, one H1, canonical link, index/follow.
- Re-run the 60-URL check against the new build. It can't run against the live site until you publish.  
  
## 4A. Final AEO / GEO / SEO / AI verification
  For all 60 URLs in the rebuilt output:
  AEO:
  - H1 matches search intent.
  - First meaningful content gives the direct answer.
  - Published fare, distance, duration and inclusions agree with canonical facts.
  - FAQ answers do not contradict the first answer.
  - Booking CTA follows the answer naturally.
  GEO:
  - Physical office, service area, stationed fleet and destination remain distinct.
  - No false LocalBusiness/branch claims.
  - No unsupported local, corporate, customer or contract claims.
  - areaServed and location relationships remain accurate.
  SEO:
  - Title matches page intent and confirmed commercial facts.
  - Meta description matches visible content.
  - Canonical is correct.
  - One meaningful H1.
  - OG title/description agree with SEO metadata.
  - No stale commercial values in title/meta/schema.
  AI Search / Citation readiness:
  - First-party commercial facts are explicit and unambiguous.
  - Raw/pre-generated HTML exposes the direct answer.
  - Schema reinforces the same facts.
  - llms.txt/relevant AI-readable sources agree.
  - No competing prices or distances exist within the page or connected commercial sources.
  - Where live AI citation testing is unavailable in Build mode, mark it "Not observed" rather than assuming PASS or FAIL.
  Do not modify content merely to manufacture an AI citation.

## 5. Report

- Final 60-row status list.
- What changed (file and old → new value).
- Gate results.
- Final call: "60/60 PASS — ready" or the exact list of remaining blockers. Live status is pending until you publish.

## Technical details

- Popular Routes card: `src/components/PopularRoutes.tsx`. Area pages: `src/data/chennaiLocalities.ts`, taking values from `src/data/bangaloreFacts.ts`.
- Titles and descriptions: page SEO props plus the matching entries in `scripts/vite-plugin-prerender.mjs` / `seoConfig.ts`.
- Add tests to `src/lib/__tests__/bangaloreFacts.test.ts`.
- If the area pages start reading from the Bangalore source, update the Bangalore rule in AGENTS.md to cover them.  
  
“Same check for the other pinned routes among the 60 (Pondicherry, Sri City, Tirupati, Nellore, Sullurupeta, Gummidipoondi).”
  tell Lovable to verify **only the exact canonical route IDs/facts already registered for those corridors**, including their specific all-inclusive/reverse rules. It should **not generalize one route's pricing behavior to another**.
  Your sequence should be:
  **Switch to Build → send this prompt → Build → full verification gate → 60-row report.**