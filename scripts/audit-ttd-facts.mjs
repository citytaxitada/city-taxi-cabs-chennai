#!/usr/bin/env node
/**
 * audit-ttd-facts.mjs — TTD (Tirumala Tirupati Devasthanams) fact integrity.
 *
 * Read-only, blocking. Guarantees that every TTD-sourced pilgrim fact the site
 * publishes stays traceable to src/data/ttdKnowledge.ts, carries a visible
 * source and disclaimer, is not older than the freshness ceiling, and that no
 * retired/unverifiable TTD claim creeps back into customer-visible copy.
 *
 * Fails on:
 *   1. ttdKnowledge.ts missing, or TTD_VERIFIED_ON older than 180 days.
 *   2. The pilgrim block not rendering the disclaimer or the source list.
 *   3. Retired TTD claims (stale portal domain, invented quotas, ticket-selling
 *      promises) anywhere in customer-visible copy.
 *   4. The official booking domain named in copy without matching ttdKnowledge.
 *   5. Prerender / visible disagreement on the SSD token counters.
 */

import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const FRESHNESS_DAYS = 180;
const errors = [];
const notes = [];

const read = (p) => readFileSync(join(ROOT, p), "utf8");
const fail = (m) => errors.push(m);
const pass = (m) => notes.push(`PASS  ${m}`);

// ── 1 · knowledge file + freshness ──────────────────────────────────────────
const KNOWLEDGE = "src/data/ttdKnowledge.ts";
if (!existsSync(join(ROOT, KNOWLEDGE))) {
  fail(`${KNOWLEDGE} is missing — TTD facts must live in one typed source.`);
  console.error(errors.join("\n"));
  process.exit(1);
}
const knowledge = read(KNOWLEDGE);

const verifiedOn = knowledge.match(/TTD_VERIFIED_ON\s*=\s*"(\d{4}-\d{2}-\d{2})"/)?.[1];
if (!verifiedOn) {
  fail(`${KNOWLEDGE}: TTD_VERIFIED_ON not found.`);
} else {
  const ageDays = Math.floor((Date.now() - Date.parse(verifiedOn)) / 86_400_000);
  if (ageDays > FRESHNESS_DAYS) {
    fail(
      `TTD facts were last verified on ${verifiedOn} (${ageDays} days ago). ` +
        `Re-check tirumala.org and ttdevasthanams.ap.gov.in, then bump TTD_VERIFIED_ON.`,
    );
  } else {
    pass(`TTD facts verified ${verifiedOn} (${ageDays} days old, ceiling ${FRESHNESS_DAYS}).`);
  }
}

for (const token of ["TTD_DISCLAIMER", "TTD_SOURCES", "hasTtdKnowledge", "darshanTypes", "tokenCounters", "bookingOptions"]) {
  if (!knowledge.includes(token)) fail(`${KNOWLEDGE}: missing required export ${token}.`);
}

// ── 2 · the rendering component must show disclaimer + sources ──────────────
const BLOCK = "src/components/destination/TirupatiPilgrimBlock.tsx";
if (!existsSync(join(ROOT, BLOCK))) {
  fail(`${BLOCK} is missing — TTD facts must render with their attribution block.`);
} else {
  const block = read(BLOCK);
  if (!block.includes("TTD_DISCLAIMER")) fail(`${BLOCK}: TTD facts render without TTD_DISCLAIMER.`);
  if (!block.includes("TTD_SOURCES")) fail(`${BLOCK}: TTD facts render without the source list.`);
  if (!/ttdKnowledge/.test(block)) fail(`${BLOCK}: does not read from ${KNOWLEDGE}.`);
  if (block.includes("TTD_VERIFIED_ON")) pass("Pilgrim block surfaces the verification date.");
  else fail(`${BLOCK}: verification date is not shown to the reader.`);
}

// ── 3 · retired / unverifiable TTD claims in customer-visible copy ──────────
const RETIRED = [
  {
    re: /tirupatibalaji\.ap\.gov\.in/i,
    why: "stale TTD portal domain — the live booking portal is ttdevasthanams.ap.gov.in",
  },
  {
    re: /(VIP|special|₹\s?300)[^.\n]{0,60}darshan[^.\n]{0,40}\b(can be|we)\s+(arrange|arranged|book|sell)/i,
    why: "implies City Cabs sells or arranges darshan tickets — TTD is the only seller",
  },
  {
    re: /\b(we|our|City Cabs)\b[^.\n]{0,60}\b(arrange|arranged|arranging|obtain|procure|sell)\b[^.\n]{0,60}\b(VIP|special entry|break)?\s*darshan\b[^.\n]{0,60}\b(ticket|pass|slot)/i,
    skipIfNegated: true,
    why: "implies City Cabs sells or arranges darshan tickets — TTD is the only seller",
  },

  {
    // only in pilgrim context — unrelated "pre-book 60 days ahead" copy is fine
    re: /\b(darshan|SED|TTD)\b[^.\n]{0,80}\b60[\s-]?days?\b[^.\n]{0,40}\b(advance|ahead)\b|\b60[\s-]?days?\b[^.\n]{0,40}\b(advance|ahead)\b[^.\n]{0,60}\b(darshan|SED|TTD)\b/i,
    why: "retired release window — TTD releases the ₹300 quota about three months ahead",
  },


  {
    re: /same-?day\s+quota[^.\n]{0,50}Vishnu\s+Nivasam[^.\n]{0,30}₹\s?300/i,
    why: "unverifiable offline ₹300 quota claim — Special Entry Darshan is online only",
  },
  {
    re: /Sheegra\s+Darshan/i,
    why: "not a current TTD darshan category",
  },
];

