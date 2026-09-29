# Bing "missing meta description + missing H1" — audit findings (no changes)

Measured live on cabschennai.in, 2026-09-29, fetched as Bingbot.

## A. 5-page classification

| URL | HTTP | Canonical | Robots | Title | Meta description in raw HTML | H1 in raw HTML | Status |
|---|---|---|---|---|---|---|---|
| /tamil-nadu/chengalpattu | 200 | self | noindex, follow | Chengalpattu District Cab Service | yes | yes | HISTORICAL / ALREADY FIXED |
| /tamil-nadu/krishnagiri | 200 | self | index, follow | Krishnagiri District Cab Service · 270 km from ₹4,900 | yes | yes | HISTORICAL / ALREADY FIXED |
| /tamil-nadu/namakkal | 200 | self | noindex, follow | Namakkal District Cab Service · 380 km from ₹6,800 | yes | yes | HISTORICAL / ALREADY FIXED |
| /tamil-nadu/namakkal/namakkal-town | 200 | self | noindex, follow | Namakkal Town Taxi, Namakkal District \| Chennai Cab | yes | yes | HISTORICAL / ALREADY FIXED |
| /tamil-nadu/namakkal/kolli-hills | 200 (1.2 KB forwarding page) | /tamil-nadu/namakkal | noindex,follow | copies Namakkal | yes | no | SAFE (retired URL; missing H1 is expected) |

The four full pages each carry about 6.7–6.9k characters of page-specific text before scripts run. Title, description and H1 are in the server HTML, not added by scripts.

## B. Shared implementation family
- **District hubs** (Chengalpattu, Krishnagiri, Namakkal): same district template in `scripts/vite-plugin-prerender.mjs` (the `/tamil-nadu/:district` branch), hydrated by the dynamic Tamil Nadu district page.
- **Taluk page** (Namakkal Town): same file, the `/tamil-nadu/:district/:taluk` branch. The code comment there records the original defect: these pages were never prerendered, so they served the homepage head. That's what Bing most likely crawled.
- **Kolli Hills**: a retired town URL. It's served as a small noindex page that forwards to /tamil-nadu/namakkal, with a canonical pointing there.

## C. Exact root cause
- Bing's finding **doesn't reproduce** on the four full pages today.
- The likely historical cause was that district and taluk URLs were missing from prerendering, so Bing saw the app shell or homepage fallback. That is already fixed.
- Kolli Hills intentionally has no H1: it's a noindex page that forwards to /tamil-nadu/namakkal. It does have a meta description. Bing's "missing H1" there is harmless and would only go away with a real server-side 301.
- Side observation, not a defect: Chengalpattu, Namakkal and Namakkal Town are deliberately **noindex**, following the existing policy on which Tamil Nadu pages are indexed. Bing may keep listing noindex pages in its recommendations; that doesn't need action.

## D. Overlap with the Google Soft 404 investigation
Same district template family as the Soft 404 district pages. The Soft 404 concern was thin content; this Bing finding is outdated missing-head data. The district travel-facts change just built makes these pages richer too, but no extra fix is needed for Bing.

## E. Smallest possible Build scope
None. No current common defect is proven. After the next publish, run "Request re-scan" in Bing Webmaster for Krishnagiri, the only indexable URL of the five. The others are noindex or retired and can be left alone.
