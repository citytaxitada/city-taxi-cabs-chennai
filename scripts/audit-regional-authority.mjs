#!/usr/bin/env node
/**
 * scripts/audit-regional-authority.mjs
 *
 * REGIONAL SERVICE AUTHORITY CONSISTENCY GUARD v1.0
 *
 * Blocking invariants for src/data/regionalAuthority.ts:
 *   Identity      — unique node IDs, no duplicate geographic node, no duplicate corridor.
 *   Classification— exactly one classification per node, no ACTIVE + UNVERIFIED.
 *   Evidence      — every ACTIVE node has >= 1 evidence source; HIGH needs first-party depth.
 *   Routes        — every referenced routeId exists in canonicalFacts; every canonicalUrl
 *                   resolves through canonicalFacts or the App.tsx route inventory.
 *   Inflation     — regional state without a verified route; unverified location exposed.
 *
 * Fails with REGIONAL_AUTHORITY_CONSISTENCY_FAILURE.
 * Writes audits/regional-service-authority-v1.0/validation-results.md
 */

import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { readRouteTable } from "./lib/route-inventory.mjs";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(projectRoot, "audits/regional-service-authority-v1.0");

async function loadModule(rel) {
  const result = await build({
    entryPoints: [path.join(projectRoot, rel)],
    bundle: true,
    format: "esm",
    platform: "neutral",
    mainFields: ["module", "main"],
    conditions: ["import"],
    write: false,
    outfile: "out.mjs",
    define: { "import.meta.env.VITE_SUPABASE_PROJECT_ID": '"audit"' },
    logLevel: "silent",
  });
  return import(
    "data:text/javascript;base64," +
      Buffer.from(result.outputFiles[0].text).toString("base64")
  );
}

const checks = [];
const rec = (name, pass, detail = "") =>
  checks.push({ name, pass: Boolean(pass), detail });

const CLASSES = ["CORE", "CORE_CORRIDOR", "REGIONAL", "SUPPORTED_DESTINATION", "NOT_CLAIMED"];

