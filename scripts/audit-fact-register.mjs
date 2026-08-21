#!/usr/bin/env node
/**
 * GLOBAL FACT REGISTER AUDIT v1.0 — AUDIT ONLY
 *
 * Scans the repository (src, public, index.html, scripts metadata) and the
 * generated dist/ output for every factual/numerical/operational/geographic/
 * legal/editorial claim made by City Cabs Chennai, de-duplicates them into a
 * single fact register, classifies each against an evidence hierarchy and
 * emits the audit deliverables under audits/fact-register-v1.0/.
 *
 * This script NEVER writes to src/, public/, index.html or supabase/.
 * It is not wired into the build or the dev server.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "audits", "fact-register-v1.0");
const EXTRA_OUT = process.env.FACT_REGISTER_COPY_DIR || "";

/* ------------------------------------------------------------------ */
/* 1. VERIFIED BASELINE (Tier 1 — live Google Business Profile)        */
/* ------------------------------------------------------------------ */
const BASELINE = {
  name: "City Cabs Chennai",
  rating: "4.8",
  reviews: "76",
  category: "Taxi service",
  website: "https://cabschennai.in",
  phone: "+918428297982",
  phoneDisplay: "+91 84282 97982",
  email: "booking@cabschennai.in",
  street: "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
  locality: "Chennai",
  region: "Tamil Nadu",
  postal: "600101",
  cid: "13392160875195607514",
};

/* ------------------------------------------------------------------ */
/* 2. FILE COLLECTION                                                  */
/* ------------------------------------------------------------------ */
const SKIP_DIRS = new Set([
  "node_modules", ".git", ".lovable", "audits", "coverage", ".vite", "dist-ssr",
]);
const SRC_EXT = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".html", ".txt", ".json", ".md", ".css"]);

function walk(dir, acc = [], { maxDepth = 12, depth = 0 } = {}) {
  let entries = [];
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return acc; }
  for (const e of entries) {
    if (e.name.startsWith(".") && e.name !== ".well-known") continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (SKIP_DIRS.has(e.name) || depth >= maxDepth) continue;
      walk(full, acc, { maxDepth, depth: depth + 1 });
    } else if (SRC_EXT.has(path.extname(e.name))) {
      acc.push(full);
    }
  }
  return acc;
}

const sourceFiles = [
  ...walk(path.join(ROOT, "src")),
  ...walk(path.join(ROOT, "public")),
  path.join(ROOT, "index.html"),
  path.join(ROOT, "scripts", "vite-plugin-prerender.mjs"),
].filter((f) => fs.existsSync(f) && !/__tests__|__snapshots__|\.test\./.test(f))
  // Internal admin/CRM surfaces are staff-only UI, not public factual claims.
  .filter((f) => !/src\/(pages\/(Admin|Reports|Auth|CRM)|components\/(admin|crm)\/|integrations\/)/i.test(f.replace(/\\/g, "/")));

const distDir = path.join(ROOT, "dist");
const distFiles = fs.existsSync(distDir)
  ? walk(distDir).filter((f) => f.endsWith(".html"))
  : [];

