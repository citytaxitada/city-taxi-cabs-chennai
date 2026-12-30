#!/usr/bin/env node
/**
 * Pondicherry cluster parity audit (READ-ONLY).
 *
 * Checks owner-confirmed Pondicherry corridor facts (2026-11-06) across
 * canonicalFacts, pages, AI stacks, prerender and llms.txt. Never writes.
 * Exit code 1 on any failure.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (p) => readFileSync(resolve(root, p), "utf8");

const results = [];
const check = (name, ok, detail = "") => results.push({ name, ok: !!ok, detail });

const canonical = read("src/data/canonicalFacts.ts");
const stacks = read("src/data/pondyAiStacks.ts");
const roundTrip = read("src/pages/ChennaiToPondicherryRoundTrip.tsx");
const roundTable = read("src/data/pondyRoundTripContent.ts");
const airport = read("src/pages/ChennaiAirportToPondicherryTaxi.tsx");
const airportBlock = read("src/components/routes/PondyAirportConnectivity.tsx");
const reverse = read("src/pages/PondicherryToChennaiTaxi.tsx");
const tour = read("src/pages/ChennaiToPondicherryTourPackage.tsx");
const hubNav = read("src/components/routes/PondyHubNav.tsx");
const prerender = read("scripts/vite-plugin-prerender.mjs");
const llms = read("public/llms.txt");

/** Slice a prerender STATIC_PAGE_META entry by its path key. */
function prerenderEntry(path) {
  const key = `'${path}': {`;
  const start = prerender.indexOf(key);
  if (start < 0) return "";
  const next = prerender.indexOf("\n '/", start + key.length);
  return prerender.slice(start, next < 0 ? undefined : next);
}
/** Slice a PONDY_AI_STACKS entry by slug. */
function stackEntry(slug) {
  const key = `"${slug}": {`;
  const start = stacks.indexOf(key);
  if (start < 0) return "";
  const next = stacks.indexOf('\n  "', start + key.length);
  return stacks.slice(start, next < 0 ? undefined : next);
}
const blockFor = (src, id) => {
  const m = src.match(new RegExp(`\\b${id}: \\{[\\s\\S]*?\\n  \\},`));
  return m ? m[0] : "";
};

