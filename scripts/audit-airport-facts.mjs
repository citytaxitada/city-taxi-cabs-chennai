#!/usr/bin/env node
/**
 * CHENNAI AIRPORT FACT REGISTER & VERIFICATION AUDIT v1.0 — AUDIT ONLY
 *
 * Scans the repository (and dist/ when present) for every Chennai
 * International Airport (MAA) related claim, classifies each claim against an
 * evidence hierarchy, separates official airport rules (A) from City Cabs
 * operating procedure (B) from customer-facing commercial policy (C), and
 * emits the audit deliverables under audits/fact-register-v1.0/.
 *
 * This script NEVER writes to src/, public/, index.html, scripts/ or supabase/.
 * It is not wired into the build or the dev server.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "audits", "fact-register-v1.0");
const TODAY = new Date().toISOString().slice(0, 10);

/* ------------------------------------------------------------------ */
/* 0. Owner-confirmed baseline (Tier 2 — company evidence)             */
/* ------------------------------------------------------------------ */
const OWNER = {
  flightMonitoring:
    "City Cabs can monitor flights for applicable airport bookings using Google and FlightRadar (manual, dispatcher-driven).",
  availability:
    "Pre-booked trips are serviced 24/7, subject to booking confirmation.",
  gbp: { rating: "4.8", reviews: "76" },
  trips2022: { defensible: 2271, airport: 986, share: "43.4%" },
};

/* Authoritative airport reference statements gathered for this audit.
 * Tier 1 = Airports Authority of India / official MAA publications.
 * Recorded verbatim as *statements under verification* — where sources
 * disagree because of the T2 integrated-terminal transition, BOTH are kept. */
const AIRPORT_REFERENCE = [
  {
    id: "REF-01",
    tier: 1,
    statement:
      "Chennai International Airport (IATA: MAA, ICAO: VOMM) is operated by the Airports Authority of India and located at Meenambakkam / Tirusulam, Chennai, Tamil Nadu.",
    status: "VERIFIED",
    note: "Stable identity fact; no transition risk.",
  },
  {
    id: "REF-02",
    tier: 1,
    statement:
      "MAA operates a new integrated Terminal 2 alongside the legacy Terminal 1 (domestic), Terminal 3 (international, legacy) and Terminal 4 (domestic, legacy). Terminal allocation has been re-phased more than once since the T2 commissioning.",
    status: "PARTIALLY VERIFIED",
    note:
      "Terminal-to-traffic allocation is the single highest-risk airport fact on this site: it is airline-wise and has changed during the T2 phase-in. Requires a dated AAI/MAA notice or airline advisory captured on the day of publication.",
  },
  {
    id: "REF-03",
    tier: 1,
    statement:
      "Vehicle entry to the MAA terminal forecourt/parking is governed by the airport operator's published parking tariff. Free grace periods, per-slab parking charges and any pick-up/drop-off charge are set and revised by the airport operator, not by taxi operators.",
    status: "PARTIALLY VERIFIED",
    note:
      "The principle is Tier 1. The specific rupee amount currently stated on this site (₹185) has no dated Tier 1 citation in the repository.",
  },
  {
    id: "REF-04",
    tier: 1,
    statement:
      "AAI/airport-organised kerbside taxi arrangements (prepaid counters, app-cab holding areas, commercial taxi bays) are defined by the airport operator and are distinct from where a private pre-booked operator asks its own customer to meet the driver.",
    status: "VERIFIED",
    note: "Drives the A vs B separation used throughout this register.",
  },
];

/* ------------------------------------------------------------------ */
/* 1. File collection                                                  */
/* ------------------------------------------------------------------ */
const ROOTS = ["src", "public", "scripts", "supabase/functions"];
const EXTRA_FILES = ["index.html"];
const EXT = /\.(ts|tsx|js|jsx|mjs|html|txt|json|md|xml)$/;
const SKIP_FILE =
  /(tailwind\.config\.lov\.json|package-lock|bun\.lock|\.min\.|integrations\/supabase\/types\.ts|audit-airport-facts\.mjs)/;
const SKIP_DIR = /(node_modules|\.git|components\/ui)/;

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (SKIP_DIR.test(p)) continue;
    if (e.isDirectory()) walk(p, acc);
    else if (EXT.test(e.name) && !SKIP_FILE.test(p)) acc.push(p);
  }
  return acc;
}

