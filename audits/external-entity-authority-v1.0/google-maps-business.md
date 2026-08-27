# Google Business / Maps Audit (§6)

Publicly observable, signed-out Maps panel data. No GBP access was used or attempted. Panels rendered via headless Chromium, 2026-08-27, locale en-IN. Ratings did not render in this run's panel scrape; rating values below marked PRIOR AUDIT are from the 2026-08-21 observation.

## Place entities resolved live this run

| Search query | Resolved name | Feature ID (hex) | CID (decimal) | Knowledge entity | Panel address | Panel phone | Panel website |
|---|---|---|---|---|---|---|---|
| City Cabs Chennai | City Cabs Chennai | 0x3a526532bf3eeee7:0xd0e01104f9f362cf | **15051048667743216335** | /g/11km_r88s8 | not shown (state-level pin) | not shown | cabschennai.in |
| City Taxi Pazhavanthangal Chennai | City Taxi | 0x3a525f526a6c22bd:0x7fb33d7185a54948 | **9201766021430856008** | /g/11xmcz80dv | First Floor, Thamarai Illam, 12/20, 16th St, Nehru Colony, Pazhavanthangal, Chennai 600061 | 044 2794 5579 | citytaxi.co.in |
| City Taxi Gummidipoondi | City Taxi | 0x3a4d7946429a2ddf:0xd915b2e479f2e41d | **15642605575109534749** | /g/11wfl8hnhp | 1/74, Perumal Koil Street, Kannambakkam Village, Pallavada, Gummidipoondi 601202 | 044 2794 5579 | citytaxi.co.in |

All three feature IDs / knowledge entities match the 2026-08-21 audit resolution — the places are stable and distinct (VERIFIED across two runs).

## CID registry conflict (P0 finding)

`src/data/officialProfiles.ts` records owner-confirmed CIDs:

| Registry profile | Registry CID | Live-resolved CID this run | Match? |
|---|---|---|---|
| profile-a City Cabs Chennai (canonical) | 13392160875195607514 | 15051048667743216335 | **NO** |
| profile-b City Taxi Pazhavanthangal | 12627201769963955742 | 9201766021430856008 | **NO** |
| profile-c City Taxi Gummidipoondi | 5986832973508693242 | 15642605575109534749 | **NO** |

0 of 3 registry CIDs match the live public place entities. The registry's "owner-confirmed 2026-08-21" note conflicts with the same day's audit evidence (`07-google-entity-evidence.csv`), which already recorded 15051048667743216335 for City Cabs Chennai. Consequences recorded as findings only: the website's `sameAs`/`hasMap` CID link may point at a place entity that is not the one surfacing publicly for "City Cabs Chennai" — or a duplicate listing may exist. Which of those is true is **NOT DETERMINABLE** from public evidence. Requires owner/GBP-side verification (classified B in recommendations).

## Reputation snapshot

| Place | Rating | Reviews | Evidence |
|---|---|---|---|
| City Cabs Chennai | 4.8 | 76 | PRIOR AUDIT (2026-08-21 panel) + first-party register |
| City Taxi Pazhavanthangal | 4.9 | 27 | PRIOR AUDIT + first-party register |
| City Taxi Gummidipoondi | 5.0 | 47 | first-party register |

Note: neither City Taxi panel phone (044 2794 5579 landline) matches the website primary mobile — a further NAP fragmentation signal (OBSERVED).

## Relationship signals between the places

None. Each panel points to exactly one domain; no alternate-name, no shared attribute, no public relationship declaration. VERDICT (carried from prior audit, re-confirmed): two brands, three distinct Google place entities, public relationship NOT AVAILABLE.
