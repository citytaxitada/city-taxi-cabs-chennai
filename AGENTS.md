# Project rules

- Static pages using the STATIC_PAGE_META prerender fallback must register a shared hero (src/data/staticPageHeroes.ts) or be listed in audit Check 47 — why: a prerender intro that differs from the React intro causes a late, larger LCP.
- Sullurupeta → Chennai Central / Chennai Airport facts live only in src/data/sullurupetaFacts.ts; pages, prerender, pins and pinnedFare read from it — why: owner-confirmed fixed fares must never drift between surfaces.
- /fare-from-chennai-to-{x} pages take sedan/SUV fares and distance from allRoutes.ts via fareDestinations.ts, and React + prerender share fareClusterMeta — why: fare pages and route pages must never publish competing prices.
- Generic route FAQ fare answers are rewritten from allRoutes.ts at module load in routeContent.ts — why: hand-typed FAQ fares drifted from the route page.
- Chennai ↔ Bengaluru fares, distance, time and route options live only in src/data/bangaloreFacts.ts; canonical pins, booking/quotation, route registry, fare page, route page and prerender read from it — why: owner-confirmed fixed fares must never drift between surfaces.
- A page's React title/description must be byte-identical to its prerender entry (STATIC_PAGE_META, locality and route formulas in vite-plugin-prerender.mjs) — why: raw HTML and the hydrated page published competing titles and, in places, competing fares.
- Area-page Bangalore routes must state the canonical 330 km / ₹6,500 from bangaloreFacts.ts, never area-specific Bangalore distances or fares — why: locality cards published competing Bangalore prices.
- Chennai Airport (MAA) ↔ Sri City travel time, route and traffic qualification live only in src/data/sriCityAirportFacts.ts — why: forward, reverse, prerender and AI-readable answers must not publish competing durations.
- Enquiries (callback, quote request, route enquiry, contact form) are saved as rows in public.leads via the create_public_lead RPC and src/lib/leads.ts, never as ₹0 bookings; alerts go through send-lead-notification and record per-channel status — why: leads and confirmed bookings must not mix, and an alert failure must never lose an enquiry.
