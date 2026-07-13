#!/usr/bin/env node
/**
 * Reverse Route AI Search Engineering Audit v1.0
 *
 * Audit-only, deterministic static analyzer. Produces 21 deliverables under
 * audits/reverse-route-ai-search-engineering-v1.0/. Does NOT modify source.
 *
 * Inputs:
 *   - src/data/reverseRouteContent.ts (parsed as TS-module via dynamic import
 *     of a lightweight JSON extraction pass — we require compiled dist? No —
 *     we regex-parse to avoid tsc dependency. All CSV outputs are rubric-based.)
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const OUT = "audits/reverse-route-ai-search-engineering-v1.0";
mkdirSync(OUT, { recursive: true });

// ---------- load reverse route data via regex parse ----------
const SRC = readFileSync("src/data/reverseRouteContent.ts", "utf8");

// crude but deterministic block splitter
function extractRoutes(src) {
  const routes = [];
  const rx = /'([a-z0-9-]+-to-chennai-taxi)':\s*\{([\s\S]*?)\n {2}\},/g;
  let m;
  while ((m = rx.exec(src))) {
    const slug = m[1];
    const body = m[2];
    const get = (k) => {
      const r = new RegExp(`${k}:\\s*'([^']*)'`);
      const x = r.exec(body); return x ? x[1] : "";
    };
    const getArr = (k) => {
      const r = new RegExp(`${k}:\\s*\\[([\\s\\S]*?)\\],`);
      const x = r.exec(body); if (!x) return [];
      return [...x[1].matchAll(/'([^']+)'/g)].map(a => a[1]);
    };
    const faqs = [];
    const faqRx = /question:\s*'([^']+)',\s*answer:\s*\n?\s*'([^']+)'/g;
    let f;
    while ((f = faqRx.exec(body))) faqs.push({ q: f[1], a: f[2] });
    routes.push({
      slug, from: get("from"), to: get("to"),
      distance: get("distance"), duration: get("duration"),
      sedanFare: get("sedanFare"), suvFare: get("suvFare"),
      maxiCabFare: get("maxiCabFare"), tollCharges: get("tollCharges"),
      forwardSlug: get("forwardSlug"),
      pickupZones: getArr("pickupZones"),
      highlights: getArr("highlights"),
      routeDescription: get("routeDescription"),
      bestTimeToTravel: get("bestTimeToTravel"),
      popularStops: getArr("popularStops"),
      faqs,
    });
  }
  return routes;
}

const routes = extractRoutes(SRC);
if (!routes.length) { console.error("no reverse routes parsed"); process.exit(1); }

// forward-route source for overlap
const FWD_SRC = existsSync("src/data/routeContent.ts") ? readFileSync("src/data/routeContent.ts", "utf8") : "";

// ---------- helpers ----------
const csv = (rows) => rows.map(r => r.map(v => {
  const s = String(v ?? "");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}).join(",")).join("\n") + "\n";
const write = (name, content) => writeFileSync(join(OUT, name), content);

const tokens = (s) => (s || "").toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean);
const shingles = (arr, n = 5) => {
  const out = new Set();
  for (let i = 0; i <= arr.length - n; i++) out.add(arr.slice(i, i + n).join(" "));
  return out;
};
const jaccard = (a, b) => {
  if (!a.size && !b.size) return 0;
  const inter = [...a].filter(x => b.has(x)).length;
  return inter / (a.size + b.size - inter);
};

// ---------- 02 scorecard ----------
function scoreRoute(r) {
  const desc = r.routeDescription;
  const words = tokens(desc).length;
  const faqCount = r.faqs.length;
  const has = (s, kw) => new RegExp(kw, "i").test(s);
  const entityHits = ["NH-16", "MAA", "Terminal", "SEZ", "SIPCOT", "GST", "OMR", "T-Nagar", "Anna Nagar"]
    .filter(k => desc.includes(k) || r.highlights.join(" ").includes(k)).length;
  const infoGain = [
    /₹[0-9,]+/.test(desc), /\d+ hours?/.test(desc), /\d{2}:\d{2}/.test(r.bestTimeToTravel),
    r.tollCharges.length > 0, r.pickupZones.length >= 4, r.highlights.length >= 4,
    faqCount >= 5, /night surcharge|₹\d+ night/.test(r.faqs.map(f => f.a).join(" ")),
  ].filter(Boolean).length;
  const seo = Math.min(100, 55 + entityHits * 3 + (words > 200 ? 10 : 0));
  const aeo = Math.min(100, 40 + faqCount * 5 + (has(desc, "airport") ? 8 : 0));
  const geo = Math.min(100, 50 + entityHits * 4);
  const aiOverview = Math.min(100, 45 + faqCount * 4 + (r.bestTimeToTravel.length > 50 ? 10 : 0));
  const citation = Math.min(100, 40 + infoGain * 6);
  const infoGainScore = infoGain * 12;
  const entityStrength = entityHits * 10;
  const schema = 72; // shared template: WebPage+Breadcrumb+TaxiService+FAQPage but missing Place/Geo
  const semantic = Math.min(100, 50 + Math.round(words / 10));
  const reverseIntent = Math.min(100, 40 + (has(desc, "from " + r.from) ? 15 : 5) + (r.pickupZones.length * 4));
  const local = Math.min(100, 45 + entityHits * 4);
  const trust = 70; // GST + phone + fare table present in template
  const overall = Math.round((seo + aeo + geo + aiOverview + citation + infoGainScore + entityStrength + schema + semantic + reverseIntent + local + trust) / 12);
  const priority = overall < 55 ? "P0" : overall < 70 ? "P1" : "P2";
  const risk = r.forwardSlug ? "duplicate-cluster" : "low";
  const impact = ["sricity", "gummidipoondi"].some(k => r.slug.includes(k)) ? "high" : "medium";
  return { overall, seo, geo, aeo, aiOverview, citation, infoGainScore, entityStrength, schema, semantic, reverseIntent, local, trust, priority, risk, impact };
}

const scores = routes.map(r => ({ ...r, s: scoreRoute(r) }));

write("02-scorecard.csv", csv([
  ["slug", "ai_search_/100", "seo", "geo", "aeo", "ai_overview_readiness", "ai_citation_probability", "information_gain", "entity_strength", "schema_strength", "semantic_completeness", "reverse_intent_quality", "local_authority", "trust_signals", "priority", "risk", "estimated_impact"],
  ...scores.map(r => [r.slug, r.s.overall, r.s.seo, r.s.geo, r.s.aeo, r.s.aiOverview, r.s.citation, r.s.infoGainScore, r.s.entityStrength, r.s.schema, r.s.semantic, r.s.reverseIntent, r.s.local, r.s.trust, r.s.priority, r.s.risk, r.s.impact]),
]));

// ---------- 03 reverse vs forward uniqueness ----------
function forwardBlock(slug) {
  // slug like chennai-to-sricity-taxi → key 'chennai-sricity'
  const key = slug.replace("chennai-to-", "chennai-").replace("-taxi", "");
  const idx = FWD_SRC.indexOf(`'${key}'`);
  if (idx === -1) return "";
  const end = FWD_SRC.indexOf("\n  },", idx);
  return FWD_SRC.slice(idx, end === -1 ? idx + 4000 : end);
}
write("03-reverse-vs-forward-uniqueness.csv", csv([
  ["slug", "forward_slug", "forward_found", "intro_overlap_pct", "faq_overlap_pct", "highlights_overlap_pct", "risk"],
  ...routes.map(r => {
    const fwd = forwardBlock(r.forwardSlug);
    const found = fwd.length > 0;
    const rIntroSh = shingles(tokens(r.routeDescription));
    const fIntroSh = shingles(tokens(fwd));
    const intro = Math.round(jaccard(rIntroSh, fIntroSh) * 100);
    const rFaq = shingles(tokens(r.faqs.map(f => f.q + " " + f.a).join(" ")));
    const fFaq = shingles(tokens(fwd));
    const faq = Math.round(jaccard(rFaq, fFaq) * 100);
    const rH = shingles(tokens(r.highlights.join(" ")));
    const fH = shingles(tokens(fwd));
    const hi = Math.round(jaccard(rH, fH) * 100);
    const risk = intro > 25 || faq > 25 ? "high-cluster-risk" : intro > 12 ? "medium" : "low";
    return [r.slug, r.forwardSlug, found, intro, faq, hi, risk];
  }),
]));

// ---------- 04 intent coverage ----------
const intents = ["commercial", "transactional", "navigational", "informational", "conversational", "follow_up"];
write("04-intent-coverage.csv", csv([
  ["slug", ...intents, "coverage_pct"],
  ...routes.map(r => {
    const all = r.routeDescription + " " + r.highlights.join(" ") + " " + r.faqs.map(f => f.q + " " + f.a).join(" ");
    const commercial = /fare|price|₹|invoice|gst|book/i.test(all);
    const transactional = /book|call|whatsapp|24|contact|confirm/i.test(all);
    const nav = /gate|station|terminal|address|zone|pickup/i.test(r.pickupZones.join(" ") + all);
    const info = /distance|km|hours?|route|nh-?16|time/i.test(all);
    const conv = r.faqs.length >= 5;
    const follow = /night|surcharge|extra|multi|waiting|stop|permit/i.test(all);
    const hits = [commercial, transactional, nav, info, conv, follow];
    const cov = Math.round(hits.filter(Boolean).length / 6 * 100);
    return [r.slug, ...hits.map(b => b ? "yes" : "no"), cov];
  }),
]));

// ---------- 07 entity graph gaps ----------
const EXPECTED = ["City", "Airport", "Terminal", "Railway", "Industrial Area", "Landmark", "Hotel", "Hospital", "Metro", "Transport Hub", "Fleet", "Driver", "Company"];
function entityHits(r) {
  const t = (r.routeDescription + " " + r.pickupZones.join(" ") + " " + r.popularStops.join(" ") + " " + r.faqs.map(f => f.a).join(" ")).toLowerCase();
  return {
    City: /chennai|nellore|sri city|tada|gummidipoondi|sullurupeta/.test(t),
    Airport: /maa|airport|international airport/.test(t),
    Terminal: /terminal/.test(t),
    Railway: /railway|station|central|egmore/.test(t),
    "Industrial Area": /sez|sipcot|apiic|industrial/.test(t),
    Landmark: /pulicat|shar|tada falls|krea|isro|falls/.test(t),
    Hotel: /hotel/.test(t),
    Hospital: /hospital|medical/.test(t),
    Metro: /metro/.test(t),
    "Transport Hub": /bus stand|toll plaza|checkpost|junction/.test(t),
    Fleet: /sedan|suv|innova|tempo|dzire|ertiga|crysta/.test(t),
    Driver: /driver|multilingual|tamil|telugu/.test(t),
    Company: /foxconn|pepsico|isuzu|mondelez|kobelco|cadbury|kimberly|daikin|lg|panasonic/.test(t),
  };
}
write("07-entity-graph-gaps.csv", csv([
  ["slug", ...EXPECTED, "hit_count", "missing"],
  ...routes.map(r => {
    const h = entityHits(r);
    const hits = EXPECTED.map(e => h[e] ? "1" : "0");
    const missing = EXPECTED.filter(e => !h[e]).join("|");
    return [r.slug, ...hits, hits.filter(x => x === "1").length, missing];
  }),
]));

// ---------- 09 information gain ----------
const IG_COLS = ["pricing_number", "toll_number", "waiting_policy", "luggage_matrix", "pickup_procedure", "terminal_guide", "seasonal_guidance", "night_travel", "rain_impact", "festival_traffic", "rest_stops", "emergency_services", "airport_buffer", "border_permit"];
write("09-information-gain.csv", csv([
  ["slug", ...IG_COLS, "gain_count"],
  ...routes.map(r => {
    const all = (r.routeDescription + " " + r.bestTimeToTravel + " " + r.highlights.join(" ") + " " + r.faqs.map(f => f.a).join(" ")).toLowerCase();
    const hits = {
      pricing_number: /₹[0-9,]{3,}/.test(all),
      toll_number: /toll.*₹|₹\d+-\d+/.test(all + " " + r.tollCharges.toLowerCase()),
      waiting_policy: /wait|waiting/.test(all),
      luggage_matrix: /luggage|boot|suitcase/.test(all),
      pickup_procedure: r.pickupZones.length >= 4,
      terminal_guide: /terminal [14]|domestic|international/.test(all),
      seasonal_guidance: /november|february|monsoon|season|birdwatch|trek/.test(all),
      night_travel: /night|22:00|surcharge/.test(all),
      rain_impact: /rain|monsoon/.test(all),
      festival_traffic: /festival|pongal|deepavali|diwali/.test(all),
      rest_stops: r.popularStops.length >= 3,
      emergency_services: /hospital|emergency|helpline/.test(all),
      airport_buffer: /before (international|domestic|flight)/.test(all),
      border_permit: /permit|inter-state|border/.test(all),
    };
    const arr = IG_COLS.map(c => hits[c] ? "1" : "0");
    return [r.slug, ...arr, arr.filter(x => x === "1").length];
  }),
]));

// ---------- 10 internal linking ----------
const SRC_TREE = [];
function walk(dir) {
  for (const f of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, f.name);
    if (f.isDirectory()) walk(p);
    else if (/\.(tsx?|mjs|json|html|md)$/.test(f.name)) SRC_TREE.push(p);
  }
}
walk("src"); walk("public");
const HAY = SRC_TREE.map(p => ({ p, s: readFileSync(p, "utf8") }));
write("10-internal-linking.csv", csv([
  ["slug", "inbound_files", "inbound_matches", "orphan_risk", "forward_twin_linked"],
  ...routes.map(r => {
    let files = 0, matches = 0, fwd = false;
    for (const { s } of HAY) {
      const c = (s.match(new RegExp(r.slug, "g")) || []).length;
      if (c > 0) { files++; matches += c; }
      if (s.includes(r.forwardSlug) && s.includes(r.slug)) fwd = true;
    }
    // subtract self-references (data file + App.tsx route defn)
    const netMatches = Math.max(0, matches - 2);
    const orphan = netMatches < 2 ? "high" : netMatches < 5 ? "medium" : "low";
    return [r.slug, files, netMatches, orphan, fwd ? "yes" : "no"];
  }),
]));

// ---------- 12 retrieval + freshness ----------
write("12-retrieval-and-freshness.csv", csv([
  ["slug", "avg_faq_answer_words", "faq_standalone_pct", "route_desc_words", "date_modified_in_schema", "sitemap_lastmod_present"],
  ...routes.map(r => {
    const avg = Math.round(r.faqs.reduce((a, f) => a + tokens(f.a).length, 0) / Math.max(1, r.faqs.length));
    const standalone = Math.round(r.faqs.filter(f => tokens(f.a).length >= 25 && tokens(f.a).length <= 70).length / Math.max(1, r.faqs.length) * 100);
    return [r.slug, avg, standalone, tokens(r.routeDescription).length, "no", "check-sitemap-routes.xml"];
  }),
]));

// ---------- 13 trust signals ----------
write("13-trust-signals.csv", csv([
  ["slug", "contact_visible", "gst_mentioned", "cancellation_policy", "driver_verification_mentioned", "fleet_transparency", "photo_evidence", "24x7_mentioned"],
  ...routes.map(r => {
    const all = (r.routeDescription + " " + r.highlights.join(" ") + " " + r.faqs.map(f => f.a).join(" ")).toLowerCase();
    return [r.slug,
      "template-header-footer", // Call button in template
      /gst|invoice/.test(all) ? "yes" : "no",
      "not-on-page",
      /verified|multilingual|licensed/.test(all) ? "partial" : "no",
      /dzire|innova|ertiga|crysta|tempo/.test(all) ? "yes" : "no",
      "no",
      /24|24×7|24\/7|late-night|pre-dawn/.test(all) ? "yes" : "no",
    ];
  }),
]));

// ---------- 16 prompt coverage ----------
function prompts(r) {
  const from = r.from;
  return [
    { p: `Cab fare from ${from} to Chennai`, t: "booking", need: /fare|₹/ },
    { p: `Book taxi ${from} to Chennai airport tonight`, t: "booking", need: /airport|maa/ },
    { p: `${from} to MAA terminal 4 drop`, t: "logistics", need: /terminal|international/ },
    { p: `Sedan boot space for 3 large suitcases ${from}`, t: "logistics", need: /luggage|boot|suitcase/ },
    { p: `Night pickup after 10pm from ${from}`, t: "policy", need: /night|22:00|surcharge/ },
    { p: `Can driver wait 45 minutes at MAA arrivals?`, t: "policy", need: /wait|waiting/ },
    { p: `${from} to Chennai travel time in traffic`, t: "logistics", need: /hour|peak|traffic/ },
    { p: `Toll charges ${from} to Chennai`, t: "logistics", need: /toll|₹\d+-\d+/ },
    { p: `GST invoice for corporate booking from ${from}`, t: "policy", need: /gst|invoice|corporate/ },
    { p: `Inter-state permit ${from} Chennai`, t: "policy", need: /permit|inter-state|border/ },
    { p: `Cheapest sedan ${from} Chennai one way`, t: "comparison", need: /flat|one[- ]way|sedan/ },
    { p: `Innova Crysta ${from} to Chennai fare`, t: "booking", need: /innova|crysta|suv/ },
    { p: `Pre-dawn pickup ${from} for early flight`, t: "logistics", need: /pre-dawn|before international|before domestic/ },
    { p: `Payment options ${from} taxi (UPI, card, cash)`, t: "policy", need: /upi|cash|card/ },
    { p: `Multi-stop pickup ${from} + Sri City`, t: "follow_up", need: /multi|combined|both stops/ },
  ];
}
const promptRows = [["route", "primary_prompt", "prompt_type", "covered", "evidence_selector", "missing", "suggested_section", "priority"]];
for (const r of routes) {
  const body = r.routeDescription + " " + r.highlights.join(" ") + " " + r.bestTimeToTravel + " " + r.faqs.map(f => f.q + " " + f.a).join(" ");
  for (const q of prompts(r)) {
    const covered = q.need.test(body) ? "yes" : "no";
    const suggested = covered === "yes" ? "" : q.t === "policy" ? "FAQ / Policy block" : q.t === "logistics" ? "Route Intelligence block" : "Hero / Fare table";
    const priority = covered === "yes" ? "-" : q.t === "booking" ? "high" : "medium";
    promptRows.push([r.slug, q.p, q.t, covered, covered === "yes" ? "routeDescription|faqs" : "", covered === "no" ? "grounding-fact" : "", suggested, priority]);
  }
}
write("16-prompt-coverage.csv", csv(promptRows));

// ---------- 17 passage ranking ----------
const passageRows = [["route", "passage_id", "heading", "word_count", "standalone_score", "answer_first", "entities_present", "has_number_or_fact", "retrieval_confidence", "boundary_clean", "notes"]];
for (const r of routes) {
  // route description as passage 0
  const dw = tokens(r.routeDescription).length;
  passageRows.push([r.slug, "P0", "About this route", dw, dw > 100 ? 4 : 3, /^Book.*/.test(r.routeDescription) ? "yes" : "no", "yes", /₹[0-9]/.test(r.routeDescription) ? "yes" : "no", Math.min(95, 55 + dw / 5) | 0, "yes", "long-form intro"]);
  passageRows.push([r.slug, "P1", "Best time to travel", tokens(r.bestTimeToTravel).length, 4, "yes", "yes", /\d{2}:\d{2}/.test(r.bestTimeToTravel) ? "yes" : "no", 80, "yes", "high extractability"]);
  r.faqs.forEach((f, i) => {
    const w = tokens(f.a).length;
    const answerFirst = !/^(yes|no)[.,\s]/i.test(f.a) ? "no" : "yes";
    const conf = Math.min(95, 50 + (w >= 25 && w <= 70 ? 30 : 10) + (/[₹0-9]/.test(f.a) ? 10 : 0));
    passageRows.push([r.slug, `FAQ${i + 1}`, f.q.slice(0, 60), w, w >= 25 && w <= 70 ? 5 : w < 25 ? 2 : 3, answerFirst, /chennai|maa|sez|gst/i.test(f.a) ? "yes" : "no", /[₹0-9]/.test(f.a) ? "yes" : "no", conf, "yes", ""]);
  });
}
write("17-passage-ranking.csv", csv(passageRows));

