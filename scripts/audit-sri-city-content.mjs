#!/usr/bin/env node
/**
 * Phase 5 governance — Sri City authority enhancement.
 *
 * Verifies:
 *   1. Zero "Foxconn" strings remain in Sri City surfaces.
 *   2. Required enhancement blocks exist in SriCity.tsx.
 *   3. clusterQueryIntent.sriCityIntent covers reverse-direction, Tirupati,
 *      ports, regional and Krea-Alwarpet rows and FAQs.
 *   4. Emits audits/sri-city-authority-map.csv (surface → block → GSC query
 *      it serves → historical impressions covered).
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(resolve(root, p), "utf8");

const SURFACES = [
  "src/pages/SriCity.tsx",
  "src/pages/SriCityCorporateCab.tsx",
  "src/pages/SriCityHubPage.tsx",
  "src/pages/Sullurupeta.tsx",
  "src/data/sriCityHubPages.ts",
  "src/data/clusterQueryIntent.ts",
];

const problems = [];

// 1. Foxconn sweep
for (const f of SURFACES) {
  const txt = read(f);
  if (/Foxconn/i.test(txt)) problems.push(`Foxconn still present in ${f}`);
}

// 2. Required blocks in SriCity.tsx
const sriCity = read("src/pages/SriCity.tsx");
const REQUIRED_IDS = [
  "active-industries",
  "education",
  "sri-city-to-chennai",
  "airport-options",
  "ports",
  "regional",
];
for (const id of REQUIRED_IDS) {
  if (!sriCity.includes(`id="${id}"`)) problems.push(`Missing block id="${id}" in SriCity.tsx`);
}

// Educational institute mentions
const EDU = [
  "IIIT Sri City",
  "Chinmaya Vidyalaya",
  "Accord School",
  "IFMR",
  "Alwarpet",
];
for (const label of EDU) {
  if (!sriCity.includes(label)) problems.push(`Missing educational reference '${label}' in SriCity.tsx`);
}

// 3. Cluster intent coverage
const cluster = read("src/data/clusterQueryIntent.ts");
const REQ_ROUTES = [
  "MGR Chennai Central",
  "Tambaram",
  "Kilambakkam",
  "Koyambedu",
  "Madhavaram",
  "Alandur Metro",
  "Wimco Nagar Metro",
  "Tirupati (Renigunta)",
  "Kattupalli",
  "Krishnapatnam",
  "KREA Chennai HO (Alwarpet)",
  "Naidupeta",
  "Gudur",
  "Nellore",
];
for (const r of REQ_ROUTES) {
  if (!cluster.includes(r)) problems.push(`Missing distance row '${r}' in sriCityIntent`);
}

// 4. Emit CSV governance map
const csvRows = [
  ["surface", "block", "gsc_query_served", "historical_impressions"],
  ["src/pages/SriCity.tsx", "active-industries", "sri city companies list / companies in sri city / sri city manufacturing companies list", "3282+1894+659"],
  ["src/pages/SriCity.tsx", "education", "krea university nearest airport / krea university to chennai / krea university pin code", "118+115+127"],
  ["src/pages/SriCity.tsx", "sri-city-to-chennai", "sri city to chennai distance / sri city to chennai / sri city to chennai airport distance", "3824+1023+566"],
  ["src/pages/SriCity.tsx", "airport-options", "sri city nearest airport / chennai airport to sri city distance", "141+629"],
  ["src/pages/SriCity.tsx", "ports", "sri city to kattupalli / krishnapatnam port logistics", "n/a (informational)"],
  ["src/pages/SriCity.tsx", "regional", "sullurupeta to sri city / gummidipoondi to sri city / gummidipoondi to chennai airport", "409+143+207"],
  ["src/data/clusterQueryIntent.ts", "sriCityIntent.faqs", "how many companies in sri city / sri city companies", "847+277"],
  ["src/data/sriCityHubPages.ts", "employer refs (Foxconn removed)", "sri city cab service / sri city taxi", "1101+344"],
];
mkdirSync(resolve(root, "audits"), { recursive: true });
const csv = csvRows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
writeFileSync(resolve(root, "audits/sri-city-authority-map.csv"), csv);

if (problems.length) {
  console.error("Sri City audit FAILED:\n" + problems.map((p) => " - " + p).join("\n"));
  process.exit(1);
}
console.log("Sri City audit OK — %d surfaces, %d required blocks, %d route rows.", SURFACES.length, REQUIRED_IDS.length, REQ_ROUTES.length);
console.log("Wrote audits/sri-city-authority-map.csv");
