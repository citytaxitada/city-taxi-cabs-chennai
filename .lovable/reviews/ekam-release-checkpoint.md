# Ekam regional enhancement — saved checkpoint

## Result
Owner fares synchronized in source: Ekam Sedan ₹4,500 / SUV ₹7,000 / Tempo ₹15,000 per one-way transfer; Sullurupeta Sedan ₹3,200 / SUV ₹4,500 / Crysta ₹6,000. Central 85 km and Airport 95 km / about 3 hours remain unchanged. Existing Tada town fares and unrelated pricing are preserved.

## Exact working locations
| File | Current line | Purpose |
|---|---:|---|
| `src/data/ekamFacts.ts` | 3, 15, 27 | EKAM_FARES |
| `src/data/sullurupetaFacts.ts` | 26, 86, 100 | SULLURUPETA_FARES |
| `src/data/allRoutes.ts` | 134 | id: 'chennai-sullurupeta' |
| `src/lib/pinnedFare.ts` | 114 | const ekam = |
| `src/data/canonicalFacts.ts` | 213 | Object.fromEntries(EKAM_ORIGINS |
| `supabase/functions/_shared/ekam.ts` | 3, 15, 27 | EKAM_FARES |
| `supabase/functions/_shared/fareFloor.ts` | 211 | if (ekamCorridorFor |
| `src/data/inclusionCopy.ts` | 65 | if (ekamCorridorFor |
| `supabase/functions/_shared/inclusion.ts` | 46 | if (ekamCorridorFor |
| `supabase/functions/_shared/canonicalRates.ts` | 53 | SULLURUPETA_CHENNAI_CENTRAL |
| `src/components/booking/QuotationModal.tsx` | 85 | const getPinned |
| `src/data/vehicleCatalogue.ts` | 84 | needsRoundTripSwitch |
| `src/components/seo/EkamHubBlock.tsx` | 3 | export default |
| `src/components/seo/CorridorLinkMesh.tsx` | 121 | <EkamHubBlock |
| `src/components/routes/TadaHubBlock.tsx` | 35 | <EkamHubBlock |
| `src/data/tadaHubContent.ts` | 26 | Sattva Campus |
| `src/data/airportCorridors.ts` | 1, 202 | EKAM_PRICE_ANSWER, |
| `scripts/vite-plugin-prerender.mjs` | 1081, 1233 | ekamHub.renderEkamHubHtml() |
| `src/lib/search/siteSearchIndex.ts` | 46 | Ekam and Oneness |
| `src/components/VoiceAssistant.tsx` | 46 | Ekam Campus Transfers |
| `src/data/clusterLegFacts.ts` | 83, 93, 103, 112 | from: "Sullurupeta" |
| `src/data/clusterQueryIntent.ts` | 76, 77, 78, 79 | from: "Sullurupeta" |
| `src/data/reverseRouteContent.ts` | 1745 | Sullurupeta to Chennai Central Taxi |
| `src/data/routeContent.ts` | 24, 546 | Chennai Central to Sullurupeta |
| `public/llms.txt` | 128 | [Ekam and Oneness |

## Verification
575 tests passed, including the Tempo selection callback, exact server fare rejection, origin/direction guards and preserved other routes. Production build, 18-tool generated MCP gate, truth audits, prerender/link graph and performance budgets passed. Browser checked six regional pages, northern airport tab and mobile Tada: no horizontal overflow or page errors. Homepage 44.6 KB / 45 KB, initial JS 109.8 KB / 170 KB. This is not a field Core Web Vitals or ranking guarantee.

## Release and holds
No frontend publication, live function deployment, secrets or database writes occurred. Deploy chatbot, whatsapp-webhook, send-booking-notification, create-razorpay-order and generated mcp alongside frontend publication, not as independent fare releases. No real payment or WhatsApp customer delivery was attempted. Existing WhatsApp credential/delivery blockers remain outside this change.

Official campus sources disagree: the event guide lists Sattva/Svasti/Param as 1/2/3, while the Ekam India location list says Param 01, Ananda 02, Sattva 03, Svasti 05. No invented universal aliases, Campus 4 location, HQ coordinate, Nemam centre identity, distance/time, travel-desk accusation or savings percentage was published. Obtain registration/location pins before naming those unresolved places. Private passenger name-board details were not published.

Work is saved for resumption if credits interrupt; no automatic credit-reset resume is promised.