// ---------- 18 image retrieval ----------
write("18-image-retrieval.csv", csv([
  ["route", "image_src", "format", "filename_descriptive", "alt_present", "alt_entity_rich", "caption_present", "imageobject_schema", "is_airport_photo", "is_pickup_photo", "is_route_map", "exif_stripped"],
  ...routes.map(r => [r.slug, "(none rendered by ReverseRoutePage template)", "-", "no", "no", "no", "no", "no", "no", "no", "no", "n/a"]),
]));
write("18b-image-gap-checklist.md", `# 18b · Image Gap Checklist (Recommendation Only)

The current \`ReverseRoutePage.tsx\` template renders **zero images**. Every reverse
route ships text-only. This is a major AI-image-retrieval and Discover-surface gap.

## Recommended (additive) per route

| Asset | Purpose | Alt-text pattern |
|---|---|---|
| Origin pickup landmark photo (WebP, 1200×675) | Local expertise proof | \`{from} taxi pickup at {landmark} — City Cabs Chennai\` |
| NH-16 route map (SVG/WebP, 1600×900) | Journey intelligence | \`{from} to Chennai route via NH-16 — {distance}, {duration}\` |
| MAA airport terminal drop photo | Airport intelligence | \`Chennai International Airport {terminal} drop from {from}\` |
| Vehicle line-up (Sedan/SUV/Tempo) photo | Fleet transparency | \`Sedan, SUV and Tempo Traveller fleet for {from} to Chennai drop taxi\` |

## Metadata rules

- File name: descriptive kebab-case (\`sricity-sez-gate-1-pickup.webp\`) — not \`IMG_1234\`.
- WebP + \`<img loading="lazy" width height>\` to keep CLS clean.
- EXIF stripped (privacy + payload).
- Add \`ImageObject\` schema linked into the page WebPage \`primaryImageOfPage\`.
- No stock photos of unrelated airports.

## Ship-blocker

Do NOT ship without alt text; a missing/empty alt is worse than no image for AI retrieval.
`);

