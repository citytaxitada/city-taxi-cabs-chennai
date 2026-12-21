# Apply two owner-confirmed facts: Rameswaram routes and Sri City airport parking

Both answers are saved to project memory. Nothing else from the audit is included here; the other blockers stay open until you decide them.

## Fact 1 — Chennai / Chennai Airport ↔ Rameswaram (both directions)

- Via Pudukkottai and Karaikudi: 540 km, 10 hours.
- Via Madurai: 610 km, 11 hours.

Where a page can show only one figure (page heading, route card, tariff table, schema distance), it will show the shorter option, "540 km, about 10 hours", and the text beside it will name both options. Say so if you prefer 610 km as the headline.

### Old figures found this turn, all to be replaced

| Place | Now | Becomes |
| --- | --- | --- |
| `src/data/allRoutes.ts` chennai-rameswaram | 580 km, 9.5 hours | 540 km, 10 hours |
| `src/data/routeContent.ts` L103, L106 | "580 km drive takes around 9.5 hours" | both options stated |
| `src/data/destinationKnowledge.ts` L910, L920, L957 | 560 km, 9 hours via Trichy and Madurai | both options stated; via Madurai is 610 km, 11 hours |
| `src/pages/Tariff.tsx` L255 | km: 580 | 540 |
| `src/data/chennaiLocalities.ts` L772 | 550 km | 540 km |
| `public/llms.txt` L81 | 580 km | 540 km via Pudukkottai–Karaikudi, 610 km via Madurai |
| Stored location text, `ramanathapuram/kadaladi` content row | "550km journey" | 540 km |

Route page title, description, heading and prebuilt HTML read from `allRoutes.ts`, so they follow automatically and stay identical between the raw page and the loaded page.

### How it is kept from drifting again

- New small module `src/data/rameswaramFacts.ts` holding the two options (distance, hours, via) for Chennai city, Chennai Airport and the reverse direction. `allRoutes.ts`, `routeContent.ts`, `destinationKnowledge.ts` and the Tariff row read from it, following the same pattern as `bangaloreFacts.ts`.
- One test: the registry, route FAQ text and destination guide all carry 540/10 and 610/11, and no public source file contains 560 km or 580 km next to Rameswaram.
- One rule added to the project rules for this module.

### Deliberately not changed

- Fares. The page shows ₹10,500 sedan and ₹15,000 SUV; you have not confirmed a new fare, and online quotes are calculated from the measured road distance, not from this figure. The fare-versus-quote gap and the three package prices (₹22,000, ₹22,500, ₹18,500) remain open blockers.
- Madurai → Rameswaram "170 km" and other local distances around Rameswaram.
- No new Rameswaram → Chennai page is created; none exists today. The reverse figures are stored so any future page or assistant answer uses them.

## Fact 2 — Chennai Airport → Sri City fixed fare includes airport parking

Sri City pages already say parking is included (`src/pages/SriCity.tsx` L198, L403; `src/data/sriCityHubPages.ts` L102). The contradiction is the general airport sentence "airport pickup parking and toll are extra at actuals" (`src/data/airportFacts.ts`, shown in the airport explorer via `src/data/airportCorridors.ts` L252).

- Add one exception sentence to `airportFacts.ts`: owner-published all-inclusive airport fares (Sri City, Pondicherry, Tirupati, Tirumala) already include airport parking.
- Show it wherever the general pickup rule is shown, in the page and in the prebuilt HTML together.
- Add "parking" to the Sri City → Chennai inclusion line in `src/data/reverseRouteContent.ts` L243 so both directions read the same.
- Check the AI assistant airport policy answer and mirror the sentence there if the general rule appears; bump the assistant version only if its output changes.

## Order and checks

1. Rameswaram facts module, source edits, test.
2. Airport parking exception, test that the sentence appears with the general rule.
3. One stored-text update (kadaladi row), after showing you the before and after.
4. `bun run test`, the existing prebuild audits, production build; confirm the homepage HTML stays under its 45 KB budget and raw/loaded titles and descriptions still match.
5. Spot-check `/chennai-to-rameswaram-taxi`, `/tariff`, `/airport-transfers`, `/chennai-airport-to-sri-city` in the running site and in the prebuilt HTML.

No publishing. The live site changes only when you publish afterwards.

## Still open from the audit (not in this plan)

- Rameswaram and Madurai page fare versus booking quote; "Fixed fare" versus "toll and bata extra".
- Sriperumbudur ₹1,500 versus the 130 km minimum.
- Velachery airport distance, 8 km versus 14 km.
- The 14 stored descriptions (10 redirected, 4 hidden from search).
- "metered" wording on `/airport-transfers`, "Chennai to Chennai" heading, per-location business schema, stored tariff rows.
