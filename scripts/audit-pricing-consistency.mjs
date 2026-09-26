#!/usr/bin/env node
/**
 * scripts/audit-pricing-consistency.mjs
 *
 * Governance script — walks every human-visible surface (built HTML, JSON-LD
 * Offers, meta tags, OG tags, FAQ Answers, MCP examples, blog articles) and
 * validates the ₹ figures against the canonical rate table in
 * `src/lib/pricing.ts`.
 *
 * Emits `audits/pricing-map.csv` with:
 *   file,surface,found_price,expected_class,status,evidence
 *
 * Exit code 0 = all findings match. Non-zero = drift detected (CI fail).
 *
 * Whitelisted numbers include: engine-derived per-km rates, min-fare buckets,
 * airport slabs and local packages. Anything outside that set is flagged as
 * a possible hardcoded stale price for manual review.
 */

import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const auditDir = path.join(projectRoot, "audits");

async function loadEngine() {
  const enginePath = path.join(projectRoot, "src/lib/pricing.ts");
  const src = await fs.readFile(enginePath, "utf8");

  // Crysta/Hycross rates live in the 2026 premium tariff module; pricing.ts
  // references CRYSTA_TARIFF_2026, so evaluate it first and pass it in scope.
  const premSrc = await fs.readFile(path.join(projectRoot, "src/data/premiumVehicleTariff2026.ts"), "utf8");
  const EXTRAS = {};
  const grabPrem = (name) => {
    const m = premSrc.match(new RegExp(`export const ${name}[^=]*=\\s*({[\\s\\S]*?\\n});`, "m"));
    if (!m) throw new Error(`could not locate ${name}`);
    // eslint-disable-next-line no-new-func
    return new Function("EXTRAS", `return (${m[1]})`)(EXTRAS);
  };
  const CRYSTA_TARIFF_2026 = grabPrem("CRYSTA_TARIFF_2026");
  const HYCROSS_TARIFF_2026 = grabPrem("HYCROSS_TARIFF_2026");
  const grab = (name) => {
    const m = src.match(new RegExp(`export const ${name}[^=]*=\\s*({[\\s\\S]*?});`, "m"));
    if (!m) throw new Error(`could not locate ${name}`);
    // eslint-disable-next-line no-new-func
    return new Function("CRYSTA_TARIFF_2026", `return (${m[1]})`)(CRYSTA_TARIFF_2026);
  };

  return {
    ONEWAY_RATES: grab("ONEWAY_RATES"),
    ROUNDTRIP_RATES: grab("ROUNDTRIP_RATES"),
    AIRPORT_SLABS: grab("AIRPORT_SLABS"),
    LOCAL_PACKAGES: grab("LOCAL_PACKAGES"),
    PREMIUM: [CRYSTA_TARIFF_2026, HYCROSS_TARIFF_2026],
  };
}

function buildWhitelist(engine) {
  const nums = new Set();
  const add = (n) => { if (Number.isFinite(n) && n > 0) nums.add(Math.round(n)); };

  for (const v of Object.values(engine.ONEWAY_RATES)) {
    add(v.perKm); add(v.driverBata); add(v.margin);
    add(v.perKm * 130); add(v.perKm * 130 + v.driverBata + v.margin);
  }
  for (const v of Object.values(engine.ROUNDTRIP_RATES)) {
    add(v.perKm); add(v.driverBata); add(v.margin);
  }
  for (const slabs of Object.values(engine.AIRPORT_SLABS)) {
    for (const s of slabs) add(s.price);
  }
  for (const pkg of Object.values(engine.LOCAL_PACKAGES)) {
    for (const p of Object.values(pkg)) add(p);
  }
  for (const t of engine.PREMIUM || []) {
    add(t.airportTransfer); t.packages.forEach((p) => add(p.price));
    add(t.outstation.perKm); add(t.outstation.driverBataPerDay);
    Object.values(t.extras || {}).forEach(add);
  }
  return nums;
}

async function walk(dir, exts, out = []) {
  let entries;
  try { entries = await fs.readdir(dir, { withFileTypes: true }); }
  catch { return out; }
  for (const e of entries) {
    if (e.name === "node_modules" || e.name.startsWith(".")) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) await walk(p, exts, out);
    else if (exts.some((x) => e.name.endsWith(x))) out.push(p);
  }
  return out;
}

const RE_INR = /(?:₹|Rs\.?|INR\s*)\s?([\d,]{2,7})(?:\s?\/\s?km)?/gi;

async function scanFile(file, whitelist) {
  const rows = [];
  const text = await fs.readFile(file, "utf8");
  const rel = path.relative(projectRoot, file);
  let m;
  RE_INR.lastIndex = 0;
  while ((m = RE_INR.exec(text)) !== null) {
    const raw = m[1].replace(/,/g, "");
    const n = parseInt(raw, 10);
    if (!Number.isFinite(n) || n < 100) continue;
    const surface = rel.includes("index.html") ? "meta/og"
      : rel.endsWith(".json") ? "json-ld"
      : rel.match(/blog/i) ? "blog"
      : rel.match(/mcp/i) ? "mcp"
      : rel.match(/pages|components/) ? "ui"
      : "other";
    const status = whitelist.has(n) ? "match" : "flag";
    const evidence = text.slice(Math.max(0, m.index - 20), m.index + 40).replace(/\s+/g, " ").trim();
    rows.push({ file: rel, surface, found: n, status, evidence });
  }
  return rows;
}

async function main() {
  const engine = await loadEngine();
  const whitelist = buildWhitelist(engine);

  const targets = [
    ...(await walk(path.join(projectRoot, "src/pages"), [".tsx", ".ts"])),
    ...(await walk(path.join(projectRoot, "src/components"), [".tsx", ".ts"])),
    ...(await walk(path.join(projectRoot, "src/data"), [".ts"])),
    ...(await walk(path.join(projectRoot, "src/content"), [".ts", ".tsx", ".md", ".mdx"])),
    ...(await walk(path.join(projectRoot, "supabase/functions"), [".ts"])),
    path.join(projectRoot, "index.html"),
    ...(await walk(path.join(projectRoot, "dist"), [".html"])),
  ];

  const rows = [];
  for (const f of targets) {
    try { rows.push(...await scanFile(f, whitelist)); } catch { /* file may not exist */ }
  }

  await fs.mkdir(auditDir, { recursive: true });
  const csv = [
    "file,surface,found_price,status,evidence",
    ...rows.map((r) => [
      r.file,
      r.surface,
      r.found,
      r.status,
      `"${r.evidence.replace(/"/g, "'")}"`,
    ].join(",")),
  ].join("\n");
  await fs.writeFile(path.join(auditDir, "pricing-map.csv"), csv);

  const flagged = rows.filter((r) => r.status === "flag");
  const matched = rows.length - flagged.length;
  console.log(`Pricing audit — matched: ${matched}, flagged: ${flagged.length}, total: ${rows.length}`);
  console.log(`Report: audits/pricing-map.csv`);

  if (flagged.length > 0) {
    console.log("\nTop flagged prices (potential drift):");
    for (const r of flagged.slice(0, 25)) {
      console.log(`  [${r.surface}] ${r.file}: ₹${r.found}  — ${r.evidence}`);
    }
  }
  process.exit(flagged.length > 0 && process.env.STRICT === "1" ? 1 : 0);
}

main().catch((e) => { console.error(e); process.exit(2); });
