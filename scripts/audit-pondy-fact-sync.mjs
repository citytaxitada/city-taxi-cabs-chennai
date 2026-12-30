#!/usr/bin/env node
/**
 * audit-pondy-fact-sync.mjs — BLOCKING gate.
 *
 * Guarantees exactly ONE published answer for the forward
 * Chennai → Pondicherry leg:
 *
 *   Sedan ₹3,200 · SUV ₹4,800 · Innova Crysta ₹5,500 · 150 km · one-way ·
 *   all-inclusive / no hidden charges
 *
 * Scope is the FORWARD leg only. Reverse (Pondicherry → Chennai),
 * MAA → Pondicherry, round-trip, tour package and Tempo are separate
 * commercial products and are deliberately NOT checked here.
 */

import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const read = (p) => (existsSync(resolve(ROOT, p)) ? readFileSync(resolve(ROOT, p), "utf8") : null);

const PIN = { sedan: 3200, suv: 4800, crysta: 5500, distanceKm: 150 };

/** Files that publish the forward leg and must never carry a retired value. */
const FORWARD_FILES = [
  "src/pages/ChennaiToPondicherryTaxi.tsx",
  "src/pages/ChennaiToPondicherryOneWay.tsx",
  "src/data/fareDestinations.ts",
  "src/data/pondyAiStacks.ts",
  "src/components/routes/PondyHubNav.tsx",
  "src/components/FAQ.tsx",
  "public/llms.txt",
];

/** Prerender keys for the three forward URLs. */
const FORWARD_PRERENDER_KEYS = [
  "/chennai-to-pondicherry-taxi",
  "/chennai-to-pondicherry-one-way-taxi",
  "/fare-from-chennai-to-pondicherry",
];

/** Retired forward values that must not survive anywhere in scope. */
const RETIRED = [
  { pattern: /₹2,240/g, why: "retired engine-derived sedan fare" },
  { pattern: /₹2,880/g, why: "retired engine-derived SUV fare" },
  { pattern: /₹3,000 sedan/gi, why: "retired forward sedan fare" },
  { pattern: /₹4,500 SUV/gi, why: "retired forward SUV fare" },
  { pattern: /Sedan ₹3,000/gi, why: "retired forward sedan fare" },
  { pattern: /SUV ₹4,500/gi, why: "retired forward SUV fare" },
];

const errors = [];
const fail = (msg) => errors.push(msg);

