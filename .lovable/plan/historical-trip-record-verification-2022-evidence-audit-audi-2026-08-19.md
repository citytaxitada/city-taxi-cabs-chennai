# Historical Trip Record Verification — 2022 Evidence Audit (Audit Only)

Establish a repeatable, evidence-only counting methodology for City Cabs historical trip volume, applied to the supplied 2022 workbook. No production source, schema, copy or business-facts file is touched.

## What the workbook actually contains (confirmed by inspection)

24 sheets. Twelve of them carry the trip-level header row `Date | Time | Customer Name | Contact No. | Cab Type | No. of Passengers | Pickup From | Drop at | Trip Type | Total Amount | Margin | Mode of Payment | Driver Name | Margin Status`:

`Jan22`, `Feb22`, `March`, `April`, `May 2022`, `June 2022`, `July 2022`, `August 2022`, `September 2022`, `October 22`, `November22`, `December 2022`

Non-trip / auxiliary sheets that must be inventoried but never counted as trips:

`Tariff` (vehicle-rate table), `Quotations`, `Breakup 2022`, `Expenses`, `Sheet8` (quotation draft), `Sheet25`, `Thermax` (empty), `Motherson`, `Sathish`, `Nadi`, `Aroor Land Evidence` (land/personal), `2022 Kokilammal Mango Farms` (agricultural).

Some monthly sheets also carry side-blocks in far-right columns (for example `November22` has a duty-hours block from column 19 onward, `August 2022` has a "Final Summary" block). Those blocks are outside the 14-column trip region and are excluded from the trip count, but reported.

## Counting methodology

1. **Trip region isolation** — for each monthly sheet, locate the header row, keep only columns A–N (the 14 canonical trip fields), discard everything to the right.
2. **Candidate trip row** — a valid parseable date in `Date` AND at least one of `Pickup From` / `Drop at` / `Trip Type` populated.
3. **Exclusions, each counted and reported by reason** — blank rows, repeated header rows, total/subtotal/grand-total rows, rows with a date but no operational field (date-placeholder rows, which exist in `September 2022`, `June 2022`, `November22`), text-only administrative notes, and any row whose date falls outside its own sheet's month (reported as an anomaly, not silently dropped).
4. **Duplicate candidates** — exact-match key on `Date + Time + Customer + Pickup + Drop + Trip Type + Cab Type + Driver`. Reported as *candidates*, and a second looser pass (`Date + Customer + Pickup + Drop`) is reported separately as *uncertain*. Neither is auto-removed from the defensible count without being shown.
5. **Status** — scan `Trip Type`, `Margin Status`, `Mode of Payment` and any remarks column for cancelled / pending / no-show / refund tokens. If the dataset carries no status vocabulary, that is stated plainly rather than assumed to mean "all completed".
6. **Defensible count** — candidate rows minus exact duplicates minus cancelled/pending, per sheet, never merged across sheets.

## Derived observations (reported, never published)

- Monthly trip counts with the source sheet named for every number.
- Airport-trip evidence: rows where `Pickup From` or `Drop at` matches airport tokens.
- Corporate-booking evidence: named corporate entities appearing in customer/sheet names (for example the `Motherson` and `Thermax` sheets, plus recurring corporate customer strings) — counted as *distinct named organisations evidenced in 2022 only*, tested against the "15+ corporate clients" claim.
- Route/service mix: top pickup–drop pairs, cab-type split, trip-type split.

## The four claim tests


| Claim                  | How it is tested                                                                                           |
| ---------------------- | ---------------------------------------------------------------------------------------------------------- |
| 10,000+ verified trips | 2022 defensible count alone; explicitly NOT multiplied by years                                            |
| 1.8 lakh+ rides        | Whether any 2022 figure can scale to this at all                                                           |
| 1.2 crore              | Whether the summed `Total Amount` supports a revenue reading, and whether the claim's unit is even defined |
| 5 lakh                 | Same, unit-ambiguity flagged                                                                               |
| 15+ corporate clients  | Distinct named organisations evidenced in the 2022 workbook                                                |


Each ends as VERIFIED / OWNER-SUPPORTED / NEEDS COMPLETE RECORDS / NOT SUPPORTED BY THIS WORKBOOK. The 10,000+ claim cannot be marked VERIFIED from a single year and will not be.

## Deliverable

A new audit-only script `scripts/audit-historical-trips.mjs` (never invoked by build or dev server) plus one report:

`audits/fact-register-v1.0/10-historical-trip-evidence.md`

containing: sheet inventory with classification, trip-sheet identification, methodology, exclusion table with reasons, duplicate handling, 2022 defensible trip count, monthly counts with source sheets, corporate evidence, airport evidence, route/service observations, evidence-strength rating, the exact additional yearly files required for 2015–present, the minimum evidence threshold to publish "10,000+", and the final claim status.

Two supporting CSVs alongside it: `10-monthly-trip-counts.csv` and `10-excluded-rows.csv` (row-level exclusion log so nothing is silently discarded).

The workbook itself is read from the read-only upload mount and is not copied into the repository.

## Guardrails

- No change to `src/`, `public/`, `index.html`, `supabase/`, `businessFacts.ts`, `eeatFacts.ts` or any visible copy.
- No new public statistic created; `TrustStrip.tsx` and every "10,000+ Verified Trips" string stay exactly as they are.
- No extrapolation, no assumed daily average, no inferring totals from the website.
- Unusual rows are reported, never silently dropped.  
with the small clarification that `1.2 crore` and `5 lakh` must not be interpreted as revenue unless the source explicitly establishes that meaning