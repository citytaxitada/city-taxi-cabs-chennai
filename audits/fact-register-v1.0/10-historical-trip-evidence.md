# Historical Trip Record Verification — 2022 Evidence (Audit Only)

Generated 2026-08-19 · source workbook `2022.xlsx` · audit-only, no production source modified, no public statistic created.

## 1. Workbook / sheet inventory

| Sheet | Rows × Cols | Classification | Note |
| --- | --- | --- | --- |
| `December 2022` | 1086 × 23 | TRIP SHEET | Canonical trip header found at row 1; side-block present in columns O–23 (excluded from trip region) |
| `Aroor Land Evidence` | 1023 × 25 | AUXILIARY | Land / personal record — unrelated to transport |
| `November22` | 1180 × 28 | TRIP SHEET | Canonical trip header found at row 1; side-block present in columns O–28 (excluded from trip region) |
| `Tariff` | 104 × 22 | AUXILIARY | Vehicle rate / tariff table — not trips |
| `October 22` | 1086 × 17 | TRIP SHEET | Canonical trip header found at row 1; side-block present in columns O–17 (excluded from trip region) |
| `September 2022` | 1231 × 21 | TRIP SHEET | Canonical trip header found at row 1; side-block present in columns O–21 (excluded from trip region) |
| `August 2022` | 1238 × 27 | TRIP SHEET | Canonical trip header found at row 1; side-block present in columns O–27 (excluded from trip region) |
| `Thermax` | 0 × 0 | AUXILIARY | Empty sheet (named after a corporate account) |
| `Sheet8` | 870 × 27 | AUXILIARY | Quotation draft (corporate sedan requirement) — not confirmed trips |
| `Motherson` | 1008 × 27 | AUXILIARY | Corporate working sheet — no trip header row (carries a trip-like header at row 4; reported, NOT counted) |
| `Expenses` | 1014 × 25 | AUXILIARY | Expense ledger — not trips |
| `July 2022` | 1104 × 21 | TRIP SHEET | Canonical trip header found at row 1; side-block present in columns O–21 (excluded from trip region) |
| `June 2022` | 995 × 23 | TRIP SHEET | Canonical trip header found at row 1; side-block present in columns O–23 (excluded from trip region) |
| `2022 Kokilammal Mango Farms` | 1001 × 14 | AUXILIARY | Agricultural record — unrelated to transport |
| `Sathish` | 882 × 19 | AUXILIARY | Driver working sheet — no trip header row (carries a trip-like header at row 4; reported, NOT counted) |
| `May 2022` | 1237 × 24 | TRIP SHEET | Canonical trip header found at row 1; side-block present in columns O–24 (excluded from trip region) |
| `Nadi` | 1000 × 3 | AUXILIARY | Personal / unrelated record |
| `April` | 1216 × 23 | TRIP SHEET | Canonical trip header found at row 1; side-block present in columns O–23 (excluded from trip region) |
| `March` | 1362 × 29 | TRIP SHEET | Canonical trip header found at row 1; side-block present in columns O–29 (excluded from trip region) |
| `Sheet25` | 0 × 0 | AUXILIARY | Untitled working sheet |
| `Feb22` | 1247 × 28 | TRIP SHEET | Canonical trip header found at row 1; side-block present in columns O–28 (excluded from trip region) |
| `Jan22` | 1147 × 26 | TRIP SHEET | Header row absent or overwritten by data — canonical column positions A–N assumed and every row evaluated; side-block present in columns O–26 (excluded from trip region) |
| `Quotations` | 16 × 11 | AUXILIARY | Quotation records — not confirmed trips |
| `Breakup 2022` | 1076 × 28 | AUXILIARY | Summary / breakup rows — derived, not trip-level (carries a trip-like header at row 2; reported, NOT counted) |

12 trip sheets, 12 auxiliary sheets. Auxiliary sheets were inventoried and read, but **no auxiliary row was counted as a trip**.

## 2. Counting methodology

1. **Trip region isolation** — the canonical 14-column header (`Date | Time | Customer Name | Contact No. | Cab Type | No. of Passengers | Pickup From | Drop at | Trip Type | Total Amount | Margin | Mode of Payment | Driver Name | Margin Status`) is located in each sheet; only columns A–N are read. Any side-block to the right (duty-hour logs, final-summary blocks) is excluded from the trip region and logged separately.
2. **Candidate trip row** — a parseable date in `Date` **and** at least one of `Pickup From` / `Drop at` / `Trip Type`.
3. **Exclusions** — blank rows, repeated headers, total/subtotal/summary rows, rows with a date but no operational field (calendar placeholders), rows with no parseable date, and side-block-only rows. Every excluded row is logged individually in `10-excluded-rows.csv` — nothing is silently discarded.
4. **Duplicates** — strict key `Date+Time+Customer+Pickup+Drop+TripType+CabType+Driver` (removed from the defensible count) and a looser key `Date+Customer+Pickup+Drop` reported separately as *uncertain* and **not** removed.
5. **Status** — `Trip Type`, `Margin Status`, `Mode of Payment` and full-row text are scanned for cancelled / no-show / pending / refunded tokens.
6. **Defensible count** — candidates − strict duplicates − cancelled/pending/refunded, computed per sheet and never merged across sheets.

