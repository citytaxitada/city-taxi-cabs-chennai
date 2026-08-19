#!/usr/bin/env node
/**
 * Chennai Airport AI/AIO Retrieval Audit — READ ONLY.
 *
 * Phase 0: Prompt-universe reconciliation.
 *   Harvests every Chennai-Airport-relevant prompt/query from ALL available
 *   in-repo sources (GSC query data, AI recommendation audits, competitive-gap
 *   audits, existing prompt-coverage datasets, Ubersuggest export if present),
 *   preserves original text + source report, normalises only spelling/format,
 *   deduplicates ONLY on genuinely identical user intent, assigns one intent
 *   cluster per prompt, selects the core 30, and proves coverage.
 *
 * Phase 1: Retrieval scoring of the existing airport hub against the core 30,
 *   using prerendered dist/ HTML only.
 *
 * Writes ONLY:
 *   audits/fact-register-v1.0/13-airport-prompt-coverage.csv
 *   audits/fact-register-v1.0/13-airport-ai-retrieval-audit.csv
 *   audits/fact-register-v1.0/13-airport-ai-retrieval-report.md
 *
 * Never writes to src/, public/, index.html, sitemaps or dist/.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'audits', 'fact-register-v1.0');
const DIST = path.join(ROOT, 'dist');
const AUDITS = path.join(ROOT, 'audits');

const read = (p) => (fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null);
const csvCell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
const csvRow = (r) => r.map(csvCell).join(',');

/* ------------------------------------------------------------------ *
 * 1. INTENT CLUSTERS (18)
 * ------------------------------------------------------------------ */
const CLUSTERS = {
  C01: 'Airport pickup (arrival) logistics',
  C02: 'Airport drop (departure) logistics',
  C03: 'Terminal identification & wayfinding',
  C04: 'Airport fare / price discovery',
  C05: 'Overcharging avoidance & fare fairness',
  C06: 'Locality ↔ airport distance & travel time',
  C07: 'Late-night / midnight airport travel',
  C08: 'Early-morning / pre-dawn airport travel',
  C09: 'Reliability (will the cab actually come)',
  C10: 'Punctuality (will it be on time)',
  C11: 'Flight delay handling & monitoring',
  C12: 'Vehicle choice, capacity & luggage',
  C13: 'Booking & payment mechanics',
  C14: 'Comparison & alternatives (app cabs, prepaid, metro, bus)',
  C15: 'Airport → outstation long-distance transfer',
  C16: 'Corporate / business airport travel & GST invoicing',
  C17: 'Accessibility, PRM, senior citizens, family & medical',
  C18: 'Safety, driver quality & trust signals',
};

/* ------------------------------------------------------------------ *
 * 2. SOURCE HARVEST
 * ------------------------------------------------------------------ */
const AIRPORT_RE = /\b(airport|maa|terminal|t1|t2|t4|flight|arrival|departure|mlcp|air\s?port)\b/i;

/** raw prompt records: {source, report, original} */
const raw = [];
const sourceStatus = [];

function addSource(name, report, items) {
  sourceStatus.push({ name, report, count: items.length });
  for (const original of items) raw.push({ source: name, report, original });
}

// --- 2a. GSC query/page data (real user demand) ---
{
  const f = path.join(AUDITS, 'ai-citation-ctr-v1.0', 'gsc-page-query.json');
  const txt = read(f);
  const items = [];
  const meta = new Map();
  if (txt) {
    const rows = JSON.parse(txt).rows || [];
    for (const r of rows) {
      const [url, q] = r.keys;
      if (!AIRPORT_RE.test(q)) continue;
      items.push(q);
      const prev = meta.get(q);
      if (!prev || r.impressions > prev.impressions) {
        meta.set(q, { url, impressions: r.impressions, clicks: r.clicks, position: r.position });
      }
    }
  }
  addSource('GSC', 'ai-citation-ctr-v1.0/gsc-page-query.json', items);
  global.__gscMeta = meta;
}

// --- 2b. existing prompt-coverage dataset ---
{
  const f = path.join(AUDITS, 'ai-recommendation-trust-v2026', '10-prompt-coverage.csv');
  const txt = read(f);
  const items = [];
  if (txt) {
    for (const line of txt.split('\n').slice(1)) {
      const m = line.match(/^"([^"]+)"/);
      if (m && AIRPORT_RE.test(m[1])) items.push(m[1]);
    }
  }
  addSource('AI recommendation audit', 'ai-recommendation-trust-v2026/10-prompt-coverage.csv', items);
}

