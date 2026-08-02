# Cross-comparison — Knowledge Asset Engineering v3.1

Pages compared: `gummidipoondi-to-chennai-taxi` · `sullurupeta-to-chennai-taxi` · `sricity-to-chennai-taxi`

## 1. Module adoption matrix

| Module | gummidipoondi | sullurupeta | sricity |
| --- | --- | --- | --- |
| knowledgeSections | yes | yes | yes |
| comparisons | yes | yes | yes |
| industrialEcosystem | yes | yes | yes |
| landmarkIntel | yes | yes | yes |
| operationalEvidence | yes | yes | yes |
| operationalMetrics | yes | yes | yes |
| communityTips | yes | yes | yes |
| entityChain | yes | yes | yes |
| advisories | yes | yes | yes |
| entityDefinitions | yes | yes | yes |
| decisionTrees | yes | yes | yes |
| misconceptions | yes | yes | yes |
| travelTimeline | yes | yes | yes |
| travelPurposes | yes | yes | yes |
| intentMatrix | yes | yes | yes |
| travellerChain | yes | yes | yes |
| evidenceRefs | yes | yes | yes |
| knowledgeVersion | yes | yes | yes |
| knowledgeGaps | yes | yes | yes |

No adoption gaps — every compared page implements the same module set.

## 2. Retrieval intent coverage

| Intent | gummidipoondi | sullurupeta | sricity |
| --- | --- | --- | --- |
| Airport | yes | yes | yes |
| Alternate airport | — | — | yes |
| Border rules | — | yes | yes |
| Campus travel | — | — | yes |
| Corporate billing | yes | yes | yes |
| Fare | yes | yes | yes |
| Gate access | — | — | yes |
| Industrial pickup | yes | — | — |
| Mode comparison | yes | yes | yes |
| Nearby towns | yes | — | yes |
| Night travel | yes | yes | yes |
| Permit rules | yes | — | — |
| Pilgrimage | — | yes | — |
| Port access | yes | — | yes |
| SHAR access | — | yes | — |
| Tourism | — | yes | — |
| Travel time | yes | yes | yes |

Intents covered on at least one page but not all: Alternate airport, Border rules, Campus travel, Gate access, Industrial pickup, Nearby towns, Permit rules, Pilgrimage, Port access, SHAR access, Tourism. Each is either a genuine geography difference or a coverage defect — decide per page.

## 3. Decision-tree personas — promotion candidates

| Persona | Pages using it | Verdict |
| --- | ---: | --- |
| Catching a flight at MAA | 3 | promote to shared persona catalogue |
| Port and logistics visitor | 2 | promote to shared persona catalogue |
| SIPCOT employee or vendor | 1 | destination-specific — keep local |
| Night-shift or late-night traveller | 1 | destination-specific — keep local |
| Family, relocation or medical travel | 1 | destination-specific — keep local |
| Visiting ISRO SDSC SHAR | 1 | destination-specific — keep local |
| Visiting Chengalamma temple | 1 | destination-specific — keep local |
| Sri City / Krea corporate travel | 1 | destination-specific — keep local |
| Sri City SEZ employee | 1 | destination-specific — keep local |
| Vendor, auditor or supplier visiting the SEZ | 1 | destination-specific — keep local |
| Executive or expatriate manager | 1 | destination-specific — keep local |
| Krea, IFMR or IIIT student, parent or faculty | 1 | destination-specific — keep local |

2 persona(s) recur across pages and should be maintained as shared presets rather than re-authored per route.

## 4. Evidence register sharing

- Registered facts in the shared register: **43**
- Referenced by 2+ compared pages (truly shared): **20** — nh16-corridor, chennai-orr, maa-iata, maa-terminals, kattupalli-port, pulicat-lake, fp-flat-fare, fp-night-surcharge, fp-airport-waiting, fp-app-cab-gap, fp-monsoon-buffer, fp-gst-invoice, fp-driver-verification, sullurupeta-place, ap-tn-border-tada, sullurupeta-station, apsrtc-services, sri-city-sez, krea-university, fp-border-clearance
- Referenced by exactly one page: **23** — gummidipoondi-place, sipcot-gummidipoondi, gummidipoondi-station, chennai-suburban-north, kavaraipettai-place, ponneri-place, minjur-place, ennore-port, fp-gummidipoondi-no-permit, fp-gummidipoondi-airport-run, fp-sipcot-shift-window, shar-sriharikota, shar-access-controlled, chengalamma-temple, fp-shar-gate-wait, fp-predawn-run, krea-chennai-office, iiit-sri-city, renigunta-airport, krishnapatnam-port, fp-sricity-gate-uniform-fare, fp-sez-gate-pass, fp-sricity-shift-peak
- Referenced but not registered (defect): **0** — none
- Registered but unused by the compared pages: **0** — none

## 5. Verbatim repetition across pages (uniqueness defects)

| Repeated sentence | Pages |
| --- | --- |
| A flat ₹250 night surcharge applies between 22:00 and 06:00. | gummidipoondi-to-chennai-taxi, sullurupeta-to-chennai-taxi |
| MAA is the IATA code for Chennai International Airport, operated by the Airports Authority of India, with Terminal 1 for domestic departures, Terminal 2 for arr… | gummidipoondi-to-chennai-taxi, sullurupeta-to-chennai-taxi, sricity-to-chennai-taxi |
| share the flight number — 60 minutes of free waiting is tracked from actual landing at Terminal 2. | gummidipoondi-to-chennai-taxi, sullurupeta-to-chennai-taxi, sricity-to-chennai-taxi |
| },
        ],
      },
    ],
    misconceptions: [
      {
        misconception: | gummidipoondi-to-chennai-taxi, sricity-to-chennai-taxi |
| International departures (Emirates, Singapore, Etihad, Air India, Malaysia Airlines) | sullurupeta-to-chennai-taxi, sricity-to-chennai-taxi |
| ,
        ],
      },
    ],
    entityChain: {
      chain: [
        { entity: | sullurupeta-to-chennai-taxi, sricity-to-chennai-taxi |
| An inter-state permit is the statutory authorisation a commercial taxi needs to cross between Andhra Pradesh and Tamil Nadu. | sullurupeta-to-chennai-taxi, sricity-to-chennai-taxi |
| City Cabs Chennai includes it in the flat fare and carries it as an e-permit, so the Tada border check clears in under five minutes. | sullurupeta-to-chennai-taxi, sricity-to-chennai-taxi |

8 sentence(s) appear verbatim on more than one page. Policy-level statements (fare inclusions, night surcharge, driver verification) are intentionally identical and must stay so; descriptive prose repeated across destinations is a uniqueness defect and should be rewritten per corridor.

## 6. Framework actions

1. Keep every recurring persona and comparison table in the shared framework; route data supplies only the corridor-specific values.
2. Any grounding fact used by two or more pages must live in `src/data/knowledgeEvidence.ts` and be referenced by ID, never restated inline.
3. Modules with adoption gaps are migration work, not new engineering — apply the existing module to the lagging page.
4. Uniqueness defects outside the fixed policy statements are rewritten, not deleted.
