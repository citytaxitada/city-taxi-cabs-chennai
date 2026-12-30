#!/usr/bin/env node
/**
 * audit-pondy-commercial-facts.mjs — BLOCKING gate.
 *
 * Complements `audit-pondy-fact-sync.mjs`. That script guarantees the pinned
 * forward numbers; this one guarantees the COMMERCIAL POLICY around them:
 *
 *   Chennai → Pondicherry · 150 km · Sedan ₹3,200 · SUV ₹4,800 · Crysta ₹5,500
 *   published fixed one-way · all-inclusive · no extra-charge language ·
 *   no per-km presentation · visible copy === JSON-LD === prerender.
 *
 * Scope is the FORWARD leg and the generic fare-cluster page. Reverse
 * (Pondicherry → Chennai), MAA → Pondicherry, round-trip, tour package and
 * Tempo are separate commercial products and are NOT checked here.
 */

import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const read = (p) => (existsSync(resolve(ROOT, p)) ? readFileSync(resolve(ROOT, p), "utf8") : null);

const PIN = { sedan: "₹3,200", suv: "₹4,800", crysta: "₹5,500", distance: "150 km" };

/** Retired forward fares. Any of these on a forward surface is a failure. */
const RETIRED_FORWARD = [
  { pattern: /Pondicherry ₹3,000/gi, why: "retired forward sedan fare" },
  { pattern: /Chennai to Pondicherry[^.\n]{0,80}₹3,000/gi, why: "retired forward sedan fare" },
  { pattern: /Chennai to Pondicherry[^.\n]{0,80}₹4,500/gi, why: "retired forward SUV fare" },
  { pattern: /Chennai to Pondicherry[^.\n]{0,80}₹5,000/gi, why: "retired forward Crysta fare" },
];

/** Sibling products that legitimately carry different numbers. */
const SIBLING =
  /airport|\bMAA\b|Pondicherry to Chennai|Pondicherry → Chennai|round[- ]trip|roundTrip|tour package|tempo|Pichavaram/i;

const FORWARD_FILES = [
  "src/pages/ChennaiToPondicherryTaxi.tsx",
  "src/pages/ChennaiToPondicherryOneWay.tsx",
  "src/pages/OneWayCabChennai.tsx",
  "src/pages/DropTaxiChennai.tsx",
  "src/pages/OutstationTaxiChennai.tsx",
  "src/pages/Routes.tsx",
  "src/config/seoConfig.ts",
  "src/data/fareDestinations.ts",
  "public/llms.txt",
];

const errors = [];
const fail = (m) => errors.push(m);

