#!/usr/bin/env node
/**
 * scripts/audit-commercial-facts.mjs
 *
 * CANONICAL COMMERCIAL FACT CONSISTENCY GUARD
 * (Agentic Commercial Data Integrity v1.0)
 *
 *   CANONICAL FACT → Route page → JSON-LD → FAQ → llms.txt → MCP → Booking
 *
 * Two tiers, deliberately explicit:
 *
 *   BLOCKING  — architecture/integrity invariants. Any failure exits non-zero
 *               and fails `bun run build` (wired into `prebuild`). These are
 *               things the codebase fully controls: route-id uniqueness,
 *               canonical URL registration, MCP ⇄ canonical agreement,
 *               published/estimated labelling, retired-CID absence.
 *
 *   REPORTED  — cross-surface ₹ drift in marketing copy and any
 *               UNRESOLVED_COMMERCIAL_FACT. These are recorded loudly in the
 *               report and in the exit summary but do NOT fail the build,
 *               because resolving them requires an owner decision and this
 *               project must not silently pick a winning value. Run with
 *               STRICT=1 to promote REPORTED findings to build failures
 *               (same convention as scripts/audit-pricing-consistency.mjs).
 *
 * Output:
 *   audits/agentic-commercial-data-integrity-v1.0/route-validation-matrix.csv
 *   audits/agentic-commercial-data-integrity-v1.0/consistency-tests.md
 */

import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "esbuild";
import { callTool, loadMcp } from "./lib/load-mcp.mjs";
import { policyChecks } from "./lib/mcp-policy-gate.mjs";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(projectRoot, "audits/agentic-commercial-data-integrity-v1.0");

const blocking = [];
const reported = [];
const rec = (bucket, name, pass, expected, actual) =>
  bucket.push({ name, pass: Boolean(pass), expected: String(expected), actual: String(actual) });

// Owner-corrected 2027-01-01: Google's redirect from the owner's own review link resolves the main
// listing to 15051048667743216335, so the CID retired on 2026-08-21 is live again and
// 13392160875195607514 (which no longer opens the listing) is the retired one.
const RETIRED_CID = "13392160875195607514";

/** Natural-language query an agent would use for each mandatory route. */
const QUERY_FOR = {
  CHENNAI_AIRPORT_SRI_CITY: "chennai airport to sri city",
};

const MANDATORY = [
  "CHENNAI_PONDICHERRY",
  "CHENNAI_GUMMIDIPOONDI",
  "CHENNAI_AIRPORT_SRI_CITY",
  "CHENNAI_TIRUPATI",
  "CHENNAI_NELLORE",
];

async function loadCanonical() {
  const result = await build({
    entryPoints: [path.join(projectRoot, "src/data/canonicalFacts.ts")],
    bundle: true,
    format: "esm",
    platform: "neutral",
    mainFields: ["module", "main"],
    conditions: ["import"],
    write: false,
    outfile: "canonical.bundle.mjs",
    logLevel: "silent",
  });
  const code = result.outputFiles[0].text;
  return import(`data:text/javascript;base64,${Buffer.from(code).toString("base64")}`);
}

/** Every path React Router actually registers in src/App.tsx. */
async function registeredPaths() {
  const app = await fs.readFile(path.join(projectRoot, "src/App.tsx"), "utf8");
  const paths = new Set([...app.matchAll(/path="([^"]+)"/g)].map((m) => m[1]));
  // Generated per-destination outstation routes (same expression as App.tsx).
  const routes = await fs.readFile(path.join(projectRoot, "src/data/allRoutes.ts"), "utf8");
  for (const m of routes.matchAll(/id:\s*'([^']+)'/g)) {
    paths.add(`/chennai-to-${m[1].replace(/^chennai-/, "")}-taxi`);
  }
  return paths;
}

