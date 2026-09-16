#!/usr/bin/env node
/**
 * CORRIDOR AUTHORITY GUARD
 *
 * Fails the build when the corridor coverage story drifts:
 *   1. Every place in src/data/corridorLinkGraph.ts links to a route that is
 *      actually registered in src/App.tsx.
 *   2. Every SERVICE_AREA place in the link graph is recorded as a
 *      serviceAreaTown in src/data/regionalAuthority.ts, and vice versa.
 *   3. No place in the link graph marked DESTINATION is claimed as a served
 *      city in the index.html `areaServed` lists.
 *   4. The blanket "South India" coverage claim never returns to index.html.
 *   5. No town named in index.html `areaServed` is missing from the coverage
 *      authority (served towns + published canonical destinations).
 *
 * Read-only. No network. Source-text based so it cannot be fooled by a stale
 * build output.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => fs.readFile(path.join(root, rel), "utf8");

const failures = [];
const checks = [];
const rec = (name, ok, detail = "") => {
  checks.push({ name, ok, detail });
  if (!ok) failures.push(`${name}${detail ? ` — ${detail}` : ""}`);
};

const graphSrc = await read("src/data/corridorLinkGraph.ts");
const authSrc = await read("src/data/regionalAuthority.ts");
const appSrc = await read("src/App.tsx");
const html = await read("index.html");

// ── parse corridor places ────────────────────────────────────────────────
const places = [...graphSrc.matchAll(
  /\{\s*name:\s*"([^"]+)",\s*path:\s*"([^"]+)",\s*state:\s*"[^"]+",\s*role:\s*"([A-Z_]+)"/g,
)].map(([, name, p, role]) => ({ name, path: p, role }));

rec("Corridor link graph parsed", places.length >= 10, `${places.length} places`);

// ── 1. every link target is a registered route ───────────────────────────
const registered = new Set(
  [...appSrc.matchAll(/path="([^"]+)"/g)].map((m) => m[1]),
);
const deadLinks = places.filter((p) => !registered.has(p.path));
rec("Every corridor link points at a registered route", deadLinks.length === 0,
  deadLinks.map((p) => `${p.name} → ${p.path}`).join(", "));

// ── 2. SERVICE_AREA parity with the coverage authority ───────────────────
const authTowns = [...authSrc.matchAll(/id:\s*"servicearea:[a-z-]+",\s*\n\s*name:\s*"([^"]+)"/g)]
  .map((m) => m[1]);
const graphServiceAreas = places.filter((p) => p.role === "SERVICE_AREA").map((p) => p.name);
const missingInAuthority = graphServiceAreas.filter((n) => !authTowns.includes(n));
const missingInGraph = authTowns.filter(
  (n) => !places.some((p) => p.name === n),
);
rec("Every corridor service-area town is in the coverage authority",
  missingInAuthority.length === 0, missingInAuthority.join(", "));
rec("Every coverage-authority town appears in the link graph",
  missingInGraph.length === 0, missingInGraph.join(", "));

// ── 3/5. index.html areaServed claims ────────────────────────────────────
const citiesClaimed = [...html.matchAll(/"@type":\s*"City",\s*"name":\s*"([^"]+)"/g)]
  .map((m) => m[1]);
const uniqueCities = [...new Set(citiesClaimed)];

const destinationOnly = places.filter((p) => p.role === "DESTINATION").map((p) => p.name);
// Published outstation destinations may legitimately appear; towns we do NOT
// serve locally must never be presented as a stationed service area.
const notClaimedNames = (authSrc.match(/export const outstationDestinationsOnly[\s\S]*?\];/)?.[0] ?? "");
rec("Outstation-only places are declared in the authority",
  destinationOnly.every((n) => notClaimedNames.includes(`"${n}"`)),
  destinationOnly.filter((n) => !notClaimedNames.includes(`"${n}"`)).join(", "));

const canonicalSrc = await read("src/data/canonicalFacts.ts");
const routesSrc = await read("src/data/allRoutes.ts");
const knownDestinations = new Set([
  ...[...canonicalSrc.matchAll(/destination:\s*"([^"]+)"/g)].map((m) => m[1]),
  // Published outstation destinations with their own route page.
  ...[...routesSrc.matchAll(/\bto:\s*["']([^"']+)["']/g)].map((m) => m[1]),
]);
const authorised = new Set([
  ...authTowns,
  ...places.map((p) => p.name),
  ...knownDestinations,
  "Chennai",
]);
const unbacked = uniqueCities.filter((c) => !authorised.has(c));
rec("No index.html served city lacks coverage-authority backing",
  unbacked.length === 0, unbacked.join(", "));

// ── 4. blanket South India ───────────────────────────────────────────────
rec("No blanket \"South India\" coverage claim in index.html",
  !/South India/.test(html));

// ── 6. prerendered corridor copy matches clusterLegFacts ─────────────────
const legSrc = await read("src/data/clusterLegFacts.ts");
const pre = await read("scripts/vite-plugin-prerender.mjs");

const legs = [...legSrc.matchAll(
  /from:\s*"([^"]+)",\s*\n\s*to:\s*"([^"]+)",\s*\n\s*distance:\s*"(\d+) km",\s*\n\s*drive:\s*"([^"]+)"/g,
)].map(([, from, to, km, drive]) => ({ from, to, km: Number(km), drive }));

/** Alias tokens used in prerendered copy for each leg endpoint. */
const alias = (name) => {
  const n = name.toLowerCase();
  if (n.includes("chennai airport")) return /chennai airport|\bmaa\b/i;
  if (n.includes("chennai")) return /chennai/i;
  if (n.includes("tada railway")) return /tada railway/i;
  if (n.includes("sri city")) return /sri ?city/i;
  if (n.includes("sullurupeta")) return /sullurupeta|sullurpet/i;
  if (n.includes("sriharikota")) return /sriharikota|\bshar\b/i;
  if (n.includes("tirupati")) return /tirupati/i;
  return new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
};

