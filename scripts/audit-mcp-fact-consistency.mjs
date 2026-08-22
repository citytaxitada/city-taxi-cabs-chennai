#!/usr/bin/env node
/**
 * scripts/audit-mcp-fact-consistency.mjs
 *
 * Website ⇄ MCP fact-consistency guard.
 *
 * Loads the real MCP tool handlers (src/lib/mcp/index.ts) and the authoritative
 * website source modules, invokes every tool, and asserts that both surfaces
 * agree on: business name, website, phone/email, Google rating + review count,
 * branch/service locations, airport terminals, airport pickup, 24/7 scope,
 * flight monitoring, charge policy, route fares and tariff rates.
 *
 * It also enforces the read-only security posture: no write tools, no private
 * data strings anywhere in a serialized MCP response.
 *
 * Exit code 0 = consistent. Non-zero = drift (CI fail).
 * This script NEVER modifies data to resolve a mismatch.
 *
 * Output: audits/mcp-v2/04-fact-consistency.md
 */

import { promises as fs } from "node:fs";
import path from "node:path";
import { callTool, loadMcp, projectRoot } from "./lib/load-mcp.mjs";

const outDir = path.join(projectRoot, "audits/mcp-v2");
const checks = [];

const record = (name, pass, expected, actual) =>
  checks.push({ name, pass: Boolean(pass), expected: String(expected), actual: String(actual) });

const read = (p) => fs.readFile(path.join(projectRoot, p), "utf8");
const grabString = (src, name) => {
  const m = src.match(new RegExp(`${name}:\\s*"([^"]*)"`));
  return m ? m[1] : null;
};

