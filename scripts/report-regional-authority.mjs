#!/usr/bin/env node
/**
 * scripts/report-regional-authority.mjs
 * Generates the Regional Service Authority + Local Intent Coverage v1.1
 * engineering reports. Read-only: derives everything from
 * src/data/regionalAuthority.ts and src/data/regionalIntents.ts.
 */
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(projectRoot, "audits/regional-service-authority-v1.1");

async function loadModule(rel) {
  const result = await build({
    entryPoints: [path.join(projectRoot, rel)],
    bundle: true, format: "esm", platform: "neutral", write: false,
    outfile: "out.mjs", logLevel: "silent",
  });
  return import("data:text/javascript;base64," +
    Buffer.from(result.outputFiles[0].text).toString("base64"));
}

const csvCell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
const csv = (header, rows) =>
  [header.join(","), ...rows.map((r) => r.map(csvCell).join(","))].join("\n") + "\n";

async function main() {
  const ra = await loadModule("src/data/regionalAuthority.ts");
  const ri = await loadModule("src/data/regionalIntents.ts");
  const nodes = ra.regionalAuthorityNodes;
  const intents = ri.locationIntents;
  const today = new Date().toISOString().slice(0, 10);
  await fs.mkdir(outDir, { recursive: true });

  const by = (c) => nodes.filter((n) => n.classification === c);
  const list = (c) =>
    by(c).map((n) => `- **${n.name}** (${n.evidenceLevel}) — ${n.routeIds.length} canonical route(s)${n.canonicalUrl ? ` · ${n.canonicalUrl}` : ""}`).join("\n") || "_none_";

  // 00 — README
  await fs.writeFile(path.join(outDir, "00-README.md"), `# Regional Service Authority + Local Intent Coverage v1.1

Generated: ${today}

Sources: \`src/data/regionalAuthority.ts\` (geography authority) and
\`src/data/regionalIntents.ts\` (internal intent layer).
Validator: \`scripts/audit-regional-authority.mjs\` (runs in \`prebuild\`).

## Locked owner decisions

1. Telangana removed from the regional state set — Hyderabad remains a SUPPORTED_DESTINATION only.
2. Pondicherry stays SUPPORTED_DESTINATION (no corridor promotion).
3. Nellore stays SUPPORTED_DESTINATION (no corridor promotion).
4. CORE_CORRIDOR pinned to 4: Gummidipoondi, Sri City, Tada, Sullurupeta.
5. Intent layer is INTERNAL ONLY — no MCP exposure in v1.1.
6. Eight zero-evidence candidates remain NOT_CLAIMED.
7. Knowledge-pack drift deferred.

## Files

| File | Contents |
|---|---|
| 01-authority-model.md | Hierarchy, node counts, evidence levels |
| 02-core-service-areas.md | CORE nodes and their first-party evidence |
| 03-core-corridors.md | The four corridors + directionality |
| 04-regional-scope.md | Regional states and the scope disclaimer |
| 05-supported-destinations.md | Destination index |
| 06-local-intent-coverage.md / .csv | Intent matrix per location |
| 07-reverse-route-coverage.md | Forward vs reverse evidence |
| 08-remaining-coverage-gaps.md | NOT_CLAIMED nodes and zero-evidence candidates |
| 09-implementation-decision.md | What shipped, what did not |
| validation-results.md | Validator output (written by the audit script) |
| authority-classification-matrix.csv | One row per authority node |
| evidence-register.csv | One row per evidence source |
`);

  // 01 — authority model
  await fs.writeFile(path.join(outDir, "01-authority-model.md"), `# Authority Model v1.1

Generated: ${today}

\`\`\`text
CORE  (Chennai, MAA)
  └── CORE_CORRIDOR  (Gummidipoondi, Sri City, Tada, Sullurupeta)
        └── REGIONAL  (state-level, destination-scoped)
              └── SUPPORTED_DESTINATION  (published canonical routes)
\`\`\`

${ra.REGIONAL_SCOPE_DISCLAIMER}

| Classification | Nodes |
|---|---|
| CORE | ${by("CORE").length} |
| CORE_CORRIDOR | ${by("CORE_CORRIDOR").length} |
| REGIONAL | ${by("REGIONAL").length} |
| SUPPORTED_DESTINATION | ${by("SUPPORTED_DESTINATION").length} |
| NOT_CLAIMED | ${by("NOT_CLAIMED").length} |
| **Total** | **${nodes.length}** |

Evidence levels: ${["HIGH", "MEDIUM", "LOW", "UNVERIFIED"].map((l) => `${l} ${nodes.filter((n) => n.evidenceLevel === l).length}`).join(" · ")}

Boundaries: fares, distances and inclusions stay in \`src/data/canonicalFacts.ts\`
and \`src/lib/pricing.ts\`; nothing commercial is restated here. Zero client-side
cost — no component, route or bundle entry is added to the browser build.
`);

  // 02 — core service areas
  await fs.writeFile(path.join(outDir, "02-core-service-areas.md"), `# CORE Service Areas

Generated: ${today}

${by("CORE").map((n) => `## ${n.name}\n\nEvidence: ${n.evidenceLevel} · Services: ${n.serviceTypes.join(", ")}\n\n${n.evidenceSources.map((s) => `- ${s}`).join("\n")}`).join("\n\n")}
`);

  // 03 — core corridors
  const corridors = by("CORE_CORRIDOR");
  await fs.writeFile(path.join(outDir, "03-core-corridors.md"), `# CORE Corridors (pinned at ${corridors.length})

Generated: ${today}

${corridors.map((c) => {
  const d = c.directionality || {};
  return `## ${c.name}\n\n- State: ${c.state}\n- Routes: ${c.routeIds.join(", ")}\n- Forward: ${d.forwardStatus} (${d.forwardRouteId || "—"})\n- Reverse: ${d.reverseStatus} (${d.reversePath || "—"})\n- Evidence:\n${c.evidenceSources.map((s) => `  - ${s}`).join("\n")}`;
}).join("\n\n")}

Pondicherry and Nellore were evaluated and deliberately **not** promoted:
they remain SUPPORTED_DESTINATION nodes so that "core corridor" keeps its
operational meaning.
`);

  // 04 — regional scope
  await fs.writeFile(path.join(outDir, "04-regional-scope.md"), `# Regional Scope

Generated: ${today}

${ra.REGIONAL_SCOPE_DISCLAIMER}

${list("REGIONAL")}

Telangana is intentionally absent: the single Hyderabad canonical route is
claimed as a supported destination only, with no state-level assertion.
"South India" remains a NOT_CLAIMED descriptor.
`);

  // 05 — supported destinations
  const dest = by("SUPPORTED_DESTINATION");
  await fs.writeFile(path.join(outDir, "05-supported-destinations.md"), `# Supported Destinations — Authority Index

Generated: ${today} · ${dest.length} destination nodes, all backed by a canonical route fact.

| Destination | State | Evidence | Route IDs | Service types | Canonical URL |
|---|---|---|---|---|---|
${dest.map((n) => `| ${n.name} | ${n.state} | ${n.evidenceLevel} | ${n.routeIds.join(", ")} | ${n.serviceTypes.join(", ")} | ${n.canonicalUrl} |`).join("\n")}
`);

  // 06 — local intent coverage
  const types = ri.INTENT_TYPES;
  const nodeName = (id) => ra.getAuthorityNode(id)?.name ?? id;
  const locations = [...new Set(intents.map((i) => i.authorityNodeId))];
  const abbr = { VERIFIED: "V", PARTIAL: "P", UNVERIFIED: "U" };
  await fs.writeFile(path.join(outDir, "06-local-intent-coverage.md"), `# Local Intent Coverage (internal layer)

Generated: ${today} · ${intents.length} intents across ${locations.length} locations.

${ri.INTENT_LAYER_SCOPE}

${ri.NEAR_ME_DISCLAIMER}

V = VERIFIED · P = PARTIAL · U = UNVERIFIED

| Location | ${types.join(" | ")} |
|---|${types.map(() => "---").join("|")}|
${locations.map((id) => {
  const row = types.map((t) => abbr[intents.find((i) => i.authorityNodeId === id && i.intentType === t).status]);
  return `| ${nodeName(id)} | ${row.join(" | ")} |`;
}).join("\n")}

Summary: ${JSON.stringify(ri.localIntentSummary())}
`);

  await fs.writeFile(path.join(outDir, "06-local-intent-coverage.csv"), csv(
    ["intent_id", "location", "intent_type", "status", "direction", "route_id", "physical_presence", "presence", "evidence"],
    intents.map((i) => [i.id, nodeName(i.authorityNodeId), i.intentType, i.status, i.direction,
      i.routeId ?? "", i.physicalPresence, i.presence, i.evidenceSources.join(" | ")]),
  ));

  // 07 — reverse route coverage
  await fs.writeFile(path.join(outDir, "07-reverse-route-coverage.md"), `# Forward vs Reverse Coverage

Generated: ${today}

Reverse evidence is never inferred from a forward route: it requires a
dedicated reverse route ID or a reverse page registered in \`src/App.tsx\`.

| Corridor | Forward | Reverse | Reverse surface |
|---|---|---|---|
${corridors.map((c) => {
  const d = c.directionality || {};
  return `| ${c.name} | ${d.forwardStatus} | ${d.reverseStatus} | ${d.reversePath || "—"} |`;
}).join("\n")}

Destination-level reverse surfaces also exist for Nellore and Pondicherry,
which stay SUPPORTED_DESTINATION by owner decision.
`);

  // 08 — gaps
  await fs.writeFile(path.join(outDir, "08-remaining-coverage-gaps.md"), `# Remaining Coverage Gaps

Generated: ${today}

## NOT_CLAIMED authority nodes

${by("NOT_CLAIMED").map((n) => `- **${n.name}** — ${n.gapReason}`).join("\n") || "_none_"}

## Zero-evidence intent candidates (${ri.unclaimedIntentCandidates.length})

${ri.unclaimedIntentCandidates.map((c) => `- **${c.name}** — ${c.reason}`).join("\n")}

## Deferred

- Knowledge-pack registration drift (only \`chennai-to-gummidipoondi-taxi\` is
  registered in \`forwardRouteKnowledgeSlugs.ts\`): LOW risk, out of scope for v1.1.
- MCP exposure of the intent layer: deferred to a future version.
`);

  // 09 — implementation decision
  await fs.writeFile(path.join(outDir, "09-implementation-decision.md"), `# Implementation Decision Record — v1.1

Generated: ${today}

| # | Decision | Implementation |
|---|---|---|
| 1 | Telangana removed | \`REGIONAL_STATE_SEEDS\` no longer seeds Telangana; validator asserts its absence |
| 2 | Pondicherry stays SUPPORTED_DESTINATION | no corridor seed; validator asserts non-promotion |
| 3 | Nellore stays SUPPORTED_DESTINATION | no corridor seed; validator asserts non-promotion |
| 4 | CORE_CORRIDOR = 4 | validator pins the count |
| 5 | Intent layer internal only | \`src/data/regionalIntents.ts\`; validator blocks any \`src/lib/mcp\` reference |
| 6 | Eight candidates NOT_CLAIMED | \`unclaimedIntentCandidates\`; validator asserts no intents are emitted for them |
| 7 | Knowledge-pack drift deferred | no change |

Not changed: \`src/lib/pricing.ts\`, commercial values in \`src/data/canonicalFacts.ts\`,
\`src/data/allRoutes.ts\`, any booking/UI/page/router file, \`index.html\`,
\`vite.config.ts\`, \`src/lib/mcp/tools/get-service-area.ts\`, the generated MCP
edge bundle. No new dependencies.
`);

  // CSVs
  await fs.writeFile(path.join(outDir, "authority-classification-matrix.csv"), csv(
    ["id", "name", "type", "classification", "state", "evidence_level", "evidence_source_count",
      "canonical_url", "route_ids", "service_types", "last_verified", "status", "gap_reason"],
    nodes.map((n) => [n.id, n.name, n.type, n.classification, n.state ?? "", n.evidenceLevel,
      n.evidenceSources.length, n.canonicalUrl ?? "", n.routeIds.join(" | "),
      n.serviceTypes.join(" | "), n.lastVerified, n.status, n.gapReason ?? ""]),
  ));

  await fs.writeFile(path.join(outDir, "evidence-register.csv"), csv(
    ["node_id", "classification", "evidence_level", "evidence_source"],
    nodes.flatMap((n) => n.evidenceSources.map((s) => [n.id, n.classification, n.evidenceLevel, s])),
  ));

  console.log(`Regional authority v1.1 reports written to ${path.relative(projectRoot, outDir)} (${nodes.length} nodes, ${intents.length} intents).`);
}

main().catch((e) => { console.error(e); process.exit(1); });
