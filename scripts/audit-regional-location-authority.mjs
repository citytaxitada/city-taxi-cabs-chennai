#!/usr/bin/env node
/**
 * scripts/audit-regional-location-authority.mjs
 *
 * REGIONAL LOCATION SEO + AI SEARCH AUTHORITY ANALYZER v1.0 — READ ONLY.
 *
 * Deterministic generator for the audit matrices under
 * audits/regional-location-ai-authority-v1.0/:
 *
 *   02-producer-inventory.csv     every repo file that makes a location claim
 *   03-location-truth-matrix.csv  one row per location named anywhere
 *   04-query-intent-matrix.csv    location x query intent ownership
 *   07-live-fact-conflicts.csv    source-side (and, with --live, published)
 *                                 contradictions against the authority layers
 *   10-mcp-coverage-matrix.csv    MCP location exposure vs regionalAuthority
 *   11-page-audit.csv             location/corridor page inventory
 *
 * The script NEVER writes into src/, public/ or dist/. It does not read Google
 * Search Console, Semrush or any AI platform: search and AI evidence is
 * recorded by hand in the markdown deliverables, with platform/query/date.
 *
 * Exit code is 0 unless --strict is passed; this is an analyzer, not a gate.
 * Pass --live to additionally fetch published HTML for the location pages.
 */

import { promises as fs } from "node:fs";
import fssync from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { readRouteTable } from "./lib/route-inventory.mjs";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(projectRoot, "audits/regional-location-ai-authority-v1.0");
const LIVE = process.argv.includes("--live");
const STRICT = process.argv.includes("--strict");
const ORIGIN = "https://cabschennai.in";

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

// ─── repo walk ──────────────────────────────────────────────────────────────

const SCAN_DIRS = ["src", "public", "scripts", "supabase/functions"];
const SCAN_EXT = new Set([".ts", ".tsx", ".mjs", ".js", ".json", ".txt", ".html", ".xml", ".md"]);

function walk(dir, acc = []) {
  let entries = [];
  try {
    entries = fssync.readdirSync(dir, { withFileTypes: true });
  } catch {
    return acc;
  }
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (["node_modules", "dist", ".git"].includes(e.name)) continue;
      walk(p, acc);
    } else if (SCAN_EXT.has(path.extname(e.name))) {
      acc.push(p);
    }
  }
  return acc;
}