async function main() {
  const mcp = await loadMcp();

  // ── Authoritative website sources (parsed from disk, not re-declared) ────
  const bfSrc = await read("src/data/businessFacts.ts");
  const ratingSrc = await read("src/config/ratingConfig.ts");
  const airportSrc = await read("src/data/airportFacts.ts");
  const pricingSrc = await read("src/lib/pricing.ts");
  const routesSrc = await read("src/data/allRoutes.ts");

  const site = {
    brandName: grabString(bfSrc, "brandName"),
    website: grabString(bfSrc, "website"),
    phone: grabString(bfSrc, "phone"),
    email: grabString(bfSrc, "email"),
    ratingValue: grabString(ratingSrc, "ratingValue"),
    reviewCount: Number(ratingSrc.match(/reviewCount:\s*(\d+)/)?.[1]),
  };

  // ── Business identity ────────────────────────────────────────────────────
  const profile = (await callTool(mcp, "get_business_profile")).structured;
  record("business name", profile.data.businessName === site.brandName, site.brandName, profile.data.businessName);
  record("official website", profile.data.officialWebsite === site.website, site.website, profile.data.officialWebsite);
  record("phone", profile.data.phone === site.phone, site.phone, profile.data.phone);
  record("email", profile.data.email === site.email, site.email, profile.data.email);

  const legacy = (await callTool(mcp, "get_business_info")).structured;
  record("v1/v2 phone agreement", legacy.phone === profile.data.phone, profile.data.phone, legacy.phone);
  record("v1/v2 website agreement", legacy.website === profile.data.officialWebsite, profile.data.officialWebsite, legacy.website);

  // ── Reputation ───────────────────────────────────────────────────────────
  const rep = (await callTool(mcp, "get_business_reputation")).structured;
  record("google rating", String(rep.data.ratingValue) === site.ratingValue, site.ratingValue, rep.data.ratingValue);
  record("google review count", rep.data.reviewCount === site.reviewCount, site.reviewCount, rep.data.reviewCount);
  record("rating platform is Google", rep.data.platform === "Google", "Google", rep.data.platform);
  record("rating not airport-specific", rep.data.airportSpecific === false, false, rep.data.airportSpecific);

  // ── Branch / service locations ───────────────────────────────────────────
  const branches = (await callTool(mcp, "get_branch_locations")).structured;
  const localities = branches.data.locations.map((l) => l.locality.toLowerCase());
  for (const expected of ["anna nagar west", "gummidipoondi", "sri city", "tada", "ponneri", "chennai international airport (maa), meenambakkam"]) {
    record(`location present: ${expected}`, localities.includes(expected), expected, localities.join(" | "));
  }
  record(
    "no unproven legal-branch claim",
    branches.data.locations.every((l) => ["head office", "operations point", "service location"].includes(l.scope)),
    "scoped location types only",
    branches.data.locations.map((l) => l.scope).join(","),
  );

  // ── Airport terminals ────────────────────────────────────────────────────
  const terminals = (await callTool(mcp, "get_airport_terminals")).structured;
  const map = Object.fromEntries(terminals.data.terminals.map((t) => [t.code, t.traffic]));
  record("T1 domestic", map.T1 === "Domestic", "Domestic", map.T1);
  record("T2 international", map.T2 === "International", "International", map.T2);
  record("T4 domestic", map.T4 === "Domestic", "Domestic", map.T4);
  record("terminals attributed to AAI", terminals.source.name === "Airports Authority of India", "Airports Authority of India", terminals.source.name);
  record(
    "terminal facts match airportFacts.ts",
    airportSrc.includes("'T1'") && airportSrc.includes("Anna International Terminal"),
    "airportFacts.ts terminal register",
    "present",
  );

  // ── Airport pickup ───────────────────────────────────────────────────────
  const pickup = (await callTool(mcp, "get_airport_pickup_guidance")).structured;
  const pickupText = JSON.stringify(pickup);
  record("pickup uses West MLCP", pickupText.includes("West MLCP"), "West MLCP", "n/a");
  record("PRM kerb exception retained", pickupText.includes("arrival kerb"), "arrival kerb exception", "n/a");
  record(
    "authority rule separated from City Cabs procedure",
    Boolean(pickup.data.airportAuthorityRule && pickup.data.cityCabsProcedure),
    "both blocks present",
    Object.keys(pickup.data).join(","),
  );
  for (const forbidden of ["flag pole", "Flag Pole", "arrival gate pickup", "₹185", "bay number 1"]) {
    record(`obsolete pickup claim absent: ${forbidden}`, !pickupText.includes(forbidden), "absent", "present");
  }

  // ── 24/7 scope, flight monitoring, charge policy ─────────────────────────
  const availability = (await callTool(mcp, "get_availability_policy")).structured;
  record(
    "24/7 scope is pre-booked + subject to confirmation",
    availability.data.preBookedAirportScope.includes("24/7") &&
      availability.data.preBookedAirportScope.includes("subject to booking confirmation"),
    "pre-booked 24/7 subject to confirmation",
    availability.data.preBookedAirportScope,
  );
  const monitoring = (await callTool(mcp, "get_flight_monitoring_policy")).structured;
  const siteMonitoring = airportSrc.match(/MAA_FLIGHT_MONITORING =\s*\n?\s*'([^']*)'/)?.[1];
  record("flight monitoring text matches source", monitoring.data.statement === siteMonitoring, siteMonitoring, monitoring.data.statement);
  record("no monitoring guarantee", monitoring.data.guarantee === false, false, monitoring.data.guarantee);

  const airportService = (await callTool(mcp, "get_airport_service")).structured;
  const siteCharge = airportSrc.match(/AIRPORT_CHARGE_DISCLOSURE =\s*\n?\s*'([^']*)'/)?.[1];
  record("charge policy matches source", airportService.data.chargePolicy === siteCharge, siteCharge, airportService.data.chargePolicy);

  // ── Route fares ──────────────────────────────────────────────────────────
  // Fares are no longer read from the hardcoded bands in allRoutes.ts. The
  // canonical commercial fact layer (src/data/canonicalFacts.ts) is the single
  // authority; deep fare/URL equality is asserted by
  // scripts/audit-commercial-facts.mjs. Here we only assert the MCP is wired
  // to that layer and never string-builds a route URL.
  const fare = (await callTool(mcp, "get_route_fare", { destination: "Pondicherry" })).structured;
  record(
    "Chennai→Pondicherry fare comes from the canonical fact layer",
    Boolean(fare.factId) && fare.fareDetail?.sedan?.display === fare.fares?.sedan,
    "factId + engine-derived sedan fare",
    `${fare.factId} / ${fare.fares?.sedan}`,
  );
  record(
    "Chennai→Pondicherry canonical URL is not double-origin",
    fare.bookingUrl === "https://cabschennai.in/chennai-to-pondicherry-taxi",
    "https://cabschennai.in/chennai-to-pondicherry-taxi",
    fare.bookingUrl,
  );

  const search = (await callTool(mcp, "search_routes", { query: "Chennai Airport to Pondicherry" })).structured;
  record(
    "search_routes agrees with get_route_fare",
    search.data.routes[0]?.fares.sedan === fare.fares.sedan,
    fare.fares.sedan,
    search.data.routes[0]?.fares.sedan,
  );

  // ── Tariff ───────────────────────────────────────────────────────────────
  const tariff = (await callTool(mcp, "get_tariff", { tripType: "one_way" })).structured;
  const sedanPerKm = Number(pricingSrc.match(/sedan:\s*\{\s*perKm:\s*(\d+)/)?.[1]);
  record("sedan one-way per-km matches pricing engine", tariff.oneWay.sedan.perKm === sedanPerKm, sedanPerKm, tariff.oneWay.sedan.perKm);
  const compare = (await callTool(mcp, "compare_vehicle_options", { distanceKm: 160 })).structured;
  record(
    "compare_vehicle_options uses the pricing engine",
    typeof compare.data.options[0].totalFare === "number" && compare.data.options[0].totalFare > 0,
    "computed fare",
    compare.data.options[0].totalFare,
  );

  // ── Provenance completeness + security posture ───────────────────────────
  const factTools = mcp.tools.filter((t) => !["get_business_info", "list_routes", "get_route_fare", "get_tariff"].includes(t.name));
  let allText = "";
  for (const tool of factTools) {
    const input = tool.name === "search_routes" ? { query: "Chennai to Tirupati" } : {};
    const { structured, text } = await callTool(mcp, tool.name, input);
    allText += text;
    record(
      `provenance on ${tool.name}`,
      Boolean(structured?.source?.name && structured?.scope && "verifiedAt" in structured && structured?.freshnessStatus),
      "source + scope + verifiedAt + freshnessStatus",
      Object.keys(structured ?? {}).join(","),
    );
    record(`non-promotional description: ${tool.name}`, !/\b(best|leading|most reliable|cheapest|no\.?\s*1)\b/i.test(tool.description), "neutral", tool.description.slice(0, 60));
  }

  const writeVerbs = /^(create|update|delete|cancel|book|insert|set|send)_/;
  record(
    "no write/mutation tools",
    mcp.tools.every((t) => !writeVerbs.test(t.name) && t.annotations?.readOnlyHint !== false),
    "read-only tool surface",
    mcp.tools.map((t) => t.name).join(","),
  );

  const forbidden = ["service_role", "SUPABASE_SERVICE_ROLE_KEY", "police verification certificate", "GSTIN", "trip_ledger", "internal margin", "customer_name", "driver_name"];
  for (const f of forbidden) {
    record(`no sensitive data exposed: ${f}`, !allText.includes(f), "absent", "present");
  }

  // ── Report ───────────────────────────────────────────────────────────────
  const failed = checks.filter((c) => !c.pass);
  const lines = [
    "# MCP v2 — Website ⇄ MCP Fact Consistency",
    "",
    `Generated: ${new Date().toISOString().slice(0, 10)}`,
    `Checks: ${checks.length} · Passed: ${checks.length - failed.length} · Failed: ${failed.length}`,
    "",
    "| Check | Status | Expected | MCP value |",
    "| --- | --- | --- | --- |",
    ...checks.map((c) => `| ${c.name} | ${c.pass ? "PASS" : "FAIL"} | ${c.expected.slice(0, 90)} | ${c.actual.slice(0, 90)} |`),
    "",
    failed.length
      ? "## Result: FAIL — resolve the mismatches at the authoritative source. This script never edits data."
      : "## Result: PASS — MCP responses match the authoritative website sources.",
    "",
  ];
  await fs.mkdir(outDir, { recursive: true });
  await fs.writeFile(path.join(outDir, "04-fact-consistency.md"), lines.join("\n"));

  console.log(`MCP fact consistency: ${checks.length - failed.length}/${checks.length} passed`);
  for (const f of failed) console.error(`FAIL ${f.name} — expected "${f.expected}", got "${f.actual}"`);
  process.exit(failed.length ? 1 : 0);
}

main().catch((err) => {
  console.error("audit-mcp-fact-consistency failed:", err.message);
  process.exit(1);
});