## 3. Exclusions by reason (all trip sheets)

| Reason | Rows |
| --- | --- |
| Blank rows | 11,085 |
| Repeated header rows | 9 |
| Total / subtotal / summary rows | 0 |
| Date present, no pickup/drop/trip-type (calendar placeholder) | 443 |
| No parseable trip date | 196 |
| Side-block rows (columns O+ only) | 69 |

Full row-level log: `10-excluded-rows.csv`.

## 4. Duplicate handling

- Exact duplicate candidates removed: **34**
- Uncertain duplicate candidates reported but retained: **36** (same date + customer + pickup + drop, but differing time, cab, driver or amount — a repeat trip for the same customer on the same day is operationally plausible, so these are flagged as ambiguous rather than deleted)

## 5. Trip status distribution

| Status | Rows |
| --- | --- |
| Completed / served (no contrary marker) | 2,305 |
| Cancelled / no-show | 11 |
| Pending | 0 |
| Refunded | 0 |

> The workbook carries **no dedicated status column**. `Margin Status` records margin settlement (Received / Pending), not trip completion. Rows are therefore treated as served only in the absence of an explicit contrary marker; this is stated as a limitation, not an assumption of completeness.

## 6. Monthly trip counts (source sheet named for every number)

| Source sheet | Month | Candidates | Exact dupes | Uncertain dupes | Cancelled | Pending | **Defensible trips** |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `Jan22` | 1 | 198 | 4 | 1 | 1 | 0 | **193** |
| `Feb22` | 2 | 272 | 2 | 0 | 0 | 0 | **270** |
| `March` | 3 | 336 | 3 | 5 | 2 | 0 | **331** |
| `April` | 4 | 191 | 1 | 4 | 1 | 0 | **189** |
| `May 2022` | 5 | 229 | 1 | 2 | 0 | 0 | **228** |
| `June 2022` | 6 | 23 | 0 | 0 | 0 | 0 | **23** |
| `July 2022` | 7 | 202 | 13 | 5 | 0 | 0 | **189** |
| `August 2022` | 8 | 250 | 2 | 7 | 4 | 0 | **244** |
| `September 2022` | 9 | 223 | 1 | 5 | 0 | 0 | **222** |
| `October 22` | 10 | 138 | 7 | 3 | 0 | 0 | **131** |
| `November22` | 11 | 185 | 0 | 3 | 2 | 0 | **183** |
| `December 2022` | 12 | 69 | 0 | 1 | 1 | 0 | **68** |
| **Total 2022** | | **2,316** | **34** | **36** | **11** | **0** | **2,271** |

### 2022 defensible trip count: **2,271 trips**

Counts are per sheet and are summed only within this single calendar year. No unrelated sheet was merged.

### Completeness caveat — visibly thin months

Median month: 193 defensible trips. The following sheets fall below half the median and may be incompletely recorded rather than genuinely low-volume: `June 2022` (23), `December 2022` (68). These are reported, not adjusted; no substitute value was estimated.

### Reported anomalies (not silently dropped)