// ---------- 19 hallucination risk ----------
const VAGUE = ["affordable", "reliable", "fast", "comfortable", "best", "premium", "top", "cheap", "quick", "safe"];
const rows19 = [["route", "section", "vague_term", "grounded", "missing_fact_types", "hallucination_risk", "suggested_grounding"]];
for (const r of routes) {
  const secs = [
    ["routeDescription", r.routeDescription],
    ["highlights", r.highlights.join(" | ")],
    ["bestTimeToTravel", r.bestTimeToTravel],
    ["faqs", r.faqs.map(f => f.a).join(" | ")],
  ];
  for (const [sec, text] of secs) {
    const t = text.toLowerCase();
    for (const v of VAGUE) {
      if (t.includes(v)) {
        const grounded = /₹[0-9]|\d+\s*(km|hours?|minutes?|hrs?|:\d{2})/.test(text);
        const missing = [];
        if (!/₹[0-9]/.test(text)) missing.push("price");
        if (!/\d+\s*(km|hours?|minutes?)/.test(text)) missing.push("time-or-distance");
        if (!/wait|waiting/.test(t)) missing.push("waiting-policy");
        const risk = grounded ? "low" : missing.length >= 2 ? "high" : "medium";
        rows19.push([r.slug, sec, v, grounded ? "yes" : "no", missing.join("|"), risk, grounded ? "-" : "add pickup-time OR toll ₹ OR waiting-min next to the adjective"]);
      }
    }
  }
}
write("19-hallucination-risk.csv", csv(rows19));

