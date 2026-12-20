# Availability wording alignment: remove every "24/7" contradiction

## Goal

Every surface states the same four facts, and nothing else changes (no fares, distances, travel times, URLs, schema types or layouts).

1. Trips run 24/7 on advance booking.
2. Immediate / app-style dispatch is not offered.
3. Human desk and phone: 05:00–22:00 IST daily.
4. 22:01–04:59 IST: online, WhatsApp and AI assistant booking only.

## What the scan found (confirmed this turn)

- 234 lines in 78 files mention "24/7" with no advance-booking qualifier on the same line. Many are safe (approved title hook, or the qualifier sits on the next line); each is reviewed, not blindly replaced.
- Already correct and left untouched: homepage metadata and opening hours 05:00–22:00 in `index.html`, the assistant instructions in `supabase/functions/chatbot/index.ts`, the MCP availability and airport policy tools, `businessFacts.ts`.
- The "on demand" wording for 18+1 / 21+1 / 24+1 Tempo Travellers and the roof carrier means "on request", is owner-confirmed, and stays.

## Phase 1 — Real contradictions (highest risk, 9 files)

| File | Now | Becomes |
| --- | --- | --- |
| `src/pages/BestPractices.tsx` L268 | "24/7 Helpline" | Phone 05:00–22:00 IST; online and WhatsApp booking 24/7 |
| `src/data/blogPosts.ts` L235 | "Call our 24/7 helpline" | Call the desk 05:00–22:00 IST or WhatsApp any time |
| `src/data/blogPosts.ts` L314 | "Driver is positioned 15 minutes before landing" | Pre-booked airport trips are serviced 24/7, subject to booking confirmation; pickup follows the current West MLCP instructions |
| `src/pages/Sullurupeta.tsx` L457 | "needs an immediate cab" | "needs a cab", followed by the existing pre-booked sentence |
| `src/pages/CorporateCabChennai.tsx` L80 (spoken intro) | "24/7 availability" | "24/7 service on advance booking" |
| `src/pages/ServicesPage.tsx`, `src/pages/TNLocationsIndex.tsx` (spoken intro) | "24/7 availability" | same phrase |
| `src/components/HomepageQuickCallback.tsx` L70, `src/components/routes/QuickEnquiryForm.tsx` L106, `src/pages/Contact.tsx` L599, `src/pages/FareClusterPage.tsx` L350, `src/config/seoConfig.ts` L69 | call back "within 5 minutes" at any hour | "within 5 minutes during desk hours (05:00–22:00 IST); overnight requests are answered from 05:00" |
| `src/pages/ChennaiToPondicherryOneWay.tsx` L100, `src/data/blogPosts.ts` L786 | driver details "within 2 / 5 minutes" | "after the booking is confirmed" |

The callback wording above is my default. If your team really does call back within 5 minutes overnight, tell me and that row is dropped.

## Phase 2 — Locality, district and destination answers (data files)

Add the advance-booking qualifier to FAQ answers and descriptions that say "operates 24/7" / "serves … 24/7":

- `src/data/chennaiLocalities.ts` (24 lines)
- `src/data/destinationKnowledge.ts` (6), `src/data/districtKnowledge.ts` (2), `src/data/serviceNetworkContent.ts` (2), `src/data/clusterQueryIntent.ts` (2), `src/data/fareDestinations.ts` (2), `src/data/cancellationPolicy.ts` (2)
- one line each: `homepageFaqFacts.ts`, `internalLinksMap.ts`, `localityAirportFacts.ts`, `pondyAiStacks.ts`, `reverseRouteContent.ts`, `routeContent.ts`, `sriCityHubPages.ts`

Wording pattern: "Yes, City Cabs serves <place> 24/7 on advance booking …". Sentence length stays close to the original so page word counts do not drop.

## Phase 3 — Page copy and metadata (React and prebuilt HTML together)