// ── 1. Canonical facts ───────────────────────────────────────────────────
for (const id of ["CHENNAI_PONDICHERRY", "CHENNAI_AIRPORT_PONDICHERRY", "PONDICHERRY_CHENNAI"]) {
  const pin = blockFor(canonical, id);
  check(`canonical pins ${id} = 3200/4800/5500`,
    /sedan: \{ fare: 3200/.test(pin) && /suv: \{ fare: 4800/.test(pin) && /crysta: \{ fare: 5500/.test(pin));
  check(`canonical distance ${id} = 150`, new RegExp(`\\n  ${id}: 150,`).test(canonical));
  const sets = (name) => {
    const m = canonical.match(new RegExp(`export const ${name} = new Set\\(\\[([\\s\\S]*?)\\]\\)`));
    return m ? m[1] : "";
  };
  check(`${id} in ALL_INCLUSIVE_ROUTES`, sets("ALL_INCLUSIVE_ROUTES").includes(`"${id}"`));
  check(`${id} in PUBLISHED_FIXED_ONE_WAY_ROUTES`, sets("PUBLISHED_FIXED_ONE_WAY_ROUTES").includes(`"${id}"`));
}
check("canonical evidence date 2026-11-06", canonical.includes('PONDY_CORRIDOR_CONFIRMED_AT = "2026-11-06"'));
check("reverse route registered explicitly (origin Pondicherry → Chennai)",
  /routeId: "PONDICHERRY_CHENNAI",\s*origin: "Pondicherry",\s*destination: "Chennai"/.test(canonical) &&
  canonical.includes('path: "/pondicherry-to-chennai-taxi"') &&
  canonical.includes("...REVERSE_ROUTE_FACTS.map(reverseFact)"));
check("reverse route registered exactly once",
  (canonical.match(/routeId: "PONDICHERRY_CHENNAI"/g) || []).length === 1);

// ── 2. Stale distances (airport/reverse surfaces) ────────────────────────
const corridorSurfaces = {
  "airport page": airport,
  "airport connectivity block": airportBlock,
  "reverse page": reverse,
  "AI stack airport": stackEntry("chennai-airport-to-pondicherry-taxi"),
  "AI stack reverse": stackEntry("pondicherry-to-chennai-taxi"),
  "prerender airport": prerenderEntry("/chennai-airport-to-pondicherry-taxi"),
  "prerender reverse": prerenderEntry("/pondicherry-to-chennai-taxi"),
  "prerender hub": prerenderEntry("/chennai-to-pondicherry-taxi"),
  "llms.txt": llms,
};
for (const [name, src] of Object.entries(corridorSurfaces)) {
  check(`${name}: no stale 145/155 km`, src && !/\b1[45]5 km/.test(src));
  check(`${name}: states 150 km`, /150 km/.test(src));
}

// ── 3. Airport all-inclusive wording ─────────────────────────────────────
const airportSurfaces = {
  "airport page": airport,
  "airport connectivity block": airportBlock,
  "AI stack airport": stackEntry("chennai-airport-to-pondicherry-taxi"),
  "prerender airport": prerenderEntry("/chennai-airport-to-pondicherry-taxi"),
};
for (const [name, src] of Object.entries(airportSurfaces)) {
  check(`${name}: no "disclosed in the quotation" parking wording`, !/disclosed in the quotation/i.test(src));
  check(`${name}: parking, toll & permit included`, /parking/i.test(src) && /permit/i.test(src) && /toll/i.test(src));
  check(`${name}: ₹3,200 / ₹4,800 / ₹5,500`, ["₹3,200", "₹4,800", "₹5,500"].every((f) => src.includes(f)));
}
check("airport page schema offers include 5500", /price: "5500"/.test(airport));
check("airport page keeps 30/60 min waiting", /60 minutes for international/.test(airport) && /30 minutes for domestic|30-min \(domestic\)/.test(airport));
check("airport page keeps name placard", /placard/.test(airport));
check("llms.txt airport all-inclusive incl. parking/toll/permit",
  /Pondicherry Taxi\]\(\/chennai-airport-to-pondicherry-taxi\): 150 km[^\n]*airport parking, toll and interstate permit/.test(llms));

// ── 4. Reverse direction ─────────────────────────────────────────────────
for (const [name, src] of Object.entries({
  "reverse page": reverse,
  "AI stack reverse": stackEntry("pondicherry-to-chennai-taxi"),
  "prerender reverse": prerenderEntry("/pondicherry-to-chennai-taxi"),
})) {
  check(`${name}: ₹3,200 / ₹4,800 / ₹5,500`, ["₹3,200", "₹4,800", "₹5,500"].every((f) => src.includes(f)));
  check(`${name}: same all-inclusive rates as Chennai → Pondicherry`, /same published all-inclusive rates/i.test(src));
}
check("reverse page schema offers include 5500", /price: "5500"/.test(reverse));
check("reverse page title is Pondicherry → Chennai direction", /pageTitle = "Pondicherry to Chennai/.test(reverse));

// ── 5. Round trip ────────────────────────────────────────────────────────
const rtSurfaces = {
  "round-trip page": roundTrip,
  "AI stack round trip": stackEntry("chennai-to-pondicherry-round-trip-taxi"),
  "prerender round trip": prerenderEntry("/chennai-to-pondicherry-round-trip-taxi"),
};
for (const [name, src] of Object.entries(rtSurfaces)) {
  check(`${name}: no Innova ₹6,400 / sedan ₹4,800 round-trip claim`,
    !/Innova[^\n'"]{0,40}₹6,400|₹6,400 \| Innova|Sedan ₹4,800|sedan ₹4,800|Sedan round-trip ₹4,800/.test(src));
  check(`${name}: 1-day Sedan ₹5,680`, src.includes("₹5,680"));
  check(`${name}: 300 km + ₹14/km`, /300 km/.test(src) && /₹14\/km/.test(src));
  check(`${name}: no generic 250 km/day or ₹15/km`, !/250 km\/day|250 km per day|₹15\/km/.test(src));
}
check("round-trip title leads with ₹5,680 1-Day Sedan",
  roundTrip.includes('pageTitle = "Chennai to Pondicherry Round Trip ₹5,680 | 2027 Tariff"') &&
  prerenderEntry("/chennai-to-pondicherry-round-trip-taxi").includes("title: 'Chennai to Pondicherry Round Trip ₹5,680 | 2027 Tariff'"));
// 1-day SUV ₹8,000 must be labelled SUV (never Innova) and carry its own 300 km / ₹18/km rule.
for (const [name, src] of Object.entries({ ...rtSurfaces, "tour page": tour, "AI stack tour": stackEntry("chennai-to-pondicherry-tour-package"), "llms.txt": llms })) {
  check(`${name}: 1-day SUV ₹8,000 labelled SUV`, /SUV[^\n]{0,40}₹8,000|₹8,000[^\n]{0,10}\(1 day|SUV ₹8,000/.test(src));
  check(`${name}: 1-day SUV carries 300 km + ₹18/km`, /₹8,000[^\n]{0,160}300 km[^\n]{0,80}₹18/.test(src) || /SUV[^\n]{0,40}₹8,000[^\n]{0,160}₹18/.test(src));
  check(`${name}: no Innova label on ₹8,000`, !/Innova(?! Crysta)[^\n,.;]{0,30}₹8,000|Innova 1D|Innova 1 day|1-day Innova(?! Crysta)|Innova Crysta[^\n,.;(]{0,20}₹8,000/i.test(src));
  check(`${name}: 1-day Innova Crysta ₹9,000 + 300 km + ₹21/km`, /Innova Crysta[^\n]{0,40}₹9,000[^\n]{0,120}₹21/.test(src));
  check(`${name}: ₹9,000 never labelled SUV`, !/SUV[^\n,.;(]{0,20}₹9,000/.test(src));
}
check("round-trip schema ₹9,000 offer labelled Innova Crysta", /name: "Innova Crysta 1 Day Round Trip", price: "9000"/.test(roundTrip));
check("tour schema ₹9,000 offer labelled Innova Crysta", /name: "Innova Crysta 1 Day Round Trip", price: "9000"/.test(tour));
check("no Innova-labelled 8000 offer anywhere", !/name: "Innova[^"]*", price: "8000"/.test(roundTrip + tour));
check("round-trip schema ₹8,000 offer labelled SUV", /name: "SUV 1 Day Round Trip", price: "8000"/.test(roundTrip));
check("tour schema ₹8,000 offer labelled SUV", /name: "1 Day Pondicherry tour \(SUV\)", price: "8000"/.test(tour));
check("no Innova-labelled 8000 schema offer", !/name: "[^"]*Innova[^"]*", price: "8000"/.test(roundTrip + tour));
check("round-trip table 1D Sedan ₹5,680 / SUV ₹8,000", /fare: ['"]₹5,680['"], suv: ['"]₹8,000['"]/.test(roundTable));
for (const [d, sd, su] of [["2", "8,900", "11,900"], ["3", "12,400", "17,300"], ["4", "16,200", "22,600"]]) {
  check(`round-trip ${d}D Sedan ₹${sd} / SUV ₹${su} unchanged`, roundTable.includes(`fare: '₹${sd}', suv: '₹${su}'`));
}
check("hub nav one-way SUV ₹4,800 and 1D SUV ₹8,000", hubNav.includes("₹4,800") && hubNav.includes("1D SUV ₹8,000"));
check("round-trip schema has no 6400 offer", !/price: "6400"/.test(roundTrip));
for (const p of ["5680", "8900", "12400", "16200", "8000", "11900", "17300", "22600"]) {
  check(`round-trip schema offer ${p}`, roundTrip.includes(`price: "${p}"`));
}
for (const [name, src] of Object.entries({ "AI stack hub": stackEntry("chennai-to-pondicherry-taxi"), "AI stack tour": stackEntry("chennai-to-pondicherry-tour-package") })) {
  check(`${name}: no 250 km/day claim`, !/250 km/.test(src));
}

// ── 6. Tour ──────────────────────────────────────────────────────────────
const tourTitle = "Chennai to Pondicherry Tour Package | 2027 Tariff";
check("tour title 1–4 day (React)", tour.includes(`pageTitle = "${tourTitle}"`));
check("tour title 1–4 day (prerender)", prerender.includes(`title: '${tourTitle}'`));
check("no 1–3 day tour copy", !/1–3 Day|1 – 3 days|1–3 days/.test(tour + prerender + stackEntry("chennai-to-pondicherry-tour-package")));
for (const p of ["5680", "8900", "12400", "16200", "8000", "11900", "17300", "22600"]) {
  check(`tour schema offer ${p}`, tour.includes(`price: "${p}"`));
}
check("hub nav lists 4D ₹16,200 and 1–4 day tour", hubNav.includes("4D ₹16,200") && hubNav.includes("1–4 day"));

// ── 7. React ↔ prerender title/description parity ───────────────────────
const metaOf = (src) => ({
  title: (src.match(/const pageTitle = "([^"]+)"/) || [])[1],
  description: (src.match(/const pageDescription = "([^"]+)"/) || [])[1],
});
for (const [path, src] of [
  ["/chennai-to-pondicherry-round-trip-taxi", roundTrip],
  ["/chennai-airport-to-pondicherry-taxi", airport],
  ["/pondicherry-to-chennai-taxi", reverse],
  ["/chennai-to-pondicherry-tour-package", tour],
]) {
  const m = metaOf(src);
  const entry = path === "/chennai-to-pondicherry-tour-package"
    ? (prerender.match(/'\/chennai-to-pondicherry-tour-package': \{[^\n]*/) || [""])[0]
    : prerenderEntry(path);
  check(`${path}: title parity`, m.title && entry.includes(`title: '${m.title}'`));
  check(`${path}: description parity`, m.description && entry.includes(`description: '${m.description}'`));
  check(`${path}: title ≤ 60 chars`, m.title && [...m.title].length <= 60, m.title);
  check(`${path}: description ≤ 160 chars`, m.description && [...m.description].length <= 160);
}

// ── Report ───────────────────────────────────────────────────────────────
const failed = results.filter((r) => !r.ok);
for (const r of results) console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.name}${r.detail && !r.ok ? ` — ${r.detail}` : ""}`);
console.log(`\nPondicherry cluster parity: ${results.length - failed.length}/${results.length} passed`);
process.exit(failed.length ? 1 : 0);
