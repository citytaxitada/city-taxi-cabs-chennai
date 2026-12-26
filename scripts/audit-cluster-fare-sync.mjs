#!/usr/bin/env node
/**
 * Cluster fare & distance sync audit — Sri City / Sullurupeta corridor.
 *
 * Fails when a retired fare/distance string reappears on any surface that
 * publishes corridor numbers. Canonical values live in
 * src/data/clusterLegFacts.ts.
 */
import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const SURFACES = [
  "src/pages/SriCity.tsx",
  "src/pages/SriCityCorporateCab.tsx",
  "src/pages/SriCityHubPage.tsx",
  "src/pages/Sullurupeta.tsx",
  "src/data/clusterQueryIntent.ts",
  "src/data/sriCityHubPages.ts",
  "src/data/reverseRouteContent.ts",
  "src/data/knowledgeEvidence.ts",
  "src/data/destinationKnowledge.ts",
  "src/data/routeContent.ts",
];

/** Retired string → replacement guidance. */
const RETIRED = [
  ["₹3,400 sedan", "Sullurupeta → MAA sedan is ₹3,200"],
  ["₹5,800", "Sullurupeta → MAA SUV is ₹4,500"],
  ["₹2,600 sedan", "Sullurupeta → Chennai Central sedan is ₹3,200"],
  ["₹2,900 sedan", "Sullurupeta → MAA sedan is ₹3,200"],
  ["15 km south of Sri City", "Sullurupeta is 25 km from Sri City"],
  ["15 km south of Sullurupeta", "Sri City is 25 km north of Sullurupeta"],
  ["Sullurupeta, 15 km", "Sullurupeta is 25 km from Sri City"],
  [" 80 km corridor", "Sullurupeta → Chennai Central is 85 km; Airport is 95 km"],
  ["80 km, 2-hour", "Sullurupeta → Chennai Central is 85 km; Airport is 95 km"],
  ["Sullurupeta (15 km)", "Sullurupeta is 25 km from Sri City"],
];

const problems = [];
for (const file of SURFACES) {
  const path = resolve(root, file);
  if (!existsSync(path)) continue;
  const text = readFileSync(path, "utf8");
  for (const [needle, guidance] of RETIRED) {
    if (text.includes(needle)) {
      problems.push(`${file}: retired value "${needle}" — ${guidance}`);
    }
  }
}

if (problems.length) {
  console.error("Cluster fare sync FAILED:\n" + problems.map((p) => " - " + p).join("\n"));
  process.exit(1);
}
console.log("Cluster fare sync OK — %d surfaces checked, 0 retired values.", SURFACES.length);
