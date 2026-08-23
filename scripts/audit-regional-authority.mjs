#!/usr/bin/env node
/**
 * scripts/audit-regional-authority.mjs
 *
 * REGIONAL SERVICE AUTHORITY + LOCAL INTENT CONSISTENCY GUARD v1.1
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
const outDir = path.join(projectRoot, "audits/regional-service-authority-v1.1");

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

  // ── v1.1: locked decisions ───────────────────────────────────────────────
  rec("CORE_CORRIDOR count pinned to 4 (owner decision v1.1)", corridors.length === 4,
    `${corridors.length}: ${corridors.map((c) => c.name).join(", ")}`);

  const regionalNames = nodes
    .filter((n) => n.classification === "REGIONAL")
    .map((n) => n.name);
  rec("Telangana is not claimed as a REGIONAL state",
    !regionalNames.includes("Telangana"), regionalNames.join(", "));

  for (const name of ["Pondicherry", "Nellore"]) {
    const asCorridor = corridors.some((c) => (c.destination || "") === name);
    rec(`${name} stays SUPPORTED_DESTINATION (not promoted to CORE_CORRIDOR)`, !asCorridor);
  }

  // ── v1.1: corridor directionality ────────────────────────────────────────
  const literalPaths = new Set(literal);
  const dirMissing = corridors.filter((c) => !c.directionality);
  rec("Every corridor declares directionality", dirMissing.length === 0,
    dirMissing.map((c) => c.id).join(", "));

  const badReverse = corridors.filter(
    (c) =>
      c.directionality?.reverseStatus === "VERIFIED" &&
      !(
        (c.directionality.reverseRouteId && routeIds.has(c.directionality.reverseRouteId)) ||
        (c.directionality.reversePath && literalPaths.has(c.directionality.reversePath))
      ),
  );
  rec("VERIFIED reverse direction requires a reverse route ID or a registered reverse page",
    badReverse.length === 0, badReverse.map((c) => c.id).join(", "));

  const badForward = corridors.filter(
    (c) =>
      c.directionality?.forwardStatus === "VERIFIED" &&
      !(c.directionality.forwardRouteId && routeIds.has(c.directionality.forwardRouteId)),
  );
  rec("VERIFIED forward direction requires a canonical route fact",
    badForward.length === 0, badForward.map((c) => c.id).join(", "));

  const corridorDestMismatch = corridors.filter(
    (c) => !nodes.some(
      (n) => n.classification === "SUPPORTED_DESTINATION" &&
        n.name.toLowerCase() === (c.destination || "").toLowerCase(),
    ),
  );
  rec("Every corridor destination exists as a destination node",
    corridorDestMismatch.length === 0, corridorDestMismatch.map((c) => c.id).join(", "));

  // ── v1.1: local intent layer ─────────────────────────────────────────────
  const ri = await loadModule("src/data/regionalIntents.ts");
  const intents = ri.locationIntents;

  rec("Intent layer is non-empty", intents.length > 0, `${intents.length} intents`);

  const triples = intents.map((i) => `${i.authorityNodeId}|${i.intentType}|${i.direction}`);
  const dupTriples = triples.filter((t, i) => triples.indexOf(t) !== i);
  rec("No duplicate (node, intentType, direction) triple", dupTriples.length === 0,
    dupTriples.join(", "));

  const orphanIntents = intents.filter((i) => !ra.getAuthorityNode(i.authorityNodeId));
  rec("Every intent resolves to an existing authority node", orphanIntents.length === 0,
    orphanIntents.map((i) => i.id).join(", "));

  const badIntentRoutes = intents.filter((i) => i.routeId && !routeIds.has(i.routeId));
  rec("Every intent routeId exists in canonicalFacts", badIntentRoutes.length === 0,
    badIntentRoutes.map((i) => `${i.id}→${i.routeId}`).join(", "));

  const presenceViolations = intents.filter((i) => i.physicalPresence !== false);
  rec("No intent claims a physical presence", presenceViolations.length === 0,
    presenceViolations.map((i) => i.id).join(", "));

  const nearMeClaimed = intents.filter(
    (i) => (i.intentType === "NEAR_ME" || i.intentType === "LOCAL_SERVICE") &&
      i.status === "VERIFIED" && i.physicalPresence !== false,
  );
  rec("NEAR_ME / LOCAL_SERVICE never imply a local branch", nearMeClaimed.length === 0,
    nearMeClaimed.map((i) => i.id).join(", "));

  const nearMeVerified = intents.filter(
    (i) => i.intentType === "NEAR_ME" && i.status === "VERIFIED",
  );
  rec("No NEAR_ME intent is VERIFIED (no first-party local base)",
    nearMeVerified.length === 0, nearMeVerified.map((i) => i.id).join(", "));

  const notClaimedIds = new Set(
    nodes.filter((n) => n.classification === "NOT_CLAIMED").map((n) => n.id),
  );
  const verifiedOnGap = intents.filter(
    (i) => i.status === "VERIFIED" && notClaimedIds.has(i.authorityNodeId),
  );
  rec("No VERIFIED intent on a NOT_CLAIMED node", verifiedOnGap.length === 0,
    verifiedOnGap.map((i) => i.id).join(", "));

  const perNode = new Set(intents.map((i) => i.authorityNodeId));
  rec("Intent count matches locations x intent types",
    intents.length === perNode.size * ri.INTENT_TYPES.length,
    `${intents.length} intents across ${perNode.size} node(s)`);

  const zeroEvidenceNames = new Set(
    ri.unclaimedIntentCandidates.map((c) => c.name.toLowerCase()),
  );
  const fabricated = intents.filter((i) => {
    const n = ra.getAuthorityNode(i.authorityNodeId);
    return n && zeroEvidenceNames.has(n.name.toLowerCase());
  });
  rec("Zero-evidence candidates emit no intents", fabricated.length === 0,
    fabricated.map((i) => i.id).join(", "));

  // ── v1.1: isolation guards (client / booking / MCP) ───────────────────────
  const guardRoots = ["src/components", "src/pages", "src/hooks", "src/App.tsx", "src/main.tsx"];
  const offenders = [];
  const walk = async (rel) => {
    const abs = path.join(projectRoot, rel);
    let stat;
    try { stat = await fs.stat(abs); } catch { return; }
    if (stat.isDirectory()) {
      for (const e of await fs.readdir(abs)) await walk(path.join(rel, e));
      return;
    }
    if (!/\.(ts|tsx)$/.test(rel)) return;
    const src = await fs.readFile(abs, "utf8");
    if (/from\s+["'][^"']*(regionalAuthority|regionalIntents)["']/.test(src) ||
        /from\s+["']@\/data\/(regionalAuthority|regionalIntents)["']/.test(src)) {
      offenders.push(rel);
    }
  };
  for (const r of guardRoots) await walk(r);
  rec("Zero client/booking imports of the authority or intent layer",
    offenders.length === 0, offenders.join(", "));

  const mcpDir = path.join(projectRoot, "src/lib/mcp");
  const mcpOffenders = [];
  const walkMcp = async (rel) => {
    const abs = path.join(mcpDir, rel);
    const stat = await fs.stat(abs);
    if (stat.isDirectory()) {
      for (const e of await fs.readdir(abs)) await walkMcp(path.join(rel, e));
      return;
    }
    if (!/\.(ts|tsx)$/.test(rel)) return;
    const src = await fs.readFile(abs, "utf8");
    if (/regionalIntents/.test(src)) mcpOffenders.push(rel);
  };
  await walkMcp(".");
  rec("Intent layer is not exposed through MCP (v1.1 internal only)",
    mcpOffenders.length === 0, mcpOffenders.join(", "));

  // ── P0 Geographic truth alignment ─────────────────────────────────────────
  const bf = await loadModule("src/data/businessFacts.ts");
  const scopes = ra.destinationScopes || [];
  const regional = nodes.filter((n) => n.classification === "REGIONAL");

  rec("No non-operating state is REGIONAL",
    regional.every((n) => !ra.NON_OPERATING_STATES.includes(n.name)),
    regional.map((n) => n.name).join(", "));

  rec("Kerala is absent from businessFacts.primaryStates",
    !bf.businessFacts.primaryStates.includes("Kerala"),
    bf.businessFacts.primaryStates.join(", "));

  const kerala = scopes.find((s) => s.state === "Kerala");
  rec("Kerala exists as a DROP_OFF_ONLY destination scope",
    !!kerala && kerala.serviceMode === "DROP_OFF_ONLY",
    kerala ? kerala.serviceMode : "missing");

  rec("Kerala origin and local service are NOT_SUPPORTED",
    !!kerala && kerala.originServiceStatus === "NOT_SUPPORTED" &&
      kerala.localServiceStatus === "NOT_SUPPORTED",
    kerala ? `${kerala.originServiceStatus}/${kerala.localServiceStatus}` : "missing");

  rec("Kerala drop-off origins limited to operating states",
    !!kerala && kerala.allowedOriginStates.every((s) =>
      ["Tamil Nadu", "Andhra Pradesh", "Karnataka"].includes(s)),
    kerala ? kerala.allowedOriginStates.join(", ") : "missing");

  rec("Destination scopes carry no commercial data (fare/distance/route/url)",
    scopes.every((s) => !("fare" in s) && !("distance" in s) &&
      !("routeIds" in s) && !("canonicalUrl" in s)),
    scopes.map((s) => s.id).join(", "));

  const branchLocalities = new Set(
    bf.businessFacts.branches.filter((b) => b.role !== "hq")
      .map((b) => b.locality.toLowerCase()),
  );
  const physical = nodes.filter((n) => n.physicalOperatingLocation);
  // Corridor nodes are named "Chennai → X"; the place is in `destination`.
  const placeOf = (n) => (n.destination || n.name || "").toLowerCase();
  rec("Every physicalOperatingLocation is backed by a businessFacts branch",
    physical.every((n) => branchLocalities.has(placeOf(n))),
    physical.map((n) => n.id).join(", "));

  rec("Sri City is a physical operating location",
    physical.some((n) => placeOf(n) === "sri city"),
    physical.map((n) => n.id).join(", ") || "none");

  rec("Physical presence never implies CORE",
    physical.every((n) => n.classification !== "CORE"),
    physical.filter((n) => n.classification === "CORE").map((n) => n.id).join(", "));

  const sriCityNodes = nodes.filter((n) => placeOf(n) === "sri city" && n.status === "ACTIVE");
  rec("Sri City corridor remains classified CORE_CORRIDOR and never CORE",
    sriCityNodes.some((n) => n.classification === "CORE_CORRIDOR") &&
      sriCityNodes.every((n) => n.classification !== "CORE"),
    sriCityNodes.map((n) => `${n.id}:${n.classification}`).join(", ") || "missing");


  // ── Report ────────────────────────────────────────────────────────────────
  const failed = checks.filter((c) => !c.pass);
  const lines = [
    "# Regional Service Authority + Local Intent Coverage v1.1 — Validation Results",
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