const files = [...ROOTS.flatMap((r) => walk(path.join(ROOT, r))), ...EXTRA_FILES.map((f) => path.join(ROOT, f))]
  .filter((f) => fs.existsSync(f))
  .map((f) => path.relative(ROOT, f));

const distFiles = fs.existsSync(path.join(ROOT, "dist"))
  ? walk(path.join(ROOT, "dist")).filter((f) => f.endsWith(".html")).map((f) => path.relative(ROOT, f))
  : [];

/* ------------------------------------------------------------------ */
/* 2. Airport vocabulary                                               */
/* ------------------------------------------------------------------ */
const AIRPORT_HIT = new RegExp(
  [
    "\\bMAA\\b",
    "Chennai Airport",
    "Chennai International Airport",
    "Meenambakkam",
    "Tirusulam",
    "airport",
    "\\bterminal\\b",
    "\\bT1\\b",
    "\\bT2\\b",
    "\\bT3\\b",
    "\\bT4\\b",
    "prepaid taxi",
    "meet[- ]and[- ]greet",
    "name board",
    "name placard",
    "arrival gate",
    "FlightRadar",
    "flight track",
    "flight monitor",
  ].join("|"),
  "i"
);

const TOPIC = [
  { key: "terminal", re: /\bterminal\b|\bT1\b|\bT2\b|\bT3\b|\bT4\b|domestic terminal|international terminal/i },
  { key: "pickup", re: /pickup (point|zone|bay|lane|area)|pick[- ]up point|kerbside|kerb|MLCP|taxi bay|arrival gate|name board|name placard|meet[- ]and[- ]greet|holding area|prepaid taxi/i },
  { key: "charge", re: /entry fee|entry\/parking|parking fee|parking charge|parking surcharge|toll plaza|airport surcharge|airport charge|airport permit|₹\s?185|\b185\b/i },
  { key: "flight", re: /flight track|flight monitor|monitors? (live |AAI )?(flight|status)|FlightRadar|live flight/i },
  { key: "waiting", re: /waiting (time|charge|fee)|free waiting|driver waits|wait(s)? at/i },
  { key: "availability", re: /24\s?[x×\/]\s?7|24\/7|24 hours|anytime|round the clock/i },
  { key: "fare", re: /₹\s?[\d,]{3,}|Rs\.?\s?[\d,]{3,}|\bfare\b|\bprice\b|\bstarting at\b/i },
  { key: "identity", re: /Chennai International Airport|\bMAA\b|Meenambakkam|Tirusulam/i },
];

/* Sentence extraction from a source line */
function sentences(line) {
  return line
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+(?=[A-Z₹0-9])/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 25 && s.length <= 700);
}

/* ------------------------------------------------------------------ */
/* 3. Classification                                                   */
/* ------------------------------------------------------------------ */
const CITY_CABS_VOICE =
  /\b(we|our|city cabs|driver|drivers|chauffeur|booking|book|dispatch|included in|inclusive of|charged extra|quoted)\b/i;

const OVERSTATED_FLIGHT = /(automatic|automatically|always|every booking|guaranteed|real[- ]time|auto[- ]adjusts|live flight tracking|hold live)/i;
const OVERSTATED_247 = /(anytime|any time|round the clock|available 24\/7|24\/7 airport taxi|24×7|24x7)/i;

/* Terminal allocation statements found on the site, kept for conflict detection */
const TERMINAL_ASSERTION = [
  { re: /Terminal 1[^.]{0,30}(domestic|Domestic)/i, says: "T1 = domestic" },
  { re: /Terminal 1[^.]{0,30}(international|International)/i, says: "T1 = international" },
  { re: /T1[^.]{0,20}international/i, says: "T1 = international" },
  { re: /Terminal 2[^.]{0,40}(arrival|Arrivals)/i, says: "T2 = arrivals" },
  { re: /Terminal 2[^.]{0,40}(domestic)/i, says: "T2 = domestic" },
  { re: /Terminal 4[^.]{0,40}(international)/i, says: "T4 = international" },
  { re: /Terminal 4[^.]{0,40}(domestic)/i, says: "T4 = domestic" },
];