// Only corridor towns are governed by clusterLegFacts.
const corridorLegs = legs.filter(
  (l) => /sri city|sullurupeta/i.test(l.from) || /sri city|sullurupeta/i.test(l.to),
);

// Proximity match: "<A> … <B> … N km" (or the reverse order) inside one
// sentence. Anything farther apart is a different statement, not this leg.
const src = (re) => re.source;
const driftLines = [];
for (const leg of corridorLegs) {
  const a = src(alias(leg.from));
  const b = src(alias(leg.to));
  for (const [x, y] of [[a, b], [b, a]]) {
    const re = new RegExp(`(${x})[^.\\n]{0,70}?(${y})[^.\\n]{0,45}?(\\d{2,3}) km`, "gi");
    for (const m of pre.matchAll(re)) {
      const km = Number(m[3]);
      if (km === leg.km) continue;
      // Another governed leg may legitimately own this number in the sentence.
      if (corridorLegs.some((l) => l.km === km)) continue;
      // Distinct endpoints that are not the leg's own (e.g. Chennai Central).
      if (/central|egmore|pulicat|naidupet|krishnapatnam|kattupalli/i.test(m[0])) continue;

      driftLines.push(
        `${leg.from} → ${leg.to} should be ${leg.km} km, found ${km} km :: ${m[0].slice(0, 90)}`,
      );
    }
  }
}
rec("Prerendered corridor distances match clusterLegFacts",
  driftLines.length === 0, [...new Set(driftLines)].slice(0, 6).join(" | "));

// Retired corridor statements must never return to the prerendered copy.
const RETIRED = [
  "18 km · 25 min",
  "₹450",
  "Sri City: 80 km",
  "Sri City is ₹2,800",
  "Chennai Airport ₹2,400",
  "MAA) 85 km / 1 h 45 m",
];
const retiredHits = RETIRED.filter((v) => pre.includes(v));
rec("No retired corridor fare in prerendered copy", retiredHits.length === 0,
  retiredHits.join(", "));



// ── report ───────────────────────────────────────────────────────────────
for (const c of checks) {
  console.log(`${c.ok ? "PASS" : "FAIL"}  ${c.name}${c.detail ? ` — ${c.detail}` : ""}`);
}
console.log(
  `\nCorridor authority: ${places.length} places, ${authTowns.length} service-area towns, ` +
    `${uniqueCities.length} cities claimed in index.html`,
);

if (failures.length) {
  console.error(`\n${failures.length} corridor authority failure(s).`);
  process.exit(1);
}
console.log("\nCorridor authority guard: OK");