// ─── 1. Published pricing model exists and is wired ─────────────────────────
const canonical = read("src/data/canonicalFacts.ts");
if (!canonical) fail("src/data/canonicalFacts.ts is missing");
else if (!/PUBLISHED_FIXED_ONE_WAY_ROUTES\s*=\s*new Set\(\[([^\]]*)"CHENNAI_PONDICHERRY"/.test(canonical)) {
  fail("CHENNAI_PONDICHERRY is not registered as a PUBLISHED_FIXED_ONE_WAY route");
}

const copy = read("src/data/commercialCopy.ts");
if (!copy) fail("src/data/commercialCopy.ts is missing");
else {
  for (const field of ["pricingModel", "showPerKm", "extrasSentence"]) {
    if (!new RegExp(`${field}[,:]`).test(copy)) {
      fail(`commercialCopy.ts does not expose ${field} — the page cannot derive the policy`);
    }
  }
}

// ─── 2. The fare page renders the policy, not a hardcoded rule ──────────────
const farePage = read("src/pages/FareClusterPage.tsx");
if (!farePage) fail("src/pages/FareClusterPage.tsx is missing");
else {
  if (!/PUBLISHED_FIXED_ONE_WAY/.test(farePage)) {
    fail("FareClusterPage.tsx does not branch on the published pricing model");
  }
  // Extra-charge lines and per-km cells must be inside a non-published branch.
  for (const [needle, label] of [
    ["Toll, parking and ₹{data.driverBata} driver bata are extra", "extras intro"],
    ["Toll, parking, inter-state permit and GST extra at actuals", "extras bullet"],
  ]) {
    if (farePage.includes(needle) && !/fixedOneWay \?/.test(farePage)) {
      fail(`FareClusterPage.tsx renders the ${label} unconditionally`);
    }
  }
  if (/(?<!showPerKm && )<td className="p-3">₹\{v\.perKm\}\/km<\/td>/.test(farePage)) {
    fail("FareClusterPage.tsx renders the per-km column unconditionally");
  }
  if (/(?<!: )`Chennai to \$\{data\.destination\} Fare ₹\$\{data\.fares\.sedan\.perKm\}/.test(farePage)) {
    fail("FareClusterPage.tsx builds the title from per-km unconditionally");
  }
}

// ─── 3. The Pondicherry fare record carries the published policy ────────────
const fareData = read("src/data/fareDestinations.ts");
if (fareData && !/published: getPublishedRouteCopy\("CHENNAI_PONDICHERRY"\)/.test(fareData)) {
  fail("fareDestinations.ts pondicherry entry does not carry the published policy");
}

// ─── 4. No retired forward fare survives ────────────────────────────────────
for (const file of FORWARD_FILES) {
  const src = read(file);
  if (src === null) {
    fail(`${file} is missing`);
    continue;
  }
  for (const line of src.split("\n")) {
    if (SIBLING.test(line)) continue;
    for (const { pattern, why } of RETIRED_FORWARD) {
      const hit = line.match(new RegExp(pattern.source, pattern.flags));
      if (hit) fail(`${file}: "${hit[0]}" (${why}) → ${line.trim().slice(0, 90)}`);
    }
  }
}

// ─── 5. Prerender agrees with the published policy ──────────────────────────
const prerender = read("scripts/vite-plugin-prerender.mjs");
if (!prerender) fail("scripts/vite-plugin-prerender.mjs is missing");
else {
  const key = "/fare-from-chennai-to-pondicherry";
  const start = prerender.indexOf(`'${key}':`);
  if (start === -1) fail(`prerender: no entry for ${key}`);
  else {
    const rest = prerender.slice(start + key.length + 4);
    const next = rest.search(/\n +'\//);
    const block = next === -1 ? rest : rest.slice(0, next);
    for (const v of Object.values(PIN)) {
      if (!block.includes(v)) fail(`prerender ${key}: missing ${v}`);
    }
    for (const bad of ["₹3,000", "/km", "at actuals", "driver bata are extra", "160 km"]) {
      if (block.includes(bad)) fail(`prerender ${key}: contradictory value "${bad}"`);
    }
  }
  // Forward mentions elsewhere in prerender must not carry a retired fare.
  for (const line of prerender.split("\n")) {
    if (SIBLING.test(line)) continue;
    for (const { pattern, why } of RETIRED_FORWARD) {
      const hit = line.match(new RegExp(pattern.source, pattern.flags));
      if (hit) fail(`prerender: "${hit[0]}" (${why})`);
    }
  }
}

// ─── 6. No unsupported cross-direction fare claim ───────────────────────────
for (const file of [
  "src/pages/PondicherryToChennaiTaxi.tsx",
  "src/components/routes/PondyAirportConnectivity.tsx",
  "src/pages/ChennaiAirportToPondicherryTaxi.tsx",
]) {
  const src = read(file);
  if (!src) continue;
  for (const line of src.split("\n")) {
    if (!/₹/.test(line)) continue;
    if (/in both directions|in either direction|same .{0,40}(rate|fare).{0,30}both directions/i.test(line)) {
      fail(`${file}: unsupported bidirectional fare claim → ${line.trim().slice(0, 90)}`);
    }
  }
}

// ─── 7. JSON-LD offers on forward pages match the pin ───────────────────────
for (const file of ["src/pages/ChennaiToPondicherryOneWay.tsx", "src/pages/ChennaiToPondicherryTaxi.tsx"]) {
  const src = read(file);
  if (!src) continue;
  for (const bad of ['price: "4500"', 'price: "3000"', 'price: "5000"']) {
    if (src.includes(bad)) fail(`${file}: forward schema publishes retired ${bad}`);
  }
}

if (errors.length) {
  console.error(`\n✗ pondy-commercial-facts: ${errors.length} problem(s)\n`);
  for (const e of errors) console.error(`  - ${e}`);
  console.error(
    "\nForward Chennai → Pondicherry authority: 150 km · ₹3,200 / ₹4,800 / ₹5,500 · " +
      "published fixed one-way · all-inclusive · no per-km presentation.\n",
  );
  process.exit(1);
}

console.log(
  "✓ pondy-commercial-facts: forward route publishes a fixed all-inclusive one-way fare " +
    "with no extra-charge or per-km contradiction",
);