- Pages: `HotelComparison.tsx` (9), `ChennaiToPondicherryTaxi.tsx` (6), `Contact.tsx` (6), `ServicesPage.tsx` (6), `BookReliableCab.tsx` (5), `About.tsx`, `ChennaiToTirupatiCab.tsx`, `Locations.tsx`, `NightTaxiChennai.tsx` (3 each), and the one- or two-line pages listed by the scan (Tariff, FAQPage, DropTaxiChennai, OneWayCabChennai, OutstationTaxiChennai, RoundTripTaxiChennai, ChennaiAirportDropTaxi, CancellationPolicy, DeliveryPolicy, Resources, Routes, NotFound, TNLocationPage, the two alias pages, the Pondicherry and Trichy landing pages).
- Components: `Services.tsx`, `PopularRoutes.tsx`, `CorridorLinkMesh.tsx`, `LocalityAirportDistance.tsx`, `Chatbot.tsx`, `VoiceAssistant.tsx` (greeting / spoken lines only).
- Metadata: `src/config/seoConfig.ts` (12) and the matching entries in `scripts/vite-plugin-prerender.mjs` (46), edited as pairs.

Rules for this phase:

- Titles keep the approved "24/7" hook (route title formula) and are not changed.
- Descriptions get the qualifier only when the result stays at or under 160 characters; otherwise an equally short rewording is used.
- Each React title/description stays byte-identical to its prebuilt entry.
- The homepage prebuilt HTML is not touched (it is at its 45 KB budget).
- Admin-only screens (`SEOValidator`, `SystemReportGenerator`, `URLIssuesTable`) and audit scripts are not public and are left alone.

## Phase 4 — Backend and AI-readable surfaces

- `supabase/functions/whatsapp-webhook/index.ts` L224: "Reservations: 24/7" becomes "Online reservations: 24/7 (advance booking)".
- `supabase/functions/generate-location-content/index.ts` (8 prompt lines): instruct "24/7 on advance booking", so new generated location text is born correct.
- `public/llms.txt` (3 lines): add the qualifier.
- `src/lib/mcp/tools/get-availability-policy.ts` (1 line): review only; the bundled MCP function is regenerated by the normal build, never hand-edited. No version bump unless a tool output actually changes.
- Stored location descriptions: older database seed files contain "24/7 availability". First step is a read-only count of live rows with unqualified wording; if any exist, one data update rewrites only that phrase. This is the only database write in the plan and is held until the count is seen.

## Phase 5 — Guard so it never comes back

- Extend the existing `scripts/audit-airport-regression.mjs` pattern (or a small sibling audit wired into prebuild) to fail on: "24/7 helpline", "immediate cab", "positioned N minutes", unqualified "operates 24/7" in public data files, and unqualified callback-minute promises.
- One small test asserting the shared availability sentence equals the one used by the chatbot instructions and `businessFacts.hoursOfOperation`.
- Save the four ground-truth facts and the callback wording to project memory.

## Order and credit control

Phases are independent and each ends with a commit, so you can stop after any phase and still have a consistent site. Phase 1 alone removes every outright contradiction; Phases 2–3 remove ambiguity; Phase 4 aligns assistants; Phase 5 locks it.

Edits are line-targeted (no file rewrites), driven by the scan list above, so no further exploration is needed.

## Safety checks after each phase

- `bun run test` (currently 485 passing) and the prebuild audits (commercial, regional, airport regression, manifest parity, title/description parity).
- Build passes with the homepage HTML budget unchanged.
- Re-run the scan: zero outright contradictions after Phase 1; zero unqualified public lines after Phase 3 (titles excepted).
- Spot-check in the running site: homepage, `/contact`, one locality page, one route page, `/airport-transfers`, plus the raw prebuilt HTML of one locality and one route.
- Publishing is still needed afterwards for the live site to change.

## Not in this plan

- No change to fares, distances, travel times, tolls, permits, parking, schema opening hours or URLs.
- The header menu and footer link differences noted by the memory check (Hotels link, 6 vs 9 popular routes) are separate; say if you want them restored.