- `March` row 405: date 2022-04-01 — date outside sheet month (March)
- `June 2022` row 102: date 2022-05-15 — date outside sheet month (June 2022)
- `June 2022` row 103: date 2022-11-17 — date outside sheet month (June 2022)
- `July 2022` row 197: date 2022-06-27 — date outside sheet month (July 2022)
- `July 2022` row 198: date 2022-06-28 — date outside sheet month (July 2022)
- `July 2022` row 199: date 2022-06-29 — date outside sheet month (July 2022)
- `July 2022` row 200: date 2022-06-30 — date outside sheet month (July 2022)
- `July 2022` row 224: date 2022-06-08 — date outside sheet month (July 2022)
- `July 2022` row 229: date 2022-08-01 — date outside sheet month (July 2022)
- `July 2022` row 230: date 2022-08-02 — date outside sheet month (July 2022)
- `July 2022` row 231: date 2022-08-03 — date outside sheet month (July 2022)
- `July 2022` row 232: date 2022-08-04 — date outside sheet month (July 2022)
- `July 2022` row 233: date 2022-08-05 — date outside sheet month (July 2022)
- `July 2022` row 234: date 2022-08-06 — date outside sheet month (July 2022)
- `July 2022` row 248: date 2022-05-17 — date outside sheet month (July 2022)
- `July 2022` row 249: date 2022-05-20 — date outside sheet month (July 2022)
- `July 2022` row 250: date 2022-05-25 — date outside sheet month (July 2022)
- `July 2022` row 251: date 2022-05-29 — date outside sheet month (July 2022)
- `July 2022` row 252: date 2022-06-02 — date outside sheet month (July 2022)
- `July 2022` row 253: date 2022-06-03 — date outside sheet month (July 2022)
- `July 2022` row 254: date 2022-06-12 — date outside sheet month (July 2022)
- `July 2022` row 255: date 2022-06-17 — date outside sheet month (July 2022)
- `July 2022` row 256: date 2022-06-22 — date outside sheet month (July 2022)
- `July 2022` row 257: date 2022-06-23 — date outside sheet month (July 2022)
- `July 2022` row 274: date 2022-04-23 — date outside sheet month (July 2022)
- `July 2022` row 275: date 2022-06-03 — date outside sheet month (July 2022)
- `August 2022` row 247: date 2022-09-09 — date outside sheet month (August 2022)
- `August 2022` row 289: date 2022-06-08 — date outside sheet month (August 2022)
- `August 2022` row 290: date 2022-07-26 — date outside sheet month (August 2022)
- `August 2022` row 291: date 2022-07-29 — date outside sheet month (August 2022)
- `August 2022` row 292: date 2022-07-30 — date outside sheet month (August 2022)
- `August 2022` row 293: date 2022-07-31 — date outside sheet month (August 2022)
- `August 2022` row 337: date 2022-09-01 — date outside sheet month (August 2022)
- `August 2022` row 338: date 2022-09-02 — date outside sheet month (August 2022)
- `August 2022` row 339: date 2022-09-02 — date outside sheet month (August 2022)
- `August 2022` row 340: date 2022-09-02 — date outside sheet month (August 2022)
- `August 2022` row 341: date 2022-09-02 — date outside sheet month (August 2022)
- `August 2022` row 342: date 2022-09-02 — date outside sheet month (August 2022)
- `August 2022` row 343: date 2022-09-02 — date outside sheet month (August 2022)
- `August 2022` row 344: date 2022-09-02 — date outside sheet month (August 2022)
- …and 8 more (see `10-monthly-trip-counts.csv` context)

## 7. Corporate booking evidence

- Dedicated corporate-named sheets present: `Thermax`, `Motherson` (`Thermax` is empty; `Motherson` has no trip header row, so neither contributes counted trips).
- Customer strings in counted trips matching an organisation pattern: **12** distinct names.

| Customer string | Trips |
| --- | --- |
| shyam siddartha logistics | 4 |
| kanoria chemicals & industries limited | 3 |
| shyam siddhartha logistics | 2 |
| igo india | 2 |
| siddhartha logistics | 1 |
| ishba india | 1 |
| ashok coldman logistics | 1 |
| pawan urban company | 1 |
| prince | 1 |
| think hospitality services | 1 |
| krea- university customer | 1 |
| prince mary | 1 |

The workbook records **individual passenger names**, not billing accounts. Corporate clients cannot be reliably counted from this file; corporate identification requires invoice/GST records or a client master list.

## 8. Airport trip evidence

- Counted trips with an airport token in pickup or drop: **986** of 2,271 (43.4%).

This is genuine first-party evidence that airport transfer is a core, high-volume service line.

## 9. Route and service observations

**Top pickup → drop pairs**

| Route | Trips |
| --- | --- |
| Tada → Local | 47 |
| KREA → Airport | 32 |
| IFMR → Airport | 31 |
| Airport, Local → Airport | 30 |
| Airport → IFMR | 25 |
| Airport → Sri City | 25 |
| Tada → Airport | 23 |
| Valasaravakkam, Local → Valasaravakkam | 20 |
| Tada, Kimberly → Tada | 16 |
| Airport → KREA | 14 |
| Thermax → Tada | 13 |
| Sri City → Airport | 13 |
| Airport, Local → Hotel | 13 |
| Nanganallur, Local → Nanganallur | 12 |
| T Nagar → Airport | 10 |

**Cab type split**

