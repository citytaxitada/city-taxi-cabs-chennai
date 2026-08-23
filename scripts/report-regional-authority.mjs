#!/usr/bin/env node
/**
 * scripts/report-regional-authority.mjs
 * Generates the Regional Service Authority Layer v1.0 engineering reports.
 * Read-only: derives everything from src/data/regionalAuthority.ts.
 */
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(projectRoot, "audits/regional-service-authority-v1.0");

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

async function main() {
  const ra = await loadModule("src/data/regionalAuthority.ts");
  const nodes = ra.regionalAuthorityNodes;
  const today = new Date().toISOString().slice(0, 10);
  await fs.mkdir(outDir, { recursive: true });

  // 1. Classification matrix (CSV)
  const header = [
    "id", "name", "type", "classification", "state", "evidence_level",
    "evidence_source_count", "canonical_url", "route_ids", "service_types",
    "last_verified", "status", "gap_reason",
  ];
  const rows = nodes.map((n) => [
    n.id, n.name, n.type, n.classification, n.state ?? "", n.evidenceLevel,
    n.evidenceSources.length, n.canonicalUrl ?? "", n.routeIds.join(" | "),
    n.serviceTypes.join(" | "), n.lastVerified, n.status, n.gapReason ?? "",
  ]);
  await fs.writeFile(
    path.join(outDir, "01-authority-classification-matrix.csv"),
    [header.join(","), ...rows.map((r) => r.map(csvCell).join(","))].join("\n") + "\n",
  );

  // 2. Evidence register (CSV, one row per evidence source)
  const evHeader = ["node_id", "classification", "evidence_level", "evidence_source"];
  const evRows = nodes.flatMap((n) =>
    n.evidenceSources.map((s) => [n.id, n.classification, n.evidenceLevel, s]),
  );
  await fs.writeFile(
    path.join(outDir, "02-evidence-register.csv"),
    [evHeader.join(","), ...evRows.map((r) => r.map(csvCell).join(","))].join("\n") + "\n",
  );

  const by = (c) => nodes.filter((n) => n.classification === c);
  const list = (c) =>
    by(c).map((n) => `- **${n.name}** (${n.evidenceLevel}) — ${n.routeIds.length} canonical route(s)${n.canonicalUrl ? ` · ${n.canonicalUrl}` : ""}`).join("\n") || "_none_";

  // 3. Authority model report
  const md = `# Regional Service Authority Layer v1.0

Generated: ${today} · Source: \`src/data/regionalAuthority.ts\`

## Purpose

A controlled, evidence-backed classification of the service geography that
City Cabs Chennai **already** serves. Build-time and server-side only. It is
**non-authoritative for transactions**: it never touches booking eligibility,
fares, vehicle selection or any client-side flow, and it is not imported by
booking code.

## Hierarchy

\`\`\`text
CORE  (Chennai, MAA)
  └── CORE_CORRIDOR  (Gummidipoondi, Sri City, Tada, Sullurupeta)
        └── REGIONAL  (state-level, destination-scoped)
              └── SUPPORTED_DESTINATION  (published canonical routes)
\`\`\`

${ra.REGIONAL_SCOPE_DISCLAIMER}

## Node counts

| Classification | Nodes |
|---|---|
| CORE | ${by("CORE").length} |
| CORE_CORRIDOR | ${by("CORE_CORRIDOR").length} |
| REGIONAL | ${by("REGIONAL").length} |
| SUPPORTED_DESTINATION | ${by("SUPPORTED_DESTINATION").length} |
| NOT_CLAIMED | ${by("NOT_CLAIMED").length} |
| **Total** | **${nodes.length}** |

Evidence levels: ${["HIGH", "MEDIUM", "LOW", "UNVERIFIED"].map((l) => `${l} ${nodes.filter((n) => n.evidenceLevel === l).length}`).join(" · ")}

## CORE

${list("CORE")}

## CORE_CORRIDOR

${list("CORE_CORRIDOR")}

## REGIONAL

${list("REGIONAL")}

## Authority gaps (NOT_CLAIMED)

${by("NOT_CLAIMED").map((n) => `- **${n.name}** — ${n.gapReason}`).join("\n") || "_none_"}

## Boundaries respected

- Fares, distances, inclusions and route identity remain owned by
  \`src/data/canonicalFacts.ts\` / \`src/lib/pricing.ts\`. No commercial value is
  restated in the authority layer.
- MCP exposure is additive only: \`get_service_area\` gains a
  \`serviceAuthority\` object; every pre-existing field is unchanged.
- Zero client-side cost: no component, route, bundle entry or runtime work was
  added to the browser build.
`;
  await fs.writeFile(path.join(outDir, "00-authority-model.md"), md);

  // 4. Supported destination index
  const dest = by("SUPPORTED_DESTINATION");
  const destMd = `# Supported Destinations — Authority Index

Generated: ${today} · ${dest.length} destination nodes, all backed by a canonical route fact.

| Destination | State | Evidence | Route IDs | Service types | Canonical URL |
|---|---|---|---|---|---|
${dest.map((n) => `| ${n.name} | ${n.state} | ${n.evidenceLevel} | ${n.routeIds.join(", ")} | ${n.serviceTypes.join(", ")} | ${n.canonicalUrl} |`).join("\n")}
`;
  await fs.writeFile(path.join(outDir, "03-supported-destinations.md"), destMd);

  console.log(`Regional authority reports written to ${path.relative(projectRoot, outDir)} (${nodes.length} nodes).`);
}

main().catch((e) => { console.error(e); process.exit(1); });
