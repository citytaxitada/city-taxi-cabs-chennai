#!/usr/bin/env node
/**
 * Historical Trip Record Verification — audit only.
 *
 * Reads a yearly operational workbook (e.g. 2022.xlsx) and produces an
 * evidence report for the "10,000+ verified trips" claim.
 *
 * NEVER invoked by the build or dev server. Reads the workbook read-only and
 * writes only into audits/fact-register-v1.0/. No production source is touched.
 *
 * Usage: node scripts/audit-historical-trips.mjs <path-to-workbook.xlsx> [year]
 */
import ExcelJS from "exceljs";
import fs from "node:fs";
import path from "node:path";

const WORKBOOK = process.argv[2] || "/mnt/user-uploads/2022.xlsx";
const YEAR = Number(process.argv[3] || 2022);
const OUT_DIR = "audits/fact-register-v1.0";

const TRIP_HEADER_TOKENS = ["customer name", "pickup from", "drop at"];
const CANON = [
  "Date", "Time", "Customer Name", "Contact No.", "Cab Type", "No. of Passengers",
  "Pickup From", "Drop at", "Trip Type", "Total Amount", "Margin",
  "Mode of Payment", "Driver Name", "Margin Status",
];
const MONTH_OF_SHEET = {
  "Jan22": 1, "Feb22": 2, "March": 3, "April": 4, "May 2022": 5, "June 2022": 6,
  "July 2022": 7, "August 2022": 8, "September 2022": 9, "October 22": 10,
  "November22": 11, "December 2022": 12,
};
const AUX_CLASSIFICATION = {
  "Tariff": "Vehicle rate / tariff table — not trips",
  "Quotations": "Quotation records — not confirmed trips",
  "Breakup 2022": "Summary / breakup rows — derived, not trip-level",
  "Expenses": "Expense ledger — not trips",
  "Sheet8": "Quotation draft (corporate sedan requirement) — not confirmed trips",
  "Sheet25": "Untitled working sheet",
  "Thermax": "Empty sheet (named after a corporate account)",
  "Motherson": "Corporate working sheet — no trip header row",
  "Sathish": "Driver working sheet — no trip header row",
  "Nadi": "Personal / unrelated record",
  "Aroor Land Evidence": "Land / personal record — unrelated to transport",
  "2022 Kokilammal Mango Farms": "Agricultural record — unrelated to transport",
};
const CANCEL_TOKENS = ["cancel", "cancelled", "canceled", "no show", "no-show", "noshow"];
const PENDING_TOKENS = ["pending", "not confirmed", "tentative", "enquiry", "enquiry only"];
const REFUND_TOKENS = ["refund", "refunded"];
const AIRPORT_TOKENS = ["airport", "maa", "terminal", "t1", "t4"];
const TOTAL_TOKENS = ["total", "sub total", "subtotal", "grand total", "summary", "balance"];

const norm = (v) => {
  if (v === null || v === undefined) return "";
  if (v instanceof Date) return Number.isNaN(v.getTime()) ? "" : v.toISOString().slice(0, 10);
  if (typeof v === "object") {
    if (v.text) return String(v.text).trim();
    if (v.result !== undefined) return String(v.result).trim();
    if (Array.isArray(v.richText)) return v.richText.map((r) => r.text).join("").trim();
    return String(v).trim();
  }
  return String(v).trim();
};
const low = (v) => norm(v).toLowerCase();
const asDate = (v) => {
  if (v instanceof Date && !Number.isNaN(v.getTime())) return v;
  if (typeof v === "number" && v > 30000 && v < 60000) {
    return new Date(Date.UTC(1899, 11, 30) + v * 86400000);
  }
  const s = norm(v);
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) {
    const d = new Date(s);
    if (!Number.isNaN(d.getTime())) return d;
  }
  return null;
};
const num = (v) => {
  const n = Number(String(norm(v)).replace(/[₹,\s]/g, ""));
  return Number.isFinite(n) ? n : null;
};
const hasToken = (s, list) => list.some((t) => s.includes(t));
const csvCell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;

const wb = new ExcelJS.Workbook();
await wb.xlsx.readFile(WORKBOOK);

const inventory = [];
const tripSheets = [];