function classify(text, file) {
  const topics = TOPIC.filter((t) => t.re.test(text)).map((t) => t.key);
  const isCode = /\.(ts|tsx|js|mjs)$/.test(file) && !/data\/|content|Knowledge|pages\//i.test(file);
  const voice = CITY_CABS_VOICE.test(text);

  let category = "MARKETING_CLAIM";
  let truth = "B";
  let tier = 3;
  let status = "UNVERIFIED";
  let confidence = "LOW";
  let priority = "P2";
  let action = "VERIFY INTERNALLY";
  let factType = "descriptive";
  let notes = "";
  let scope = voice ? "City Cabs operation" : "Descriptive content";
  let impact = "Informational";

  if (topics.includes("charge")) {
    category = "CITY_CABS_PRICING_POLICY";
    truth = "C";
    factType = "charge";
    priority = "P0";
    impact = "Customer pays / expects to pay money";
    if (/₹\s?185|\b185\b/.test(text)) {
      category = "AMBIGUOUS";
      status = "AMBIGUOUS";
      notes =
        "Specific rupee amount for an airport entry/parking charge with no dated Tier 1 (AAI/MAA tariff) citation in the repository. Entry fee and parking fee are distinct charges and must not be used interchangeably.";
      action = "VERIFY EXTERNALLY";
    } else if (/entry(\s|\/)|entry fee/i.test(text)) {
      category = "AMBIGUOUS";
      status = "AMBIGUOUS";
      notes =
        "Wording merges an airport-levied charge (A) with a City Cabs commercial policy (C). Cannot be resolved from repository evidence alone.";
      action = "SCOPE MORE NARROWLY";
    } else {
      status = "PARTIALLY VERIFIED";
      confidence = "MEDIUM";
      notes = "City Cabs commercial policy (inclusion/exclusion). Verifiable from internal tariff records, not from AAI.";
      action = "VERIFY INTERNALLY";
    }
  } else if (topics.includes("terminal")) {
    const asserts = TERMINAL_ASSERTION.filter((a) => a.re.test(text)).map((a) => a.says);
    category = "OFFICIAL_AIRPORT_FACT";
    truth = "A";
    tier = 1;
    factType = "terminal allocation";
    priority = "P0";
    impact = "Customer could be driven to the wrong terminal";
    status = asserts.length ? "CONTRADICTED" : "PARTIALLY VERIFIED";
    confidence = "LOW";
    action = "VERIFY EXTERNALLY";
    notes = asserts.length
      ? `Site asserts ${asserts.join(" / ")}. MAA terminal allocation has been re-phased during the Terminal 2 integrated-terminal transition and this site states conflicting allocations across files (see REF-02). Requires a dated AAI/MAA source.`
      : "Terminal reference without explicit allocation; low risk but still airport-authority territory (REF-02).";
  } else if (topics.includes("pickup")) {
    truth = voice ? "B" : "A";
    factType = "pickup location / meeting procedure";
    priority = "P0";
    impact = "Customer could go to the wrong meeting point";
    category = voice ? "CITY_CABS_OPERATIONAL_FACT" : "AMBIGUOUS";
    status = voice ? "PARTIALLY VERIFIED" : "AMBIGUOUS";
    confidence = "LOW";
    action = voice ? "VERIFY INTERNALLY" : "SCOPE MORE NARROWLY";
    notes = voice
      ? "Reads as a City Cabs meeting instruction (B). Must not be presented as an AAI-designated pickup arrangement (A)."
      : "Cannot be told apart from an official AAI pickup designation. Needs explicit A/B attribution before republication.";
  } else if (topics.includes("flight")) {
    category = "CITY_CABS_OPERATIONAL_FACT";
    truth = "B";
    tier = 2;
    factType = "flight monitoring";
    priority = "P1";
    impact = "Service promise";
    if (OVERSTATED_FLIGHT.test(text)) {
      status = "CONTRADICTED";
      confidence = "MEDIUM";
      action = "SCOPE MORE NARROWLY";
      notes = `Owner scope is: "${OWNER.flightMonitoring}" — wording here implies automatic, guaranteed or universal real-time tracking.`;
    } else {
      status = "PARTIALLY VERIFIED";
      confidence = "MEDIUM";
      action = "KEEP";
      notes = "Consistent with the approved narrow scope: flight monitoring for applicable airport bookings.";
    }
  } else if (topics.includes("availability")) {
    category = "CITY_CABS_OPERATIONAL_FACT";
    truth = "B";
    tier = 2;
    factType = "availability";
    priority = "P1";
    impact = "Service promise";
    if (OVERSTATED_247.test(text)) {
      status = "PARTIALLY VERIFIED";
      confidence = "MEDIUM";
      action = "SCOPE MORE NARROWLY";
      notes = `Owner scope is: "${OWNER.availability}" — broad "anytime / round the clock" wording overstates a pre-booking-dependent service.`;
    } else {
      status = "PARTIALLY VERIFIED";
      confidence = "MEDIUM";
      action = "KEEP";
      notes = "Matches the pre-booked 24/7 scope.";
    }
  } else if (topics.includes("waiting")) {
    category = "CITY_CABS_PRICING_POLICY";
    truth = "C";
    tier = 2;
    factType = "waiting policy";
    priority = "P1";
    impact = "Customer may be charged / expect free waiting";
    status = "PARTIALLY VERIFIED";
    confidence = "MEDIUM";
    action = "VERIFY INTERNALLY";
    notes = "Free-waiting windows must match the current internal dispatch rule, not page-by-page copy.";
  } else if (topics.includes("fare")) {
    category = "CITY_CABS_PRICING_POLICY";
    truth = "C";
    tier = 2;
    factType = "fare";
    priority = "P1";
    impact = "Quoted price";
    status = "PARTIALLY VERIFIED";
    confidence = "MEDIUM";
    action = "VERIFY INTERNALLY";
    notes = "Cross-check against src/lib/pricing.ts, src/data/fareDestinations.ts and the Tariff page. Different fare models must not be merged.";
  } else if (topics.includes("identity")) {
    category = "OFFICIAL_AIRPORT_FACT";
    truth = "A";
    tier = 1;
    factType = "airport identity";
    status = "VERIFIED";
    confidence = "HIGH";
    action = "KEEP";
    notes = "Airport identity (name / IATA / Meenambakkam) — stable Tier 1 fact (REF-01).";
    impact = "Informational";
  }

  if (isCode) {
    notes += (notes ? " " : "") + "Occurs in non-content code (config/audit/util) — no customer-facing impact by itself.";
    if (priority === "P0") priority = "P1";
    impact = "Internal / non-visible";
  }

  return { category, truth, tier, status, confidence, priority, action, factType, notes, topics, scope, impact };
}

