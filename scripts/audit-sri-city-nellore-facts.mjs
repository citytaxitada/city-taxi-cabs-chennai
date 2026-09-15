#!/usr/bin/env node
/**
 * audit-sri-city-nellore-facts.mjs — BLOCKING gate.
 *
 * Owner-confirmed 2026-09-15:
 *   Sri City → Nellore · 100 km · 2 hr 30 min
 *
 * `src/data/clusterLegFacts.ts` is the only place that value may be written.
 * Every customer-visible Sri City ↔ Nellore statement — page copy, cluster
 * intent tables, prerendered HTML, JSON-LD, FAQ and AI/GEO content — must
 * derive from it, so the page can never publish two answers again.
 */

import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { resolve, join } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const read = (p) => (existsSync(p) ? readFileSync(p, "utf8") : null);

const AUTHORITY = { distance: "100 km", drive: "2 hr 30 min" };

const errors = [];
const fail = (m) => errors.push(m);

// ─── 1. The single authority exists ─────────────────────────────────────────
const legs = read(resolve(ROOT, "src/data/clusterLegFacts.ts"));
if (!legs) fail("src/data/clusterLegFacts.ts is missing");
else {
  const i = legs.indexOf('to: "Nellore"');
  if (i === -1) fail("clusterLegFacts.ts has no Sri City → Nellore leg");
  else {
    const block = legs.slice(Math.max(0, i - 200), i + 200);
    if (!block.includes(`distance: "${AUTHORITY.distance}"`)) {
      fail(`clusterLegFacts.ts Sri City → Nellore distance is not ${AUTHORITY.distance}`);
    }
    if (!block.includes(`drive: "${AUTHORITY.drive}"`)) {
      fail(`clusterLegFacts.ts Sri City → Nellore drive time is not ${AUTHORITY.drive}`);
    }
  }
  if (!/export const sriCityNelloreLeg/.test(legs)) {
    fail("clusterLegFacts.ts does not export sriCityNelloreLeg");
  }
}

// ─── 2. No other surface states its own value ───────────────────────────────
const SKIP_DIRS = new Set(["node_modules", "dist", ".git", "audits", ".lovable"]);
const files = [];
const walk = (dir) => {
  for (const entry of readdirSync(dir)) {
    if (SKIP_DIRS.has(entry)) continue;
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full);
    else if (/\.(ts|tsx|mjs|js|txt|html|json)$/.test(entry)) files.push(full);
  }
};
for (const d of ["src", "public", "scripts"]) {
  const p = resolve(ROOT, d);
  if (existsSync(p)) walk(p);
}
files.push(resolve(ROOT, "index.html"));

/** Matches a sentence/row that pairs Sri City with Nellore. */
const PAIR = /sri ?city[^\n]{0,120}nellore|nellore[^\n]{0,120}sri ?city/i;
const DISTANCE = /\b(\d{2,3})\s?km\b/gi;
const DRIVE = /\b(\d+)\s?hr(?:\s?(\d+)\s?min)?\b/gi;

const seenDistances = new Set();
const seenDrives = new Set();

for (const file of files) {
  const src = read(file);
  if (!src) continue;
  const rel = file.replace(`${ROOT}/`, "");
  if (rel === "scripts/audit-sri-city-nellore-facts.mjs") continue;
  if (rel === "src/data/clusterLegFacts.ts") continue;

  for (const line of src.split("\n")) {
    if (!PAIR.test(line)) continue;
    // A line that derives from the authority is correct by construction.
    if (/sriCityNelloreLeg|getClusterLeg/.test(line)) continue;
    // Krishnapatnam Port / Gudur / Naidupeta are different places on the same line.
    if (/krishnapatnam|gudur|naidupeta|tirupati/i.test(line)) continue;

    for (const m of line.matchAll(DISTANCE)) {
      seenDistances.add(`${m[0]} :: ${rel}`);
      if (m[0].replace(/\s/g, " ").toLowerCase() !== AUTHORITY.distance) {
        fail(`${rel}: Sri City ↔ Nellore distance "${m[0]}" ≠ ${AUTHORITY.distance} → ${line.trim().slice(0, 90)}`);
      }
    }
    for (const m of line.matchAll(DRIVE)) {
      const norm = m[2] ? `${m[1]} hr ${m[2]} min` : `${m[1]} hr`;
      seenDrives.add(`${norm} :: ${rel}`);
      if (norm !== AUTHORITY.drive) {
        fail(`${rel}: Sri City ↔ Nellore drive time "${norm}" ≠ ${AUTHORITY.drive} → ${line.trim().slice(0, 90)}`);
      }
    }
  }
}

if (errors.length) {
  console.error(`\n✗ sri-city-nellore-facts: ${errors.length} problem(s)\n`);
  for (const e of errors) console.error(`  - ${e}`);
  console.error(
    `\nAuthority (owner-confirmed 2026-09-15): Sri City → Nellore ${AUTHORITY.distance} · ${AUTHORITY.drive}. ` +
      "Every surface must derive it from src/data/clusterLegFacts.ts.\n",
  );
  process.exit(1);
}

console.log("✓ sri-city-nellore-facts: exactly one published distance (100 km) and drive time (2 hr 30 min)");