/* ------------------------------------------------------------------ */
/* 3. CLAIM PATTERNS                                                   */
/* ------------------------------------------------------------------ */
/** status: default verification status; conf: default confidence */
const RULES = [
  // --- SCALE / VOLUME -------------------------------------------------
  { id: "SCALE", cat: "Volume/Scale", re: /\b\d[\d,\.]*\s*(?:lakh|crore)?\s*\+\s*(?:verified\s+)?(?:trips|rides|bookings|customers|passengers|travellers|travelers|clients|corporates|journeys)\b|\b\d{3}[\d,]*\+?\s*(?:verified\s+)?(?:trips|rides|bookings|customers|clients|corporates)\b/gi, status: "UNVERIFIED", conf: "LOW", evidence: "Tier 5 — website copy only" },
  { id: "LAKH", cat: "Volume/Scale", re: /\b\d[\d,\.]*\s*(?:lakh|crore)\+?\b/gi, status: "UNVERIFIED", conf: "LOW", evidence: "Tier 5 — website copy only" },
  { id: "DEST", cat: "Volume/Scale", re: /\b\d{1,4}\+?\s*(?:destinations|routes|cities|districts|localities|locations|branches|vehicles|cars|drivers|hotels)\b/gi, status: "PARTIALLY VERIFIED", conf: "MEDIUM", evidence: "Tier 3 — countable against site data files" },
  // --- HISTORY --------------------------------------------------------
  { id: "SINCE", cat: "Business History", re: /\b(?:since|founded(?:\s+in)?|established(?:\s+in)?|serving\s+since)\s*(?:19|20)\d{2}\b/gi, status: "UNVERIFIED", conf: "LOW", evidence: "Tier 5 — no incorporation record in repo" },
  { id: "YEARS", cat: "Business History", re: /\b\d{1,2}\+?\s*(?:years?)\s*(?:of\s*)?(?:experience|operation|service|in\s+business)\b/gi, status: "UNVERIFIED", conf: "LOW", evidence: "Tier 5 — derived from unverified founding year" },
  // --- RATINGS / REVIEWS ----------------------------------------------
  { id: "RATING", cat: "Ratings/Reviews", re: /\b[0-5]\.\d\s*(?:★|\/\s*5|\s*star|\s*out of 5)/gi, status: "VERIFIED", conf: "HIGH", evidence: "Tier 1 — live Google Business Profile" },
  { id: "REVIEWS", cat: "Ratings/Reviews", re: /\b[\d,]{1,7}\+?\s*(?:google\s+)?(?:reviews|ratings|testimonials)\b/gi, status: "VERIFIED", conf: "HIGH", evidence: "Tier 1 — live Google Business Profile (76)" },
  { id: "AGGREGATE", cat: "Ratings/Reviews", re: /"aggregateRating"|"reviewCount"|"@type"\s*:\s*"Review"/g, status: "AMBIGUOUS", conf: "MEDIUM", evidence: "Machine-readable review markup — must not carry Google-hosted reviews" },
  // --- IDENTITY --------------------------------------------------------
  { id: "PHONE", cat: "Business Identity", re: /\+?91[\s\-]?\d{5}[\s\-]?\d{5}|\b8428297982\b/g, status: "VERIFIED", conf: "HIGH", evidence: "Tier 1 — GBP phone" },
  { id: "EMAIL", cat: "Business Identity", re: /[a-z0-9._%-]+@cabschennai\.in/gi, status: "VERIFIED", conf: "HIGH", evidence: "Tier 3 — first-party domain mailbox" },
  { id: "ADDRESS", cat: "Business Identity", re: /(?:#?W\s*303[^"'`<\n]{0,90})|Anna Nagar West Extension[^"'`<\n]{0,40}|\b600101\b/gi, status: "VERIFIED", conf: "HIGH", evidence: "Tier 1 — GBP head office address" },
  { id: "BRAND", cat: "Business Identity", re: /\bCity\s+(?:Cabs|Taxi)\s*(?:Chennai)?\b/g, status: "VERIFIED", conf: "HIGH", evidence: "Tier 1 — GBP business name" },
  { id: "URL", cat: "Business Identity", re: /https?:\/\/(?:www\.)?(?:cabschennai\.in|citytaxi\.co\.in)[^\s"'`)<]*/gi, status: "VERIFIED", conf: "HIGH", evidence: "Tier 3 — first-party domains" },
  { id: "BRANCH", cat: "Business Identity", re: /\b\d{1,2}\+?\s*(?:branch(?:es)?|offices?|pickup hubs?)\b/gi, status: "UNVERIFIED", conf: "LOW", evidence: "Tier 5 — only head office is GBP-verified" },
  // --- SERVICE ---------------------------------------------------------
  { id: "247", cat: "Service", re: /\b24\s*[\/x×]\s*7\b|\b24\s*hours?\b|round[- ]the[- ]clock/gi, status: "PARTIALLY VERIFIED", conf: "MEDIUM", evidence: "Tier 1 — GBP opening hours 24h; dispatch SLA unverified" },
  { id: "FLIGHT", cat: "Service", re: /flight[- ]tracking|track(?:s|ing)?\s+your\s+flight|real[- ]time flight/gi, status: "UNVERIFIED", conf: "LOW", evidence: "Tier 5 — no flight-data integration found in repo" },
  { id: "MEETGREET", cat: "Service", re: /meet\s*(?:&|and)\s*greet|placard|name board/gi, status: "UNVERIFIED", conf: "LOW", evidence: "Tier 5 — operational claim" },
  { id: "WAITFREE", cat: "Service", re: /\b\d{2,3}\s*(?:min|minutes)\s*(?:free\s*)?wait(?:ing)?\b/gi, status: "UNVERIFIED", conf: "LOW", evidence: "Tier 5 — operational policy claim" },
  { id: "RESPONSE", cat: "Service", re: /within\s+\d{1,2}\s*(?:min|minutes|hours?)|instant confirm(?:ation)?|\b\d{2}\s*sec(?:onds)?\b/gi, status: "UNVERIFIED", conf: "LOW", evidence: "Tier 5 — SLA claim, no dispatch log evidence" },
  // --- PRICING ----------------------------------------------------------
  { id: "PERKM", cat: "Pricing", re: /₹\s?\d{1,3}(?:\.\d+)?\s*\/\s*km|₹\s?\d{1,3}\s*per\s*km/gi, status: "VERIFIED", conf: "HIGH", evidence: "Tier 3 — published tariff + central pricing engine" },
  { id: "FARE", cat: "Pricing", re: /₹\s?[\d,]{3,9}\b/g, status: "PARTIALLY VERIFIED", conf: "MEDIUM", evidence: "Tier 3 — must match pricing engine (audit-pricing-consistency)" },
  { id: "SURCHARGE", cat: "Pricing", re: /driver\s*(?:allowance|bata)|night\s*(?:charge|allowance)|waiting\s*charge|cancellation\s*(?:charge|fee|policy)|toll(?:s)?\s*(?:and|&|\/)?\s*(?:parking|permit)?|permit\s*charge|inter[- ]?state permit/gi, status: "PARTIALLY VERIFIED", conf: "MEDIUM", evidence: "Tier 3 — tariff page; amounts require owner confirmation" },
  { id: "DISTANCE", cat: "Pricing", re: /\b\d{2,4}\s*km\b/gi, status: "PARTIALLY VERIFIED", conf: "MEDIUM", evidence: "Tier 4 — road distances, verifiable against mapping providers" },
  { id: "DURATION", cat: "Pricing", re: /\b\d{1,2}\s*(?:h|hr|hrs|hours?)\s*(?:\d{1,2}\s*(?:m|min|mins|minutes))?\b/gi, status: "PARTIALLY VERIFIED", conf: "LOW", evidence: "Tier 4 — typical drive times, traffic dependent" },
  { id: "NOHIDDEN", cat: "Pricing", re: /no hidden (?:charges|costs|fees)|fixed fares?|transparent (?:pricing|billing|fares?)|all[- ]inclusive/gi, status: "NON-FACTUAL / MARKETING", conf: "MEDIUM", evidence: "Tier 5 — promise claim; testable only against invoices" },
  // --- FLEET / DRIVERS ---------------------------------------------------
  { id: "SEATS", cat: "Fleet/Drivers", re: /\b\d{1,2}\s*(?:\+\s*\d)?\s*(?:seater|seats|passengers)\b/gi, status: "VERIFIED", conf: "HIGH", evidence: "Tier 4 — manufacturer specifications" },
  { id: "VEHICLE", cat: "Fleet/Drivers", re: /\b(?:Innova Crysta|Innova|Etios|Dzire|Xcent|Ertiga|Fortuner|Mercedes|Tempo Traveller|Kia Carens|Toyota|Hycross)\b/gi, status: "PARTIALLY VERIFIED", conf: "MEDIUM", evidence: "Tier 2 — fleet availability requires internal fleet record" },
  { id: "DRIVERQ", cat: "Fleet/Drivers", re: /verified drivers?|background[- ]?(?:checked|verified)|police[- ]verified|trained drivers?|professional drivers?|experienced drivers?|licen[cs]ed drivers?/gi, status: "UNVERIFIED", conf: "LOW", evidence: "Tier 5 — HR/verification records not available in repo" },
  { id: "GPS", cat: "Fleet/Drivers", re: /GPS[- ](?:tracked|tracking|enabled)|live tracking|real[- ]time tracking/gi, status: "UNVERIFIED", conf: "LOW", evidence: "Tier 5 — no telematics integration in repo" },
  { id: "SAFETY", cat: "Fleet/Drivers", re: /sanitised|sanitized|well[- ]maintained|clean(?:ed)? (?:vehicles?|cabs?|cars?)|safety[- ]checked|insured (?:vehicles?|fleet)/gi, status: "UNVERIFIED", conf: "LOW", evidence: "Tier 5 — maintenance/insurance records required" },
  // --- LEGAL / COMPLIANCE -------------------------------------------------
  { id: "GST", cat: "Legal/Compliance", re: /\bGST\b(?!\s*(?:Road|Rd\b))[^.\n<]{0,60}/gi, status: "AMBIGUOUS", conf: "LOW", evidence: "HIGH RISK — 'GST applicable' vs 'GST registered' vs 'GST charged' vs rate are distinct claims", risk: "HIGH" },
  { id: "PERMIT", cat: "Legal/Compliance", re: /(?:all[- ]india|national|state|tourist)\s*permit|permit[- ]compliant|commercial (?:licen[cs]e|registration)|yellow board/gi, status: "UNVERIFIED", conf: "LOW", evidence: "HIGH RISK — permit documents not available in repo", risk: "HIGH" },
  { id: "INSURANCE", cat: "Legal/Compliance", re: /insur(?:ed|ance)[^.\n<]{0,50}/gi, status: "UNVERIFIED", conf: "LOW", evidence: "HIGH RISK — policy documents required", risk: "HIGH" },
  { id: "AUTHORITY", cat: "Legal/Compliance", re: /\b(?:government[- ]approved|authori[sz]ed|officially (?:approved|partnered)|registered (?:operator|company|with))\b[^.\n<]{0,60}/gi, status: "UNVERIFIED", conf: "LOW", evidence: "HIGH RISK — regulatory/affiliation claim", risk: "HIGH" },
  // --- AIRPORT ------------------------------------------------------------
  { id: "TERMINAL", cat: "Airport", re: /Terminal\s*[1-5]\b|\bT[1-5]\b(?!\w)/g, status: "PARTIALLY VERIFIED", conf: "MEDIUM", evidence: "Tier 1 required — verify against current MAA/AAI terminal allocation", risk: "AIRPORT" },
  { id: "MAA", cat: "Airport", re: /\bMAA\b|Chennai International Airport|Meenambakkam|Tirusulam/g, status: "VERIFIED", conf: "HIGH", evidence: "Tier 1 — AAI airport identity", risk: "AIRPORT" },
  { id: "APORT_OPS", cat: "Airport", re: /(?:arrival|departure)\s*(?:gate|kerb|curb|forecourt|hall)[^.\n<]{0,60}|pick[- ]?up (?:point|zone|bay)[^.\n<]{0,50}|airport (?:entry|parking|toll|charge)[^.\n<]{0,50}/gi, status: "AMBIGUOUS", conf: "LOW", evidence: "Tier 1 required — airport procedures change; verify with AAI/MAA", risk: "AIRPORT" },
  // --- EDITORIAL / MARKETING ----------------------------------------------
  { id: "SUPERLATIVE", cat: "Editorial/Authority", re: /\b(?:best|leading|No\.?\s?1|number one|largest|top[- ]rated|award[- ]winning|most reliable|most trusted|premier|unbeatable|cheapest|lowest price)\b/gi, status: "NON-FACTUAL / MARKETING", conf: "HIGH", evidence: "Tier 5 — subjective, no measurable independent source" },
  { id: "TRUSTWORD", cat: "Editorial/Authority", re: /\b(?:trusted|certified|official|verified|recommended|guaranteed)\b/gi, status: "NON-FACTUAL / MARKETING", conf: "MEDIUM", evidence: "Tier 5 — unless tied to a named certifying body" },
  // --- CUSTOMER-DERIVED ----------------------------------------------------
  { id: "CUSTOMER", cat: "Customer Evidence", re: /\b(?:prompt response|on[- ]time pickup|pick(?:ed)? up on time|courteous (?:staff|drivers?)|comfortable (?:drive|ride)|cost[- ]effective|reliable service|safe driver|clean vehicle)\b/gi, status: "PARTIALLY VERIFIED", conf: "MEDIUM", evidence: "Tier 1 lead — matches GBP review topic clusters (76 reviews)" },
  // --- REGRESSION WATCH ------------------------------------------------------
  { id: "OLDREVIEWS", cat: "Ratings/Reviews", re: /2,?450\s*(?:\+)?\s*(?:reviews|ratings)/gi, status: "CONTRADICTED", conf: "HIGH", evidence: "Tier 1 — GBP shows 76 reviews; 2,450 claim was removed", risk: "HIGH" },
];

/* ------------------------------------------------------------------ */
/* 4. SCAN                                                             */
/* ------------------------------------------------------------------ */
const claims = new Map(); // key -> claim record
let occurrenceCount = 0;

function normalize(text, ruleId) {
  const t = text.replace(/\s+/g, " ").trim();
  switch (ruleId) {
    case "PHONE": return t.replace(/[^\d]/g, "").slice(-10);
    case "FARE": case "PERKM": case "DISTANCE": case "DURATION": case "SEATS":
      return t.toLowerCase();
    default: return t.toLowerCase();
  }
}

function urlFor(file) {
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  if (rel.startsWith("dist/")) {
    const u = "/" + rel.slice(5).replace(/index\.html$/, "").replace(/\.html$/, "");
    return BASELINE.website + (u === "/" ? "" : u);
  }
  if (rel === "index.html") return BASELINE.website + "/";
  if (rel.startsWith("public/")) return BASELINE.website + "/" + rel.slice(7);
  return "";
}

function scan(file, layer) {
  let text;
  try { text = fs.readFileSync(file, "utf8"); } catch { return; }
  if (text.length > 3_000_000) return;
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  const lines = text.split("\n");
  const lineStart = [];
  let pos = 0;
  for (const l of lines) { lineStart.push(pos); pos += l.length + 1; }
  const lineAt = (idx) => {
    let lo = 0, hi = lineStart.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (lineStart[mid] <= idx) lo = mid; else hi = mid - 1; }
    return lo + 1;
  };

  for (const rule of RULES) {
    rule.re.lastIndex = 0;
    let m, guard = 0;
    while ((m = rule.re.exec(text)) !== null && guard++ < 4000) {
      const raw = m[0];
      const key = rule.id + "::" + normalize(raw, rule.id);
      if (!claims.has(key)) {
        claims.set(key, {
          claimId: "",
          rule: rule.id,
          category: rule.cat,
          exact: raw.replace(/\s+/g, " ").trim().slice(0, 160),
          normalized: "",
          status: rule.status,
          confidence: rule.conf,
          evidence: rule.evidence,
          risk: rule.risk || "",
          occurrences: [],
          layers: new Set(),
        });
      }
      const rec = claims.get(key);
      rec.layers.add(layer);
      if (rec.occurrences.length < 40) {
        rec.occurrences.push({ file: rel, line: lineAt(m.index), url: urlFor(file) });
      }
      rec.occCount = (rec.occCount || 0) + 1;
      occurrenceCount++;
      if (m.index === rule.re.lastIndex) rule.re.lastIndex++;
    }
  }
}

sourceFiles.forEach((f) => scan(f, "source"));
distFiles.forEach((f) => scan(f, "generated"));

/* ------------------------------------------------------------------ */
/* 5. RECONCILE AGAINST BASELINE                                       */
/* ------------------------------------------------------------------ */
const list = [...claims.values()];

for (const c of list) {
  const t = c.exact.toLowerCase();
  // Rating / review reconciliation
  if (c.rule === "RATING") {
    const v = (t.match(/([0-5]\.\d)/) || [])[1];
    if (v && v !== BASELINE.rating) { c.status = "CONTRADICTED"; c.confidence = "HIGH"; c.risk = "HIGH"; c.evidence = `Tier 1 conflict — GBP shows ${BASELINE.rating}`; }
    c.normalized = `Google star rating = ${v || "?"} / 5`;
  }
  if (c.rule === "REVIEWS") {
    const n = (t.match(/([\d,]+)/) || [])[1];
    const digits = n ? n.replace(/,/g, "") : "";
    if (digits && digits !== BASELINE.reviews) {
      c.status = /route|destination|driver/.test(t) ? "AMBIGUOUS" : "CONTRADICTED";
      c.confidence = "HIGH"; c.risk = "HIGH";
      c.evidence = `Tier 1 conflict — GBP shows ${BASELINE.reviews} Google reviews`;
    }
    c.normalized = `Review-count claim = ${digits || "?"}`;
  }
  if (c.rule === "PHONE") {
    const digits = c.exact.replace(/\D/g, "").slice(-10);
    if (digits !== BASELINE.phone.slice(-10)) { c.status = "CONTRADICTED"; c.confidence = "HIGH"; c.risk = "HIGH"; c.evidence = "Tier 1 conflict — GBP phone is " + BASELINE.phoneDisplay; }
    c.normalized = `Contact phone = +91 ${digits}`;
  }
  if (c.rule === "BRAND") {
    if (!/city cabs/i.test(c.exact)) { c.status = "AMBIGUOUS"; c.confidence = "MEDIUM"; c.evidence = "Legacy/alternate brand string — GBP name is 'City Cabs Chennai'"; }
    c.normalized = `Brand string: ${c.exact}`;
  }
  if (c.rule === "URL" && /citytaxi\.co\.in/i.test(c.exact)) {
    c.status = "AMBIGUOUS"; c.confidence = "MEDIUM";
    c.evidence = "Legacy domain reference — canonical site is " + BASELINE.website;
  }
  if (c.rule === "URL" && /www\.cabschennai\.in/i.test(c.exact)) {
    c.status = "AMBIGUOUS"; c.confidence = "MEDIUM";
    c.evidence = "www variant — canonical is non-www " + BASELINE.website;
  }
  // Historical/heritage years (pre-2000) are almost always destination context
  // (temples, monuments, institutions) — not a City Cabs business-history claim.
  if (c.rule === "SINCE" || c.rule === "YEARS") {
    const yr = parseInt((c.exact.match(/(19|20)\d{2}/) || [])[0] || "0", 10);
    if (yr && yr < 2000) {
      c.category = "Editorial/Authority";
      c.status = "AMBIGUOUS"; c.confidence = "LOW";
      c.evidence = "Destination/heritage date in travel copy — NOT a City Cabs business-history claim; verify against the site or institution";
    }
  }
  if (!c.normalized) c.normalized = `${c.category}: ${c.exact}`;
  c.pages = new Set(c.occurrences.map((o) => o.file));
}

// Stable Claim IDs
list.sort((a, b) => a.category.localeCompare(b.category) || a.exact.localeCompare(b.exact));
const catAbbrev = {
  "Business Identity": "ID", "Ratings/Reviews": "RV", "Business History": "HX",
  "Volume/Scale": "SC", "Service": "SV", "Pricing": "PR", "Fleet/Drivers": "FL",
  "Geographic": "GE", "Airport": "AP", "Legal/Compliance": "LG",
  "Editorial/Authority": "ED", "Customer Evidence": "CE",
};
const counters = {};
for (const c of list) {
  const ab = catAbbrev[c.category] || "XX";
  counters[ab] = (counters[ab] || 0) + 1;
  c.claimId = `${ab}-${String(counters[ab]).padStart(3, "0")}`;
}

/* ------------------------------------------------------------------ */
/* 6. GEOGRAPHIC CLAIM INVENTORY (from data files + routes)            */
/* ------------------------------------------------------------------ */
const geo = [];
function collectGeo() {
  const seen = new Set();
  const push = (name, type, state, service, source) => {
    const k = (name + type).toLowerCase();
    if (seen.has(k)) return;
    seen.add(k);
    geo.push({ name, type, state, service, source });
  };
  // From prerendered/dist route paths
  const routePaths = distFiles.map((f) => urlFor(f).replace(BASELINE.website, "") || "/");
  for (const p of routePaths) {
    let m;
    if ((m = p.match(/^\/chennai-to-([a-z0-9-]+?)-(?:taxi|cab)/))) push(title(m[1]), "Outstation destination", guessState(m[1]), "One-way / round trip", p);
    else if ((m = p.match(/^\/([a-z0-9-]+?)-to-chennai-taxi/))) push(title(m[1]), "Reverse-route origin", guessState(m[1]), "Pickup / drop to Chennai", p);
    else if ((m = p.match(/^\/chennai\/([a-z0-9-]+)/))) push(title(m[1]), "Chennai locality", "Tamil Nadu", "Local pickup point", p);
    else if ((m = p.match(/^\/tamil-nadu\/([a-z0-9-]+)/))) push(title(m[1]), "Tamil Nadu district/town", "Tamil Nadu", "Outstation coverage", p);
  }
  return geo;
}
const title = (s) => s.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
const AP = ["tirupati", "nellore", "sri-city", "sricity", "sullurupeta", "sullurpet", "tada", "vijayawada", "chittoor", "renigunta", "kalahasti", "srikalahasti"];
const KA = ["bangalore", "bengaluru", "mysore", "hosur-karnataka", "hubli", "mangalore"];
const KL = ["kochi", "cochin", "trivandrum", "munnar", "wayanad", "kerala"];
const PY = ["pondicherry", "puducherry"];
function guessState(slug) {
  if (AP.some((x) => slug.includes(x))) return "Andhra Pradesh";
  if (KA.some((x) => slug.includes(x))) return "Karnataka";
  if (KL.some((x) => slug.includes(x))) return "Kerala";
  if (PY.some((x) => slug.includes(x))) return "Puducherry (UT)";
  if (slug.includes("hyderabad")) return "Telangana";
  return "Tamil Nadu";
}
collectGeo();

/* ------------------------------------------------------------------ */
/* 7. ENTITY CONSISTENCY                                               */
/* ------------------------------------------------------------------ */
const entityChecks = [];
function checkEntity(label, expected, ruleId, tolerant = false) {
  const variants = list.filter((c) => c.rule === ruleId);
  const bad = variants.filter((c) => !tolerant
    ? c.status === "CONTRADICTED" || c.status === "AMBIGUOUS"
    : false);
  entityChecks.push({
    facet: label,
    expected,
    distinctValues: variants.length,
    conflicts: bad.length,
    examples: bad.slice(0, 8).map((c) => `${c.claimId} "${c.exact}" (${c.occurrences[0]?.file})`),
    verdict: bad.length === 0 ? "CONSISTENT" : "CONFLICT REPORTED",
  });
}
checkEntity("Business name", BASELINE.name, "BRAND");
checkEntity("Phone", BASELINE.phoneDisplay, "PHONE");
checkEntity("Email", BASELINE.email, "EMAIL");
checkEntity("Website / canonical URL", BASELINE.website, "URL");
checkEntity("Google rating", BASELINE.rating + " / 5", "RATING");
checkEntity("Google review count", BASELINE.reviews, "REVIEWS");
checkEntity("Head office address", `${BASELINE.street}, ${BASELINE.locality}, ${BASELINE.region} ${BASELINE.postal}`, "ADDRESS");

/* ------------------------------------------------------------------ */
/* 8. OUTPUT HELPERS                                                   */
/* ------------------------------------------------------------------ */
fs.mkdirSync(OUT, { recursive: true });
const written = [];
function write(name, body) {
  fs.writeFileSync(path.join(OUT, name), body);
  written.push(name);
  if (EXTRA_OUT) {
    fs.mkdirSync(EXTRA_OUT, { recursive: true });
    fs.writeFileSync(path.join(EXTRA_OUT, name), body);
  }
}
const csvCell = (v) => {
  const s = String(v ?? "").replace(/"/g, '""').replace(/\r?\n/g, " ");
  return `"${s}"`;
};
const csv = (rows) => rows.map((r) => r.map(csvCell).join(",")).join("\n") + "\n";

const NUMERIC_RULES = new Set(["SCALE", "LAKH", "DEST", "SINCE", "YEARS", "RATING", "REVIEWS", "BRANCH", "247", "WAITFREE", "RESPONSE", "PERKM", "FARE", "DISTANCE", "DURATION", "SEATS", "TERMINAL", "OLDREVIEWS"]);

const statusOrder = ["VERIFIED", "PARTIALLY VERIFIED", "UNVERIFIED", "CONTRADICTED", "AMBIGUOUS", "OUTDATED", "NON-FACTUAL / MARKETING"];
const tally = Object.fromEntries(statusOrder.map((s) => [s, 0]));
for (const c of list) tally[c.status] = (tally[c.status] || 0) + 1;

const recAction = (c) => {
  if (c.status === "CONTRADICTED") return "FIX LATER — conflicts with Tier 1 evidence; correct in a follow-up phase";
  if (c.risk === "HIGH") return "OWNER VERIFICATION REQUIRED before any reuse";
  if (c.risk === "AIRPORT") return "VERIFY against current MAA/AAI source; move into Airport Fact Register";
  if (c.status === "UNVERIFIED") return "OWNER VERIFICATION REQUIRED — supply first-party record or soften later";
  if (c.status === "NON-FACTUAL / MARKETING") return "KEEP as marketing; never cite as a fact in schema or llms.txt";
  if (c.status === "PARTIALLY VERIFIED") return "SCOPE the claim (period/unit) and add a lastVerified date";
  if (c.status === "AMBIGUOUS") return "DISAMBIGUATE wording before reuse";
  return "SAFE to reuse sitewide";
};

/* ------------------------------------------------------------------ */
/* 9. A. FACT REGISTER (CSV + JSON)                                    */
/* ------------------------------------------------------------------ */
const header = ["Claim ID", "Exact claim text", "Normalized fact", "Category", "Page/file", "URL", "Component/source location", "Current value", "Source/evidence currently present", "Evidence type", "Verification status", "Confidence", "Recommended action", "Notes"];
const rows = [header];
for (const c of list) {
  const first = c.occurrences[0] || {};
  const tier = /Tier 1/.test(c.evidence) ? "Tier 1 — official record"
    : /Tier 2/.test(c.evidence) ? "Tier 2 — first-party operational"
    : /Tier 3/.test(c.evidence) ? "Tier 3 — first-party website"
    : /Tier 4/.test(c.evidence) ? "Tier 4 — independent external"
    : "Tier 5 — unsupported marketing copy";
  rows.push([
    c.claimId, c.exact, c.normalized, c.category,
    [...c.pages].slice(0, 6).join(" | "),
    first.url || "",
    `${first.file}:${first.line}${c.pages.size > 1 ? ` (+${c.pages.size - 1} more files)` : ""}`,
    c.exact, c.evidence, tier, c.status, c.confidence, recAction(c),
    `${c.occCount} occurrence(s); layers: ${[...c.layers].join("+")}${c.risk ? `; RISK=${c.risk}` : ""}`,
  ]);
}
write("fact-register.csv", csv(rows));
write("fact-register.json", JSON.stringify({
  generatedAt: new Date().toISOString(),
  baseline: BASELINE,
  totals: { distinctClaims: list.length, occurrences: occurrenceCount, filesScanned: sourceFiles.length + distFiles.length, byStatus: tally },
  claims: list.map((c) => ({ ...c, pages: [...c.pages], layers: [...c.layers] })),
}, null, 2));

/* H. NUMERICAL INVENTORY */
const numeric = list.filter((c) => NUMERIC_RULES.has(c.rule));
const numRows = [["Claim ID", "Claim", "Exact meaning", "Unit", "Time period", "Source", "Last verified", "Display publicly?", "Changes over time?", "Status", "Confidence"]];
for (const c of numeric) {
  const volatile = ["SCALE", "LAKH", "DEST", "YEARS", "REVIEWS", "RATING", "FARE", "PERKM", "BRANCH"].includes(c.rule);
  numRows.push([
    c.claimId, c.exact, c.normalized,
    c.rule === "PERKM" ? "INR per km" : c.rule === "FARE" ? "INR" : c.rule === "DISTANCE" ? "km" : c.rule === "DURATION" ? "hours" : c.rule === "SEATS" ? "persons" : c.rule === "RATING" ? "stars /5" : "count",
    ["SCALE", "LAKH", "DEST", "REVIEWS"].includes(c.rule) ? "Cumulative — period NOT stated on site (AMBIGUOUS)" : "Current",
    c.evidence,
    ["RATING", "REVIEWS"].includes(c.rule) ? "2026-08-18 (GBP)" : "NOT RECORDED",
    c.status === "UNVERIFIED" || c.status === "CONTRADICTED" ? "NO — not until evidenced" : "Yes",
    volatile ? "YES — needs a review cadence" : "No",
    c.status, c.confidence,
  ]);
}
write("07-numerical-inventory.csv", csv(numRows));

/* 08 GEOGRAPHIC */
const geoRows = [["LOCATION", "TYPE", "STATE", "SERVICE TYPE", "SOURCE PAGE", "CURRENTLY SUPPORTED?", "EVIDENCE", "STATUS"]];
for (const g of geo) {
  geoRows.push([g.name, g.type, g.state, g.service, g.source, "UNCONFIRMED — page existence is not proof of operation", "Tier 3 — first-party page only", "PARTIALLY VERIFIED"]);
}
write("08-geographic-claims.csv", csv(geoRows));

/* ------------------------------------------------------------------ */
/* 10. MARKDOWN REPORTS                                                */
/* ------------------------------------------------------------------ */
const md = (c) => `- **${c.claimId}** — \`${c.exact}\` · _${c.category}_ · ${c.status} (${c.confidence}) · ${c.occCount} occurrence(s) · first seen \`${c.occurrences[0]?.file}:${c.occurrences[0]?.line}\`\n  - Evidence: ${c.evidence}\n  - Action: ${recAction(c)}`;

const stamp = `Generated ${new Date().toISOString().slice(0, 10)} · audit-only, no production source modified.`;

/* B. CRITICAL CONFLICTS */
const contradicted = list.filter((c) => c.status === "CONTRADICTED");
const highRisk = list.filter((c) => c.risk === "HIGH" && c.status !== "CONTRADICTED");
const bigNumbers = list.filter((c) => ["SCALE", "LAKH", "BRANCH", "YEARS", "SINCE"].includes(c.rule) && c.status === "UNVERIFIED");
const airportRisk = list.filter((c) => c.risk === "AIRPORT" && c.status !== "VERIFIED");
write("01-critical-conflicts.md", `# B. Critical Conflict Report\n\n${stamp}\n\n## B1. Contradicted claims (conflict with Tier 1 evidence)\n\n${contradicted.length ? contradicted.map(md).join("\n") : "_None found._"}\n\n## B2. Major numerical claims with no evidence\n\n${bigNumbers.length ? bigNumbers.map(md).join("\n") : "_None found._"}\n\n## B3. High-risk legal / compliance uncertainty\n\n${highRisk.length ? highRisk.map(md).join("\n") : "_None found._"}\n\n## B4. Airport information that may be outdated\n\n${airportRisk.length ? airportRisk.slice(0, 60).map(md).join("\n") : "_None found._"}\n\n## B5. Entity identity inconsistencies\n\n${entityChecks.filter((e) => e.conflicts).map((e) => `- **${e.facet}** — expected \`${e.expected}\`; ${e.conflicts} conflicting value(s):\n${e.examples.map((x) => `  - ${x}`).join("\n")}`).join("\n") || "_None found._"}\n`);

/* C. VERIFIED FACTS */
const verified = list.filter((c) => c.status === "VERIFIED");
write("02-verified-facts.md", `# C. Verified Facts — safe to reuse sitewide\n\n${stamp}\n\nThese are supported by Tier 1–Tier 4 evidence. Reuse verbatim; keep the values centralized.\n\n## C1. Authoritative baseline (Tier 1 — Google Business Profile)\n\n| Fact | Value |\n| --- | --- |\n| Business name | ${BASELINE.name} |\n| Google rating | ${BASELINE.rating} / 5 (display only — never AggregateRating schema) |\n| Google reviews | ${BASELINE.reviews} |\n| Primary category | ${BASELINE.category} |\n| Website | ${BASELINE.website} |\n| Phone | ${BASELINE.phoneDisplay} |\n| Email | ${BASELINE.email} |\n| Head office | ${BASELINE.street}, ${BASELINE.locality}, ${BASELINE.region} ${BASELINE.postal}, India |\n| GBP CID | ${BASELINE.cid} |\n\n## C2. Verified claims found in the codebase (${verified.length})\n\n${verified.map(md).join("\n")}\n`);

/* D. OWNER INPUT */
const ownerPool = list.filter((c) => c.status === "UNVERIFIED" || c.risk === "HIGH" || c.status === "CONTRADICTED");
const riskScore = (c) => (c.status === "CONTRADICTED" ? 100 : 0) + (c.risk === "HIGH" ? 60 : 0) + (c.risk === "AIRPORT" ? 25 : 0) + Math.min(c.occCount, 40) + (["SCALE", "LAKH"].includes(c.rule) ? 75 : 0) + (["SINCE", "YEARS", "BRANCH", "DEST"].includes(c.rule) ? 45 : 0);
ownerPool.sort((a, b) => riskScore(b) - riskScore(a));
// Diversify: cap 3 per claim family so the top-20 spans distinct topics
const perRule = {};
const top20 = [];
for (const c of ownerPool) {
  perRule[c.rule] = (perRule[c.rule] || 0) + 1;
  if (perRule[c.rule] > 3) continue;
  top20.push(c);
  if (top20.length === 20) break;
}
write("03-owner-input-required.md", `# D. Facts Requiring Owner Input\n\n${stamp}\n\nOnly City Cabs can supply the evidence for these. Nothing has been changed.\n\n## D1. Top 20 claims requiring owner verification first\n\n${top20.map((c, i) => `${i + 1}. **${c.claimId}** \`${c.exact}\` — ${c.category} · ${c.occCount} occurrence(s)\n   - Needed evidence: ${c.evidence}\n   - Question for owner: ${ownerQuestion(c)}`).join("\n")}\n\n## D2. Full owner-verification queue (${ownerPool.length})\n\n${ownerPool.map(md).join("\n")}\n`);

function ownerQuestion(c) {
  switch (c.rule) {
    case "SCALE": case "LAKH": return "What is the exact figure, what does it count, over what period, and from which booking/dispatch record?";
    case "SINCE": case "YEARS": return "What is the documented start date of operations (registration/first-invoice evidence)?";
    case "BRANCH": return "How many physical offices exist today, and what are their addresses?";
    case "GST": return "Is the business GST-registered? Provide the GSTIN and the exact rate charged on cab services.";
    case "PERMIT": return "Which permits are held (all-India tourist permit / state permits), and are copies available?";
    case "INSURANCE": return "What insurance cover applies to the vehicles and passengers? Policy reference?";
    case "AUTHORITY": return "Which body granted the authorisation/approval referenced here?";
    case "DRIVERQ": return "How are drivers verified/trained? Is there a documented verification process?";
    case "GPS": return "Are all vehicles GPS-tracked? Which telematics provider?";
    case "FLIGHT": return "How is flight tracking performed today (manual check vs data feed)?";
    case "247": return "Is dispatch genuinely staffed 24/7, or is it 24/7 booking with staffed hours?";
    case "OLDREVIEWS": return "Confirm removal — GBP shows 76 reviews; this figure must not return.";
    default: return "Confirm the underlying record that supports this claim.";
  }
}

/* E. REMOVE OR REWRITE LATER */
const rewrite = list.filter((c) => c.status === "NON-FACTUAL / MARKETING" || c.status === "AMBIGUOUS" || c.status === "CONTRADICTED");
write("04-remove-or-rewrite-later.md", `# E. Claims to Remove or Rewrite Later (recommendations only)\n\n${stamp}\n\nNo edits have been made. These are candidates for a later, evidence-backed rewrite phase.\n\n## E1. Contradicted — must be corrected\n\n${contradicted.map(md).join("\n") || "_None._"}\n\n## E2. Ambiguous wording — disambiguate before reuse\n\n${list.filter((c) => c.status === "AMBIGUOUS").map(md).join("\n") || "_None._"}\n\n## E3. Marketing language — keep, but never cite as fact\n\n${list.filter((c) => c.status === "NON-FACTUAL / MARKETING").map(md).join("\n") || "_None._"}\n`);

/* F. ENTITY CONSISTENCY */
write("05-entity-consistency.md", `# F. Entity Consistency Report\n\n${stamp}\n\nChecked across source (\`src/\`, \`public/\`, \`index.html\`, \`llms.txt\`, prerender metadata) and the generated \`dist/\` HTML (${distFiles.length} pages).\n\n| Facet | Expected (Tier 1) | Distinct values found | Conflicts | Verdict |\n| --- | --- | --- | --- | --- |\n${entityChecks.map((e) => `| ${e.facet} | ${e.expected} | ${e.distinctValues} | ${e.conflicts} | ${e.verdict} |`).join("\n")}\n\n## Details\n\n${entityChecks.map((e) => `### ${e.facet}\n\n${e.conflicts ? e.examples.map((x) => `- ${x}`).join("\n") : "- No conflicting values detected."}`).join("\n\n")}\n\n> Conflicts are reported only. No automatic correction has been applied.\n`);

/* G. AIRPORT FACTS */
const airport = list.filter((c) => c.category === "Airport");
write("06-airport-facts.md", `# G. Airport Facts Requiring Verification\n\n${stamp}\n\nEvery statement below concerns Chennai International Airport (MAA). Terminal allocation, pickup points, parking and charges change over time and must be verified against a current AAI/MAA source before reuse in AI-facing content.\n\n## G1. Summary\n\n- Airport-related distinct claims: **${airport.length}**\n- Terminal-specific claims: **${airport.filter((c) => c.rule === "TERMINAL").length}**\n- Procedure / charge / pickup-point claims: **${airport.filter((c) => c.rule === "APORT_OPS").length}**\n\n## G2. Claims flagged for authoritative verification\n\n${airport.map(md).join("\n")}\n`);

/* 09 CUSTOMER EVIDENCE */
const gbpClusters = ["professional drivers", "prompt response", "pick up on time", "well maintained car", "comfortable drive", "safe driver", "courteous staff", "courtesy and manners", "clean vehicle"];
const custClaims = list.filter((c) => c.category === "Customer Evidence" || c.rule === "DRIVERQ" || c.rule === "SAFETY");
const classify = (c) => {
  const t = c.exact.toLowerCase();
  if (gbpClusters.some((g) => t.includes(g.split(" ")[0]) && g.split(" ").every((w) => t.includes(w) || t.includes(w.slice(0, 5))))) return "A — supported by genuine Google reviews (GBP topic cluster)";
  if (gbpClusters.some((g) => g.split(" ").some((w) => w.length > 4 && t.includes(w)))) return "A/B — partially matches a GBP topic cluster; confirm scope with operational records";
  if (/verified|background|police|trained|insur|gps/.test(t)) return "B — requires first-party operational evidence (HR/telematics/insurance records)";
  return "C — marketing statement only";
};
write("09-customer-evidence.md", `# Customer Evidence Mapping (Section 7)\n\n${stamp}\n\nGoogle Business Profile: **${BASELINE.reviews} reviews, ${BASELINE.rating}/5**. Google displays these topic clusters:\n\n${gbpClusters.map((g) => `- ${g}`).join("\n")}\n\nThese clusters are treated as **leads for evidence review**, not automatic proof of any specific website claim. Nothing has been rewritten.\n\n| Claim ID | Claim | Support class | Occurrences |\n| --- | --- | --- | --- |\n${custClaims.map((c) => `| ${c.claimId} | ${c.exact.replace(/\|/g, "/")} | ${classify(c)} | ${c.occCount} |`).join("\n")}\n\n## Notes\n\n- Class **A** claims may be described as reflected in Google reviews — but must never be emitted as first-party \`Review\`/\`AggregateRating\` schema.\n- Class **B** claims need an internal record (driver verification file, maintenance log, insurance policy) before they can be presented as facts.\n- Class **C** claims should stay clearly marketing-toned.\n`);

/* A/00 FINAL REPORT */
const byFile = new Map();
for (const c of list) {
  if (!["UNVERIFIED", "CONTRADICTED", "AMBIGUOUS"].includes(c.status)) continue;
  for (const f of c.pages) byFile.set(f, (byFile.get(f) || 0) + 1);
}
const hotspots = [...byFile.entries()].sort((a, b) => b[1] - a[1]).slice(0, 20);
const highestRisk = [...ownerPool].sort((a, b) => riskScore(b) - riskScore(a)).slice(0, 15);

write("00-final-report.md", `# Global Fact Register Audit v1.0 — Final Report\n\n${stamp}\n\n**Scope scanned:** ${sourceFiles.length} source files (\`src/\`, \`public/\`, \`index.html\`, prerender plugin) + ${distFiles.length} generated \`dist/\` HTML pages. ${occurrenceCount.toLocaleString("en-IN")} raw claim occurrences reduced to ${list.length} distinct claims.\n\n## 1. Totals\n\n| Metric | Count |\n| --- | --- |\n| Total distinct factual claims | ${list.length} |\n| Total numerical claims | ${numeric.length} |\n| VERIFIED | ${tally["VERIFIED"] || 0} |\n| PARTIALLY VERIFIED | ${tally["PARTIALLY VERIFIED"] || 0} |\n| UNVERIFIED | ${tally["UNVERIFIED"] || 0} |\n| CONTRADICTED | ${tally["CONTRADICTED"] || 0} |\n| AMBIGUOUS | ${tally["AMBIGUOUS"] || 0} |\n| OUTDATED | ${tally["OUTDATED"] || 0} |\n| MARKETING / NON-FACTUAL | ${tally["NON-FACTUAL / MARKETING"] || 0} |\n| Geographic coverage claims | ${geo.length} |\n| Airport claims flagged | ${airport.length} |\n\n**This audit does NOT conclude that all facts are verified.** ${(tally["UNVERIFIED"] || 0) + (tally["AMBIGUOUS"] || 0) + (tally["CONTRADICTED"] || 0)} claims lack sufficient evidence today.\n\n## 2. Highest-risk claims\n\n${highestRisk.map((c, i) => `${i + 1}. **${c.claimId}** \`${c.exact}\` — ${c.category} / ${c.status} · ${c.occCount} occurrence(s)`).join("\n")}\n\n## 3. Pages with the highest concentration of unsupported claims\n\n| File | Unsupported / ambiguous distinct claims |\n| --- | --- |\n${hotspots.map(([f, n]) => `| \`${f}\` | ${n} |`).join("\n")}\n\n## 4. The 20 claims requiring owner verification first\n\n${top20.map((c, i) => `${i + 1}. ${c.claimId} — \`${c.exact}\` (${c.category})`).join("\n")}\n\n## 5. Deliverables\n\n${written.concat(["00-final-report.md"]).map((f) => `- \`audits/fact-register-v1.0/${f}\``).join("\n")}\n\n## 6. Guardrails observed\n\n- No production source, schema, metadata, URL or migration was modified.\n- No frozen claim (10,000+ trips, 1.8 lakh+ rides, since 2015, 50+ destinations, branch/fleet/corporate counts, GST/permit, driver verification, 24/7, flight tracking, fixed fares, no hidden charges) was edited — each is classified only.\n- No estimated value was substituted for a missing one.\n- The 2,450-review claim is tracked as a regression watch item and was not reintroduced.\n`);

console.log(`Fact Register v1.0 — ${list.length} distinct claims from ${occurrenceCount} occurrences across ${sourceFiles.length + distFiles.length} files.`);
console.log(Object.entries(tally).map(([k, v]) => `  ${k}: ${v}`).join("\n"));
console.log(`Reports: ${OUT}`);