const SKIP_DIRS = new Set(["node_modules", "dist", ".git", "audits", ".lovable"]);
const SCAN_ROOTS = ["src", "public", "scripts", "index.html"];
const SELF = "audit-ttd-facts.mjs";

const files = [];
const walk = (p) => {
  const abs = join(ROOT, p);
  if (!existsSync(abs)) return;
  if (statSync(abs).isFile()) {
    if (/\.(tsx?|mjs|js|html|txt|md)$/.test(p)) files.push(p);
    return;
  }
  for (const entry of readdirSync(abs)) {
    if (SKIP_DIRS.has(entry)) continue;
    walk(join(p, entry));
  }
};
SCAN_ROOTS.forEach(walk);

for (const file of files) {
  if (file.endsWith(SELF)) continue;
  const text = read(file);
  for (const { re, why, skipIfNegated } of RETIRED) {
    const hit = text.match(re);
    if (hit && skipIfNegated) {
      // a question ("Does City Cabs arrange…?") answered with a denial, or an
      // explicit "we do not arrange" disclaimer, is the correct wording
      const ctx = text.slice(Math.max(0, hit.index - 60), hit.index + hit[0].length + 120);
      if (/\b(not|never|No\.|"No)\b/i.test(ctx)) continue;
    }
    if (hit) fail(`${file}: retired TTD claim "${hit[0].trim()}" — ${why}.`);
  }
}
if (!errors.length) pass(`No retired TTD claim found across ${files.length} scanned files.`);

// ── 4 · booking domain must be the one registered in ttdKnowledge ───────────
if (!knowledge.includes("ttdevasthanams.ap.gov.in")) {
  fail(`${KNOWLEDGE}: the official TTD booking domain is not registered.`);
}

// ── 5 · token counters: knowledge ↔ prerender parity ────────────────────────
const PRERENDER = "scripts/vite-plugin-prerender.mjs";
if (existsSync(join(ROOT, PRERENDER))) {
  const prerender = read(PRERENDER);
  const tirupatiBlock = prerender.slice(
    Math.max(0, prerender.indexOf("'/chennai-to-tirupati-taxi'")),
  ).slice(0, 4000);
  for (const counter of ["Srinivasam", "Vishnu Nivasam", "Bhudevi"]) {
    if (!knowledge.includes(counter)) fail(`${KNOWLEDGE}: token counter "${counter}" is not recorded.`);
    if (!tirupatiBlock.includes(counter)) {
      fail(
        `${PRERENDER}: the Tirupati block omits token counter "${counter}" — ` +
          `prerendered HTML and the hydrated page must state the same counters.`,
      );
    }
  }
  if (!errors.length) pass("Token counters agree between ttdKnowledge and prerendered copy.");
}

// ── 6 · Chennai → Tirupati route distance must be 140 km everywhere ─────────
const CANONICAL_KM = 140;
const distanceRe =
  /Chennai\s*(?:to|→|-|–)\s*Tirupati[^.\n]{0,80}?\b(1[0-9]{2})\s?km|\b(1[0-9]{2})\s?km[^.\n]{0,60}?Chennai\s*(?:to|→|-|–)\s*Tirupati/gi;
// origins other than Chennai city (airport, Vellore, Nellore, Sri City …) and
// alternative route variants legitimately state a different distance
const OTHER_ORIGIN =
  /airport|MAA|Meenambakkam|Vellore|Nellore|Sri City|Sullurupeta|Gummidipoondi|Tada|Naidupet|Renigunta|via |route|Tondiarpet|Karaikal|from [A-Z]/i;

for (const file of files) {
  if (file.endsWith(SELF) || file.startsWith("src/data/chennaiLocalities")) continue;
  for (const line of read(file).split("\n")) {
    if (!/Tirupati/i.test(line)) continue;
    if (OTHER_ORIGIN.test(line)) continue;
    distanceRe.lastIndex = 0;
    let m;
    while ((m = distanceRe.exec(line))) {
      const km = Number(m[1] ?? m[2]);
      if (km !== CANONICAL_KM) {
        fail(
          `${file}: Chennai → Tirupati stated as ${km} km — the canonical route distance is ${CANONICAL_KM} km.`,
        );
      }
    }
  }
}
if (!errors.length) pass(`Chennai → Tirupati distance is ${CANONICAL_KM} km on every customer-visible surface.`);

// ── report ──────────────────────────────────────────────────────────────────
notes.forEach((n) => console.log(n));
if (errors.length) {
  console.error(`\nFAIL  ttd-facts — ${errors.length} issue(s):`);
  errors.forEach((e) => console.error(`  • ${e}`));
  process.exit(1);
}

console.log("\nPASS  ttd-facts — TTD pilgrim facts are sourced, fresh and consistent.");