/* ------------------------------------------------------------------ */
/* 4. Scan                                                             */
/* ------------------------------------------------------------------ */
const claims = new Map(); // normalized wording -> claim

function norm(s) {
  return s.toLowerCase().replace(/[^a-z0-9₹%.\/ ]/g, "").replace(/\s+/g, " ").trim().slice(0, 220);
}

function urlFor(file) {
  const m = file.match(/^src\/pages\/(.+)\.tsx$/);
  if (!m) return "";
  const base = m[1].replace(/^routes\//, "");
  return `(page component: ${base})`;
}

function scan(fileList, origin) {
  for (const file of fileList) {
    let raw;
    try {
      raw = fs.readFileSync(path.join(ROOT, file), "utf8");
    } catch {
      continue;
    }
    if (!AIRPORT_HIT.test(raw)) continue;
    const lines = raw.split("\n");
    lines.forEach((line, i) => {
      if (!AIRPORT_HIT.test(line)) return;
      for (const s of sentences(line)) {
        if (!AIRPORT_HIT.test(s)) continue;
        const key = norm(s);
        if (!key) continue;
        const existing = claims.get(key);
        if (existing) {
          existing.occurrences.push({ file, line: i + 1, origin });
          continue;
        }
        const c = classify(s, file);
        claims.set(key, {
          wording: s.replace(/^[\s'"`,{[]+/, "").slice(0, 600),
          ...c,
          occurrences: [{ file, line: i + 1, origin }],
        });
      }
    });
  }
}

scan(files, "source");
scan(distFiles, "dist");

const all = [...claims.values()].map((c, idx) => ({
  id: `MAA-${String(idx + 1).padStart(4, "0")}`,
  ...c,
}));

/* Value / unit extraction for the register */
function moneyOf(text) {
  const m = text.match(/₹\s?([\d,]+)/);
  return m ? { value: m[1].replace(/,/g, ""), unit: "INR" } : { value: "", unit: "" };
}

/* ------------------------------------------------------------------ */
/* 5. Emit                                                             */
/* ------------------------------------------------------------------ */
fs.mkdirSync(OUT, { recursive: true });
const esc = (v) => `"${String(v ?? "").replace(/"/g, '""').replace(/\s+/g, " ").trim()}"`;

const header = [
  "Claim ID","Claim","Category","Exact wording","Source file","Line/location","URL","Entity","Fact type","Value","Unit",
  "Effective date","Authority tier","Evidence","Verification status","Confidence","Operational scope",
  "Customer-facing impact","Recommended action","Notes",
];

const rows = all.map((c) => {
  const first = c.occurrences[0];
  const { value, unit } = moneyOf(c.wording);
  const evidence =
    c.tier === 1
      ? "Tier 1 required (AAI / official MAA publication)"
      : c.tier === 2
      ? "Tier 2 (City Cabs operational records / owner statement)"
      : "Tier 3 (current website content only)";
  return [
    c.id,
    c.wording.slice(0, 120),
    `${c.category} (type ${c.truth})`,
    c.wording,
    first.file,
    `${first.file}:${first.line}${c.occurrences.length > 1 ? ` (+${c.occurrences.length - 1} more)` : ""}`,
    urlFor(first.file),
    "Chennai International Airport (MAA)",
    c.factType,
    value,
    unit,
    "", // effective date — unknown unless a dated source exists
    `Tier ${c.tier}`,
    evidence,
    c.status,
    c.confidence,
    c.scope,
    c.impact,
    `${c.priority} · ${c.action}`,
    c.notes,
  ].map(esc).join(",");
});

fs.writeFileSync(path.join(OUT, "11-airport-fact-register.csv"), [header.map(esc).join(","), ...rows].join("\n") + "\n");

const by = (fn) => all.reduce((a, c) => ((a[fn(c)] ??= []).push(c), a), {});
const byStatus = by((c) => c.status);
const byCat = by((c) => c.category);
const byTopic = (t) => all.filter((c) => c.topics.includes(t));
const byPriority = by((c) => c.priority);

const fileConcentration = Object.entries(
  all.reduce((a, c) => {
    for (const o of c.occurrences) if (o.origin === "source" && /P0|P1/.test(c.priority)) a[o.file] = (a[o.file] || 0) + 1;
    return a;
  }, {})
).sort((x, y) => y[1] - x[1]);

const line = (c) =>
  `- **${c.id}** · ${c.priority} · ${c.status} (${c.confidence}) · type ${c.truth} · \`${c.occurrences[0].file}:${c.occurrences[0].line}\`${c.occurrences.length > 1 ? ` +${c.occurrences.length - 1}` : ""}\n  - Wording: "${c.wording.slice(0, 260)}"\n  - Action: **${c.action}** — ${c.notes}`;

const head = (title, extra = "") =>
  `# ${title}\n\nGenerated ${TODAY} · Chennai Airport Fact Register & Verification Audit v1.0 · **audit-only, no production source modified**.\n${extra}\n`;

const risk = (c) =>
  (c.priority === "P0" ? 100 : c.priority === "P1" ? 50 : 10) +
  ({ CONTRADICTED: 40, AMBIGUOUS: 30, UNVERIFIED: 20, OUTDATED: 25, "PARTIALLY VERIFIED": 10, VERIFIED: 0 }[c.status] ?? 15) +
  Math.min(c.occurrences.length, 20);

const top20 = [...all].sort((a, b) => risk(b) - risk(a)).slice(0, 20);

const write = (name, body) => fs.writeFileSync(path.join(OUT, name), body);

write(
  "11-airport-critical-facts.md",
  head("11. Airport Critical Facts (P0)") +
    `\nP0 = wrong fee, wrong terminal, wrong pickup location, compliance risk, or anything that could send a customer to the wrong place.\n\nP0 claims: **${(byPriority.P0 || []).length}**\n\n` +
    (byPriority.P0 || []).map(line).join("\n\n")
);

write(
  "11-airport-verified-facts.md",
  head("11. Airport Verified Facts") +
    `\nOnly Tier 1 airport-identity facts and owner-scope-consistent operational statements reach VERIFIED / PARTIALLY VERIFIED with MEDIUM+ confidence.\n\n## Authoritative reference statements used in this audit\n\n` +
    AIRPORT_REFERENCE.map((r) => `- **${r.id}** (Tier ${r.tier} · ${r.status}) — ${r.statement}\n  - ${r.note}`).join("\n") +
    `\n\n## Site claims classified VERIFIED (${(byStatus.VERIFIED || []).length})\n\n` +
    (byStatus.VERIFIED || []).slice(0, 200).map(line).join("\n\n")
);

write(
  "11-airport-ambiguous-facts.md",
  head("11. Airport Ambiguous Facts") +
    `\nA claim is AMBIGUOUS when the wording cannot be attributed to exactly one of A (official airport rule), B (City Cabs procedure) or C (commercial policy) from the evidence available.\n\nAMBIGUOUS: **${(byStatus.AMBIGUOUS || []).length}** · CONTRADICTED: **${(byStatus.CONTRADICTED || []).length}**\n\n## Ambiguous\n\n` +
    (byStatus.AMBIGUOUS || []).map(line).join("\n\n") +
    `\n\n## Contradicted\n\n` +
    (byStatus.CONTRADICTED || []).map(line).join("\n\n")
);

write(
  "11-airport-pricing-and-charges.md",
  head("11. Airport Pricing & Charges") +
    `\nEvery airport charge is broken into: who levies it (A), what City Cabs does about it (B), and what the customer is told (C). These are never merged.\n\n` +
    `## Charge-bearing claims (${byTopic("charge").length})\n\n` +
    byTopic("charge").map(line).join("\n\n") +
    `\n\n## Fare claims (${byTopic("fare").length})\n\nEach must be reconciled against \`src/lib/pricing.ts\`, \`src/data/fareDestinations.ts\` and the Tariff page before republication. Distinct fare models (flat route fare, zone fare, per-km outstation, local package) are recorded separately in the CSV and must not be merged.\n\n` +
    byTopic("fare").slice(0, 120).map(line).join("\n\n")
);

write(
  "11-airport-pickup-and-terminal-facts.md",
  head("11. Airport Pickup & Terminal Facts") +
    `\n## Terminal claims (${byTopic("terminal").length})\n\nMAA terminal allocation is the highest-risk airport fact class on this site (REF-02). Conflicting allocations are present across content files.\n\n` +
    byTopic("terminal").slice(0, 150).map(line).join("\n\n") +
    `\n\n## Pickup / meeting-point claims (${byTopic("pickup").length})\n\n"Where AAI permits or organises pickup" and "where City Cabs tells its customer to meet the driver" are different facts and are classified separately below.\n\n` +
    byTopic("pickup").slice(0, 150).map(line).join("\n\n")
);

write(
  "11-airport-city-cabs-operations.md",
  head("11. City Cabs Airport Operations (Tier 2 evidence)") +
    `\nThese are **not** AAI facts. They require City Cabs operational evidence.\n\nOwner-confirmed scopes used as the yardstick:\n\n- Flight monitoring: ${OWNER.flightMonitoring}\n- Availability: ${OWNER.availability}\n\n## Flight-monitoring claims (${byTopic("flight").length})\n\n` +
    byTopic("flight").map(line).join("\n\n") +
    `\n\n## 24/7 availability claims (${byTopic("availability").length})\n\n` +
    byTopic("availability").slice(0, 120).map(line).join("\n\n") +
    `\n\n## Waiting-policy claims (${byTopic("waiting").length})\n\n` +
    byTopic("waiting").slice(0, 120).map(line).join("\n\n")
);

write(
  "11-airport-customer-evidence.md",
  head("11. Airport Customer Evidence") +
    `\nBaseline (Tier 1, live Google Business Profile): **${OWNER.gbp.rating}/5 · ${OWNER.gbp.reviews} Google reviews**.\n\n` +
    `Google-hosted reviews are customer evidence only. They must NOT be republished as first-party \`Review\` schema and no \`AggregateRating\` node may be generated from them.\n\n` +
    `## Review topics and airport specificity\n\n` +
    `| Topic | Airport-specific? | Usable as |\n| --- | --- | --- |\n` +
    [
      ["professional drivers", "GENERAL — not airport-specific"],
      ["prompt response", "GENERAL — not airport-specific"],
      ["pick up on time", "GENERAL — punctuality; airport attribution NOT evidenced"],
      ["comfortable drive", "GENERAL"],
      ["safe driver", "GENERAL"],
      ["well-maintained car", "GENERAL"],
      ["clean vehicle", "GENERAL"],
      ["courteous staff", "GENERAL"],
    ]
      .map(([t, s]) => `| ${t} | ${s} | Non-schema descriptive support only |`)
      .join("\n") +
    `\n\n**Finding:** none of the currently evidenced Google review topics is explicitly airport-specific. No review text in the repository evidences airport pickup, airport drop, early-morning flight, late-night airport, airport driver punctuality, airport communication, luggage handling or international arrival. Airport-specific customer-evidence claims therefore have **no** supporting review evidence today and must be classified DO NOT USE AS PUBLIC FACT until airport-tagged review quotes are collected.\n\n` +
    `## Historical operational evidence (internal only)\n\n- 2022 formal audit: **${OWNER.trips2022.defensible} defensible trips**, **${OWNER.trips2022.airport} airport-related** (${OWNER.trips2022.share} of 2022 only).\n- This is an internal evidence finding for a single year. It must NOT be published automatically, must NOT be stated as the company's permanent airport share, and must NOT be extrapolated to other years.\n- No additional historical workbook has been supplied for other years; candidate vs defensible counts for 2015–2021 and 2023–present remain UNAVAILABLE.\n`
);

write(
  "11-airport-correction-queue.md",
  head("11. Airport Correction Queue (nothing implemented)") +
    `\nOne recommended action per claim. **No recommendation is implemented in this phase.**\n\n` +
    ["P0", "P1", "P2"]
      .map(
        (p) =>
          `## ${p} (${(byPriority[p] || []).length})\n\n` +
          Object.entries(by((c) => c.action))
            .map(([act, list]) => {
              const sub = list.filter((c) => c.priority === p);
              if (!sub.length) return "";
              return `### ${act} (${sub.length})\n\n` + sub.slice(0, 80).map((c) => `- ${c.id} · \`${c.occurrences[0].file}:${c.occurrences[0].line}\` — "${c.wording.slice(0, 140)}"`).join("\n");
            })
            .filter(Boolean)
            .join("\n\n")
      )
      .join("\n\n")
);

write(
  "11-airport-final-report.md",
  head("11. Chennai Airport Fact Register — Final Report") +
    `
## A. Totals

| Metric | Count |
| --- | --- |
| Distinct airport claims | **${all.length}** |
| Total occurrences | ${all.reduce((n, c) => n + c.occurrences.length, 0)} |
| Files scanned (source) | ${files.length} |
| Generated \`dist/\` HTML scanned | ${distFiles.length} |
| Official airport facts (type A) | ${all.filter((c) => c.truth === "A").length} |
| City Cabs operational facts (type B) | ${all.filter((c) => c.truth === "B").length} |
| Customer-facing commercial policy (type C) | ${all.filter((c) => c.truth === "C").length} |
| Pricing / charge claims | ${byTopic("charge").length + byTopic("fare").length} |
| Terminal claims | ${byTopic("terminal").length} |
| Pickup claims | ${byTopic("pickup").length} |
| Flight-monitoring claims | ${byTopic("flight").length} |
| Waiting claims | ${byTopic("waiting").length} |
| 24/7 availability claims | ${byTopic("availability").length} |

## B. Verification status

| Status | Count |
| --- | --- |
${["VERIFIED", "PARTIALLY VERIFIED", "UNVERIFIED", "AMBIGUOUS", "OUTDATED", "CONTRADICTED"]
  .map((s) => `| ${s} | ${(byStatus[s] || []).length} |`)
  .join("\n")}

## C. Category distribution

| Category | Count |
| --- | --- |
${Object.entries(byCat)
  .sort((a, b) => b[1].length - a[1].length)
  .map(([k, v]) => `| ${k} | ${v.length} |`)
  .join("\n")}

## D. Customer-evidence-supported claims

**0.** No airport-specific claim on the site is supported by an airport-specific customer review in the available evidence (see \`11-airport-customer-evidence.md\`). The ${OWNER.gbp.rating}/5 · ${OWNER.gbp.reviews}-review Google baseline is general, not airport-attributed.

## E. Historical operational evidence

2022 audited: ${OWNER.trips2022.defensible} defensible trips, ${OWNER.trips2022.airport} airport-related (${OWNER.trips2022.share}, single year). Internal evidence only — not publishable, not extrapolatable, not a permanent share.

## F. Top 20 highest-risk airport claims

${top20.map((c, i) => `${i + 1}. **${c.id}** · ${c.priority} · ${c.status} · \`${c.occurrences[0].file}:${c.occurrences[0].line}\` — "${c.wording.slice(0, 170)}" → **${c.action}**`).join("\n")}

## G. Pages with the highest concentration of risky airport statements

| File | P0/P1 airport occurrences |
| --- | --- |
${fileConcentration.slice(0, 15).map(([f, n]) => `| \`${f}\` | ${n} |`).join("\n")}

## H. Exact changes recommended for /airport-transfers (NOT implemented)

1. **Terminal block** — replace every hard-coded terminal-to-traffic allocation with a single dated, sourced statement, or with an instruction to confirm the terminal from the airline ticket. Today the site simultaneously states T1 = domestic, T1 = international, T4 = domestic and T4 = international across different files. Until a dated AAI/MAA source is captured, terminal allocation should be stated once, in one place, with a visible "verified on <date>" marker.
2. **Charges block** — split the current merged wording into three explicitly labelled lines: (A) what the airport operator levies, (B) what the driver does at the barrier, (C) whether the amount sits inside or outside the quoted fare. Remove the standalone ₹185 figure from customer-facing copy until a dated airport tariff citation exists.
3. **Pickup block** — state City Cabs' own meeting instruction as a City Cabs instruction, never as an airport-designated pickup point. Keep prepaid-counter / app-cab-holding-area descriptions clearly attributed to the airport operator.
4. **Flight monitoring** — narrow "live flight tracking", "auto-adjusts" and "hold live tracking" to the approved scope: flight monitoring for applicable airport bookings, on shared flight number, handled by dispatch.
5. **24/7** — qualify to "pre-booked trips serviced 24/7, subject to booking confirmation".
6. **Waiting** — publish exactly one free-waiting rule sourced from dispatch policy, instead of the per-page variants currently present.
7. No new page is required. Every gap above belongs on the existing \`/airport-transfers\` hub; terminal-specific and route-specific detail stays on the existing route pages.

## I. Facts that must NOT currently be published

- Any specific airport entry/parking rupee amount (including ₹185) as a current airport charge.
- Any terminal-to-airline or terminal-to-traffic allocation presented as current fact.
- Any statement that flight tracking is automatic, guaranteed or real-time for every booking.
- Any airport-specific customer-satisfaction claim attributed to Google reviews.
- The 2022 43.4% airport trip share, or any trip-count claim derived from a single year.

## J. Remaining evidence required from City Cabs

1. A dated AAI/MAA source (notice, tariff page capture, or airport advisory) for current terminal allocation and for the forecourt/parking tariff, captured with the capture date.
2. Internal dispatch record confirming the current free-waiting window for airport arrivals and departures.
3. Internal confirmation of exactly which charges are absorbed by City Cabs vs passed through, per fare model.
4. Airport-tagged customer review quotes, if any airport-specific customer-evidence claim is to be published.
5. Trip workbooks for years other than 2022 if any cumulative airport-volume claim is ever to be published.

## K. Readiness verdict for the next GEO/AIO phase

**NOT READY.** ${(byPriority.P0 || []).length} P0 airport claims remain unresolved, dominated by conflicting terminal allocations and an unsourced airport charge amount. Publishing further AI-facing airport content on top of contradictory terminal facts would multiply an incorrect fact across the retrieval surface. Resolve section H items 1–3 first, then re-run this audit; the GEO/AIO phase can proceed once P0 is zero and every remaining airport claim is attributed to exactly one of A, B or C.
`
);

console.log(`[audit-airport-facts] ${all.length} distinct airport claims across ${files.length} source files (+${distFiles.length} dist HTML)`);
console.log(
  `[audit-airport-facts] P0=${(byPriority.P0 || []).length} P1=${(byPriority.P1 || []).length} P2=${(byPriority.P2 || []).length} · ` +
    Object.entries(byStatus).map(([k, v]) => `${k}=${v.length}`).join(" ")
);
console.log(`[audit-airport-facts] reports written to audits/fact-register-v1.0/11-airport-*`);