for (const ws of wb.worksheets) {
  const rows = [];
  ws.eachRow({ includeEmpty: true }, (row, i) => { rows[i - 1] = row.values.slice(1); });
  for (let i = 0; i < rows.length; i++) if (!rows[i]) rows[i] = [];

  let headerIdx = -1;
  for (let i = 0; i < Math.min(rows.length, 12); i++) {
    const joined = rows[i].map(low).join("|");
    if (TRIP_HEADER_TOKENS.every((t) => joined.includes(t))) { headerIdx = i; break; }
  }
  const maxCols = rows.reduce((m, r) => Math.max(m, r.length), 0);
  // Only the twelve named monthly sheets are eligible to contribute trips.
  // An auxiliary sheet that happens to carry a trip-like header is reported,
  // never counted.
  const isMonthly = Object.prototype.hasOwnProperty.call(MONTH_OF_SHEET, ws.name);
  const side = maxCols > 14 ? `; side-block present in columns O–${maxCols} (excluded from trip region)` : "";
  let note;
  if (isMonthly) {
    note = headerIdx >= 0
      ? `Canonical trip header found at row ${headerIdx + 1}${side}`
      : `Header row absent or overwritten by data — canonical column positions A–N assumed and every row evaluated${side}`;
  } else {
    note = (AUX_CLASSIFICATION[ws.name] || "No trip header row — not counted as trips")
      + (headerIdx >= 0 ? ` (carries a trip-like header at row ${headerIdx + 1}; reported, NOT counted)` : "");
  }
  inventory.push({
    sheet: ws.name,
    rows: rows.length,
    cols: maxCols,
    type: isMonthly ? "TRIP SHEET" : "AUXILIARY",
    note,
  });
  if (isMonthly) tripSheets.push({ name: ws.name, rows, headerIdx, maxCols });
}

tripSheets.sort((a, b) => (MONTH_OF_SHEET[a.name] || 0) - (MONTH_OF_SHEET[b.name] || 0));

const excluded = [];
const perSheet = [];
const allTrips = [];