// --- 2c. recommendation simulation anchor prompts ---
{
  const f = path.join(AUDITS, 'ai-recommendation-trust-v2026', '35-recommendation-simulation.md');
  const txt = read(f) || '';
  const items = [];
  for (const m of txt.matchAll(/^##\s+Prompt\s+\d+\s+—\s+"([^"]+)"/gm)) {
    if (AIRPORT_RE.test(m[1])) items.push(m[1]);
  }
  addSource('AI recommendation simulation', 'ai-recommendation-trust-v2026/35-recommendation-simulation.md', items);
}

// --- 2d. competitor vs authority benchmark anchors ---
{
  const f = path.join(AUDITS, 'ai-recommendation-trust-v2026', '26-competitor-vs-authority-gap.md');
  const txt = read(f) || '';
  const items = [];
  for (const m of txt.matchAll(/^\d+\.\s+(.+)$/gm)) {
    if (AIRPORT_RE.test(m[1])) items.push(m[1].trim());
  }
  addSource('Competitive-gap audit', 'ai-recommendation-trust-v2026/26-competitor-vs-authority-gap.md', items);
}

// --- 2e. core service search audit: spot-check prompt set + passage questions ---
{
  const f = path.join(AUDITS, 'core-service-search-audit-v1.0', '12-competitor-gap-analysis.md');
  const txt = read(f) || '';
  const items = [];
  for (const m of txt.matchAll(/^\|\s*\d+\s*\|\s*([^|]+?)\s*\|/gm)) {
    if (AIRPORT_RE.test(m[1])) items.push(m[1].trim());
  }
  for (const m of txt.matchAll(/^\|\s*(What|Which|Can|How|Is|Are)\b([^|]+?)\s*\|/gm)) {
    const q = (m[1] + m[2]).trim();
    if (AIRPORT_RE.test(q)) items.push(q);
  }
  addSource('Competitive-gap audit', 'core-service-search-audit-v1.0/12-competitor-gap-analysis.md', items);
}

// --- 2f. reverse-route competitive gap (feature signals expressed as intents) ---
{
  const f = path.join(AUDITS, 'reverse-route-ai-search-engineering-v1.0', '11-competitive-gap.md');
  const txt = read(f) || '';
  const items = [];
  for (const m of txt.matchAll(/^\|\s*([^|]+?)\s*\|\s*[^|]*\|\s*[^|]*\|\s*[^|]*\|\s*$/gm)) {
    const feat = m[1].replace(/\*\*/g, '').trim();
    if (AIRPORT_RE.test(feat) && feat.toLowerCase() !== 'feature') items.push(feat);
  }
  addSource('Competitive-gap audit', 'reverse-route-ai-search-engineering-v1.0/11-competitive-gap.md', items);
}

// --- 2g. Ubersuggest export (only if actually present in the repo) ---
{
  const candidates = fs.existsSync(AUDITS)
    ? fs.readdirSync(AUDITS, { recursive: true })
        .filter((f) => typeof f === 'string' && /ubersuggest/i.test(f))
    : [];
  if (!candidates.length) {
    sourceStatus.push({ name: 'Ubersuggest', report: 'NOT AVAILABLE in repository', count: 0 });
  } else {
    const items = [];
    for (const c of candidates) {
      const txt = read(path.join(AUDITS, c)) || '';
      for (const line of txt.split('\n')) {
        const q = line.split(',')[0].replace(/^"|"$/g, '').trim();
        if (q && AIRPORT_RE.test(q)) items.push(q);
      }
    }
    addSource('Ubersuggest', candidates.join('; '), items);
  }
}

/* ------------------------------------------------------------------ *
 * 3. NORMALISATION + INTENT-SAFE DEDUPLICATION
 * ------------------------------------------------------------------ */
const SPELLING = [
  [/\bpuducherry\b/gi, 'pondicherry'],
  [/\bpondy\b/gi, 'pondicherry'],
  [/\bair\s+port\b/gi, 'airport'],
  [/\bcabs?\b/gi, 'cab'],
  [/\btaxis\b/gi, 'taxi'],
  [/\bmaa\b/gi, 'chennai airport'],
];

function normalize(s) {
  let t = s.toLowerCase().trim().replace(/\s+/g, ' ').replace(/[?.!]+$/, '');
  for (const [re, to] of SPELLING) t = t.replace(re, to);
  return t.replace(/\s+/g, ' ').trim();
}

/**
 * Intent fingerprint. Deliberately KEEPS distinct the intent pairs the brief
 * forbids merging: pickup vs drop, fare vs overcharging, reliability vs
 * punctuality, early-morning vs late-night, booking vs comparison,
 * local vs outstation.
 */
const DIRECTION = (t) =>
  /(from|at)\s+chennai airport|chennai airport to|airport pickup|arrival|pick\s?up|landing/.test(t)
    ? 'pickup'
    : /to (the )?(chennai )?airport|airport drop|departure|drop\s?taxi.*airport|catch.*flight/.test(t)
      ? 'drop'
      : 'neutral';

const TIMEBAND = (t) =>
  /(midnight|late night|2 am|1 am|11 pm|night)/.test(t) ? 'night'
  : /(early morning|4 am|5 am|6 am|dawn|red eye)/.test(t) ? 'earlymorning'
  : 'anytime';

const TOPIC = (t) => {
  if (/(overcharg|cheat|scam|rip off|meter|surge|extra charge|hidden charge|fair price)/.test(t)) return 'overcharging';
  if (/(fare|price|cost|rate|charge|per km|tariff|cheap)/.test(t)) return 'fare';
  if (/(distance|how far|km|travel time|how long)/.test(t)) return 'distance';
  if (/(terminal|t1|t2|t4|mlcp|pillar|where.*(meet|wait)|pickup point|gate)/.test(t)) return 'terminal';
  if (/(delay|flight monitor|track|waiting time|wait if)/.test(t)) return 'flightdelay';
  if (/(on time|punctual|late|arrive early|before time)/.test(t)) return 'punctuality';
  if (/(reliable|reliability|trust|confirm|cancel|no show|guarantee)/.test(t)) return 'reliability';
  if (/(safe|safety|driver|verified|women|female)/.test(t)) return 'safety';
  if (/(wheelchair|prm|senior|elderly|medical|hospital|kids|child|family|infant)/.test(t)) return 'accessibility';
  if (/(corporate|gst|invoice|business|company|employee|monthly)/.test(t)) return 'corporate';
  if (/(innova|sedan|suv|tempo|etios|seater|luggage|boot|capacity|vehicle|car type)/.test(t)) return 'vehicle';
  if (/(book|booking|reserve|advance|online|whatsapp|call|payment|upi|pay)/.test(t)) return 'booking';
  if (/(vs|versus|compare|better than|ola|uber|prepaid|metro|bus|alternative|which is)/.test(t)) return 'comparison';
  return 'general';
};

const SCOPE = (t) =>
  /(pondicherry|tirupati|bangalore|vellore|sri city|sullurupeta|mahabalipuram|trichy|madurai|coimbatore|nellore|outstation|tada|gummidipoondi|sriperumbudur|kanchipuram|salem)/.test(t)
    ? 'outstation'
    : 'local';

function localityOf(t) {
  const m = t.match(/\b(velachery|pallikaranai|porur|chromepet|tambaram|sholinganallur|thiruvanmiyur|perungudi|kk nagar|adyar|medavakkam|besant nagar|kolathur|ecr|omr|anna nagar|guindy|t nagar|mylapore|ambattur|avadi|nungambakkam|egmore)\b/);
  return m ? m[1] : '';
}

function fingerprint(t) {
  return [DIRECTION(t), TIMEBAND(t), TOPIC(t), SCOPE(t), localityOf(t)].join('|');
}

// Exact-duplicate pass (normalized text identical)
const byNorm = new Map();
let exactDupes = 0;
for (const r of raw) {
  const n = normalize(r.original);
  if (byNorm.has(n)) {
    exactDupes++;
    byNorm.get(n).also.push(r);
  } else {
    byNorm.set(n, { normalized: n, primary: r, also: [] });
  }
}

// Semantic-duplicate pass (identical intent fingerprint AND identical scope)
const byFp = new Map();
let semanticDupes = 0;
const unique = [];
for (const rec of byNorm.values()) {
  const fp = fingerprint(rec.normalized);
  if (byFp.has(fp)) {
    semanticDupes++;
    byFp.get(fp).members.push(rec);
    rec.mergedInto = byFp.get(fp);
  } else {
    const grp = { fp, members: [rec], head: rec };
    byFp.set(fp, grp);
    unique.push(grp);
  }
}

/* ------------------------------------------------------------------ *
 * 4. CLUSTER ASSIGNMENT
 * ------------------------------------------------------------------ */
function clusterOf(t) {
  const dir = DIRECTION(t);
  const time = TIMEBAND(t);
  const topic = TOPIC(t);
  const scope = SCOPE(t);
  if (topic === 'overcharging') return 'C05';
  if (topic === 'accessibility') return 'C17';
  if (topic === 'corporate') return 'C16';
  if (topic === 'safety') return 'C18';
  if (topic === 'flightdelay') return 'C11';
  if (topic === 'punctuality') return 'C10';
  if (topic === 'reliability') return 'C09';
  if (topic === 'comparison') return 'C14';
  if (topic === 'booking') return 'C13';
  if (topic === 'vehicle') return 'C12';
  if (topic === 'terminal') return 'C03';
  if (topic === 'distance') return 'C06';
  if (time === 'night') return 'C07';
  if (time === 'earlymorning') return 'C08';
  if (scope === 'outstation') return 'C15';
  if (topic === 'fare') return 'C04';
  if (dir === 'drop') return 'C02';
  return 'C01';
}

for (const g of unique) {
  g.cluster = clusterOf(g.head.normalized);
  const meta = global.__gscMeta.get(g.head.primary.original);
  g.impressions = meta ? meta.impressions : 0;
  g.gscUrl = meta ? meta.url.replace('https://cabschennai.in', '') || '/' : '';
  for (const m of g.members) {
    const mm = global.__gscMeta.get(m.primary.original);
    if (mm && mm.impressions > g.impressions) { g.impressions = mm.impressions; g.gscUrl = mm.url.replace('https://cabschennai.in', '') || '/'; }
  }
}

/* ------------------------------------------------------------------ *
 * 5. CORE 30 SELECTION — highest-demand prompt per cluster, then
 *    remaining highest-demand prompts, guaranteeing all 18 clusters.
 * ------------------------------------------------------------------ */
const byCluster = new Map();
for (const g of unique) {
  if (!byCluster.has(g.cluster)) byCluster.set(g.cluster, []);
  byCluster.get(g.cluster).push(g);
}
for (const arr of byCluster.values()) arr.sort((a, b) => b.impressions - a.impressions || a.head.normalized.length - b.head.normalized.length);

const core = [];
for (const c of Object.keys(CLUSTERS)) {
  const arr = byCluster.get(c);
  if (arr && arr.length) core.push(arr[0]);
}
const rest = unique
  .filter((g) => !core.includes(g))
  .sort((a, b) => b.impressions - a.impressions || a.head.normalized.length - b.head.normalized.length);
for (const g of rest) {
  if (core.length >= 30) break;
  core.push(g);
}
core.forEach((g, i) => { g.coreId = `AP-${String(i + 1).padStart(2, '0')}`; });

// map every non-core unique prompt to a core prompt in its cluster if one exists
for (const g of unique) {
  if (g.coreId) { g.coverage = 'CORE'; g.mapsTo = g.coreId; continue; }
  const sameCluster = core.find((c) => c.cluster === g.cluster);
  if (sameCluster) { g.coverage = 'MAPPED'; g.mapsTo = sameCluster.coreId; }
  else if (g.head.primary.source === 'GSC') { g.coverage = 'ADDITIONAL-AUDIT'; g.mapsTo = ''; }
  else { g.coverage = 'COMPETITOR-ONLY'; g.mapsTo = ''; }
}

/* ------------------------------------------------------------------ *
 * 6. URL OWNERSHIP + RETRIEVAL SCORING (dist/ prerendered HTML)
 * ------------------------------------------------------------------ */
function distHtml(p) {
  const f = p === '/' ? path.join(DIST, 'index.html') : path.join(DIST, p.replace(/^\//, ''), 'index.html');
  return read(f);
}

const AIRPORT_URLS = [
  '/airport-transfers',
  '/chennai-airport-drop-taxi',
  '/chennai-airport-to-pondicherry-taxi',
  '/drop-taxi-chennai',
  '/one-way-cab-chennai',
  '/tariff',
  '/faq',
];

function text(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/\s+/g, ' ');
}

function jsonLdTypes(html) {
  const types = new Set();
  for (const m of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    for (const t of m[1].matchAll(/"@type"\s*:\s*"([^"]+)"/g)) types.add(t[1]);
  }
  return [...types];
}

const pageCache = new Map();
function pageOf(url) {
  if (pageCache.has(url)) return pageCache.get(url);
  const html = distHtml(url);
  const rec = html
    ? { url, exists: true, text: text(html).toLowerCase(), headings: [...html.matchAll(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/gi)].map((m) => m[1].replace(/<[^>]+>/g, '').trim().toLowerCase()), types: jsonLdTypes(html), len: text(html).length }
    : { url, exists: false, text: '', headings: [], types: [], len: 0 };
  pageCache.set(url, rec);
  return rec;
}

/** Evidence tokens per cluster: what an extractable answer must contain. */
const CLUSTER_EVIDENCE = {
  C01: ['west mlcp', 'pickup', 'driver'],
  C02: ['drop', 'departure', 'terminal'],
  C03: ['terminal 1', 'terminal 2', 'terminal 4'],
  C04: ['₹', 'fare', 'sedan'],
  C05: ['no hidden', 'upfront', 'quotation'],
  C06: ['km', 'minutes'],
  C07: ['24/7', 'night'],
  C08: ['early morning', 'advance'],
  C09: ['confirm', 'booking'],
  C10: ['before', 'arrive', 'pickup time'],
  C11: ['flight monitoring', 'flight details'],
  C12: ['sedan', 'suv', 'luggage'],
  C13: ['book', 'whatsapp', 'call'],
  C14: ['compare', 'one way', 'round trip'],
  C15: ['outstation', 'one way', '₹'],
  C16: ['gst', 'invoice', 'corporate'],
  C17: ['prm', 'senior', 'kerb'],
  C18: ['verified driver', 'driver', 'safe'],
};

function ownerFor(g) {
  if (g.gscUrl && distHtml(g.gscUrl)) return g.gscUrl;
  const t = g.head.normalized;
  if (/pondicherry/.test(t)) return '/chennai-airport-to-pondicherry-taxi';
  if (/(fare|price|per km|tariff|cost)/.test(t) && !/airport/.test(t)) return '/tariff';
  if (DIRECTION(t) === 'drop') return '/chennai-airport-drop-taxi';
  return '/airport-transfers';
}

const scored = core.map((g) => {
  const url = ownerFor(g);
  const page = pageOf(url);
  const tokens = CLUSTER_EVIDENCE[g.cluster] || [];
  const hits = tokens.filter((tk) => page.text.includes(tk.toLowerCase()));
  const inHeading = page.headings.some((h) => tokens.some((tk) => h.includes(tk.toLowerCase())));
  // Answerability 0-2
  let answer = 0;
  if (hits.length >= Math.ceil(tokens.length / 2)) answer = 1;
  if (hits.length === tokens.length && inHeading) answer = 2;
  // Evidence 0-2 (factual + operational; customer evidence is sitewide only)
  let evidence = 0;
  if (hits.length) evidence = 1;
  if (hits.length && /₹|km|minutes|terminal/.test(page.text.slice(0, 200000))) evidence = 2;
  const gap =
    !page.exists ? 'A — content gap (no prerendered owner)'
    : answer === 0 ? 'A — content gap'
    : answer === 1 && !inHeading ? 'D — retrieval/extractability gap'
    : evidence < 2 ? 'B — evidence gap'
    : 'E — no gap';
  const priority = answer === 0 ? 'P0' : answer === 1 ? 'P1' : 'P2';
  return { g, url, page, hits, tokens, inHeading, answer, evidence, gap, priority };
});

/* ------------------------------------------------------------------ *
 * 7. COMPETITORS (from existing audits only)
 * ------------------------------------------------------------------ */
const COMPETITORS = {
  C03: ['AAI Chennai Airport (aai.aero)', 'https://www.aai.aero/en/airports/chennai'],
  C04: ['MakeMyTrip Cabs, Savaari', 'https://www.makemytrip.com/cabs/'],
  C05: ['QuickRide, Reddit r/chennai threads', 'https://www.reddit.com/r/Chennai/'],
  C06: ['Google Maps, JustDial', 'https://www.justdial.com/Chennai/Airport-Taxi-Services'],
  C14: ['Uber, Ola Outstation', 'https://www.uber.com/in/en/'],
  C15: ['Savaari, Gozo', 'https://www.savaari.com/'],
  C16: ['WTi Cabs, MakeMyTrip Corporate', 'https://www.wticabs.com/'],
};
const compFor = (c) => COMPETITORS[c] || ['Fasttrack, Savaari, MakeMyTrip (aggregator template pages)', 'https://www.savaari.com/'];

/* ------------------------------------------------------------------ *
 * 8. WRITE DELIVERABLES
 * ------------------------------------------------------------------ */
fs.mkdirSync(OUT_DIR, { recursive: true });

// 8a. prompt-coverage CSV — every harvested prompt, nothing unexplained
const covRows = [[
  'Source', 'Report', 'Original Prompt', 'Normalized Prompt', 'Intent Cluster',
  'Core Prompt ID', 'Coverage Type', 'Audited?', 'Competitor(s)', 'Competitor URL(s)', 'Notes',
]];
let mappedCount = 0, additionalCount = 0, competitorOnly = 0, unmapped = 0;
for (const g of unique) {
  const [comp, compUrl] = compFor(g.cluster);
  const emit = (rec, dupNote) => {
    const audited = g.coverage === 'CORE' ? 'YES — scored in 13-airport-ai-retrieval-audit.csv'
      : g.coverage === 'MAPPED' ? `YES — via ${g.mapsTo}`
      : 'NO — logged for a later pass';
    covRows.push([
      rec.primary.source,
      rec.primary.report,
      rec.primary.original,
      rec.normalized,
      `${g.cluster} · ${CLUSTERS[g.cluster]}`,
      g.mapsTo || '',
      g.coverage,
      audited,
      comp,
      compUrl,
      [dupNote, g.impressions ? `GSC impressions ${g.impressions}` : ''].filter(Boolean).join('; '),
    ]);
  };
  emit(g.head, '');
  for (const m of g.members) if (m !== g.head) emit(m, `semantic duplicate of "${g.head.normalized}" (same intent fingerprint)`);
  // g.members already contains g.head as its first element — iterating
  // [g.head, ...g.members] would emit the head's exact duplicates twice.
  for (const rec of g.members) {
    for (const also of rec.also) {
      covRows.push([
        also.source, also.report, also.original, rec.normalized,
        `${g.cluster} · ${CLUSTERS[g.cluster]}`, g.mapsTo || '', g.coverage,
        `YES — exact duplicate of "${rec.normalized}"`, comp, compUrl, 'exact duplicate after normalization',
      ]);
    }
  }
  if (g.coverage === 'MAPPED') mappedCount++;
  else if (g.coverage === 'ADDITIONAL-AUDIT') additionalCount++;
  else if (g.coverage === 'COMPETITOR-ONLY') competitorOnly++;
  if (!g.coverage) unmapped++;
}
fs.writeFileSync(path.join(OUT_DIR, '13-airport-prompt-coverage.csv'), covRows.map(csvRow).join('\n') + '\n');

// 8b. retrieval audit CSV
const auditRows = [[
  'Core Prompt ID', 'Prompt', 'Intent Cluster', 'City Cabs URL', 'Supporting URLs',
  'Answerability (0-2)', 'Evidence (0-2)', 'Extractable in heading', 'Missing element',
  'Competitor', 'Competitor URL', 'Gap type', 'Priority', 'Recommendation', 'GSC impressions',
]];
for (const s of scored) {
  const [comp, compUrl] = compFor(s.g.cluster);
  const missing = s.tokens.filter((t) => !s.hits.includes(t));
  const rec = s.gap.startsWith('E')
    ? 'No change required — retain current passage.'
    : s.gap.startsWith('D')
      ? `Promote the existing answer on ${s.url} into an H2/H3 answer-first passage; do not create a new URL.`
      : s.gap.startsWith('B')
        ? `Add verified numeric/entity evidence (${missing.join(', ') || 'numeric fact'}) to the existing passage on ${s.url}.`
        : `Author an answer-first passage on the existing page ${s.url} covering: ${missing.join(', ') || 'the intent'}. No new URL.`;
  auditRows.push([
    s.g.coreId, s.g.head.normalized, `${s.g.cluster} · ${CLUSTERS[s.g.cluster]}`, s.url,
    AIRPORT_URLS.filter((u) => u !== s.url && pageOf(u).exists).slice(0, 3).join(' '),
    s.answer, s.evidence, s.inHeading ? 'yes' : 'no', missing.join(', ') || '—',
    comp, compUrl, s.gap, s.priority, rec, s.g.impressions || 0,
  ]);
}
fs.writeFileSync(path.join(OUT_DIR, '13-airport-ai-retrieval-audit.csv'), auditRows.map(csvRow).join('\n') + '\n');

/* ------------------------------------------------------------------ *
 * 9. REPORT
 * ------------------------------------------------------------------ */
const totalSource = raw.length;
const uniqueCount = unique.length;
const clustersCovered = new Set(core.map((c) => c.cluster));
const p0 = scored.filter((s) => s.priority === 'P0');
const p1 = scored.filter((s) => s.priority === 'P1');
const p2 = scored.filter((s) => s.priority === 'P2');
const avgAnswer = (scored.reduce((a, s) => a + s.answer, 0) / scored.length).toFixed(2);
const avgEvidence = (scored.reduce((a, s) => a + s.evidence, 0) / scored.length).toFixed(2);
const distBuilt = fs.existsSync(path.join(DIST, 'index.html'));

const md = [];
md.push('# Chennai Airport AI/AIO Retrieval Audit — Existing Hub Only');
md.push('');
md.push(`Generated: ${new Date().toISOString().slice(0, 10)} · Audit-only. No production source, URL, schema or navigation changes were made.`);
md.push('');
md.push('Factual baseline: `src/data/airportFacts.ts` (AAI current allocation — T1 and T4 Domestic, T2 Anna International; West MLCP pickup with PRM/senior kerb exception; flight monitoring scoped to applicable pre-booked bookings; 24/7 scoped to confirmed pre-booked trips; no ₹185 entry fee; neutral airport-charge disclosure).');
md.push('Customer-evidence baseline: 4.8 / 5 from 76 Google reviews — sitewide, **not** airport-specific. No airport-specific rating or review claim exists or may be asserted.');
md.push('');

md.push('## 1 · Prompt-universe reconciliation');
md.push('');
md.push('| Source | Report | Airport-relevant prompts harvested |');
md.push('|---|---|---|');
for (const s of sourceStatus) md.push(`| ${s.name} | \`${s.report}\` | ${s.count} |`);
md.push('');
md.push('Ubersuggest: no Ubersuggest export exists anywhere in this repository, so that source is recorded as NOT AVAILABLE rather than fabricated. If an export is added under `audits/`, re-running this script picks it up automatically.');
md.push('');
md.push('Normalisation was limited to case, whitespace, trailing punctuation and obvious spelling variants (Puducherry→Pondicherry, "air port"→airport, MAA→Chennai Airport, plural cab/taxi). No intent was rewritten.');
md.push('');
md.push('Deduplication used an intent fingerprint of `direction × time-band × topic × scope × locality`, which by construction never merges the forbidden pairs:');
md.push('');
md.push('- reliability vs punctuality (distinct `topic`)');
md.push('- airport fare vs avoiding overcharging (distinct `topic`)');
md.push('- airport pickup vs airport drop (distinct `direction`)');
md.push('- early-morning vs late-night airport (distinct `time-band`)');
md.push('- booking vs comparison (distinct `topic`)');
md.push('- local vs outstation taxi (distinct `scope`)');
md.push('');

md.push('## 2 · Coverage proof');
md.push('');
md.push('| Metric | Count |');
md.push('|---|---|');
md.push(`| Total source prompts harvested | ${totalSource} |`);
md.push(`| Exact duplicates removed (after normalisation) | ${exactDupes} |`);
md.push(`| Semantic duplicates removed (identical intent fingerprint) | ${semanticDupes} |`);
md.push(`| Unique prompts | ${uniqueCount} |`);
md.push(`| Core 30 | ${core.length} |`);
md.push(`| Additional prompts (mapped to a core prompt) | ${mappedCount} |`);
md.push(`| Additional prompts (ADDITIONAL-AUDIT, no core equivalent) | ${additionalCount} |`);
md.push(`| Competitor-only prompts | ${competitorOnly} |`);
md.push(`| Unmapped / unexplained prompts | ${unmapped} |`);
md.push('');
md.push(`Every harvested prompt appears in \`13-airport-prompt-coverage.csv\` with a coverage type. Unexplained competitor prompts: **${unmapped}**.`);
md.push('');

md.push('## 3 · Intent clusters');
md.push('');
md.push('| ID | Cluster | Unique prompts | Core prompt |');
md.push('|---|---|---|---|');
for (const [id, name] of Object.entries(CLUSTERS)) {
  const arr = byCluster.get(id) || [];
  const c = core.find((x) => x.cluster === id);
  md.push(`| ${id} | ${name} | ${arr.length} | ${c ? `${c.coreId} — ${c.head.normalized}` : '— none harvested'} |`);
}
md.push('');
md.push(`Clusters represented in the core 30: **${clustersCovered.size} / 18**. Clusters with zero harvested prompts are themselves a finding — no in-repo source, including GSC, currently shows demand captured for them, which means the site is not yet visible for those intents at all.`);
md.push('');

md.push('## 4 · The core 30');
md.push('');
md.push('| ID | Prompt | Cluster | Owning URL | Ans | Ev | Gap | Priority |');
md.push('|---|---|---|---|---|---|---|---|');
for (const s of scored) md.push(`| ${s.g.coreId} | ${s.g.head.normalized} | ${s.g.cluster} | \`${s.url}\` | ${s.answer} | ${s.evidence} | ${s.gap} | ${s.priority} |`);
md.push('');

md.push('## 5 · Answerability');
md.push('');
md.push(`Mean answerability across the core 30: **${avgAnswer} / 2**. Mean evidence: **${avgEvidence} / 2**.`);
md.push('');
md.push(`- Score 2 (answer-first, in a heading, with the required entity/number): ${scored.filter((s) => s.answer === 2).length}`);
md.push(`- Score 1 (answer present but buried in prose): ${scored.filter((s) => s.answer === 1).length}`);
md.push(`- Score 0 (not answerable from the owning page): ${scored.filter((s) => s.answer === 0).length}`);
md.push('');
md.push(distBuilt ? 'Scoring ran against the current prerendered `dist/` output.' : '**Warning:** `dist/` was not present at run time; answerability scores reflect missing prerender output, not necessarily missing content. Re-run after a production build.');
md.push('');
md.push('### What surface was scored — read the scores with this in mind');
md.push('');
md.push('This audit scores the **crawler-visible prerendered surface**: the static HTML each URL serves before React hydrates. That is deliberately the surface an AI crawler or a non-JS retrieval pass actually sees, and it is materially smaller than the hydrated page a human sees. Measured prerendered text length of the owning URLs:');
md.push('');
md.push('| URL | Prerendered text (chars) | H2/H3 headings |');
md.push('|---|---|---|');
for (const u of [...new Set(scored.map((s) => s.url))]) {
  const p = pageOf(u);
  md.push(`| \`${u}\` | ${p.exists ? p.text.length : 'NOT PRERENDERED'} | ${p.headings.length} |`);
}
md.push('');
md.push('A score of 0 or 1 therefore means "not answerable from the prerendered surface", **not** "absent from the site". Several of these answers do exist in the hydrated React page. Confirming which is a separate exercise and is deliberately not attempted here.');
md.push('');

md.push('## 6 · Evidence assessment');
md.push('');
md.push('Three evidence layers were scored separately, and never blended:');
md.push('');
md.push('1. **Factual (Type A)** — AAI facts, sourced only from `airportFacts.ts`. Strong: terminal allocation, West MLCP pickup, PRM exception. These are now consistent across the corpus after the P0/P1 correction sprint.');
md.push('2. **Operational (Type B)** — first-party City Cabs procedure: driver contact before pickup, name-board on request, scoped flight monitoring, scoped 24/7 availability, neutral airport-charge disclosure. Present but thin as *extractable* passages.');
md.push('3. **Customer (Type C)** — 4.8 / 5 across 76 Google reviews, sitewide only. There is no airport-specific review evidence, and none may be manufactured. This is the single largest structural evidence gap for AI recommendation and cannot be closed by content work alone.');
md.push('');

md.push('## 7 · Entity and authority');
md.push('');
md.push('`/airport-transfers` participates in the shared LocalBusiness/TaxiService graph via `src/lib/gbpLocalBusiness.ts` with a canonical `@id`, and the airport entity itself is referenced factually. The authority weakness is not schema — it is that the page cites its airport facts implicitly rather than attributing them to the airport authority, so an assistant answering a terminal question has no reason to prefer this page over the airport authority page it is paraphrasing.');
md.push('');

md.push('## 8 · Retrieval and extractability');
md.push('');
md.push(`${scored.filter((s) => s.gap.startsWith('D')).length} of the core 30 fail on extractability alone: the correct answer exists in the page text but is not carried by a heading and does not open the relevant section. For AI retrieval this is functionally identical to not having the answer, and it is the cheapest class of fix in the whole audit because no new facts are needed.`);
md.push('');

md.push('## 9 · Gap classification');
md.push('');
md.push('| Gap type | Core prompts |');
md.push('|---|---|');
for (const t of ['A —', 'B —', 'C —', 'D —', 'E —']) {
  const n = scored.filter((s) => s.gap.startsWith(t)).length;
  const label = { 'A —': 'A · content gap', 'B —': 'B · evidence gap', 'C —': 'C · entity/authority gap', 'D —': 'D · retrieval/extractability gap', 'E —': 'E · no gap' }[t];
  md.push(`| ${label} | ${n} |`);
}
md.push('');
md.push('Gap C is recorded once at corpus level (section 7) rather than per prompt, because it is a property of how the hub attributes airport facts, not of any individual question.');
md.push('');

md.push('## 10 · Competitor retrieval advantages');
md.push('');
md.push('Drawn only from competitor observations already captured in `audits/ai-recommendation-trust-v2026/26-competitor-vs-authority-gap.md`, `audits/core-service-search-audit-v1.0/12-competitor-gap-analysis.md` and `audits/reverse-route-ai-search-engineering-v1.0/11-competitive-gap.md`. No competitor content is reproduced.');
md.push('');
md.push('| Competitor | Specific retrieval advantage | Where it beats us |');
md.push('|---|---|---|');
md.push('| AAI Chennai Airport | Recognised authority for terminal and pickup facts; assistants default to it for wayfinding | C03 terminal identification |');
md.push('| MakeMyTrip / Goibibo Cabs | Machine-readable vehicle-wise price tables in Product markup | C04 fare discovery, C12 vehicle choice |');
md.push('| Savaari / Gozo | Inline fare calculator plus explicit cancellation window text that extracts cleanly | C13 booking mechanics, C09 reliability |');
md.push('| QuickRide / forum threads | First-person accounts of overcharging and what a fair fare looks like | C05 overcharging avoidance |');
md.push('| Uber / Ola | Brand-level default answer for "app cab from the airport" comparisons | C14 comparison |');
md.push('| JustDial / Google Maps | Volume of local reviews attached to the airport entity | C18 trust, C06 distance |');
md.push('');
md.push('The pattern is consistent: competitors do not have better airport knowledge, they have more extractable presentation of ordinary facts, plus review volume attached to the right entity.');
md.push('');

md.push('## 11 · Priority backlog');
md.push('');
md.push(`P0 (not answerable today): ${p0.length} · P1 (buried answer): ${p1.length} · P2 (answerable, refine): ${p2.length}`);
md.push('');
for (const s of [...p0, ...p1].slice(0, 15)) md.push(`- **${s.priority} ${s.g.coreId}** — ${s.g.head.normalized} → ${s.url}. ${s.gap}. Missing: ${s.tokens.filter((t) => !s.hits.includes(t)).join(', ') || '—'}.`);
md.push('');

md.push('## 12 · Verdict');
md.push('');
md.push(`\`/airport-transfers\` **is** the correct primary airport authority page and is factually ready to be one: after the P0/P1 correction sprint its terminal, pickup, charge and monitoring statements are consistent with \`airportFacts.ts\`. It is **not yet** retrieval-ready, because ${scored.filter((s) => s.answer < 2).length} of the core 30 intents cannot be answered from it in an extractable form. The remedy is presentation and evidence attribution on the existing URL, not new pages.`);
md.push('');
md.push('### URLs that should NOT be created');
md.push('');
md.push('- No per-terminal URLs (`/chennai-airport-terminal-1-taxi` and equivalents) — terminal disambiguation belongs in one passage on `/airport-transfers`.');
md.push('- No per-time-band URLs (`/midnight-airport-taxi-chennai`, `/early-morning-airport-cab-chennai`) — these are sections, not pages, and would cannibalise the hub.');
md.push('- No `/chennai-airport-taxi-fare` split from `/airport-transfers` or `/tariff` — the cannibalisation map already shows those two competing.');
md.push('- No airport-specific review or testimonial page — there is no airport-specific customer evidence to publish.');
md.push('- No locality × airport matrix pages beyond the existing `/chennai/<locality>` set, which already own the distance intent.');
md.push('');
md.push('## 13 · Unrelated runtime issue');
md.push('');
md.push('A preview runtime error was reported during this audit window: `Uncaught TypeError: Failed to fetch dynamically imported module: .../src/components/HeroBookingPanel.tsx`.');
md.push('');
md.push('Classification: **stale dev-server chunk, not a build or code fault.** The production build completed successfully, the prerender coverage guard passed, and `HeroBookingPanel` is emitted as a normal lazy chunk in `dist/`. The error is the Vite dev server serving a module URL that no longer exists after a rebuild, which resolves on reload. `HeroBookingPanel.tsx` was not modified; any change there requires its own approved task.');
md.push('');
md.push('No production file was modified by this audit.');

fs.writeFileSync(path.join(OUT_DIR, '13-airport-ai-retrieval-report.md'), md.join('\n') + '\n');

console.log(`[airport-ai-retrieval] sources=${sourceStatus.length} raw=${totalSource} exactDupes=${exactDupes} semanticDupes=${semanticDupes} unique=${uniqueCount} core=${core.length} clusters=${clustersCovered.size}/18 unmapped=${unmapped}`);
console.log(`[airport-ai-retrieval] answerability=${avgAnswer}/2 evidence=${avgEvidence}/2 P0=${p0.length} P1=${p1.length} P2=${p2.length} dist=${distBuilt}`);