// ─── 1. Canonical authority is intact ───────────────────────────────────────
const canonical = read("src/data/canonicalFacts.ts");
if (!canonical) fail("src/data/canonicalFacts.ts is missing");
else {
  const pinBlock = canonical.slice(
    canonical.indexOf("CHENNAI_PONDICHERRY: {"),
    canonical.indexOf("CHENNAI_AIRPORT_SRI_CITY: {"),
  );
  for (const [vehicle, fare] of Object.entries(PIN)) {
    if (vehicle === "distanceKm") continue;
    if (!new RegExp(`${vehicle}: \\{ fare: ${fare}`).test(pinBlock)) {
      fail(`canonicalFacts PUBLISHED_PINS.CHENNAI_PONDICHERRY.${vehicle} is not ${fare}`);
    }
  }
  if (!/CHENNAI_PONDICHERRY: 150,/.test(canonical)) {
    fail("canonicalFacts PUBLISHED_DISTANCES.CHENNAI_PONDICHERRY is not 150");
  }
  if (!/ALL_INCLUSIVE_ROUTES\s*=\s*new Set\(\[([^\]]*)"CHENNAI_PONDICHERRY"/.test(canonical)) {
    fail("CHENNAI_PONDICHERRY is not listed in ALL_INCLUSIVE_ROUTES");
  }
}

// ─── 2. commercialCopy derives, never defines ───────────────────────────────
const copy = read("src/data/commercialCopy.ts");
if (!copy) fail("src/data/commercialCopy.ts is missing");
else {
  if (!/from "\.\/canonicalFacts"/.test(copy)) fail("commercialCopy.ts does not read canonicalFacts.ts");
  const codeOnly = copy.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
  for (const n of [3200, 4800, 5500, 150]) {
    if (new RegExp(`\\b${n}\\b`).test(codeOnly)) {
      fail(`commercialCopy.ts hardcodes ${n} — it must derive every value from canonicalFacts.ts`);
    }
  }
}

// ─── 3. No retired forward value survives ───────────────────────────────────
for (const file of FORWARD_FILES) {
  const src = read(file);
  if (src === null) {
    fail(`${file} is missing`);
    continue;
  }
  // Skip lines about sibling products (airport, reverse, round-trip, tour, tempo).
  const SIBLING = /airport|\bMAA\b|Pondicherry to Chennai|round[- ]trip|tour package|tempo/i;
  for (const line of src.split("\n")) {
    if (SIBLING.test(line)) continue;
    for (const { pattern, why } of RETIRED) {
      const hits = line.match(new RegExp(pattern.source, pattern.flags));
      if (hits) fail(`${file}: "${hits[0]}" (${why}) → ${line.trim().slice(0, 90)}`);
    }
  }
  if (/Chennai to Pondicherry[^.]{0,80}\b160 km\b/i.test(src) || /\b160 km\b[^.]{0,60}Pondicherry/i.test(src)) {
    fail(`${file}: forward Chennai → Pondicherry distance still stated as 160 km`);
  }
}

// ─── 4. Prerender blocks carry the pinned set ───────────────────────────────
const prerender = read("scripts/vite-plugin-prerender.mjs");
if (!prerender) fail("scripts/vite-plugin-prerender.mjs is missing");
else {
  for (const key of FORWARD_PRERENDER_KEYS) {
    const start = prerender.indexOf(`'${key}':`);
    if (start === -1) {
      fail(`prerender: no STATIC_PAGE_META entry for ${key}`);
      continue;
    }
    // Block ends at the next top-level route key.
    const rest = prerender.slice(start + key.length + 4);
    const nextKey = rest.search(/\n +'\//);
    const block = nextKey === -1 ? rest : rest.slice(0, nextKey);

    if (!block.includes("₹3,200")) fail(`prerender ${key}: missing sedan ₹3,200`);
    if (!block.includes("₹4,800")) fail(`prerender ${key}: missing SUV ₹4,800`);
    if (!block.includes("₹5,500")) fail(`prerender ${key}: missing Innova Crysta ₹5,500`);
    if (!block.includes("150 km")) fail(`prerender ${key}: missing 150 km`);
    for (const bad of ["₹2,240", "₹2,880", "160 km", "165 km"]) {
      if (block.includes(bad)) fail(`prerender ${key}: retired value "${bad}" still present`);
    }
    for (const { pattern } of RETIRED) {
      const hits = block.match(pattern);
      if (hits) fail(`prerender ${key}: retired value "${hits[0]}" still present`);
    }
    if (key !== "/fare-from-chennai-to-pondicherry" && !/faqs:/.test(block)) {
      fail(`prerender ${key}: no faqs block`);
    }
  }
}

// ─── 5. Structured-data offers agree with the pin ───────────────────────────
const offerChecks = [
  { file: "src/pages/ChennaiToPondicherryOneWay.tsx", prices: ["3200", "4800", "5500"] },
  { file: "src/pages/ChennaiToPondicherryTaxi.tsx", prices: ["3200", "4800"] },
];
for (const { file, prices } of offerChecks) {
  const src = read(file);
  if (!src) continue;
  for (const price of prices) {
    if (!new RegExp(`price: "${price}"|price: "${price}"|"${price}", priceCurrency`).test(src)) {
      fail(`${file}: no Offer/PriceSpecification with price ${price}`);
    }
  }
  if (/price(Specification)?[^\n]{0,60}"4500"/.test(src)) {
    fail(`${file}: schema still publishes retired SUV price 4500`);
  }
  if (/price(Specification)?[^\n]{0,60}"5000"/.test(src)) {
    fail(`${file}: schema still publishes retired Crysta price 5000`);
  }
}

// ─── 6. llms.txt states one answer ──────────────────────────────────────────
const llms = read("public/llms.txt");
if (llms) {
  const lines = llms.split("\n").filter((l) => /chennai-to-pondicherry(-one-way)?-taxi\)/.test(l));
  if (lines.length === 0) fail("llms.txt: no forward Chennai → Pondicherry entry");
  for (const line of lines) {
    if (!line.includes("₹3,200") || !line.includes("₹4,800") || !line.includes("₹5,500")) {
      fail(`llms.txt: forward line does not carry the full pinned set → ${line.trim().slice(0, 110)}`);
    }
  }
}

// ─── 7. AI/GEO stack agrees ─────────────────────────────────────────────────
const stacks = read("src/data/pondyAiStacks.ts");
if (stacks) {
  const fwd = stacks.match(/One-way Chennai to Pondicherry drop is [^"]+/);
  if (!fwd) fail("pondyAiStacks.ts: forward one-way answer not found");
  else if (!fwd[0].includes("₹3,200") || !fwd[0].includes("₹4,800")) {
    fail(`pondyAiStacks.ts: forward answer drifted → ${fwd[0].slice(0, 110)}`);
  }
}

// ─── Report ─────────────────────────────────────────────────────────────────
if (errors.length) {
  console.error(`\n✗ pondy-fact-sync: ${errors.length} drift(s) found\n`);
  for (const e of errors) console.error(`  - ${e}`);
  console.error(
    "\nForward Chennai → Pondicherry authority: Sedan ₹3,200 · SUV ₹4,800 · " +
      "Innova Crysta ₹5,500 · 150 km · one-way · all-inclusive.\n",
  );
  process.exit(1);
}

console.log(
  "✓ pondy-fact-sync: forward Chennai → Pondicherry publishes one answer " +
    "(₹3,200 / ₹4,800 / ₹5,500 · 150 km · all-inclusive)",
);