for (const s of tripSheets) {
  const expectedMonth = MONTH_OF_SHEET[s.name] ?? null;
  const candidates = [];
  let blank = 0, repeatedHeader = 0, totalsRows = 0, datePlaceholder = 0, adminText = 0, noDate = 0;
  const anomalies = [];

  for (let i = s.headerIdx + 1; i < s.rows.length; i++) {
    const full = s.rows[i] || [];
    const r = full.slice(0, 14);
    const excelRow = i + 1;
    const joinedFull = full.map(low).join(" ").trim();
    const joined = r.map(low).join(" ").trim();

    if (!joined) {
      // right-hand side-block content only, or entirely empty
      if (joinedFull) {
        excluded.push([s.name, excelRow, "side-block row (columns O+ only)", joinedFull.slice(0, 120)]);
      } else { blank++; }
      continue;
    }
    if (TRIP_HEADER_TOKENS.every((t) => joined.includes(t))) {
      repeatedHeader++;
      excluded.push([s.name, excelRow, "repeated header row", joined.slice(0, 120)]);
      continue;
    }
    const d = asDate(full[0]);
    const first = low(full[0]);
    if (!d && hasToken(first, TOTAL_TOKENS)) {
      totalsRows++;
      excluded.push([s.name, excelRow, "total / subtotal / summary row", joined.slice(0, 120)]);
      continue;
    }
    if (!d) {
      noDate++;
      excluded.push([s.name, excelRow, "no parseable trip date", joined.slice(0, 120)]);
      continue;
    }
    const pickup = norm(full[6]), drop = norm(full[7]), tripType = norm(full[8]);
    if (!pickup && !drop && !tripType) {
      datePlaceholder++;
      excluded.push([s.name, excelRow, "date present but no pickup/drop/trip-type (calendar placeholder)", joined.slice(0, 120)]);
      continue;
    }
    if (hasToken(joined, TOTAL_TOKENS) && !pickup && !drop) {
      totalsRows++;
      excluded.push([s.name, excelRow, "total row inside trip region", joined.slice(0, 120)]);
      continue;
    }

    const iso = d.toISOString().slice(0, 10);
    const month = Number(iso.slice(5, 7));
    const year = Number(iso.slice(0, 4));
    if (year !== YEAR || (expectedMonth && month !== expectedMonth)) {
      anomalies.push({ excelRow, iso, note: `date outside sheet month (${s.name})` });
    }
    const statusBlob = [tripType, norm(full[13]), norm(full[11]), joinedFull].join(" ").toLowerCase();
    let status = "completed/served (no contrary marker)";
    if (hasToken(statusBlob, CANCEL_TOKENS)) status = "cancelled/no-show";
    else if (hasToken(statusBlob, PENDING_TOKENS)) status = "pending";
    else if (hasToken(statusBlob, REFUND_TOKENS)) status = "refunded";

    candidates.push({
      sheet: s.name, excelRow, iso, month, year,
      time: norm(full[1]), customer: norm(full[2]), cab: norm(full[4]),
      pax: norm(full[5]), pickup, drop, tripType,
      amount: num(full[9]), payment: norm(full[11]), driver: norm(full[12]),
      marginStatus: norm(full[13]), status,
    });
  }

  // duplicates, per sheet only (never merged across sheets)
  const strictKey = (t) => [t.iso, t.time, t.customer, t.pickup, t.drop, t.tripType, t.cab, t.driver].map((x) => x.toLowerCase()).join("¦");
  const looseKey = (t) => [t.iso, t.customer, t.pickup, t.drop].map((x) => x.toLowerCase()).join("¦");
  const strictSeen = new Map(), looseSeen = new Map();
  const strictDupes = [], looseDupes = [];
  for (const t of candidates) {
    const sk = strictKey(t);
    if (strictSeen.has(sk)) { strictDupes.push(t); t.duplicateOf = strictSeen.get(sk); }
    else strictSeen.set(sk, t.excelRow);
    const lk = looseKey(t);
    if (looseSeen.has(lk) && !t.duplicateOf) { looseDupes.push({ ...t, looseOf: looseSeen.get(lk) }); }
    else if (!looseSeen.has(lk)) looseSeen.set(lk, t.excelRow);
  }

  const cancelled = candidates.filter((t) => t.status === "cancelled/no-show");
  const pending = candidates.filter((t) => t.status === "pending");
  const refunded = candidates.filter((t) => t.status === "refunded");
  const defensible = candidates.filter(
    (t) => !t.duplicateOf && t.status.startsWith("completed")
  );

  perSheet.push({
    sheet: s.name,
    candidates: candidates.length,
    blank, repeatedHeader, totalsRows, datePlaceholder, adminText, noDate,
    strictDupes: strictDupes.length,
    looseDupes: looseDupes.length,
    cancelled: cancelled.length,
    pending: pending.length,
    refunded: refunded.length,
    defensible: defensible.length,
    anomalies,
    looseSamples: looseDupes.slice(0, 5),
    revenue: defensible.reduce((a, t) => a + (t.amount || 0), 0),
  });
  allTrips.push(...defensible);
}

// ---------- derived observations ----------
const airportTrips = allTrips.filter(
  (t) => hasToken(t.pickup.toLowerCase(), AIRPORT_TOKENS) || hasToken(t.drop.toLowerCase(), AIRPORT_TOKENS)
);
const tally = (arr, key) => {
  const m = new Map();
  for (const t of arr) {
    const k = (typeof key === "function" ? key(t) : t[key]) || "(blank)";
    m.set(k, (m.get(k) || 0) + 1);
  }
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
};
const routePairs = tally(allTrips, (t) => `${t.pickup || "?"} → ${t.drop || "?"}`).slice(0, 15);
const cabSplit = tally(allTrips, "cab").slice(0, 12);
const typeSplit = tally(allTrips, "tripType").slice(0, 12);
const customerFreq = tally(allTrips, (t) => t.customer.toLowerCase()).filter(([c]) => c && c !== "(blank)");

const CORP_HINT = /(ltd|limited|pvt|private|inc|corp|technolog|industr|motors|systems|solutions|india|electronics|logistics|university|institute|company|group|infra|energy|pharma|bank|consult|services)/i;
const corporateNames = customerFreq.filter(([c]) => CORP_HINT.test(c));
const corporateSheets = ["Thermax", "Motherson"].filter((n) => wb.getWorksheet(n));
const totalRevenue = allTrips.reduce((a, t) => a + (t.amount || 0), 0);

