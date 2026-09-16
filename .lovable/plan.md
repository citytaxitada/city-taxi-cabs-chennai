# Tirupati / Tirumala Authority Upgrade — verified pilgrim facts on existing pages

Goal: make the Chennai–Tirupati pages the most useful, most trustworthy answer for pilgrim travel questions, using facts sourced from the official Tirumala Tirupati Devasthanams (TTD) websites, each carrying a "verified on" date and a link back to the original source.

No new URLs. No live scraping. No fare or booking changes.

## What gets added

**1. A verified TTD fact layer (new data file)**

One file holds every pilgrim fact, each with the exact official page it came from and the date it was checked:

- **Darshan types** — Sarva Darshan (free, Vaikuntam Queue Complex), Slotted Sarva Darshan tokens, Special Entry Darshan ₹300, Divya Darshan (walk-up via Alipiri/Srivari Mettu footpath), Senior citizen / differently-abled / infant-parents quotas, VIP Break Darshan and Srivani Trust — with who each is for, cost, and how it is obtained.
- **Token issuing** — where SSD and Divya Darshan tokens are issued (Tirupati counters, Vishnu Nivasam, Srinivasam, Bhudevi complex, Alipiri footpath counters), typical issue timings and the first-come rule.
- **Booking options** — official TTD online booking portal, release windows (advance quota vs same-day/current booking), what a pilgrim needs (Aadhaar, photo, mobile OTP), and the warning that TTD is the only legitimate seller.
- **Temple day schedule** — Suprabhatam, Thomala Seva, Archana, Darshanam windows, Ekanta Seva, as published by TTD.
- **On-hill logistics** — Alipiri ghat road (up) / 2nd ghat (down), luggage and footwear counters, free Annaprasadam, laddu counters, Alipiri toll gate and vehicle entry checks, hill road night restrictions.
- **Nearby temples** — Padmavathi Ammavaru (Tiruchanur), Sri Kalahasti, Kanipakam, Govindaraja Swamy, Kapila Theertham, ISKCON, Narayanavanam — with distance from Tirupati.
- **Places on the hill** — Papavinasanam, Akasa Ganga, Silathoranam, Srivari Padalu, TTD museums and Sri Venkateswara Dhyana Vanam.

Every entry is stored with `source`, `sourceUrl`, `verifiedOn`. Nothing is written that the source does not state. Where TTD and the guide site disagree, TTD wins and the guide site is not cited for that fact.

**2. What appears on the pages**

Added to the Chennai → Tirupati route page (and the matching pre-built text Google reads):

- A **darshan options table** — type, who it is for, cost, how to get it, where the token is issued.
- A **token timings and counters** section.
- A **booking options** section pointing to the official TTD portal only, with a scam warning.
- A **directions and map** section — Chennai → Tirupati road route, Alipiri ghat up / 2nd ghat down, where our cab can and cannot go, drop point, plus an embedded map.
- A **temple day schedule** block.
- **Nearby temples** and **places on the hill** lists, each usable as an add-on trip.
- Rewritten and expanded pilgrim Q&A drawn from the verified facts.
- A **sources and disclaimer** block at the foot of the pilgrim content: "Darshan, token and seva information is reproduced from the official TTD websites, last verified <date>. TTD may change timings, quotas and prices without notice — always confirm on tirumala.org / ttdevasthanams.ap.gov.in before travel. City Cabs Chennai provides transport only and does not sell darshan or seva tickets."

**3. Trust signals for ranking**

- Each fact block shows its own "Verified on <date> · Source: TTD" line.
- Outbound links to the official TTD pages (normal followed links — citing an authority is a positive signal).
- Structured data for the added Q&A and the trip steps, matching the visible text exactly.
- The Tirupati fare page and the airport/outstation pages that mention Tirupati link into the new sections, so the pilgrim content is reachable from every Tirupati entry point.

## Sources cited

Primary: `tirumala.org`, `ttdevasthanams.ap.gov.in` (official TTD).
Secondary, for places-to-visit context only: `tirupatitirumalainfo.com` (labelled as an independent guide, never as an authority on prices or timings).

## Guard against drift

A new blocking check fails the build if:

- any darshan price, token timing or seva fact appears in page copy without a matching entry in the verified fact file,
- a fact's `verifiedOn` date is older than 180 days (flag for re-check),
- the disclaimer or source link is missing from a page carrying TTD facts,
- visible text and the pre-built Google text disagree on any TTD fact.

## Technical notes

- New `src/data/ttdKnowledge.ts` (typed fact records with source + verifiedOn), consumed by a new `src/components/destination/TirupatiPilgrimBlock.tsx`.
- Mounted on `src/pages/ChennaiToTirupatiCab.tsx` via `RoutePageTemplate`; `src/data/destinationKnowledge.ts#tirupati` corrected where it conflicts with TTD (e.g. booking URL, SED release window).
- `scripts/vite-plugin-prerender.mjs` Tirupati block extended for parity.
- New `scripts/audit-ttd-facts.mjs`, registered in `scripts/audit-all.mjs`.
- Untouched: pricing logic, fares, booking flow, payments, analytics, auth, database, MCP transport, URLs, slugs, canonicals, robots, hreflang, sitemap structure.