const csvCell = (v) => {
  const s = v === null || v === undefined ? "" : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const csv = (header, rows) =>
  [header, ...rows].map((r) => r.map(csvCell).join(",")).join("\n") + "\n";

// ─── location watchlist ─────────────────────────────────────────────────────

/**
 * Locations tracked by name. Sources: regionalAuthority nodes, destination
 * scopes, unclaimedIntentCandidates, MCP service locations and the owner's
 * priority geography list. Nothing here asserts coverage — coverage comes only
 * from regionalAuthority.
 */
const WATCHLIST = [
  ["Chennai", ["chennai"]],
  ["Chennai International Airport (MAA)", ["chennai airport", "maa airport", "meenambakkam"]],
  ["Sri City", ["sri city", "sricity"]],
  ["Tada", ["tada"]],
  ["Sullurupeta", ["sullurupeta", "sullurpeta", "sullurpet"]],
  ["Gummidipoondi", ["gummidipoondi", "gummidipundi"]],
  ["Ponneri", ["ponneri"]],
  ["Kavaraipettai", ["kavaraipettai"]],
  ["Nellore", ["nellore"]],
  ["Naidupeta", ["naidupeta"]],
  ["Gudur", ["gudur"]],
  ["Venkatagiri", ["venkatagiri"]],
  ["Tirupati", ["tirupati"]],
  ["Pondicherry", ["pondicherry", "puducherry"]],
  ["Kerala", ["kerala"]],
];

async function main() {
  await fs.mkdir(outDir, { recursive: true });

  const ra = await loadModule("src/data/regionalAuthority.ts");
  const ri = await loadModule("src/data/regionalIntents.ts");
  const cf = await loadModule("src/data/canonicalFacts.ts");
  const bf = await loadModule("src/data/businessFacts.ts");
  const sl = await loadModule("src/lib/mcp/serviceLocations.ts");

  const nodes = ra.regionalAuthorityNodes;
  const nodeByName = new Map(nodes.map((n) => [n.name.toLowerCase(), n]));
  const corridorByDest = new Map(
    ra.coreCorridors.map((c) => [(c.destination ?? "").toLowerCase(), c]),
  );
  const unclaimed = new Set(
    ri.unclaimedIntentCandidates.map((c) => c.name.toLowerCase()),
  );
  const mcpByLocality = new Map(
    sl.mcpServiceLocations.map((l) => [l.locality.toLowerCase(), l]),
  );
  const facts = cf.canonicalRouteFacts;

  const files = SCAN_DIRS.flatMap((d) => walk(path.join(projectRoot, d)));
  // index.html holds the site-wide entity graph, so it is always scanned.
  files.push(path.join(projectRoot, "index.html"));
  const fileText = new Map();

  for (const f of files) {
    try {
      fileText.set(path.relative(projectRoot, f), fssync.readFileSync(f, "utf8"));
    } catch {
      /* unreadable file — skipped, recorded by absence */
    }
  }

  const routes = readRouteTable(projectRoot).literal.sort();

  // ── Phase A: producer inventory ───────────────────────────────────────────
  const producerRows = [];
  const mentionsByLocation = new Map();

  for (const [name, aliases] of WATCHLIST) {
    const hits = [];
    for (const [rel, text] of fileText) {
      const lower = text.toLowerCase();
      let count = 0;
      for (const a of aliases) {
        count += lower.split(a).length - 1;
      }
      if (count > 0) hits.push([rel, count]);
    }
    mentionsByLocation.set(name, hits);
    for (const [rel, count] of hits.sort((a, b) => b[1] - a[1])) {
      producerRows.push([
        name,
        rel,
        rel.startsWith("src/data/")
          ? "data-layer"
          : rel.startsWith("src/pages/")
            ? "page"
            : rel.startsWith("src/lib/mcp")
              ? "mcp"
              : rel.startsWith("scripts/")
                ? "build/audit"
                : rel.startsWith("public/")
                  ? "public-asset"
                  : "component/other",
        count,
        // A claim is "derived" when the file imports an authority/canonical layer.
        /from "\.\/?(canonicalFacts|regionalAuthority|commercialCopy)"|@\/data\/(canonicalFacts|regionalAuthority|commercialCopy)/.test(
          fileText.get(rel) ?? "",
        )
          ? "derived"
          : "hardcoded-or-prose",
      ]);
    }
  }
  await fs.writeFile(
    path.join(outDir, "02-producer-inventory.csv"),
    csv(["location", "file", "producerKind", "mentions", "claimSource"], producerRows),
  );

  // ── Phase B: location truth matrix ────────────────────────────────────────
  const truthRows = [];
  const conflicts = [];

  for (const [name, aliases] of WATCHLIST) {
    const key = name.toLowerCase();
    const node =
      nodeByName.get(key) ??
      nodeByName.get(aliases[0]) ??
      corridorByDest.get(key) ??
      undefined;
    const corridor = corridorByDest.get(key);
    const scope = ra.getDestinationScope(name);
    const mcp = mcpByLocality.get(key);
    const hits = mentionsByLocation.get(name) ?? [];

    const routeIds = new Set([
      ...(node?.routeIds ?? []),
      ...(corridor?.routeIds ?? []),
      ...facts
        .filter((f) => aliases.some((a) => f.routeId.toLowerCase().includes(a.replace(/[^a-z]/g, ""))))
        .map((f) => f.routeId),
    ]);

    const pageIds = routes.filter((p) =>
      aliases.some((a) => p.toLowerCase().includes(a.replace(/\s+/g, "-"))),
    );

    let authorityClass;
    if (scope) authorityClass = "DROP_OFF_ONLY";
    else if (node?.classification === "CORE") authorityClass = "CORE";
    else if (corridor) authorityClass = "CORE_CORRIDOR";
    else if (node?.classification === "SUPPORTED_DESTINATION")
      authorityClass = "SUPPORTED_DESTINATION";
    else if (unclaimed.has(key)) authorityClass = "NOT_CLAIMED";
    else authorityClass = "NOT_CLAIMED";

    // AMBIGUOUS: a surface claims the place while the authority layer does not.
    if (authorityClass === "NOT_CLAIMED" && (mcp || pageIds.length > 0)) {
      authorityClass = "AMBIGUOUS";
      conflicts.push({
        severity: "P0",
        location: name,
        surface: mcp ? "src/lib/mcp/serviceLocations.ts" : pageIds.join(" "),
        observed: mcp
          ? `exposed as MCP "${mcp.scope}" (${mcp.sourceType}, verifiedAt=${mcp.verifiedAt})`
          : `registered page(s): ${pageIds.join(" ")}`,
        authority:
          "regionalIntents.unclaimedIntentCandidates → NOT_CLAIMED (no canonical route, no first-party evidence)",
        conflictType: "COVERAGE_CLAIM_WITHOUT_AUTHORITY",
        resolution: "OWNER_DECISION_REQUIRED",
      });
    }

    const physicalPresence = Boolean(
      bf.businessFacts.branches.some((b) => b.locality.toLowerCase() === key) ||
        (key === "chennai" && true),
    );

    truthRows.push([
      name,
      node?.name ?? name,
      aliases.join(" | "),
      node?.state ?? scope?.state ?? (mcp?.state ?? ""),
      "", // district — not held in a first-party register; intentionally blank
      authorityClass,
      physicalPresence ? "yes" : "no",
      scope ? "DROP_OFF_ONLY" : node ? "SERVED" : "NOT_CLAIMED",
      authorityClass === "CORE" ? "yes" : "no (Chennai-dispatched)",
      routeIds.size ? "yes" : "no",
      [...routeIds].some((r) => r.includes("AIRPORT")) || authorityClass === "CORE" ? "yes" : "via Chennai/MAA route",
      corridor?.directionality?.reverseStatus === "VERIFIED" ? "yes" : "no",
      [...routeIds].join(" "),
      pageIds.join(" "),
      node?.canonicalUrl ?? "",
      physicalPresence ? "GBP-relevant (verified operating record)" : "not GBP-relevant",
      mcp ? `${mcp.scope} (${mcp.sourceType})` : "not exposed",
      pageIds.length ? "page JSON-LD" : "none",
      (fileText.get("public/llms.txt") ?? "").toLowerCase().includes(aliases[0]) ? "yes" : "no",
      (node?.evidenceSources ?? []).slice(0, 3).join(" ; ") ||
        (scope ? scope.evidenceSources.join(" ; ") : "none"),
      node?.lastVerified ?? scope?.lastVerified ?? "",
      authorityClass === "AMBIGUOUS" ? "HIGH — hard stop" : hits.length > 40 ? "medium (wide surface area)" : "low",
    ]);
  }

  await fs.writeFile(
    path.join(outDir, "03-location-truth-matrix.csv"),
    csv(
      [
        "location",
        "canonicalName",
        "aliases",
        "state",
        "district",
        "authorityClass",
        "physicalPresence",
        "serviceAreaStatus",
        "localTaxiSupported",
        "outstationSupported",
        "airportTransferSupported",
        "reverseTransferSupported",
        "routeIds",
        "pageIds",
        "canonicalUrls",
        "gbpRelevance",
        "mcpExposure",
        "jsonLdExposure",
        "llmsExposure",
        "evidenceSource",
        "lastVerified",
        "risk",
      ],
      truthRows,
    ),
  );

  // ── Phase C: query intent matrix ──────────────────────────────────────────
  const CLASS_BY_LOCATION = new Map(truthRows.map((r) => [r[0], r[5]]));
  const PAGE_BY_LOCATION = new Map(truthRows.map((r) => [r[0], r[13]]));

  const TEMPLATES = [
    ["{loc} taxi", "LOCAL_TAXI"],
    ["taxi in {loc}", "LOCAL_TAXI"],
    ["cab service in {loc}", "SERVICE_AREA"],
    ["taxi near me {loc}", "NEAR_ME"],
    ["chennai to {loc} taxi", "ROUTE"],
    ["{loc} to chennai taxi", "ROUTE"],
    ["chennai airport to {loc} taxi", "AIRPORT_TRANSFER"],
    ["{loc} to chennai airport taxi", "AIRPORT_TRANSFER"],
    ["{loc} railway station taxi", "RAILWAY_TRANSFER"],
    ["{loc} employee transport", "CORPORATE"],
    ["{loc} industrial park cab", "INDUSTRIAL"],
    ["chennai to {loc} distance", "ROUTE"],
  ];

  const intentRows = [];
  for (const [name] of WATCHLIST) {
    if (name === "Kerala") continue;
    const cls = CLASS_BY_LOCATION.get(name);
    const pages = (PAGE_BY_LOCATION.get(name) ?? "").split(" ").filter(Boolean);
    for (const [tpl, intent] of TEMPLATES) {
      const q = tpl.replace("{loc}", name.toLowerCase());
      const supported =
        cls === "CORE" ||
        cls === "CORE_CORRIDOR" ||
        (cls === "SUPPORTED_DESTINATION" && intent !== "LOCAL_TAXI" && intent !== "NEAR_ME");
      const localish = intent === "LOCAL_TAXI" || intent === "NEAR_ME";
      const effectiveIntent =
        cls === "AMBIGUOUS" ? "AMBIGUOUS" : !supported && localish ? "SERVICE_AREA" : intent;
      const owner =
        pages.find((p) =>
          intent === "AIRPORT_TRANSFER" ? /airport/.test(p) : intent === "ROUTE" ? /taxi/.test(p) : true,
        ) ?? pages[0] ?? "";
      intentRows.push([
        q,
        name,
        effectiveIntent,
        cls === "CORE"
          ? "Chennai-based operator, direct service"
          : cls === "CORE_CORRIDOR"
            ? "Chennai-dispatched corridor service, no local branch"
            : cls === "SUPPORTED_DESTINATION"
              ? "Chennai-origin outstation destination"
              : cls === "DROP_OFF_ONLY"
                ? "Outbound drop-off only"
                : "Not claimed / unresolved",
        cls,
        intent === "LOCAL_TAXI" ? (cls === "CORE" ? "yes" : "no") : "n/a",
        localish ? "yes" : "n/a",
        intent === "ROUTE" ? "yes" : "n/a",
        intent === "AIRPORT_TRANSFER" ? "yes" : "n/a",
        intent === "RAILWAY_TRANSFER" ? "yes" : "n/a",
        intent === "CORPORATE" ? "yes" : "n/a",
        "n/a",
        owner,
        owner,
        cls === "AMBIGUOUS" || effectiveIntent === "UNSUPPORTED"
          ? "no — pending owner decision"
          : localish && cls !== "CORE"
            ? "no — no local presence to claim"
            : owner
              ? "yes"
              : "no — no owning page",
        cls === "AMBIGUOUS"
          ? "Authority conflict unresolved (see 07-live-fact-conflicts.csv)"
          : localish && cls !== "CORE"
            ? "NEAR_ME/LOCAL_TAXI needs a local presence City Cabs does not claim outside Chennai"
            : owner
              ? "Owning page exists and carries canonical facts"
              : "No registered page owns this intent today",
      ]);
    }
  }
  await fs.writeFile(
    path.join(outDir, "04-query-intent-matrix.csv"),
    csv(
      [
        "query",
        "location",
        "queryIntent",
        "businessMeaning",
        "authorityClass",
        "localTaxiIntent",
        "serviceAreaIntent",
        "routeIntent",
        "airportIntent",
        "railwayIntent",
        "corporateIntent",
        "pilgrimageIntent",
        "currentOwnerPage",
        "recommendedOwnerPage",
        "shouldTarget",
        "reason",
      ],
      intentRows,
    ),
  );

  // ── Phase G: MCP coverage ─────────────────────────────────────────────────
  const mcpRows = sl.mcpServiceLocations.map((l) => {
    const key = l.locality.toLowerCase();
    const node = nodeByName.get(key) ?? corridorByDest.get(key);
    // Chennai head office and the MAA airport point are covered by the two CORE
    // nodes (core:chennai / core:maa-airport), which are not keyed by locality.
    const chennaiCovered =
      key.includes("chennai") ||
      key.includes("airport") ||
      bf.businessFacts.branches.some((b) => b.role === "hq" && b.locality.toLowerCase() === key) ||
      bf.businessFacts.headquarters.locality.toLowerCase() === key;
    const claimed = Boolean(node) || chennaiCovered;

    return [
      l.name,
      l.locality,
      l.state,
      l.scope,
      l.sourceType,
      l.verifiedAt ?? "null",
      l.freshnessStatus,
      node ? node.classification : unclaimed.has(key) ? "NOT_CLAIMED" : "no authority node",
      claimed ? "consistent" : "CONFLICT — exposed without authority backing",
    ];
  });
  for (const r of mcpRows) {
    if (r[8].startsWith("CONFLICT")) {
      conflicts.push({
        severity: "P0",
        location: r[1],
        surface: "src/lib/mcp/serviceLocations.ts",
        observed: `${r[3]} / ${r[4]} / verifiedAt=${r[5]}`,
        authority: r[7],
        conflictType: "MCP_LOCATION_WITHOUT_AUTHORITY_NODE",
        resolution: "OWNER_DECISION_REQUIRED",
      });
    }
  }
  await fs.writeFile(
    path.join(outDir, "10-mcp-coverage-matrix.csv"),
    csv(
      [
        "mcpLocationName",
        "locality",
        "state",
        "scope",
        "sourceType",
        "verifiedAt",
        "freshness",
        "regionalAuthorityClassification",
        "verdict",
      ],
      mcpRows,
    ),
  );

  // ── Phase E (source side): coverage-wording conflicts ─────────────────────
  const KERALA_ORIGIN = /(kerala[^.]{0,60}(pickup|pick-up|origin|local taxi|our (branch|office)))|((pickup|origin)[^.]{0,40}kerala)/i;
  const BLANKET = /(all over south india|entire south india|across south india|south india coverage)/i;
  const BRANCH_WORD = /(our branch|branch office|our office in)/i;

  /**
   * A match only counts as a CLAIM when its sentence is not a denial. The
   * authority layers deliberately contain phrases like "Kerala-origin pickup is
   * NOT supported"; those are the policy, not a violation of it.
   */
  const NEGATION = /\b(not|never|no|without|excluded|prohibited|refus|deny|denied|must not|do not|does not|non-operating|unsupported|gap:)\b/i;
  function claimMatch(text, re) {
    const m = re.exec(text);
    if (!m) return null;
    const start = Math.max(0, m.index - 160);
    const window = text.slice(start, m.index + m[0].length + 160);
    return NEGATION.test(window) ? null : m[0].slice(0, 160);
  }

  for (const [rel, text] of fileText) {
    if (rel.startsWith("scripts/") || rel.startsWith("audits/")) continue;
    const keralaClaim = claimMatch(text, KERALA_ORIGIN);
    if (keralaClaim) {

      conflicts.push({
        severity: "P1",
        location: "Kerala",
        surface: rel,
        observed: keralaClaim,
        authority:
          "regionalAuthority.destinationScopes#scope:kerala — DROP_OFF_ONLY, no origin, no local service",
        conflictType: "KERALA_ORIGIN_LEAKAGE",
        resolution: "REPAIR_CANDIDATE",
      });
    }
    if (BLANKET.test(text)) {
      conflicts.push({
        severity: "P2",
        location: "South India",
        surface: rel,
        observed: (text.match(BLANKET) ?? [""])[0].slice(0, 160),
        authority: "regionalAuthority.notClaimed#gap:south-india-blanket",
        conflictType: "BLANKET_COVERAGE_WORDING",
        resolution: "REPAIR_CANDIDATE",
      });
    }
    if (BRANCH_WORD.test(text) && /sri city|sullurupeta|tada|gummidipoondi|ponneri/i.test(text)) {
      conflicts.push({
        severity: "P1",
        location: "corridor towns",
        surface: rel,
        observed: (text.match(BRANCH_WORD) ?? [""])[0].slice(0, 160),
        authority:
          "regionalIntents.NEAR_ME_DISCLAIMER — no local office, fleet base or address outside Chennai (Sri City operations point excepted)",
        conflictType: "BRANCH_WORDING_RISK",
        resolution: "MANUAL_REVIEW",
      });
    }
  }

  // ── Phase F (source side): site-wide entity areaServed vs authority ───────
  /**
   * index.html carries the site-wide entity graph. Every place named in an
   * `areaServed` list or in the #servicearea GeoShape is a published coverage
   * claim on EVERY page, so it must be backed by regionalAuthority.
   */
  const indexHtml = fileText.get("index.html") ?? "";
  const authorityNames = new Set(
    [
      ...nodes.filter((n) => n.status === "ACTIVE").map((n) => n.name.toLowerCase()),
      ...ra.coreCorridors.map((c) => (c.destination ?? "").toLowerCase()),
      "chennai",
      "tamil nadu",
      "andhra pradesh",
      "puducherry",
      "karnataka",
      "india",
    ].filter(Boolean),
  );
  const areaServedNames = new Set();
  for (const m of indexHtml.matchAll(
    /"@type":\s*"(?:City|AdministrativeArea|Country|Place|State)",\s*"name":\s*"([^"]+)"/g,
  )) {
    areaServedNames.add(m[1]);
  }
  for (const name of areaServedNames) {
    const key = name.toLowerCase();
    if (authorityNames.has(key)) continue;
    const isUnclaimed = unclaimed.has(key) || /south india/.test(key);
    conflicts.push({
      severity: isUnclaimed ? "P0" : "P1",
      location: name,
      surface: "index.html (site-wide entity graph, published on every page)",
      observed: `declared in a site-wide areaServed list as "${name}"`,
      authority: isUnclaimed
        ? /south india/.test(key)
          ? "regionalAuthority.notClaimed#gap:south-india-blanket — blanket coverage never claimed"
          : "regionalIntents.unclaimedIntentCandidates → NOT_CLAIMED"
        : "no matching ACTIVE regionalAuthority node",
      conflictType: "AREASERVED_WITHOUT_AUTHORITY",
      resolution: isUnclaimed ? "OWNER_DECISION_REQUIRED" : "MANUAL_REVIEW",
    });
  }
  const geoShape = indexHtml.match(/"@type":\s*"GeoShape"[\s\S]{0,600}?\}/);
  if (geoShape) {
    for (const [name] of WATCHLIST) {
      if (!new RegExp(name, "i").test(geoShape[0])) continue;
      const key = name.toLowerCase();
      if (authorityNames.has(key)) continue;
      conflicts.push({
        severity: "P0",
        location: name,
        surface: "index.html #servicearea GeoShape (site-wide)",
        observed: "named inside the published service-polygon description",
        authority: unclaimed.has(key)
          ? "regionalIntents.unclaimedIntentCandidates → NOT_CLAIMED"
          : "no matching ACTIVE regionalAuthority node",
        conflictType: "SERVICE_POLYGON_WITHOUT_AUTHORITY",
        resolution: "OWNER_DECISION_REQUIRED",
      });
    }
  }



  // ── Phase E (live side) ───────────────────────────────────────────────────
  const LIVE_PAGES = [
    "/",
    "/airport-transfers",
    "/sri-city",
    "/sullurupeta",
    "/chennai-to-sricity-taxi",
    "/sricity-to-chennai-taxi",
    "/chennai-to-gummidipoondi-taxi",
    "/gummidipoondi-to-chennai-taxi",
    "/tada-to-chennai-taxi",
    "/chennai-to-nellore-taxi",
    "/locations",
    "/service-network",
  ];
  if (LIVE) {
    for (const p of LIVE_PAGES) {
      let html = "";
      try {
        const res = await fetch(`${ORIGIN}${p}`, { headers: { "user-agent": "CityCabsAudit/1.0" } });
        html = await res.text();
        if (!res.ok) {
          conflicts.push({
            severity: "P1",
            location: p,
            surface: `${ORIGIN}${p}`,
            observed: `HTTP ${res.status}`,
            authority: "route registered in src/App.tsx",
            conflictType: "LIVE_FETCH_NON_200",
            resolution: "REPAIR_CANDIDATE",
          });
          continue;
        }
      } catch (err) {
        conflicts.push({
          severity: "INFO",
          location: p,
          surface: `${ORIGIN}${p}`,
          observed: `fetch failed: ${String(err).slice(0, 80)}`,
          authority: "n/a",
          conflictType: "LIVE_FETCH_ERROR",
          resolution: "RETRY",
        });
        continue;
      }
      if (KERALA_ORIGIN.test(html)) {
        conflicts.push({
          severity: "P0",
          location: "Kerala",
          surface: `${ORIGIN}${p} (published HTML)`,
          observed: (html.match(KERALA_ORIGIN) ?? [""])[0].slice(0, 160),
          authority: "destinationScopes#scope:kerala — DROP_OFF_ONLY",
          conflictType: "KERALA_ORIGIN_LEAKAGE_LIVE",
          resolution: "REPAIR_CANDIDATE",
        });
      }
      if (BLANKET.test(html)) {
        conflicts.push({
          severity: "P2",
          location: "South India",
          surface: `${ORIGIN}${p} (published HTML)`,
          observed: (html.match(BLANKET) ?? [""])[0].slice(0, 160),
          authority: "notClaimed#gap:south-india-blanket",
          conflictType: "BLANKET_COVERAGE_WORDING_LIVE",
          resolution: "REPAIR_CANDIDATE",
        });
      }
      if (/ponneri/i.test(html)) {
        conflicts.push({
          severity: "P1",
          location: "Ponneri",
          surface: `${ORIGIN}${p} (published HTML)`,
          observed: "Ponneri named on a published surface",
          authority: "regionalIntents.unclaimedIntentCandidates → NOT_CLAIMED",
          conflictType: "UNCLAIMED_LOCATION_PUBLISHED",
          resolution: "OWNER_DECISION_REQUIRED",
        });
      }
    }
  }

  const conflictRows = conflicts.map((c) => [
    c.severity,
    c.location,
    c.surface,
    c.conflictType,
    c.observed,
    c.authority,
    c.resolution,
  ]);
  await fs.writeFile(
    path.join(outDir, "07-live-fact-conflicts.csv"),
    csv(
      ["severity", "location", "surface", "conflictType", "observed", "authoritySays", "resolution"],
      conflictRows,
    ),
  );

  // ── Phase H: page audit ───────────────────────────────────────────────────
  const LOC_PAGE_RE =
    /(sri-city|sricity|sullurupeta|gummidipoondi|tada|nellore|ponneri|kavaraipettai|naidupeta|gudur|venkatagiri|airport|locations|service-network|chennai\/)/i;
  const pageRows = routes
    .filter((p) => LOC_PAGE_RE.test(p))
    .map((p) => {
      const loc =
        WATCHLIST.find(([, aliases]) =>
          aliases.some((a) => p.toLowerCase().includes(a.replace(/\s+/g, "-"))),
        )?.[0] ?? "Chennai";
      const cls = CLASS_BY_LOCATION.get(loc) ?? "";
      const direction = /^\/chennai-to-/.test(p)
        ? "FORWARD"
        : /-to-chennai/.test(p)
          ? "REVERSE"
          : "HUB";
      return [
        p,
        loc,
        cls,
        direction,
        /airport/.test(p) ? "AIRPORT_TRANSFER" : direction === "HUB" ? "SERVICE_AREA" : "ROUTE",
        cls === "AMBIGUOUS" ? "REPAIR — authority conflict" : "KEEP",
      ];
    });
  await fs.writeFile(
    path.join(outDir, "11-page-audit.csv"),
    csv(
      ["path", "primaryLocation", "authorityClass", "direction", "primaryIntent", "classification"],
      pageRows,
    ),
  );

  // ── summary ───────────────────────────────────────────────────────────────
  const p0 = conflicts.filter((c) => c.severity === "P0").length;
  console.log("REGIONAL LOCATION AUTHORITY ANALYZER v1.0 (read-only)");
  console.log(`  locations tracked       : ${truthRows.length}`);
  console.log(`  producer rows           : ${producerRows.length}`);
  console.log(`  query intent rows       : ${intentRows.length}`);
  console.log(`  MCP locations           : ${mcpRows.length}`);
  console.log(`  location pages          : ${pageRows.length}`);
  console.log(`  conflicts (P0/total)    : ${p0}/${conflicts.length}`);
  console.log(`  live HTML checked       : ${LIVE ? LIVE_PAGES.length : 0}`);
  console.log(`  output                  : ${path.relative(projectRoot, outDir)}/`);
  if (STRICT && p0 > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