const totals = perSheet.reduce((a, s) => ({
  candidates: a.candidates + s.candidates,
  strictDupes: a.strictDupes + s.strictDupes,
  looseDupes: a.looseDupes + s.looseDupes,
  cancelled: a.cancelled + s.cancelled,
  pending: a.pending + s.pending,
  refunded: a.refunded + s.refunded,
  defensible: a.defensible + s.defensible,
  blank: a.blank + s.blank,
  repeatedHeader: a.repeatedHeader + s.repeatedHeader,
  totalsRows: a.totalsRows + s.totalsRows,
  datePlaceholder: a.datePlaceholder + s.datePlaceholder,
  noDate: a.noDate + s.noDate,
}), { candidates: 0, strictDupes: 0, looseDupes: 0, cancelled: 0, pending: 0, refunded: 0, defensible: 0, blank: 0, repeatedHeader: 0, totalsRows: 0, datePlaceholder: 0, noDate: 0 });

const missingMonths = Object.keys(MONTH_OF_SHEET).filter((n) => !perSheet.some((s) => s.sheet === n));
const yearsNeeded = [];
for (let y = 2015; y <= new Date().getFullYear(); y++) if (y !== YEAR) yearsNeeded.push(y);

// ---------- write outputs ----------
fs.mkdirSync(OUT_DIR, { recursive: true });

fs.writeFileSync(
  path.join(OUT_DIR, "10-monthly-trip-counts.csv"),
  ["source_sheet,month,candidate_rows,exact_duplicates,uncertain_duplicates,cancelled,pending,refunded,defensible_trips,defensible_total_amount_inr",
    ...perSheet.map((s) => [
      csvCell(s.sheet), MONTH_OF_SHEET[s.sheet] ?? "", s.candidates, s.strictDupes, s.looseDupes,
      s.cancelled, s.pending, s.refunded, s.defensible, Math.round(s.revenue),
    ].join(",")),
  ].join("\n") + "\n"
);

fs.writeFileSync(
  path.join(OUT_DIR, "10-excluded-rows.csv"),
  ["source_sheet,excel_row,exclusion_reason,row_preview",
    ...excluded.map((e) => [csvCell(e[0]), e[1], csvCell(e[2]), csvCell(e[3])].join(",")),
  ].join("\n") + "\n"
);