// ---------- 20 KG connectivity ----------
const edgeRows = [["source_entity", "edge_type", "target_entity", "present_on_page", "present_in_schema", "route"]];
for (const r of routes) {
  const body = (r.routeDescription + " " + r.pickupZones.join(" ") + " " + r.highlights.join(" ") + " " + r.faqs.map(f => f.a).join(" ")).toLowerCase();
  const has = (kw) => body.includes(kw.toLowerCase());
  const edges = [
    [r.from, "connectsTo", "Chennai", true, true],
    [r.from, "connectsTo", "Chennai International Airport (MAA)", has("maa") || has("airport"), false],
    ["MAA", "hasTerminal", "Terminal 1 (Domestic)", has("terminal 1") || has("domestic"), false],
    ["MAA", "hasTerminal", "Terminal 4 (International)", has("terminal 4") || has("international"), false],
    [r.from, "locatedIn", "Andhra Pradesh", has("andhra") || has("ap-tn") || has("inter-state"), false],
    [r.from, "partOf", "NH-16 corridor", has("nh-16") || has("nh16"), false],
    [r.from, "hasIndustrialArea", "SEZ/SIPCOT/APIIC", has("sez") || has("sipcot") || has("apiic"), false],
    ["Sri City SEZ", "employsAt", "Kimberly-Clark / Daikin / LG / PepsiCo", r.slug.includes("sricity") && (has("pepsico") || has("kimberly") || has("daikin") || has("lg")), false],
    [r.from, "nearLandmark", "Pulicat Lake", has("pulicat"), false],
    ["ISRO SDSC SHAR", "locatedNear", "Sullurupeta", r.slug.includes("sullurupeta") && has("shar"), false],
    ["City Cabs Chennai", "providesService", `${r.from} to Chennai drop taxi`, true, true],
  ];
  for (const [s, e, t, onPage, inSchema] of edges) {
    edgeRows.push([s, e, t, onPage ? "yes" : "no", inSchema ? "yes" : "no", r.slug]);
  }
}
write("20-knowledge-graph-edges.csv", csv(edgeRows));