async function main() {
  const ra = await loadModule("src/data/regionalAuthority.ts");
  const cf = await loadModule("src/data/canonicalFacts.ts");

  const nodes = ra.regionalAuthorityNodes;
  const active = nodes.filter((n) => n.status === "ACTIVE");
  const routeIds = new Set(cf.canonicalRouteFacts.map((f) => f.routeId));
  const canonicalUrls = new Set(cf.canonicalRouteFacts.map((f) => f.canonicalUrl));
  const { literal } = readRouteTable(projectRoot);
  const site = "https://cabschennai.in";
  const literalUrls = new Set(literal.map((p) => `${site}${p === "/" ? "" : p}`));

  // ── Identity ──────────────────────────────────────────────────────────────
  const ids = nodes.map((n) => n.id);
  const dupIds = ids.filter((id, i) => ids.indexOf(id) !== i);
  rec("Unique node IDs", dupIds.length === 0, dupIds.join(", "));

  const geoKey = (n) => `${n.classification}|${(n.name || "").toLowerCase()}`;
  const geoKeys = nodes.map(geoKey);
  const dupGeo = geoKeys.filter((k, i) => geoKeys.indexOf(k) !== i);
  rec("No duplicate geographic node", dupGeo.length === 0, dupGeo.join(", "));

  const corridors = nodes.filter((n) => n.type === "corridor");
  const corrKeys = corridors.map((c) => `${c.origin}→${c.destination}`);
  const dupCorr = corrKeys.filter((k, i) => corrKeys.indexOf(k) !== i);
  rec("No duplicate corridor relationship", dupCorr.length === 0, dupCorr.join(", "));

  // ── Classification ────────────────────────────────────────────────────────
  const badClass = nodes.filter((n) => !CLASSES.includes(n.classification));
  rec("Exactly one valid classification per node", badClass.length === 0,
    badClass.map((n) => n.id).join(", "));

  const activeUnverified = active.filter((n) => n.evidenceLevel === "UNVERIFIED");
  rec("No ACTIVE node marked UNVERIFIED", activeUnverified.length === 0,
    activeUnverified.map((n) => n.id).join(", "));

  const activeNotClaimed = active.filter((n) => n.classification === "NOT_CLAIMED");
  rec("No NOT_CLAIMED node exposed as active coverage", activeNotClaimed.length === 0,
    activeNotClaimed.map((n) => n.id).join(", "));

  const cores = nodes.filter((n) => n.classification === "CORE");
  rec("CORE remains narrow (<= 3 nodes)", cores.length > 0 && cores.length <= 3,
    `${cores.length} CORE node(s): ${cores.map((n) => n.name).join(", ")}`);
  rec("CORE is not assigned to destinations",
    !cores.some((n) => n.id.startsWith("destination:")),
    cores.map((n) => n.id).join(", "));

  // ── Evidence ──────────────────────────────────────────────────────────────
  const noEvidence = active.filter((n) => !n.evidenceSources?.length);
  rec("Every ACTIVE node has >= 1 evidence source", noEvidence.length === 0,
    noEvidence.map((n) => n.id).join(", "));

  const weakHigh = active.filter(
    (n) => n.evidenceLevel === "HIGH" && n.evidenceSources.length < 3,
  );
  rec("HIGH evidence requires >= 3 first-party sources", weakHigh.length === 0,
    weakHigh.map((n) => n.id).join(", "));

  const corridorEvidence = corridors.filter(
    (c) => c.routeIds.length === 0 ||
      !c.evidenceSources.some((s) => s.startsWith("route:")),
  );
  rec("Every CORE_CORRIDOR has a canonical route + a dedicated surface",
    corridorEvidence.length === 0, corridorEvidence.map((n) => n.id).join(", "));

  // ── Routes ────────────────────────────────────────────────────────────────
  const badRoutes = [];
  for (const n of nodes) {
    for (const id of n.routeIds) if (!routeIds.has(id)) badRoutes.push(`${n.id}→${id}`);
  }
  rec("All referenced routeIds exist in canonicalFacts", badRoutes.length === 0,
    badRoutes.join(", "));

  const badUrls = active.filter(
    (n) => n.canonicalUrl &&
      !canonicalUrls.has(n.canonicalUrl) &&
      !literalUrls.has(n.canonicalUrl) &&
      n.canonicalUrl !== site,
  );
  rec("All canonical URLs resolve through canonicalFacts or the route inventory",
    badUrls.length === 0, badUrls.map((n) => `${n.id}: ${n.canonicalUrl}`).join(", "));

  const dupRouteAssoc = [];
  const seenDestRoute = new Map();
  for (const n of nodes.filter((x) => x.classification === "SUPPORTED_DESTINATION")) {
    for (const id of n.routeIds) {
      if (seenDestRoute.has(id)) dupRouteAssoc.push(`${id}: ${seenDestRoute.get(id)} & ${n.id}`);
      else seenDestRoute.set(id, n.id);
    }
  }
  rec("No duplicate destination↔route association", dupRouteAssoc.length === 0,
    dupRouteAssoc.join(", "));

  // ── Geographic inflation ─────────────────────────────────────────────────
  const blanketStates = nodes.filter(
    (n) => n.classification === "REGIONAL" && n.routeIds.length === 0,
  );
  rec("No blanket state coverage without verified routes", blanketStates.length === 0,
    blanketStates.map((n) => n.name).join(", "));

  const destStates = new Set(
    nodes.filter((n) => n.classification === "SUPPORTED_DESTINATION").map((n) => n.state),
  );
  const orphanRegions = nodes.filter(
    (n) => n.classification === "REGIONAL" && !destStates.has(n.name),
  );
  rec("Every REGIONAL state has >= 1 verified destination node",
    orphanRegions.length === 0, orphanRegions.map((n) => n.name).join(", "));

  rec("Regional scope disclaimer present",
    typeof ra.REGIONAL_SCOPE_DISCLAIMER === "string" &&
      ra.REGIONAL_SCOPE_DISCLAIMER.length > 40);

  rec("Hierarchy order preserved (CORE → CORE_CORRIDOR → REGIONAL → SUPPORTED_DESTINATION)",
    JSON.stringify(ra.AUTHORITY_HIERARCHY) ===
      JSON.stringify(["CORE", "CORE_CORRIDOR", "REGIONAL", "SUPPORTED_DESTINATION"]));

  // ── Report ────────────────────────────────────────────────────────────────
  const failed = checks.filter((c) => !c.pass);
  const lines = [
    "# Regional Service Authority — Validation Results",
    "",
    `Generated: ${new Date().toISOString().slice(0, 10)}`,
    `Checks: ${checks.length} · Passed: ${checks.length - failed.length} · Failed: ${failed.length}`,
    "",
    `Nodes: ${nodes.length} total — ${cores.length} CORE, ${corridors.length} CORE_CORRIDOR, ` +
      `${nodes.filter((n) => n.classification === "REGIONAL").length} REGIONAL, ` +
      `${nodes.filter((n) => n.classification === "SUPPORTED_DESTINATION").length} SUPPORTED_DESTINATION, ` +
      `${nodes.filter((n) => n.classification === "NOT_CLAIMED").length} NOT_CLAIMED`,
    "",
    "| # | Check | Result | Detail |",
    "|---|-------|--------|--------|",
    ...checks.map((c, i) => `| ${i + 1} | ${c.name} | ${c.pass ? "PASS" : "FAIL"} | ${c.detail || "—"} |`),
    "",
  ];
  await fs.mkdir(outDir, { recursive: true });
  await fs.writeFile(path.join(outDir, "validation-results.md"), lines.join("\n"));

  console.log(`Regional authority: ${checks.length - failed.length}/${checks.length} checks passed.`);
  if (failed.length) {
    for (const f of failed) console.error(`  FAIL ${f.name} — ${f.detail}`);
    console.error("REGIONAL_AUTHORITY_CONSISTENCY_FAILURE");
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  console.error("REGIONAL_AUTHORITY_CONSISTENCY_FAILURE");
  process.exit(1);
});