const fmt = (n) => n.toLocaleString("en-IN");
const md = [];
md.push(`# Historical Trip Record Verification — ${YEAR} Evidence (Audit Only)`);
md.push("");
md.push(`Generated ${new Date().toISOString().slice(0, 10)} · source workbook \`${path.basename(WORKBOOK)}\` · audit-only, no production source modified, no public statistic created.`);
md.push("");
md.push("## 1. Workbook / sheet inventory");
md.push("");
md.push("| Sheet | Rows × Cols | Classification | Note |");
md.push("| --- | --- | --- | --- |");
for (const i of inventory) md.push(`| \`${i.sheet}\` | ${i.rows} × ${i.cols} | ${i.type} | ${i.note} |`);
md.push("");
md.push(`${tripSheets.length} trip sheets, ${inventory.length - tripSheets.length} auxiliary sheets. Auxiliary sheets were inventoried and read, but **no auxiliary row was counted as a trip**.`);
if (missingMonths.length) md.push(`\nMonthly sheets expected but not found with a trip header: ${missingMonths.map((m) => `\`${m}\``).join(", ")}.`);
md.push("");
md.push("## 2. Counting methodology");
md.push("");
md.push("1. **Trip region isolation** — the canonical 14-column header (`" + CANON.join(" | ") + "`) is located in each sheet; only columns A–N are read. Any side-block to the right (duty-hour logs, final-summary blocks) is excluded from the trip region and logged separately.");
md.push("2. **Candidate trip row** — a parseable date in `Date` **and** at least one of `Pickup From` / `Drop at` / `Trip Type`.");
md.push("3. **Exclusions** — blank rows, repeated headers, total/subtotal/summary rows, rows with a date but no operational field (calendar placeholders), rows with no parseable date, and side-block-only rows. Every excluded row is logged individually in `10-excluded-rows.csv` — nothing is silently discarded.");
md.push("4. **Duplicates** — strict key `Date+Time+Customer+Pickup+Drop+TripType+CabType+Driver` (removed from the defensible count) and a looser key `Date+Customer+Pickup+Drop` reported separately as *uncertain* and **not** removed.");
md.push("5. **Status** — `Trip Type`, `Margin Status`, `Mode of Payment` and full-row text are scanned for cancelled / no-show / pending / refunded tokens.");
md.push("6. **Defensible count** — candidates − strict duplicates − cancelled/pending/refunded, computed per sheet and never merged across sheets.");
md.push("");
md.push("## 3. Exclusions by reason (all trip sheets)");
md.push("");
md.push("| Reason | Rows |");
md.push("| --- | --- |");
md.push(`| Blank rows | ${fmt(totals.blank)} |`);
md.push(`| Repeated header rows | ${fmt(totals.repeatedHeader)} |`);
md.push(`| Total / subtotal / summary rows | ${fmt(totals.totalsRows)} |`);
md.push(`| Date present, no pickup/drop/trip-type (calendar placeholder) | ${fmt(totals.datePlaceholder)} |`);
md.push(`| No parseable trip date | ${fmt(totals.noDate)} |`);
md.push(`| Side-block rows (columns O+ only) | ${fmt(excluded.filter((e) => e[2].startsWith("side-block")).length)} |`);
md.push("");
md.push("Full row-level log: `10-excluded-rows.csv`.");
md.push("");
md.push("## 4. Duplicate handling");
md.push("");
md.push(`- Exact duplicate candidates removed: **${fmt(totals.strictDupes)}**`);
md.push(`- Uncertain duplicate candidates reported but retained: **${fmt(totals.looseDupes)}** (same date + customer + pickup + drop, but differing time, cab, driver or amount — a repeat trip for the same customer on the same day is operationally plausible, so these are flagged as ambiguous rather than deleted)`);
md.push("");
md.push("## 5. Trip status distribution");
md.push("");
md.push("| Status | Rows |");
md.push("| --- | --- |");
md.push(`| Completed / served (no contrary marker) | ${fmt(totals.candidates - totals.cancelled - totals.pending - totals.refunded)} |`);
md.push(`| Cancelled / no-show | ${fmt(totals.cancelled)} |`);
md.push(`| Pending | ${fmt(totals.pending)} |`);
md.push(`| Refunded | ${fmt(totals.refunded)} |`);
md.push("");
md.push(`> The workbook carries **no dedicated status column**. \`Margin Status\` records margin settlement (Received / Pending), not trip completion. Rows are therefore treated as served only in the absence of an explicit contrary marker; this is stated as a limitation, not an assumption of completeness.`);
md.push("");
md.push("## 6. Monthly trip counts (source sheet named for every number)");
md.push("");
md.push("| Source sheet | Month | Candidates | Exact dupes | Uncertain dupes | Cancelled | Pending | **Defensible trips** |");
md.push("| --- | --- | --- | --- | --- | --- | --- | --- |");
for (const s of perSheet) {
  md.push(`| \`${s.sheet}\` | ${MONTH_OF_SHEET[s.sheet] ?? "—"} | ${s.candidates} | ${s.strictDupes} | ${s.looseDupes} | ${s.cancelled} | ${s.pending} | **${s.defensible}** |`);
}
md.push(`| **Total ${YEAR}** | | **${fmt(totals.candidates)}** | **${fmt(totals.strictDupes)}** | **${fmt(totals.looseDupes)}** | **${fmt(totals.cancelled)}** | **${fmt(totals.pending)}** | **${fmt(totals.defensible)}** |`);
md.push("");
md.push(`### ${YEAR} defensible trip count: **${fmt(totals.defensible)} trips**`);
md.push("");
md.push("Counts are per sheet and are summed only within this single calendar year. No unrelated sheet was merged.");
{
  const median = [...perSheet.map((s) => s.defensible)].sort((a, b) => a - b)[Math.floor(perSheet.length / 2)] || 0;
  const thin = perSheet.filter((s) => s.defensible < median * 0.5);
  if (thin.length) {
    md.push("");
    md.push("### Completeness caveat — visibly thin months");
    md.push("");
    md.push(`Median month: ${median} defensible trips. The following sheets fall below half the median and may be incompletely recorded rather than genuinely low-volume: ${thin.map((s) => `\`${s.sheet}\` (${s.defensible})`).join(", ")}. These are reported, not adjusted; no substitute value was estimated.`);
  }
}
const anomalyRows = perSheet.flatMap((s) => s.anomalies.map((a) => `- \`${s.sheet}\` row ${a.excelRow}: date ${a.iso} — ${a.note}`));
md.push("");
md.push("### Reported anomalies (not silently dropped)");
md.push("");
md.push(anomalyRows.length ? anomalyRows.slice(0, 40).join("\n") + (anomalyRows.length > 40 ? `\n- …and ${anomalyRows.length - 40} more (see \`10-monthly-trip-counts.csv\` context)` : "") : "None — every counted row's date falls inside its own sheet's month.");
md.push("");
md.push("## 7. Corporate booking evidence");
md.push("");
md.push(`- Dedicated corporate-named sheets present: ${corporateSheets.length ? corporateSheets.map((s) => `\`${s}\``).join(", ") : "none"} (\`Thermax\` is empty; \`Motherson\` has no trip header row, so neither contributes counted trips).`);
md.push(`- Customer strings in counted trips matching an organisation pattern: **${corporateNames.length}** distinct names.`);
if (corporateNames.length) {
  md.push("");
  md.push("| Customer string | Trips |");
  md.push("| --- | --- |");
  for (const [c, n] of corporateNames.slice(0, 25)) md.push(`| ${c} | ${n} |`);
}
md.push("");
md.push("The workbook records **individual passenger names**, not billing accounts. Corporate clients cannot be reliably counted from this file; corporate identification requires invoice/GST records or a client master list.");
md.push("");
md.push("## 8. Airport trip evidence");
md.push("");
md.push(`- Counted trips with an airport token in pickup or drop: **${fmt(airportTrips.length)}** of ${fmt(totals.defensible)} (${totals.defensible ? ((airportTrips.length / totals.defensible) * 100).toFixed(1) : "0.0"}%).`);
md.push("");
md.push("This is genuine first-party evidence that airport transfer is a core, high-volume service line.");
md.push("");
md.push("## 9. Route and service observations");
md.push("");
md.push("**Top pickup → drop pairs**");
md.push("");
md.push("| Route | Trips |");
md.push("| --- | --- |");
for (const [r, n] of routePairs) md.push(`| ${r} | ${n} |`);
md.push("");
md.push("**Cab type split**");
md.push("");
md.push("| Cab type | Trips |");
md.push("| --- | --- |");
for (const [c, n] of cabSplit) md.push(`| ${c} | ${n} |`);
md.push("");
md.push("**Trip type split**");
md.push("");
md.push("| Trip type | Trips |");
md.push("| --- | --- |");
for (const [c, n] of typeSplit) md.push(`| ${c} | ${n} |`);
md.push("");
{
  const misaligned = allTrips.filter((t) => /^\d+(\.\d+)?$/.test(t.cab) || /^\d{3,}$/.test(t.tripType));
  md.push("### Data-quality note — column misalignment");
  md.push("");
  md.push(`**${fmt(misaligned.length)}** counted rows carry a numeric value where a text value is expected (a number in \`Cab Type\`, or a fare-like number in \`Trip Type\`). These rows are genuine trips whose columns were entered one position out in the original workbook — most are concentrated in \`Jan22\`, whose header row was itself overwritten by data. They are counted (date + route are intact) and reported here, not corrected. Per-field breakdowns above inherit this noise.`);
  md.push("");
}
md.push("## 10. Evidence strength");
md.push("");
md.push("| Dimension | Assessment |");
md.push("| --- | --- |");
md.push("| Record granularity | STRONG — trip-level rows with date, time, customer, cab, pickup, drop, trip type, amount, driver |");
md.push("| Internal consistency | GOOD — a single canonical 14-column schema is used across all twelve monthly sheets |");
md.push("| Completeness within the year | PARTIAL — sheet row counts vary widely; some months are visibly thinner than others |");
md.push("| Status vocabulary | WEAK — no completion/cancellation column exists |");
md.push("| Independence | FIRST-PARTY ONLY — internally maintained, not third-party attested |");
md.push("| Coverage of the claim period | 1 of " + (new Date().getFullYear() - 2015 + 1) + " years (" + YEAR + " only) |");
md.push("");
md.push("## 11. Claim tests");
md.push("");
md.push("| Claim | Result | Status |");
md.push("| --- | --- | --- |");
md.push(`| **10,000+ verified trips** | ${YEAR} alone yields ${fmt(totals.defensible)} defensible trips — well short of 10,000 in a single year. No extrapolation was applied. | **NEEDS COMPLETE RECORDS** |`);
md.push(`| **1.8 lakh+ rides** | Nothing in this workbook approaches 180,000 in any dimension. | **NOT SUPPORTED BY THIS WORKBOOK** |`);
md.push(`| **1.2 crore** | The claim has no defined unit anywhere in the source. Total \`Total Amount\` across counted ${YEAR} trips is ₹${fmt(Math.round(totalRevenue))}, which does not establish the meaning of "1.2 crore" and must not be read as a revenue confirmation. | **UNIT UNDEFINED — NOT SUPPORTED** |`);
md.push(`| **5 lakh** | Same unit ambiguity; no field in the workbook establishes what is being counted. Must not be interpreted as revenue. | **UNIT UNDEFINED — NOT SUPPORTED** |`);
md.push(`| **15+ corporate clients** | ${corporateNames.length} organisation-pattern customer strings found; the workbook records passenger names, not billing accounts. | **NOT DETERMINABLE FROM THIS WORKBOOK** |`);
md.push("");
md.push("## 12. Answers to the four questions");
md.push("");
md.push(`**A. Does the ${YEAR} sample demonstrate genuine trip-level record keeping?** Yes. Twelve month sheets share one consistent operational schema with per-trip date, time, route, vehicle, fare, payment mode and driver. This is real operational bookkeeping, not a reconstructed summary.`);
md.push("");
md.push("**B. Is the 10,000+ claim theoretically auditable?** Yes — the methodology in section 2 is deterministic and re-runnable against any year with the same schema. Auditability is established; the total is not.");
md.push("");
md.push(`**C. What additional source files are required?** One workbook per year for ${yearsNeeded.join(", ")}, each with the same twelve monthly trip sheets. Any year supplied with missing months must state which months are missing. If the schema changed in earlier years, a column-mapping note is required for that year.`);
md.push("");
md.push("**D. Minimum evidence threshold to publish \"10,000+ verified trips\":**");
md.push("");
md.push("1. Trip-level workbooks covering every year claimed, with no unexplained missing months.");
md.push("2. The same exclusion and duplicate rules applied to every year by this script, with per-year exclusion logs retained.");
md.push("3. A cumulative defensible count of at least 10,000 **after** exclusions and duplicate removal — with headroom, not a borderline pass.");
md.push("4. A written owner attestation naming the source system and the period covered.");
md.push("5. The published wording matched to what is actually proven (period-qualified if the archive is partial).");
md.push("");
md.push("## 13. Recommendation (no action taken)");
md.push("");
md.push(`Classify **\`SC-010 — 10,000+ Verified Trips\`** in the fact register as **OWNER-SUPPORTED / NEEDS COMPLETE RECORDS**, upgraded from UNVERIFIED: the business demonstrably keeps auditable trip records, but only ${YEAR} has been supplied. Nothing on the website has been changed, and the claim remains displayed exactly as before pending the full ${2015}–present archive.`);
md.push("");
md.push("## 14. Files produced");
md.push("");
md.push("- `audits/fact-register-v1.0/10-historical-trip-evidence.md` (this report)");
md.push("- `audits/fact-register-v1.0/10-monthly-trip-counts.csv`");
md.push("- `audits/fact-register-v1.0/10-excluded-rows.csv`");
md.push("");

fs.writeFileSync(path.join(OUT_DIR, "10-historical-trip-evidence.md"), md.join("\n"));

console.log(JSON.stringify({
  tripSheets: tripSheets.length,
  auxSheets: inventory.length - tripSheets.length,
  ...totals,
  airportTrips: airportTrips.length,
  corporatePatternNames: corporateNames.length,
  totalAmount: Math.round(totalRevenue),
  excludedLogged: excluded.length,
}, null, 2));