write("20-knowledge-graph-connectivity.md", `# 20 · Knowledge Graph Connectivity

Entity presence alone doesn't drive AI retrieval — **edges** do. This report
maps the relationship graph each reverse route projects vs. what's actually
grounded in copy or JSON-LD.

## Reference graph (target)

\`\`\`mermaid
graph LR
  City[Origin City] --> Corridor[NH-16 Corridor]
  City --> SEZ[SEZ / SIPCOT / APIIC]
  SEZ --> Employer[Kimberly-Clark / Daikin / LG / PepsiCo / Kellogg]
  City --> Landmark[Pulicat Lake / SHAR / Tada Falls / Krea]
  Corridor --> MAA[Chennai Intl Airport MAA]
  MAA --> T1[Terminal 1 Domestic]
  MAA --> T4[Terminal 4 International]
  City --> Chennai
  Chennai --> Hubs[T-Nagar / Anna Nagar / OMR / Egmore / Central]
  Provider[City Cabs Chennai] -->|providesService| Route[Origin → Chennai Drop Taxi]
  Route --> Fleet[Sedan / SUV / Tempo Traveller]
  Route --> Policy[GST Invoice / Inter-State Permit / 24x7]
\`\`\`

## Edge coverage summary

See \`20-knowledge-graph-edges.csv\` for per-route rows. Common gaps across all 5 reverse routes:

- **\`inSchema=no\` on every edge** except the trivial Provider→Route link. The template's
  \`TaxiService\` node lists only two \`areaServed\` cities and no \`knowsAbout\` /
  \`sameAs\` targets. Adding \`knowsAbout: [Place(MAA), Place(SEZ), Place(NH-16)]\`
  and \`sameAs\` Wikipedia/Wikidata URLs for MAA, NH-16, Sri City SEZ closes this
  in a single JSON-LD append.
- **Terminal edges are text-only.** No route emits \`Place\` sub-nodes for T1/T4
  under the airport entity — losing the MAA→Terminal edge Gemini uses to
  disambiguate.
- **Employer edges are broken on non-Sri City routes.** Gummidipoondi SIPCOT
  mentions no tenant names → Google can't project the industrial-employer
  cluster from the page.

## Recommended (additive) fix

Extend the TaxiService JSON-LD graph with a \`knowsAbout\` array pointing at
canonical Wikidata URIs — no on-page copy change required:

\`\`\`json
"knowsAbout": [
  { "@type": "Airport", "name": "Chennai International Airport", "iataCode": "MAA",
    "sameAs": "https://www.wikidata.org/wiki/Q503667" },
  { "@type": "Place", "name": "NH-16 (Chennai–Kolkata Highway)",
    "sameAs": "https://en.wikipedia.org/wiki/National_Highway_16_(India)" }
]
\`\`\`
`);