| Cab type | Trips |
| --- | --- |
| Sedan | 1667 |
| Innova | 150 |
| SUV | 76 |
| 1 | 70 |
| Crysta | 58 |
| Xylo | 57 |
| Etios | 39 |
| 2 | 22 |
| Dzire | 17 |
| Tempo | 16 |
| (blank) | 12 |
| Tavera | 10 |

**Trip type split**

| Trip type | Trips |
| --- | --- |
| Local | 1315 |
| Outstation | 803 |
| 2700 | 51 |
| Outsation | 19 |
| Oustation | 11 |
| (blank) | 11 |
| Sedan | 9 |
| 3500 | 7 |
| 750 | 5 |
| 4500 | 5 |
| 3900 | 3 |
| 3000 | 3 |

### Data-quality note — column misalignment

**103** counted rows carry a numeric value where a text value is expected (a number in `Cab Type`, or a fare-like number in `Trip Type`). These rows are genuine trips whose columns were entered one position out in the original workbook — most are concentrated in `Jan22`, whose header row was itself overwritten by data. They are counted (date + route are intact) and reported here, not corrected. Per-field breakdowns above inherit this noise.

## 10. Evidence strength

| Dimension | Assessment |
| --- | --- |
| Record granularity | STRONG — trip-level rows with date, time, customer, cab, pickup, drop, trip type, amount, driver |
| Internal consistency | GOOD — a single canonical 14-column schema is used across all twelve monthly sheets |
| Completeness within the year | PARTIAL — sheet row counts vary widely; some months are visibly thinner than others |
| Status vocabulary | WEAK — no completion/cancellation column exists |
| Independence | FIRST-PARTY ONLY — internally maintained, not third-party attested |
| Coverage of the claim period | 1 of 12 years (2022 only) |

## 11. Claim tests

| Claim | Result | Status |
| --- | --- | --- |
| **10,000+ verified trips** | 2022 alone yields 2,271 defensible trips — well short of 10,000 in a single year. No extrapolation was applied. | **NEEDS COMPLETE RECORDS** |
| **1.8 lakh+ rides** | Nothing in this workbook approaches 180,000 in any dimension. | **NOT SUPPORTED BY THIS WORKBOOK** |
| **1.2 crore** | The claim has no defined unit anywhere in the source. Total `Total Amount` across counted 2022 trips is ₹68,15,221, which does not establish the meaning of "1.2 crore" and must not be read as a revenue confirmation. | **UNIT UNDEFINED — NOT SUPPORTED** |
| **5 lakh** | Same unit ambiguity; no field in the workbook establishes what is being counted. Must not be interpreted as revenue. | **UNIT UNDEFINED — NOT SUPPORTED** |
| **15+ corporate clients** | 12 organisation-pattern customer strings found; the workbook records passenger names, not billing accounts. | **NOT DETERMINABLE FROM THIS WORKBOOK** |

## 12. Answers to the four questions

**A. Does the 2022 sample demonstrate genuine trip-level record keeping?** Yes. Twelve month sheets share one consistent operational schema with per-trip date, time, route, vehicle, fare, payment mode and driver. This is real operational bookkeeping, not a reconstructed summary.

**B. Is the 10,000+ claim theoretically auditable?** Yes — the methodology in section 2 is deterministic and re-runnable against any year with the same schema. Auditability is established; the total is not.

**C. What additional source files are required?** One workbook per year for 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2023, 2024, 2025, 2026, each with the same twelve monthly trip sheets. Any year supplied with missing months must state which months are missing. If the schema changed in earlier years, a column-mapping note is required for that year.

**D. Minimum evidence threshold to publish "10,000+ verified trips":**

1. Trip-level workbooks covering every year claimed, with no unexplained missing months.
2. The same exclusion and duplicate rules applied to every year by this script, with per-year exclusion logs retained.
3. A cumulative defensible count of at least 10,000 **after** exclusions and duplicate removal — with headroom, not a borderline pass.
4. A written owner attestation naming the source system and the period covered.
5. The published wording matched to what is actually proven (period-qualified if the archive is partial).

## 13. Recommendation (no action taken)

Classify **`SC-010 — 10,000+ Verified Trips`** in the fact register as **OWNER-SUPPORTED / NEEDS COMPLETE RECORDS**, upgraded from UNVERIFIED: the business demonstrably keeps auditable trip records, but only 2022 has been supplied. Nothing on the website has been changed, and the claim remains displayed exactly as before pending the full 2015–present archive.

## 14. Files produced

- `audits/fact-register-v1.0/10-historical-trip-evidence.md` (this report)
- `audits/fact-register-v1.0/10-monthly-trip-counts.csv`
- `audits/fact-register-v1.0/10-excluded-rows.csv`