async function main() {
  const canonical = await loadCanonical();
  const facts = canonical.canonicalRouteFacts;
  const paths = await registeredPaths();

  // ── 1. Route identity ────────────────────────────────────────────────────
  const ids = facts.map((f) => f.routeId);
  rec(blocking, "route IDs are unique", new Set(ids).size === ids.length, ids.length, new Set(ids).size);

  const aliasOwner = new Map();
  let aliasCollisions = 0;
  for (const f of facts) {
    for (const a of f.aliases) {
      if (aliasOwner.has(a) && aliasOwner.get(a) !== f.routeId) aliasCollisions++;
      else aliasOwner.set(a, f.routeId);
    }
  }
  rec(blocking, "no alias resolves to two canonical routes", aliasCollisions === 0, 0, aliasCollisions);

  for (const id of MANDATORY) {
    rec(blocking, `mandatory route present: ${id}`, Boolean(canonical.getCanonicalFact(id)), "present", canonical.getCanonicalFact(id) ? "present" : "MISSING");
  }

  // ── 2. Canonical URL correctness ─────────────────────────────────────────
  let badUrls = [];
  for (const f of facts) {
    const p = f.canonicalUrl.replace("https://cabschennai.in", "");
    if (!paths.has(p)) badUrls.push(`${f.routeId} → ${p}`);
    if (/chennai-to-chennai-/.test(f.canonicalUrl)) badUrls.push(`${f.routeId} DOUBLE-ORIGIN ${p}`);
  }
  rec(blocking, "every canonical URL is a registered route (no SPA fallback)", badUrls.length === 0, "0 invalid", badUrls.join(" | ") || "0 invalid");

  // ── 3. Fact completeness ─────────────────────────────────────────────────
  const incomplete = facts.filter((f) => !f.lastVerified || !f.validFrom || !f.source || !f.status);
  rec(blocking, "every fact carries validFrom + lastVerified + source + status", incomplete.length === 0, 0, incomplete.map((f) => f.routeId).join(","));

  const mislabelled = facts.filter((f) =>
    Object.values(f.fares).some((v) => v.fareStatus === "PUBLISHED" && /rate engine|km ×/.test(v.formula)),
  );
  rec(blocking, "no derived estimate is labelled PUBLISHED", mislabelled.length === 0, 0, mislabelled.map((f) => f.routeId).join(","));

  // ── 4. MCP ⇄ canonical ───────────────────────────────────────────────────
  const mcp = await loadMcp();
  blocking.push(...await policyChecks(mcp));
  rec(blocking, "MCP still exposes 18 tools", mcp.tools.length === 18, 18, mcp.tools.length);
  rec(
    blocking,
    "MCP is read-only (no write/mutating tool)",
    mcp.tools.every((t) => t.annotations?.readOnlyHint === true),
    "all readOnlyHint:true",
    mcp.tools.filter((t) => t.annotations?.readOnlyHint !== true).map((t) => t.name).join(",") || "all readOnlyHint:true",
  );

  const matrix = [];
  for (const id of MANDATORY) {
    const fact = canonical.getCanonicalFact(id);
    if (!fact) continue;
    // Query the tool the way an agent would name the trip; the airport leg has
    // its own record and must not be shadowed by the outstation Sri City route.
    const query = QUERY_FOR[id] ?? fact.destination;
    const out = (await callTool(mcp, "get_route_fare", { destination: query })).structured;
    rec(blocking, `MCP canonical URL matches record (${id})`, out?.bookingUrl === fact.canonicalUrl, fact.canonicalUrl, out?.bookingUrl);
    rec(blocking, `MCP distance matches record (${id})`, out?.distanceKm === fact.distanceKm, fact.distanceKm, out?.distanceKm);
    rec(
      blocking,
      `MCP sedan fare matches record (${id})`,
      out?.fareDetail?.sedan?.amount === fact.fares.sedan.fare,
      fact.fares.sedan.fare,
      out?.fareDetail?.sedan?.amount,
    );
    rec(blocking, `MCP labels fare status (${id})`, out?.fareStatus === fact.fares.sedan.fareStatus, fact.fares.sedan.fareStatus, out?.fareStatus);

    matrix.push({
      route: `${fact.origin} → ${fact.destination}`,
      routeId: fact.routeId,
      canonicalUrl: fact.canonicalUrl,
      origin: fact.origin,
      destination: fact.destination,
      fare: fact.fares.sedan.fare,
      distance: fact.distanceKm,
      distanceType: fact.distanceType,
      vehicle: "sedan",
      sedanFare: fact.fares.sedan.fare,
      sedanFareStatus: fact.fares.sedan.fareStatus,
      suvFare: fact.fares.suv.fare,
      suvFareStatus: fact.fares.suv.fareStatus,
      crystaFare: fact.fares.crysta.fare,
      crystaFareStatus: fact.fares.crysta.fareStatus,
      validFrom: fact.validFrom,
      lastVerified: fact.lastVerified,
      confidence: fact.confidence,
      validationStatus: blocking.filter((c) => c.name.includes(`(${id})`)).every((c) => c.pass) ? "PASS" : "FAIL",
      tripType: fact.serviceType,
      toll: fact.inclusions.tollIncluded ? "included" : "extra",
      permit: fact.inclusions.permitIncluded ? "included" : "extra",
      gst: fact.inclusions.gstIncluded ? "included" : "extra",
      parking: fact.inclusions.parkingIncluded ? "included" : "extra",
      bata: fact.inclusions.driverBataIncluded ? "included" : "extra",
      fareStatus: fact.fares.sedan.fareStatus,
      status: fact.status,
    });
  }

  // search_routes / list_routes URL correctness
  const search = (await callTool(mcp, "search_routes", { query: "Chennai Airport to Pondicherry" })).structured;
  rec(
    blocking,
    "search_routes returns the canonical URL",
    search?.data?.routes?.[0]?.url === canonical.resolveAgentFact("Chennai Airport to Pondicherry").canonicalUrl,
    canonical.resolveAgentFact("Chennai Airport to Pondicherry").canonicalUrl,
    search?.data?.routes?.[0]?.url,
  );
  const list = (await callTool(mcp, "list_routes", { limit: 50 })).structured;
  const listBad = (list?.routes ?? []).filter((r) => !paths.has(String(r.url).replace("https://cabschennai.in", "")));
  rec(blocking, "list_routes emits only registered canonical URLs", listBad.length === 0, 0, listBad.map((r) => r.url).join(" | "));

  // ── 5. Provenance / identity hygiene ─────────────────────────────────────
  let allText = "";
  for (const tool of mcp.tools) {
    const input =
      tool.name === "search_routes" ? { query: "Chennai to Tirupati" }
        : tool.name === "get_route_fare" ? { destination: "Tirupati" }
          : {};
    const { text } = await callTool(mcp, tool.name, input);
    allText += text;
  }
  rec(blocking, "no retired Google CID in any MCP response", !allText.includes(RETIRED_CID), "absent", allText.includes(RETIRED_CID) ? "PRESENT" : "absent");
  rec(blocking, "no double-origin URL in any MCP response", !/chennai-to-chennai-/.test(allText), "absent", /chennai-to-chennai-/.test(allText) ? "PRESENT" : "absent");
  for (const secret of ["SUPABASE_SERVICE_ROLE", "service_role", "process.env", "@gmail.com"]) {
    rec(blocking, `no sensitive token in MCP output: ${secret}`, !allText.includes(secret), "absent", allText.includes(secret) ? "PRESENT" : "absent");
  }

  const provSrc = await fs.readFile(path.join(projectRoot, "src/lib/mcp/provenance.ts"), "utf8");
  rec(blocking, "retired CID removed from MCP provenance source", !provSrc.includes(RETIRED_CID), "absent", provSrc.includes(RETIRED_CID) ? "PRESENT" : "absent");

  // ── 6. REPORTED: cross-surface drift + unresolved facts ──────────────────
  for (const u of canonical.UNRESOLVED_FACTS) {
    reported.push({
      name: `${u.code} ${u.routeId}.${u.field}`,
      pass: false,
      expected: "single authoritative value",
      actual: u.candidates.map((c) => `${c.value} (${c.source})`).join(" vs "),
    });
  }

  const llms = await fs.readFile(path.join(projectRoot, "public/llms.txt"), "utf8");
  for (const f of facts) {
    if (canonical.isBlocked(f.routeId)) continue;
    const p = f.canonicalUrl.replace("https://cabschennai.in", "");
    const line = llms.split("\n").find((l) => l.includes(`(${p})`));
    if (!line) continue;
    const km = line.match(/(\d{2,4})\s?km/);
    if (km && Number(km[1]) !== f.distanceKm) {
      rec(reported, `llms.txt distance drift ${f.routeId}`, false, `${f.distanceKm} km`, `${km[1]} km`);
    }
  }

  // ── Report ───────────────────────────────────────────────────────────────
  await fs.mkdir(outDir, { recursive: true });
  const csv = [
    "route,routeId,canonicalUrl,origin,destination,distanceKm,distanceType,sedanFare,sedanFareStatus,suvFare,suvFareStatus,crystaFare,crystaFareStatus,serviceType,tollIncluded,permitIncluded,gstIncluded,parkingIncluded,driverBataIncluded,validFrom,lastVerified,status,confidence,validationStatus",
    ...matrix.map((m) =>
      [m.route, m.routeId, m.canonicalUrl, m.origin, m.destination, m.distance, m.distanceType,
        m.sedanFare, m.sedanFareStatus, m.suvFare, m.suvFareStatus, m.crystaFare, m.crystaFareStatus,
        m.tripType, m.toll, m.permit, m.gst, m.parking, m.bata,
        m.validFrom, m.lastVerified, m.status, m.confidence, m.validationStatus].join(","),
    ),
  ].join("\n");
  await fs.writeFile(path.join(outDir, "route-validation-matrix.csv"), csv);

  const failB = blocking.filter((c) => !c.pass);
  const md = [
    "# Canonical Commercial Fact Consistency — test run",
    "",
    `Generated: ${new Date().toISOString()}`,
    "",
    `BLOCKING checks: ${blocking.length - failB.length}/${blocking.length} passed`,
    `REPORTED findings (owner decision required, non-blocking unless STRICT=1): ${reported.filter((r) => !r.pass).length}`,
    "",
    "## Blocking checks",
    "",
    "| Check | Result | Expected | Actual |",
    "|---|---|---|---|",
    ...blocking.map((c) => `| ${c.name} | ${c.pass ? "PASS" : "**FAIL**"} | ${c.expected} | ${c.actual} |`),
    "",
    "## Reported findings",
    "",
    "```",
    ...reported.flatMap((r) => [
      "FACT_CONSISTENCY_FAILURE",
      `  check: ${r.name}`,
      `  expected: ${r.expected}`,
      `  found: ${r.actual}`,
      `  status: BLOCKED (not synchronised — awaiting owner confirmation)`,
      "",
    ]),
    "```",
    "",
    "## Route validation matrix",
    "",
    "See `route-validation-matrix.csv`.",
  ].join("\n");
  await fs.writeFile(path.join(outDir, "consistency-tests.md"), md);

  console.log(`Commercial facts — blocking: ${blocking.length - failB.length}/${blocking.length} passed, reported: ${reported.filter((r) => !r.pass).length}`);
  for (const f of failB) console.log(`  BLOCKING FAIL: ${f.name} — expected ${f.expected}, got ${f.actual}`);
  for (const r of reported.filter((x) => !x.pass)) console.log(`  REPORTED: ${r.name} — ${r.actual}`);
  console.log(`Report: audits/agentic-commercial-data-integrity-v1.0/consistency-tests.md`);

  const strictFail = process.env.STRICT === "1" && reported.some((r) => !r.pass);
  process.exit(failB.length > 0 || strictFail ? 1 : 0);
}

main().catch((e) => {
  console.error(e);
  process.exit(2);
});