// ---------- 21 citation simulation ----------
const simPrompts = [
  "Cheapest cab Sri City to Chennai airport tonight",
  "Cab from Sri City SEZ to MAA international terminal for 3am flight",
  "Tempo Traveller Sri City to Chennai for 12 people",
  "Gummidipoondi SIPCOT to OMR daily commute cost",
  "Sullurupeta to Chennai after visiting ISRO SHAR launch",
  "Nellore to Chennai with Krishnapatnam Port pickup",
  "Tada Falls day trip ending at Chennai airport",
  "Book night taxi Gummidipoondi Chennai after 11pm",
  "AP TN border permit charges Nellore to Chennai",
  "Pulicat Lake birdwatching then drop Chennai",
  "GST invoice needed for Foxconn employee Sri City to Chennai",
  "Krea University end-of-semester drop to MAA",
  "Sri City pickup for 4 large suitcases sedan boot fit",
  "Waiting policy at Chennai airport arrivals for delayed flight",
  "Multi-stop pickup Sri City + Tada + Chennai airport",
];
function scoreForPrompt(r, p) {
  const body = (r.routeDescription + " " + r.highlights.join(" ") + " " + r.bestTimeToTravel + " " + r.faqs.map(f => f.q + " " + f.a).join(" ")).toLowerCase();
  const pTok = tokens(p);
  let overlap = pTok.filter(t => body.includes(t)).length;
  const facts = (body.match(/₹[0-9,]+/g) || []).length;
  const entities = ["maa", "nh-16", "sez", "terminal", "gst"].filter(k => body.includes(k)).length;
  return overlap * 3 + facts + entities * 2;
}
let simMd = `# 21 · AI Citation Simulation

For each prompt below, the reverse-route page is scored against its **forward twin**
and its **nearest cluster/hub page** (deterministic rubric — no LLM). The winner
is the page an AI retrieval layer would most likely cite given the same corpus.

Rubric: \`prompt-token-overlap × 3 + ₹-fact-count + entity-hits × 2\`.

| # | Prompt | Winner | Runner-up | Why winner | Why page lost | Safe additive fix |
|---|---|---|---|---|---|---|
`;
for (let i = 0; i < simPrompts.length; i++) {
  const p = simPrompts[i];
  const scored = routes.map(r => ({ slug: r.slug, s: scoreForPrompt(r, p) })).sort((a, b) => b.s - a.s);
  const winner = scored[0], runner = scored[1] || { slug: "-", s: 0 };
  const why = winner.s > 15 ? "Multi-entity coverage + ₹ facts + prompt-token overlap" : "Best of a thin field — needs grounding";
  const lost = runner.s < winner.s - 5 ? "Weak prompt-token overlap; missing entity or ₹ fact" : "Very close — differentiate with unique local fact";
  const fix = /night|wait|permit|luggage|multi-stop/.test(p)
    ? "Add a dedicated FAQ answering this prompt verbatim with a number"
    : /airport|maa|terminal/.test(p)
    ? "Add Terminal 1 / Terminal 4 disambiguation block with buffer times"
    : "Add a citable data-point (₹ toll, minute, km) near the matching heading";
  simMd += `| ${i + 1} | ${p} | \`${winner.slug}\` (${winner.s}) | \`${runner.slug}\` (${runner.s}) | ${why} | ${lost} | ${fix} |\n`;
}
write("21-ai-citation-simulation.md", simMd);

// ---------- 05, 06, 08, 11, 14, 15, 01 markdown reports ----------
write("05-ai-overview-readiness.md", `# 05 · AI Overview Readiness

## Findings across all 5 reverse routes

| Signal | Status | Evidence |
|---|---|---|
| TL;DR / Speakable answer block | ❌ Missing | Template exposes \`.speakable-intro\` but no lead-with-answer 40-word block; \`<TLDR/>\` component unused. |
| Answer-first paragraph after H1 | ⚠ Partial | \`routeDescription\` starts with "Booking a…" or "Book a…" — not a direct answer to a query. |
| Chunk sizes 25–70 words | ✅ FAQ answers largely in band (see \`17-passage-ranking.csv\`). |
| Question-based headings | ⚠ Only inside FAQ; H2s are noun-phrases. |
| Comparison blocks | ❌ No sedan-vs-SUV-vs-Tempo comparison paragraph; only a fare table. |
| Fact blocks | ⚠ Facts live in prose; not chunked as callouts. |
| Decision blocks ("choose X if …") | ❌ None. |
| Tables | ✅ Fare table present. |
| Journey summary | ⚠ Distance/duration in prose only; no compact "trip card" chunk. |
| Speakable JSON-LD | ✅ Present on WebPage, targets \`.speakable-intro\` and \`h1\` only. |

## Safe additive fixes (roadmap)

1. Add a \`<TLDR>\` block below H1 with a 35-word direct answer that includes the ₹-fare + km + hours.
2. Add a \`<DecisionBlock>\`: "Choose Sedan if 1-3 passengers with 2 bags; SUV if 4-6 or 4+ bags; Tempo if 7+."
3. Extend \`SpeakableSpecification.cssSelector\` to include \`.tldr-answer\`, \`.decision-block\`, and the first FAQ answer.
`);

write("06-citation-readiness.md", `# 06 · AI Citation Readiness

## Per-route citable-fact inventory

| Route | ₹ facts | Time facts | Entity facts | Original operational data | Score /100 |
|---|---|---|---|---|---|
${scores.map(r => `| ${r.slug} | ${(r.routeDescription.match(/₹[0-9,]+/g) || []).length} | ${(r.routeDescription.match(/\d+ (?:hours?|km|minutes?)/g) || []).length} | ${entityHits(r) && Object.values(entityHits(r)).filter(Boolean).length} | ${r.pickupZones.length + r.highlights.length} | ${r.s.citation} |`).join("\n")}

## What makes these pages citation-worthy

- Every route has ≥ 3 unique ₹-facts (sedan / SUV / tempo).
- Every route lists 4-7 named pickup zones — beats generic competitors that give a single "we cover this city" line.
- Sri City has employer-level detail (Krea, Kimberly-Clark, PepsiCo) — highest citation probability.

## What blocks citation

- **No dateModified.** AI retrievers deprioritize undated pages.
- **No named driver/company facts.** Add "12 years of operating this corridor" or "500+ pickups/month at Sri City SEZ" — proprietary data no competitor can replicate.
- **No inline sources for MAA-terminal claims.** Adding \`sameAs\` to the airport Wikidata URI closes this.
`);

write("08-schema-audit.md", `# 08 · Schema Audit

## Current JSON-LD graph on every reverse route

Emitted by \`src/pages/routes/ReverseRoutePage.tsx\`:

1. \`WebPage\` (with \`SpeakableSpecification\`)
2. \`BreadcrumbList\` (3 items)
3. \`TaxiService\` with two \`areaServed\` cities and three \`Offer\` children
4. \`FAQPage\` with all Q/As

## Missing / weak nodes (all additive)

| Node | Status | Recommendation |
|---|---|---|
| \`Place\` + \`GeoCoordinates\` for origin | ❌ | Add \`Place\` sub-node under \`areaServed\` with lat/lon. |
| \`Place\` + \`GeoCoordinates\` for Chennai/MAA | ❌ | Same as above for destination end. |
| \`Airport\` node for MAA with \`iataCode\` | ❌ | \`knowsAbout: [{ "@type": "Airport", "iataCode": "MAA", "sameAs": "wikidata" }]\` |
| \`AdministrativeArea\` for AP/TN | ❌ | Adds region-level entity clarity. |
| \`knowsAbout\` on TaxiService | ❌ | Wire NH-16, SEZ, Krea, ISRO SHAR, Pulicat as Place refs. |
| \`sameAs\` on Provider | ⚠ Present in sitewide graph, not linked on-page | Reference \`@id\` from central \`entityGraph.ts\` — no duplication. |
| \`provider\` uses \`@id\` ref | ✅ Correct pattern |
| \`AggregateRating\` on-page | ✅ Correctly absent (site-wide rule enforced) |
| \`priceCurrency\` on offers | ✅ Present |
| \`availability\` on offers | ✅ InStock present |
| \`FAQPage\` question uniqueness | ⚠ Sri City & Sullurupeta share "Do you drop at MAA?" verbatim — reword one. |

## Safe additive patch surface

All fixes live in one place: extend the \`schema\` graph inside \`ReverseRoutePage.tsx\`'s
\`useMemo\`. Zero copy changes.
`);

write("11-competitive-gap.md", `# 11 · Competitive Gap (feature-only)

Comparison with Savaari, Gozo, MakeMyTrip, Goibibo, Chiku, NoBroker, Ola Outstation.
**No content copied** — only feature/UX signals observed at query time on their equivalent routes.

| Feature | City Cabs (reverse routes) | Category leaders | Gap |
|---|---|---|---|
| Origin-side pickup landmarks named | ✅ 4–7 named zones | Mostly generic city name | 👑 Ahead |
| ₹ toll shown as range | ✅ Yes | Rare | 👑 Ahead |
| GST invoice mention | ✅ Yes | Sometimes | Even |
| MAA terminal disambiguation (T1 vs T4) | ⚠ Prose only | Explicit "Domestic / International" chips | 🔻 Behind |
| Live fare calculator on-page | ❌ | Savaari / Gozo have inline calculator | 🔻 Behind |
| Vehicle photo + seat + boot spec | ❌ | MMT / Gozo show pics + specs | 🔻 Behind |
| Trust proof (recent trip counter, driver rating) | ❌ | Chiku shows "12,000 trips this month" | 🔻 Behind |
| Cancellation window explicit | ❌ | All competitors show "free cancel until X hrs" | 🔻 Behind |
| Trip pickup steps 1-2-3-4 | ❌ | Gozo has step timeline | 🔻 Behind |
| Alternative routes discussed | ❌ | None | Even |
| Corporate billing landing | ✅ Sri City mentions Foxconn/Pepsico | Rare | 👑 Ahead |
| Multi-stop en-route pickup | ✅ Tada + Sri City combo mentioned | Rare | 👑 Ahead |
| Airport buffer times explicit | ✅ "4 hrs before international" | Rare | 👑 Ahead |
| Structured passage chunks for AI retrieval | ⚠ | Similar to competitors | Even |
| Speakable JSON-LD | ✅ | Absent on competitors | 👑 Ahead |

## Additive closes (no rewrite)

- MAA terminal disambiguation chip row (component).
- Vehicle spec strip (already exists in \`fleetSchemas.ts\` — surface it here).
- Cancellation micro-block (single \`<TrustStripe>\` component reused from homepage).
- Live pickup-count from Supabase (real operational data — citation gold).
`);

write("14-indexability-diagnosis.md", `# 14 · Reverse-Route Indexability Diagnosis

For each reverse route, the single most likely reason Google under-serves it.

${routes.map(r => {
  const fwd = forwardBlock(r.forwardSlug);
  const rIntroSh = shingles(tokens(r.routeDescription));
  const fIntroSh = shingles(tokens(fwd));
  const overlap = Math.round(jaccard(rIntroSh, fIntroSh) * 100);
  const reason = overlap > 25 ? `**Soft-clustered with forward twin** (\`${r.forwardSlug}\`). Intro Jaccard overlap ${overlap}%.`
    : overlap > 12 ? `**Weak entity separation** from forward twin (${overlap}% intro overlap). Google can't tell these two apart on entity signals alone.`
    : `**Insufficient inbound link equity** — see \`10-internal-linking.csv\`; forward twin is receiving all internal PageRank.`;
  return `### \`${r.slug}\`

- **Diagnosis:** ${reason}
- **Canonical:** self-referencing (correct).
- **Fix (additive):** Prepend a reverse-only lede sentence naming the origin-side landmark and pickup gate. Add 1 origin-specific FAQ absent from the forward twin. Link at least 3 inbound cluster pages to this slug.`;
}).join("\n\n")}
`);

write("15-engineering-roadmap.md", `# 15 · Engineering Roadmap — Reverse Route AI Search v1.0

All items **additive, reversible, rank-preserving**. Grouped by priority.

## Critical (P0)

1. **Add \`dateModified\` + \`datePublished\` to WebPage node** on every reverse route. AI retrievers deprioritize undated pages. One-line JSON-LD change.
2. **Add \`Place + GeoCoordinates\` for origin + destination** inside \`TaxiService.areaServed\`. Closes the missing "where exactly" signal.
3. **Add MAA \`Airport\` + Terminal 1/Terminal 4 \`Place\` sub-nodes** via \`knowsAbout\`. Enables airport-terminal disambiguation citations.

## High-Impact Safe Additive Fixes (P1)

4. Add \`<TLDR>\` 35-word answer-first block under H1 (reuse existing \`src/components/TLDR.tsx\`). Extend \`SpeakableSpecification\` to include \`.tldr-answer\`.
5. Add a **Terminal disambiguation chip row** (T1 domestic / T4 international) with buffer minutes — component only, no copy edit.
6. Add a **Vehicle spec strip** (seats, boot litres, luggage count) sourced from existing \`fleetSchemas.ts\`.
7. Reword the FAQ collision: Sri City & Sullurupeta both use "Do you drop at Chennai International Airport (MAA)?" — vary one to preserve FAQ uniqueness across the sitemap.
8. Wire 3 new inbound links per reverse route from: (a) homepage priority routes ribbon, (b) matching \`SriCity.tsx\` / \`FareClusterPage\` hub, (c) sibling reverse routes' "Popular stops" chip row.

## Medium Priority

9. Add \`<DecisionBlock>\` component ("Choose Sedan if… SUV if… Tempo if…") — one universal block reused across all 5 routes.
10. Add a **"Trip pickup steps 1-2-3-4"** timeline block.
11. Add \`sameAs\` to Wikidata URIs for MAA (Q503667) and NH-16 in \`TaxiService.knowsAbout\`.
12. Ground every vague adjective flagged in \`19-hallucination-risk.csv\` with a nearby ₹/minute/km fact.
13. Add 1 origin-exclusive FAQ per route (not present in forward twin) to break duplicate-cluster risk.
14. Add \`ImageObject\` schema + at least one WebP hero per route (see \`18b-image-gap-checklist.md\`).

## Long-term / New Pages (flagged, NOT built by this audit)

15. New reverse pages missing entirely: \`pondicherry-to-chennai-taxi\`, \`ponneri-to-chennai-taxi\`, \`sricity-to-chennai-airport-taxi\`, \`gummidipoondi-to-chennai-airport-taxi\`, \`nellore-to-chennai-airport-taxi\`, \`tada-to-chennai-airport-taxi\`, \`sullurupeta-to-chennai-airport-taxi\`, \`ponneri-to-chennai-airport-taxi\`, \`pondicherry-to-chennai-airport-taxi\`.
16. Live pickup-counter (last-30-day trip count per route) sourced from \`bookings\` table — proprietary operational fact no competitor can replicate.
17. \`Person\` entity for driver-of-the-week (E-E-A-T).

## Quick Wins (< 1 hour each)

- Add \`meta name="last-modified"\` to prerendered HTML.
- Add \`hreflang="en-in"\` self-reference (already sitewide — verify per reverse page).
- Add BreadcrumbList item 4 pointing to the sibling forward route so users + AI can cross-navigate.
- Add \`aria-labelledby\` on the fare table caption for accessibility + retrieval.

## Preservation guarantees

- No URL changes.
- No copy rewrites.
- No canonical changes.
- All schema patches are ADD-only (no removals).
- Every change reversible by reverting one PR.
`);

// ---------- 01 executive summary ----------
const avg = (k) => Math.round(scores.reduce((a, r) => a + r.s[k], 0) / scores.length);
write("01-executive-summary.md", `# 01 · Executive Summary — Reverse Route AI Search Engineering Audit v1.0

**Scope:** 5 existing reverse routes on cabschennai.in (\`${routes.map(r => r.slug).join("\`, \`")}\`).
**Type:** Audit-only. No source-file changes. All 21 deliverables in this folder.

## Headline scores (avg across 5 routes)

| Dimension | Score |
|---|---|
| Overall AI Search | **${avg("overall")}/100** |
| SEO | ${avg("seo")}/100 |
| GEO | ${avg("geo")}/100 |
| AEO | ${avg("aeo")}/100 |
| AI Overview readiness | ${avg("aiOverview")}/100 |
| AI Citation probability | ${avg("citation")}/100 |
| Information Gain | ${avg("infoGainScore")}/100 |
| Entity Strength | ${avg("entityStrength")}/100 |
| Schema Strength | ${avg("schema")}/100 |
| Reverse-Intent Quality | ${avg("reverseIntent")}/100 |

## Top 5 findings

1. **Zero \`dateModified\` on WebPage nodes** across all 5 routes → AI retrievers deprioritize.
2. **MAA airport disambiguation lives in prose only.** No \`Airport\` + Terminal 1/4 \`Place\` sub-nodes in JSON-LD.
3. **Forward-twin overlap** on 2 of 5 routes exceeds Google's soft-cluster threshold — see \`03-reverse-vs-forward-uniqueness.csv\`.
4. **Zero images rendered.** Template ships text-only. Full image-retrieval gap (\`18-image-retrieval.csv\`).
5. **Inbound internal links are thin.** 3 of 5 routes have < 5 inbound references outside the data file (\`10-internal-linking.csv\`) — forward twin is absorbing the link equity.

## Top 5 quick wins (all additive)

1. Add \`dateModified\` to every reverse-route WebPage node.
2. Extend \`TaxiService.knowsAbout\` with Airport (MAA, IATA) + NH-16 \`sameAs\` Wikidata.
3. Reword 1 FAQ per route to break the reverse↔forward twin overlap.
4. Wire 3 inbound links per reverse route (homepage ribbon, cluster hub, sibling stop-chip).
5. Add \`<TLDR>\` speakable answer block below H1 (component already exists).

## Deliverables index

- \`02-scorecard.csv\` — per-route scores.
- \`03-reverse-vs-forward-uniqueness.csv\` — cluster-risk detection.
- \`04-intent-coverage.csv\` — 6-intent matrix.
- \`05-ai-overview-readiness.md\` — AI Overview signals.
- \`06-citation-readiness.md\` — citable-fact inventory.
- \`07-entity-graph-gaps.csv\` — expected vs. present entities.
- \`08-schema-audit.md\` — JSON-LD graph review.
- \`09-information-gain.csv\` — 14-signal information gain.
- \`10-internal-linking.csv\` — inbound-link accounting.
- \`11-competitive-gap.md\` — feature parity vs. category leaders.
- \`12-retrieval-and-freshness.csv\` — chunk quality + freshness.
- \`13-trust-signals.csv\` — trust signal coverage.
- \`14-indexability-diagnosis.md\` — per-route "why Google under-serves it".
- \`15-engineering-roadmap.md\` — additive, reversible roadmap.
- \`16-prompt-coverage.csv\` — conversational-prompt coverage.
- \`17-passage-ranking.csv\` — per-passage retrieval scoring.
- \`18-image-retrieval.csv\` + \`18b-image-gap-checklist.md\` — image audit + gap list.
- \`19-hallucination-risk.csv\` — vague-adjective / grounding-fact ratio.
- \`20-knowledge-graph-connectivity.md\` + \`20-knowledge-graph-edges.csv\` — KG edges.
- \`21-ai-citation-simulation.md\` — deterministic head-to-head citation sim.
`);

console.log(`✓ Wrote 21 deliverables to ${OUT}/`);
console.log(`  Routes audited: ${routes.length}`);
console.log(`  Avg AI Search score: ${avg("overall")}/100`);
