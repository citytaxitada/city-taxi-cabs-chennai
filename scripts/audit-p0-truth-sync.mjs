#!/usr/bin/env node
/**
 * P0/P1 TRUTH-SYNC REGRESSION GUARD
 *
 * Fails the build if a commercial fact drifts away from its authoritative
 * source. Owner-confirmed 2026-09-24.
 *
 *   Airport waiting      → src/data/airportFacts.ts (MAA_WAITING_POLICY)
 *   Driver details SLA   → src/data/airportFacts.ts (DRIVER_DETAILS_POLICY)
 *   Physical branches    → src/data/businessFacts.ts (Anna Nagar HQ, Sri City, Gummidipoondi)
 *   Cancellation slabs   → src/pages/CancellationPolicy.tsx
 *   Per-km + driver bata → src/lib/pricing.ts
 *   All-inclusive routes → src/data/canonicalFacts.ts (ALL_INCLUSIVE_ROUTES)
 *
 * Usage: node scripts/audit-p0-truth-sync.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const failures = [];
const notes = [];

const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const exists = (p) => fs.existsSync(path.join(ROOT, p));

function walk(dir, out = []) {
  for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    const rel = `${dir}/${e.name}`;
    if (e.isDirectory()) {
      if (['node_modules', 'dist', '.git'].includes(e.name)) continue;
      walk(rel, out);
    } else if (/\.(tsx?|mjs|js|txt|md)$/.test(e.name)) {
      out.push(rel);
    }
  }
  return out;
}

const SCAN = [...walk('src'), ...walk('scripts'), 'public/llms.txt'].filter(exists);
const SELF = 'scripts/audit-p0-truth-sync.mjs';

/** Assert no scanned file contains any of the banned patterns. */
function banned(label, patterns, allow = []) {
  const hits = [];
  for (const f of SCAN) {
    if (f === SELF || allow.includes(f)) continue;
    const src = read(f);
    src.split('\n').forEach((line, i) => {
      for (const re of patterns) {
        if (re.test(line)) hits.push(`${f}:${i + 1} ${line.trim().slice(0, 140)}`);
      }
    });
  }
  if (hits.length) failures.push(`${label}\n    ` + hits.join('\n    '));
  else notes.push(`OK  ${label}`);
}

function requires(label, file, patterns) {
  if (!exists(file)) return failures.push(`${label} — missing file ${file}`);
  const src = read(file);
  const missing = patterns.filter((re) => !re.test(src));
  if (missing.length) failures.push(`${label} — ${file} missing ${missing.join(', ')}`);
  else notes.push(`OK  ${label}`);
}

// 1. Airport waiting-time drift -------------------------------------------
banned('1. Airport waiting time must be 30 min domestic / 60 min international', [
  /\b45\s*(-|–|\s)?\s*min(ute)?s?\s+(of\s+)?(complimentary|free)\s+wait/i,
  /(complimentary|free)\s+wait(ing)?\s+(time\s+)?(of\s+)?45\s*min/i,
  /90\s*min(ute)?s?\s+(of\s+)?(complimentary|free)\s+wait/i,
  /Pillar\s*(6|11)\b/i,
]);

// 2. Driver-details notification SLA --------------------------------------
banned('2. Driver details SLA must be 60–90 min before pickup (or 21:00 IST)', [
  /driver\s+details\s+(are\s+)?(shared|sent)\s+in\s+\d+\s*minute/i,
  /driver\s+details.{0,30}\b(instantly|immediately)\b/i,
  /driver\s+details.{0,40}\b(2|3|4|5|10|15|30)\s*minutes\b/i,
]);

// 3. Physical branches vs service hubs ------------------------------------
banned('3. No multi-branch network claims (4 physical offices only)', [
  /\b(6|six|5|five|4|four|3|three)[\s-]?branch(es)?\s+(network|across|in)/i,
  /\bbranch\s+network\s+(of|covering)\s+(3|4|5|6|three|four|five|six)/i,
  /(Ponneri|Sullurupeta|Naidupeta|Gudur|Nellore)\s+Branch\b/,
  /MAA\s+Chennai\s+Airport\s+Branch/i,
]);

{
  const contact = read('src/pages/Contact.tsx');
  const ids = contact.match(/#localbusiness[a-z-]*/g) || [];
  const uniq = [...new Set(ids)];
  const allowed = ['#localbusiness-hq', '#localbusiness-sricity', '#localbusiness-gummidipoondi', '#localbusiness-tada', '#localbusiness'];
  const extra = uniq.filter((id) => !allowed.includes(id));
  if (extra.length) failures.push(`3b. Contact page declares non-verified LocalBusiness entities: ${extra.join(', ')}`);
  else notes.push('OK  3b. Contact page LocalBusiness nodes limited to HQ + Sri City');

  const lbCount = (contact.match(/"@type":\s*"LocalBusiness"/g) || []).length;
  if (lbCount > 3) failures.push(`3c. Contact page has ${lbCount} LocalBusiness nodes; expected at most 3`);
  else notes.push(`OK  3c. Contact page LocalBusiness node count = ${lbCount}`);
}

// 4. Cancellation slabs ----------------------------------------------------
banned('4. Cancellation slabs must match CancellationPolicy.tsx (0/0/10%/25%)', [
  /25%\s+of\s+the\s+booking\s+amount/i,
  /50%\s+of\s+the\s+total\s+fare/i,
  /No-?shows?\s+are\s+charged\s+100%/i,
]);
requires('4b. Canonical cancellation module present', 'src/data/cancellationPolicy.ts', [
  /CANCELLATION_SUMMARY/,
  /10% of the total fare/,
  /25%/,
]);
requires('4c. Cancellation policy page retains authoritative slabs', 'src/pages/CancellationPolicy.tsx', [
  /Less than 6 hours before pickup:<\/strong> 10% of the total fare/,
  /No-show:<\/strong> 25% of the total fare/,
]);

// 5. Per-km rates and driver bata -----------------------------------------
banned('5. No stale per-km / driver-bata values', [
  /Sedan\s+rates?\s+start\s+at\s+₹12\/km/i,
  /sedans?\s+from\s+₹12\/km/i,
  /₹14-15\/km\s+for\s+sedans/i,
  /₹20-21\/km\s+for\s+SUVs/i,
  /[Dd]river\s+bata:?\s*₹400\/day/,
  /[Dd]river\s+bata\s*\(₹400/,
]);
requires('5b. Pricing engine rates unchanged', 'src/lib/pricing.ts', [
  /sedan:\s*\{\s*perKm:\s*15,\s*driverBata:\s*500/,
  /suv:\s*\{\s*perKm:\s*22,\s*driverBata:\s*600/,
]);

// 6. Canonical fact modules exist and stay wired --------------------------
requires('6. Airport waiting + driver-details canonical constants', 'src/data/airportFacts.ts', [
  /MAA_WAITING_POLICY/,
  /domesticFreeWaitMin:\s*30/,
  /internationalFreeWaitMin:\s*60/,
  /DRIVER_DETAILS_POLICY/,
  /leadTimeMinFrom:\s*60/,
  /leadTimeMinTo:\s*90/,
  /earlyMorningCutoffIST:\s*'21:00'/,
]);
requires('6b. eeatFacts consumes the canonical waiting policy', 'src/data/eeatFacts.ts', [
  /MAA_WAITING_POLICY/,
]);

// 7. inclusionCopy mirrors ALL_INCLUSIVE_ROUTES ---------------------------
{
  const canonical = read('src/data/canonicalFacts.ts');
  const block = canonical.match(/ALL_INCLUSIVE_ROUTES\s*=\s*new Set\(\[([\s\S]*?)\]\)/);
  const routes = block ? [...block[1].matchAll(/"([A-Z_]+)"/g)].map((m) => m[1]) : [];
  const inclusion = exists('src/data/inclusionCopy.ts') ? read('src/data/inclusionCopy.ts') : '';
  if (!inclusion) {
    failures.push('7. src/data/inclusionCopy.ts is missing');
  } else {
    const map = {
      CHENNAI_AIRPORT_EKAM: /CHENNAI_AIRPORT_EKAM/,
      TIRUPATI_AIRPORT_EKAM: /TIRUPATI_AIRPORT_EKAM/,
      NEMAM_EKAM: /NEMAM_EKAM/,
      CHENNAI_PONDICHERRY: /pondicherr|puducherr|pondy/i,
      CHENNAI_AIRPORT_SRI_CITY: /sri\\?\s*s?\*?city|sri\s*city/i,
      CHENNAI_AIRPORT_TIRUPATI: /tirupat/i,
      CHENNAI_AIRPORT_TIRUMALA: /tirumala/i,
      GUMMIDIPOONDI_TIRUPATI: /gummidi\\s\*poondi\/i, \/tirupat/,
      GUMMIDIPOONDI_TIRUMALA: /gummidi\\s\*poondi\/i, \/tirumala/,
      CHENNAI_TADA: /CHENNAI_TADA/,
      MAS_SRI_CITY: /MAS_SRI_CITY/,
      CBMT_SRI_CITY: /CBMT_SRI_CITY/,
      KILAMBAKKAM_SRI_CITY: /KILAMBAKKAM_SRI_CITY/,
      CHENNAI_SRI_CITY: /CHENNAI_SRI_CITY/,
      SULLURUPETA_CHENNAI_CENTRAL: /SULLURUPETA_CHENNAI_CENTRAL/,
      SULLURUPETA_AIRPORT: /SULLURUPETA_AIRPORT/,
      CHENNAI_BANGALORE: /CHENNAI_BANGALORE/,
      CHENNAI_RAMESWARAM: /CHENNAI_RAMESWARAM/,
      CHENNAI_RAMESWARAM_VIA_MADURAI: /CHENNAI_RAMESWARAM_VIA_MADURAI/,
      PONDICHERRY_CHENNAI: /PONDICHERRY_CHENNAI/,
      CHENNAI_AIRPORT_PONDICHERRY: /CHENNAI_AIRPORT_PONDICHERRY/,
    };
    const unmirrored = routes.filter((r) => !map[r] || !map[r].test(inclusion));
    if (unmirrored.length) failures.push(`7. inclusionCopy.ts does not mirror ALL_INCLUSIVE_ROUTES: ${unmirrored.join(', ')}`);
    else notes.push(`OK  7. inclusionCopy mirrors ALL_INCLUSIVE_ROUTES (${routes.join(', ')})`);
  }
}

// 8. llms.txt fact drift ---------------------------------------------------
requires('8. llms.txt states the verified operating facts', 'public/llms.txt', [
  /30 minutes of complimentary waiting/,
  /60 minutes for international/,
  /60–90 minutes before the scheduled pickup/,
  /Physical offices \(4\)/,
  /NH16, near ILARA Hotels & Spa, Sullurupeta, Tada, Sri City, Andhra Pradesh 524401/,
  /KAT Complex, 221, GNT Rd, Gummidipoondi/,
  /NOT branch offices/,
  /Sedan ₹15\/km, SUV ₹22\/km/,
  /free of charge up to 6 hours before pickup/,
]);

// 9. Schema duplication guard ---------------------------------------------
{
  const dupes = [];
  for (const f of SCAN.filter((f) => f.endsWith('.tsx'))) {
    const src = read(f);
    // Count declarations (a node with an explicit @type), not references.
    const website = (src.match(/"@type":\s*"WebSite"/g) || []).length;
    const webpage = (src.match(/"@type":\s*"WebPage"/g) || []).length;
    if (website > 1 || webpage > 1) dupes.push(`${f} (#website x${website}, #webpage x${webpage})`);
  }
  if (dupes.length) failures.push(`9. Duplicate WebSite/WebPage @id in a single file:\n    ${dupes.join('\n    ')}`);
  else notes.push('OK  9. No file declares a duplicate #website / #webpage node');
}

// 10. Pinned airport → Tirupati / Tirumala published fares -----------------
requires('10. canonicalFacts pins Chennai Airport → Tirupati (160 km) and → Tirumala (180 km)', 'src/data/canonicalFacts.ts', [
  /CHENNAI_AIRPORT_TIRUPATI:\s*\{[\s\S]*?sedan:\s*\{\s*fare:\s*3500/,
  /CHENNAI_AIRPORT_TIRUPATI:\s*\{[\s\S]*?suv:\s*\{\s*fare:\s*5800/,
  /CHENNAI_AIRPORT_TIRUPATI:\s*\{[\s\S]*?crysta:\s*\{\s*fare:\s*9050/,
  /CHENNAI_AIRPORT_TIRUPATI:\s*\{[\s\S]*?tempo:\s*\{\s*fare:\s*14050/,
  /CHENNAI_AIRPORT_TIRUMALA:\s*\{[\s\S]*?sedan:\s*\{\s*fare:\s*4200/,
  /CHENNAI_AIRPORT_TIRUMALA:\s*\{[\s\S]*?suv:\s*\{\s*fare:\s*6300/,
  /CHENNAI_AIRPORT_TIRUMALA:\s*\{[\s\S]*?crysta:\s*\{\s*fare:\s*9520/,
  /CHENNAI_AIRPORT_TIRUMALA:\s*\{[\s\S]*?tempo:\s*\{\s*fare:\s*15550/,
  /CHENNAI_AIRPORT_TIRUPATI:\s*160,/,
  /CHENNAI_AIRPORT_TIRUMALA:\s*180,/,
  /ALL_INCLUSIVE_ROUTES[\s\S]*?"CHENNAI_AIRPORT_TIRUPATI"/,
  /ALL_INCLUSIVE_ROUTES[\s\S]*?"CHENNAI_AIRPORT_TIRUMALA"/,
  /PUBLISHED_FIXED_ONE_WAY_ROUTES[\s\S]*?"CHENNAI_AIRPORT_TIRUPATI"/,
  /PUBLISHED_FIXED_ONE_WAY_ROUTES[\s\S]*?"CHENNAI_AIRPORT_TIRUMALA"/,
]);

// 11. Waiting overage rates -------------------------------------------------
requires('11. airportFacts publishes hourly waiting overage rates', 'src/data/airportFacts.ts', [
  /extraWaitSedan: '₹150 per hour'/,
  /extraWaitSuv: '₹200 per hour'/,
  /extraWaitCrysta: '₹300 per hour'/,
  /extraWaitTempo: '₹300 per hour'/,
]);

banned('12. No obsolete airport waiting overage, Tempo quote-on-request or ₹45/₹85 parking wording', [
  /₹100 per 30 minutes/,
  /extraWaitTempo:\s*null/,
  /Tempo Traveller waiting is quoted on request/,
  /extraWaitCrysta:\s*'₹200/,
  /₹45 for (the )?(first|next) 10 min/i,
  /₹85 (till|up to) 30 min/i,
]);

// 13. Stale airport → Tirupati values --------------------------------------
banned('13. No stale Chennai Airport → Tirupati distance or fare', [
  /Airport[^\n]{0,60}Tirupati[^\n]{0,80}135 km/i,
  /135 km[^\n]{0,80}Airport[^\n]{0,60}Tirupati/i,
  /Airport[^\n]{0,60}Tirupati[^\n]{0,80}₹3,800/i,
  /₹1,960/,
]);

// 14. Public surfaces carry the pinned airport fares ------------------------
requires('14. llms.txt publishes the pinned airport routes', 'public/llms.txt', [
  /Chennai Airport → Tirupati \(160 km, one way — Sedan ₹3,500, SUV Ertiga\/Carens ₹5,800, Innova Crysta ₹9,050, Tempo Traveller ₹14,050\)/,
  /Chennai Airport → Tirumala \(180 km, one way — Sedan ₹4,200, SUV Ertiga\/Carens ₹6,300, Innova Crysta ₹9,520, Tempo Traveller ₹15,550\)/,
  /₹150 per hour for sedans, ₹200 per hour for SUVs, ₹300 per hour for an Innova Crysta and ₹300 per hour for a Tempo Traveller/,
  /Chennai city → Tirupati \(160 km, SUV Ertiga\/Carens ₹5,800\)/,
  /Chennai city → Tirumala \(180 km, SUV ₹6,300\)/,
]);

requires('15. Airport hub page publishes the pinned fares', 'src/pages/AirportTransfers.tsx', [
  /Chennai Airport \(MAA\) to Tirupati is 160 km, one way/,
  /Chennai Airport \(MAA\) to Tirumala is 180 km, one way/,
  /PINNED_AIRPORT_ROUTES/,
]);

requires('16. Prerendered HTML carries the pinned airport route facts', 'scripts/vite-plugin-prerender.mjs', [
  /Chennai Airport → Tirupati: 160 km/,
  /Chennai Airport → Tirumala: 180 km/,
]);

// 17. City-origin Chennai → Tirupati / Tirumala SUV published fares ---------
requires('17. canonicalFacts pins city Chennai → Tirupati SUV ₹5,800 (160 km) and Tirumala SUV ₹6,300 (180 km)', 'src/data/canonicalFacts.ts', [
  /CHENNAI_TIRUPATI:\s*\{\s*\n\s*suv:\s*\{\s*fare:\s*5800/,
  /CHENNAI_TIRUMALA:\s*\{\s*\n\s*suv:\s*\{\s*fare:\s*6300/,
  /CHENNAI_TIRUPATI:\s*160,/,
  /CHENNAI_TIRUMALA:\s*180,/,
  /CITY_TIRUPATI_SUV_FARE = 5800/,
  /CITY_TIRUMALA_SUV_FARE = 6300/,
]);

requires('18. Chennai → Tirupati public surfaces show 160 km and SUV ₹5,800', 'src/pages/ChennaiToTirupatiCab.tsx', [
  /distance="160 km"/,
  /suvFare="5,800"/,
  /₹5,800 for SUV/,
]);

banned('19. No cancelled Chennai → Tirupati SUV fares (₹6,700 / ₹5,200) or obsolete 140 km distance', [
  /^(?!.*(cancelled|no longer valid|Vellore)).*Chennai[^\n]{0,40}Tirupati[^\n]{0,160}(₹6,700|₹5,200)/i,
  /^(?!.*(cancelled|no longer valid|Vellore)).*(₹6,700|₹5,200)[^\n]{0,160}Tirupati/i,
  /^(?!.*(cancelled|no longer valid|Vellore|Alternate|Tiruttani)).*Tirupati[^\n]{0,60}140 km/i,
  /^(?!.*(cancelled|no longer valid|Vellore|Alternate|Tiruttani)).*140 km[^\n]{0,60}Tirupati/i,
]);



requires('17. Booking copy treats the pinned airport routes as all-inclusive', 'src/data/inclusionCopy.ts', [
  /tirupat\[hi\]i\?/,
  /tirumala/,
]);


// ── 20-24. Gummidipoondi service-area cluster (owner-confirmed 2026-09-25) ──
requires('20. canonicalFacts pins the Gummidipoondi fare matrix', 'src/data/canonicalFacts.ts', [
  /GUMMIDIPOONDI_CHENNAI:\s*\{[\s\S]{0,400}?sedan:\s*\{\s*fare:\s*1800/,
  /GUMMIDIPOONDI_CHENNAI:\s*\{[\s\S]{0,400}?suv:\s*\{\s*fare:\s*2800/,
  /GUMMIDIPOONDI_CHENNAI:\s*\{[\s\S]{0,400}?tempo:\s*\{\s*fare:\s*7500/,
  /GUMMIDIPOONDI_AIRPORT:\s*\{[\s\S]{0,300}?sedan:\s*\{\s*fare:\s*1800/,
  /GUMMIDIPOONDI_AIRPORT:\s*\{[\s\S]{0,300}?suv:\s*\{\s*fare:\s*2800/,
  /GUMMIDIPOONDI_SRI_CITY:\s*\{[\s\S]{0,300}?sedan:\s*\{\s*fare:\s*1500/,
  /GUMMIDIPOONDI_SRI_CITY:\s*\{[\s\S]{0,300}?suv:\s*\{\s*fare:\s*2500/,
  /GUMMIDIPOONDI_TADA:\s*\{[\s\S]{0,300}?sedan:\s*\{\s*fare:\s*1200/,
  /GUMMIDIPOONDI_TADA:\s*\{[\s\S]{0,300}?suv:\s*\{\s*fare:\s*1800/,
  /GUMMIDIPOONDI_PONNERI:\s*\{[\s\S]{0,300}?sedan:\s*\{\s*fare:\s*1000/,
  /GUMMIDIPOONDI_PONNERI:\s*\{[\s\S]{0,300}?suv:\s*\{\s*fare:\s*1600/,
  /GUMMIDIPOONDI_NELLORE:\s*\{[\s\S]{0,300}?sedan:\s*\{\s*fare:\s*3800/,
  /GUMMIDIPOONDI_NELLORE:\s*\{[\s\S]{0,300}?suv:\s*\{\s*fare:\s*5200/,
  /GUMMIDIPOONDI_SULLURUPETA:\s*\{[\s\S]{0,300}?sedan:\s*\{\s*fare:\s*2200/,
  /GUMMIDIPOONDI_SULLURUPETA:\s*\{[\s\S]{0,300}?suv:\s*\{\s*fare:\s*3300/,
  /GUMMIDIPOONDI_SULLURUPETA_SPE:\s*\{[\s\S]{0,300}?sedan:\s*\{\s*fare:\s*2200/,
  /GUMMIDIPOONDI_SULLURUPETA_SPE:\s*\{[\s\S]{0,300}?suv:\s*\{\s*fare:\s*3300/,
  /GUMMIDIPOONDI_TIRUPATI:\s*\{[\s\S]{0,300}?sedan:\s*\{\s*fare:\s*3800/,
  /GUMMIDIPOONDI_TIRUPATI:\s*\{[\s\S]{0,300}?suv:\s*\{\s*fare:\s*6000/,
  /GUMMIDIPOONDI_TIRUMALA:\s*\{[\s\S]{0,300}?sedan:\s*\{\s*fare:\s*4200/,
  /GUMMIDIPOONDI_TIRUMALA:\s*\{[\s\S]{0,300}?suv:\s*\{\s*fare:\s*6600/,
  /GUMMIDIPOONDI_CHENNAI:\s*60,/,
  /GUMMIDIPOONDI_AIRPORT:\s*60,/,
  /GUMMIDIPOONDI_SRI_CITY:\s*32,/,
  /GUMMIDIPOONDI_TADA:\s*24,/,
  /GUMMIDIPOONDI_PONNERI:\s*22,/,
  /GUMMIDIPOONDI_NELLORE:\s*110,/,
  /GUMMIDIPOONDI_SULLURUPETA:\s*32,/,
  /GUMMIDIPOONDI_SULLURUPETA_SPE:\s*32,/,
  /GUMMIDIPOONDI_TIRUPATI:\s*114,/,
  /GUMMIDIPOONDI_TIRUMALA:\s*134,/,
  /ALL_INCLUSIVE_ROUTES[\s\S]*?"GUMMIDIPOONDI_TIRUPATI"/,
  /ALL_INCLUSIVE_ROUTES[\s\S]*?"GUMMIDIPOONDI_TIRUMALA"/,
]);

requires('21. Booking/quotation engine resolves the Gummidipoondi corridors', 'src/lib/pinnedFare.ts', [
  /GUMMIDIPOONDI_SULLURUPETA_SPE/,
  /GUMMIDIPOONDI_TIRUMALA[\s\S]{0,400}?GUMMIDIPOONDI_TIRUPATI/,
  /GUMMIDIPOONDI_AIRPORT/,
]);

requires('22. Booking copy treats Gummidipoondi pilgrim routes as all-inclusive', 'src/data/inclusionCopy.ts', [
  /gummidi\\s\*poondi\/i, \/tirupat/,
  /gummidi\\s\*poondi\/i, \/tirumala/,
]);

requires('23. Gummidipoondi hub page and prerendered HTML carry the canonical facts', 'scripts/vite-plugin-prerender.mjs', [
  /'\/gummidipoondi': \{/,
  /Gummidipoondi → Chennai: 60 km/,
  /Gummidipoondi → Sullurupeta Railway Station \(SPE\): 32 km/,
  /Gummidipoondi → Tirupati: 114 km/,
  /Gummidipoondi → Tirumala: 134 km/,
]);

requires('24. llms.txt publishes the Gummidipoondi cluster', 'public/llms.txt', [
  /Gummidipoondi ↔ Chennai 60 km \(Sedan ₹1,800, SUV ₹2,800, Tempo Traveller ₹7,500\)/,
  /Gummidipoondi → Sullurupeta Railway Station \(SPE\) 32 km \(Sedan ₹2,200, SUV ₹3,300\)/,
  /Gummidipoondi → Tirupati 114 km \(Sedan ₹3,800, SUV ₹6,000\)/,
  /Gummidipoondi → Tirumala 134 km \(Sedan ₹4,200, SUV ₹6,600, hill climb included\)/,
]);

banned('25. No 35 km Gummidipoondi ↔ Sullurupeta/SPE distance anywhere', [
  /Gummidipoondi[^\\n]{0,80}(Sullur|SPE)[^\\n]{0,80}35 km/i,
  /(Sullur|SPE)[^\\n]{0,80}Gummidipoondi[^\\n]{0,80}35 km/i,
  /35 km[^\\n]{0,80}Gummidipoondi/i,
]);

banned('26. No Gummidipoondi office claim other than the KAT Complex branch', [
  /no (City Cabs )?(walk-in )?office[^\\n]{0,20}in Gummidipoondi/i,
  /(branch|office|showroom|taxi stand)[^\\n]{0,30}at Gummidipoondi/i,
]);

banned('27. No stale 50 km Chennai–Gummidipoondi distance', [
  /Gummidipoondi[^\n]{0,120}\b50\s*km/i,
  /\b50\s*km[^\n]{0,120}Gummidipoondi/i,
]);

banned('28. No retired Chennai–Gummidipoondi sedan ₹1,500 / SUV ₹2,300 fares', [
  /Gummidipoondi[^\n]{0,200}₹2,300/i,
  /₹2,300[^\n]{0,200}Gummidipoondi/i,
  /Chennai[^\n]{0,40}Gummidipoondi[^\n]{0,60}₹1,500/i,
]);

banned('29. No toll-extra wording on the fixed-fare Gummidipoondi corridors', [
  /Gummidipoondi[^\n]{0,200}(₹60-100|₹80-120|₹80–120)/i,
  /(₹60-100|₹80-120|₹80–120)[^\n]{0,200}Gummidipoondi/i,
]);

banned('29b. No toll-included claims on the Gummidipoondi ↔ Chennai corridor', [
  /Fares up to 60 km include toll charges/i,
]);
{
  const label = '29c. Gummidipoondi → Chennai route record makes no toll-included claim';
  const src = read('src/data/reverseRouteContent.ts');
  const start = src.indexOf("'gummidipoondi-to-chennai-taxi': {");
  if (start < 0) failures.push(`${label} — route record not found`);
  else {
    const rest = src.slice(start + 10);
    const next = rest.search(/\n  '[a-z0-9-]+': \{/);
    const block = next < 0 ? rest : rest.slice(0, next);
    const pats = [/toll[^\n]{0,60}\bincluded\b/i, /\bincluded\b[^\n]{0,40}toll/i, /Toll[^\n]{0,40}value: .Included/i];
    const hits = pats.filter((re) => re.test(block)).map(String);
    if (hits.length) failures.push(`${label} — matched ${hits.join(', ')}`);
    else notes.push(`OK  ${label}`);
  }
}

banned('30. No retired Gummidipoondi → Chennai Airport ₹2,100 / ₹3,200 fares', [
  /Gummidipoondi[^\n]{0,200}₹2,100/i,
  /₹2,100[^\n]{0,80}sedan[^\n]{0,80}₹3,200/i,
]);

banned('48. No unqualified 24/7 support/availability claims', [
  /Available 24\/7\./, /24\/7 Support/, /We're available 24\/7/, /Office: Monday-Sunday 09:00-21:00/, /Bookings are confirmed 24\/7/,
], ['src/pages/BookReliableCab.tsx']);

banned('31. No unsupported Gummidipoondi corporate/client company claims', [
  /Gummidipoondi[^\n]{0,300}(Britannia|Saint-Gobain|Ashok Leyland|\bBHEL\b|Hyundai\s+(vendor|supplier)|Yamaha\s+(vendor|unit))/i,
  /(Britannia|Saint-Gobain|Ashok Leyland|\bBHEL\b|Hyundai\s+(vendor|supplier)|Yamaha\s+(vendor|unit))[^\n]{0,300}Gummidipoondi/i,
  /(Kavaraipettai|Elavur)[^\n]{0,150}(Britannia|Saint-Gobain|Ashok Leyland\s+vendor|\bBHEL\b)/i,
]);

requires('32. Chennai–Gummidipoondi fixed one-way fares stay canonical', 'src/data/allRoutes.ts', [
  /id: 'chennai-gummidipoondi'[\s\S]{0,400}?sedanFare:\s*\{\s*min:\s*1800,\s*max:\s*1800\s*\}/,
  /id: 'chennai-gummidipoondi'[\s\S]{0,400}?suvFare:\s*\{\s*min:\s*2800,\s*max:\s*2800\s*\}/,
  /id: 'chennai-gummidipoondi'[\s\S]{0,400}?maxiCabFare:\s*\{\s*min:\s*7500,\s*max:\s*7500\s*\}/,
]);

requires('33. /gummidipoondi is published in the priority sitemap', 'scripts/generate-sitemaps.mjs', [
  /PRIORITY_PATHS[\s\S]*?'\/gummidipoondi',/,
]);

banned('34. No unconfirmed Kavaraipettai ₹1,700 / ₹2,000 fare remains', [
  /Kavaraipettai[^\n]{0,240}(₹1,700|₹2,000)/i,
  /(₹1,700|₹2,000)[^\n]{0,240}Kavaraipettai/i,
  /name:\s*['"]Kavaraipettai['"][\s\S]{0,300}?sedanFareTo(Chennai|MAA):/i,
]);

banned('35. No Ponneri branch or physical-office claim remains', [
  /\b(?:our|a|the)\s+Ponneri\s+branch\b/i,
  /\b(?:operates?|has|visit|call)\s+(?:a\s+|our\s+)?Ponneri\s+(?:branch|office)\b/i,
  /\bPonneri\s+(?:branch|office)\s+(?:dispatches|is|at|near|on|offers)\b/i,
]);

// ── /tariff 2026 patch guards (owner-confirmed 2026-09-26) ─────────────────
requires('36. One canonical Crysta + Hycross tariff (premiumVehicleTariff2026.ts)', 'src/data/premiumVehicleTariff2026.ts', [
  /CRYSTA_TARIFF_2026[\s\S]*?airportTransfer:\s*2500[\s\S]*?"4hr-40km", hours: 4, km: 40, price: 2500[\s\S]*?"10hr-100km", hours: 10, km: 100, price: 4300[\s\S]*?"15hr-150km", hours: 15, km: 150, price: 6300[\s\S]*?"20hr-200km", hours: 20, km: 200, price: 8300[\s\S]*?perKm: 21, minKmPerDay: 250, driverBataPerDay: 600/,
  /HYCROSS_TARIFF_2026[\s\S]*?airportTransfer:\s*3000[\s\S]*?price: 3000[\s\S]*?"8hr-80km", hours: 8, km: 80, price: 5000[\s\S]*?price: 6000[\s\S]*?"15hr-150km", hours: 15, km: 150, price: 8500[\s\S]*?perKm: 27, minKmPerDay: 300, driverBataPerDay: 800/,
  /roofCarrier: 500, hillRoad: 500, interstatePermit: 1200, nightAllowance: 600/,
]);
requires('37. Fare engine derives Crysta from the canonical tariff (no literal Crysta rates)', 'src/lib/pricing.ts', [
  /crysta: \{ perKm: CRYSTA_TARIFF_2026\.outstation\.perKm[^\n]*minBillableKm: CRYSTA_TARIFF_2026\.outstation\.minKmPerDay/,
  /crysta: \{ perKm: CRYSTA_TARIFF_2026\.outstation\.perKm[^\n]*minKmPerDay: CRYSTA_TARIFF_2026\.outstation\.minKmPerDay/,
  /\{ maxKm: 10, price: CRYSTA_TARIFF_2026\.airportTransfer \}[\s\S]{0,400}\{ maxKm: 120, price: 6300 \}/,
  /premiumPackageFor\(CRYSTA_TARIFF_2026, key\)/,
]);
banned('38. No stale Crysta / Hycross prices remain', [
  /Crysta[^\n₹]{0,40}₹(27|23|25|18|20|22|24)\/km/i,
  /₹(18|20|22|23|24|25)\/km[^\n₹]{0,20}\((Innova )?Crysta/i,
  /Hycross[^\n₹]{0,40}₹(?!27\/km)\d+\/km/i,
  /Crysta[^\n]{0,40}\((4 hr\/40 km|8 hr\/80 km)\)[^\n]{0,20}₹(3,500|6,500)/i,
  /Crysta[^\n]{0,20}(half-day|full-day) local ₹(3,500|6,500)/i,
  /Innova (Crysta )?₹2,400/,
]);
{
  const hits = [];
  for (const f of SCAN) {
    if (f === SELF) continue;
    read(f).split('\n').forEach((line, i) => {
      if (/government[- ]approved|govt\.?[- ]approved|government[- ]tariff/i.test(line) && !/\bnot\b|\bnever\b|\bno\b|\/government|banned|\bclaim/i.test(line)) hits.push(`${f}:${i + 1} ${line.trim().slice(0, 140)}`);
    });
  }
  if (hits.length) failures.push('39. No government-approved tariff claim\n    ' + hits.join('\n    '));
  else notes.push('OK  39. No government-approved tariff claim');
}
{
  const bad = ['src/lib/pinnedFare.ts', 'src/data/canonicalFacts.ts'].filter((f) => /premiumVehicleTariff2026|PREMIUM_|interstatePermit|roofCarrier/.test(read(f)));
  const cf = read('src/data/canonicalFacts.ts');
  const pins = [/crysta: \{ fare: 9050/, /crysta: \{ fare: 9520/, /crysta: \{ fare: 5500/];
  const pinMiss = pins.filter((re) => !re.test(cf)).map(String);
  if (bad.length || pinMiss.length) failures.push(`40. Package extras isolated from ALL-INCLUSIVE pins / pinned Crysta fares intact\n    ${bad.join(', ')} ${pinMiss.join(', ')}`);
  else notes.push('OK  40. Package extras isolated from ALL-INCLUSIVE pins; pinned Crysta fares intact');
}
requires('41a. /tariff React hero renders the shared TARIFF_HERO copy', 'src/pages/Tariff.tsx', [
  /<h1[^>]*>\{TARIFF_HERO\.h1\}<\/h1>/,
  /<p className=\{TARIFF_HERO_INTRO_CLASS\}>\{TARIFF_HERO\.intro\}<\/p>/,
]);
requires('41b. /tariff hero class has no layout-changing extras', 'src/data/tariffHero.ts', [
  /TARIFF_HERO_INTRO_CLASS = "text-lg text-muted-foreground mb-6";/,
]);
requires('41c. Prerender /tariff uses the same hero copy + matching typography + route modulepreload', 'scripts/vite-plugin-prerender.mjs', [
  /ssrLoadModule\('\/src\/data\/tariffHero\.ts'\)/,
  /intro: T\.intro, heroStyle: 'tariff'/,
  /font-size:1\.125rem;line-height:1\.75rem;color:#6b7280/,
  /ROUTE_PRELOAD_MODULES = \{\s*'\/tariff':/,
  /rel="modulepreload"/,
]);
requires('41d. /sri-city React hero consumes the shared hero definition', 'src/pages/SriCity.tsx', [
  /data\/sriCityHero/,
  /\{SRI_CITY_HERO\.introBefore\}/,
  /className="text-center text-lg text-muted-foreground max-w-3xl mx-auto"/,
]);
requires('41e. Prerender /sri-city + spokes use shared hero copy, text-lg geometry and modulepreload', 'scripts/vite-plugin-prerender.mjs', [
  /ssrLoadModule\('\/src\/data\/sriCityHero\.ts'\)/,
  /intro: sh\.SRI_CITY_HERO_INTRO, heroStyle: 'sriCity'/,
  /ssrLoadModule\('\/src\/data\/sriCityHubPages\.ts'\)/,
  /max-width:48rem;margin:0 auto 1\.5rem;text-align:justify/,
  /: `\$\{TEXT_LG\};margin:0 0 1\.5rem`/,
  ...['/sri-city', '/chennai-airport-to-sri-city', '/sri-city-airport-transfer', '/chennai-to-sricity-taxi', '/sullurupeta', '/chennai/thiruvanmiyur']
    .map((r) => new RegExp(`'${r.replace(/[/]/g, '\\/')}':\\s*\\/`)),
]);
requires('45a. /sullurupeta React + prerender share hero intro and geometry', 'src/pages/Sullurupeta.tsx', [
  /data\/sullurupetaHero/,
  /\{SULLURUPETA_HERO\.introBefore\}/,
]);
requires('45b. /travel-guide React consumes shared hero intro', 'src/pages/TravelGuide.tsx', [
  /data\/travelGuideHero/,
  /\{TRAVEL_GUIDE_HERO_INTRO\}/,
]);
requires('45c. Prerender injects Sullurupeta/Travel Guide intros with matching hero styles', 'scripts/vite-plugin-prerender.mjs', [
  /ssrLoadModule\('\/src\/data\/sullurupetaHero\.ts'\)/,
  /intro: suh\.SULLURUPETA_HERO_INTRO, heroStyle: 'sullurupeta'/,
  /ssrLoadModule\('\/src\/data\/travelGuideHero\.ts'\)/,
  /intro: tgh\.TRAVEL_GUIDE_HERO_INTRO, heroStyle: 'travelGuide'/,
  /'\/travel-guide':\s*\//,
]);
{
  const html = read('index.html');
  const ok = /addEventListener\('load',function\(\)\{\s*setTimeout\(function\(\)\{[\s\S]{0,200}requestIdleCallback\(load/.test(html)
    && !/requestIdleCallback\(load,\{timeout:6000\}\)/.test(html);
  if (ok) notes.push('OK  42. GTM/GA deferred past the hydration window');
  else failures.push('42. GTM/GA must not start at the load event (hydration window)');
}

// 43. Top-20 commercial price consistency (file-specific assertions) -------
function fileBanned(label, file, patterns) {
  if (!exists(file)) return failures.push(`${label} — missing file ${file}`);
  const src = read(file);
  const hits = patterns.filter((re) => re.test(src)).map(String);
  if (hits.length) failures.push(`${label} — ${file} still contains ${hits.join(', ')}`);
  else notes.push(`OK  ${label}`);
}

fileBanned('43a. Homepage schema has no stale ₹13 per-km or ₹600/₹700 airport price', 'src/pages/Index.tsx', [
  /"price": "13"/,
  /"price": "600"/,
  /#service-oneway"[\s\S]{0,600}?"price": "14"/,
]);
requires('43b. Homepage schema carries canonical ₹15 / ₹14 per-km and ₹800 airport', 'src/pages/Index.tsx', [
  /#service-oneway"[\s\S]{0,600}?"price": "15"/,
  /#service-roundtrip"[\s\S]{0,600}?"price": "14"/,
  /#service-airport"[\s\S]{0,400}?"price": "800"/,
]);
fileBanned('43c. index.html OfferCatalog has no ₹700 airport or ₹26/₹23 tempo price', 'index.html', [
  /"Chennai Airport Transfers"\}[,\s\S]{0,80}"price": "700"/,
  /"Tempo Traveller Hire"\}[,\s\S]{0,200}"price": "(26|24|23)"/,
]);
requires('43d. index.html carries ₹800 airport and ₹25/km tempo schema', 'index.html', [
  /"Chennai Airport Transfers"\}[,\s\S]{0,80}"price": "800"/,
  /"Tempo Traveller Hire"\}[,\s\S]{0,200}"price": "25"/,
]);
fileBanned('43e. /outstation-taxi-chennai metadata drops Bangalore ₹4,900 / Madurai ₹6,900', 'src/pages/OutstationTaxiChennai.tsx', [
  /Bangalore ₹4,900/,
  /Madurai ₹6,900/,
]);
requires('43f. /outstation-taxi-chennai metadata uses published ranges', 'src/pages/OutstationTaxiChennai.tsx', [
  /Bangalore ₹6,500[^,]*?[,.]/,
  /Madurai from ₹8,500\+/,
]);
fileBanned('43g. /one-way-cab-chennai metadata drops Bangalore ₹4,900', 'src/pages/OneWayCabChennai.tsx', [
  /Bangalore ₹4,900/,
]);
requires('43h. /one-way-cab-chennai metadata keeps canonical fares', 'src/pages/OneWayCabChennai.tsx', [
  /Bangalore ₹6,500[^,]*?[,.]/,
  /Pondicherry ₹3,200 all-inclusive/,
  /Tirupati ₹3,500/,
]);
fileBanned('43i. /airport-transfers table has no Tirumala ₹4,300 or Pondicherry ₹3,000', 'src/pages/AirportTransfers.tsx', [
  /to: "Tirumala"[^\n]*₹4,300/,
  /to: "Pondicherry"[^\n]*₹3,000/,
]);
requires('43j. /airport-transfers table matches canonical pins', 'src/pages/AirportTransfers.tsx', [
  /to: "Tirumala"[^\n]*₹4,200/,
  /to: "Pondicherry"[^\n]*₹3,200/,
]);
fileBanned('43k. /chennai-airport-drop-taxi schema has no ghost ₹599', 'src/pages/ChennaiAirportDropTaxi.tsx', [
  /price: "599"/,
  /Starting fare from central Chennai to MAA/,
]);
requires('43l. /chennai-airport-drop-taxi schema uses the canonical ₹800 sedan airport minimum', 'src/pages/ChennaiAirportDropTaxi.tsx', [
  /price: "800"/,
  /Sedan airport minimum fare \(up to 15 km\)/,
]);
fileBanned('43l-2. /chennai-airport-drop-taxi publishes no sub-₹800 legacy zone fare', 'src/pages/ChennaiAirportDropTaxi.tsx', [
  /₹699/, /₹799/, /price: "699"/,
]);
fileBanned('43m. /sri-city metadata has no ₹14/km claim and no MAA sedan ₹3,200', 'src/pages/SriCity.tsx', [
  /₹14\/km/,
  /Sedan ₹3,200 \/ SUV ₹4,500/,
]);
// The approved /sri-city title/description carry no per-km rate; any rate the
// page still states must be the canonical one.
requires('43n. /sri-city rate copy + MAA card use canonical rates', 'src/pages/SriCity.tsx', [
  /Sri City Taxi ₹15\/km/,
  /Sedan ₹3,000 \/ SUV ₹4,500 all-inclusive/,
]);
fileBanned('43n-b. /sri-city has no non-canonical sedan/SUV per-km rate', 'src/pages/SriCity.tsx', [
  /Sedan ₹(?!15\/km)\d+\/km/,
  /SUV ₹(?!22\/km)\d+\/km/,
]);
fileBanned('43o. /tempo-traveller-chennai has no ₹22/km round-trip claim', 'src/pages/TempoTravellerChennai.tsx', [
  /round trips at ₹22\/km/,
]);
requires('43p. /tempo-traveller-chennai round trip is ₹25/km', 'src/pages/TempoTravellerChennai.tsx', [
  /round trips at ₹25\/km/,
]);

// 44. Chennai terminal ↔ Sri City fixed all-inclusive fares ---------------
{
  const c = read('src/data/canonicalFacts.ts');
  const obj = (name) => {
    const i = c.indexOf(name);
    if (i < 0) return '';
    const open = c.indexOf('{', c.indexOf('=', i));
    let d = 0;
    for (let k = open; k < c.length; k++) {
      if (c[k] === '{') d++;
      else if (c[k] === '}' && --d === 0) return c.slice(open, k + 1);
    }
    return '';
  };
  const setBody = (name) => (c.match(new RegExp(name + '\\s*=\\s*new Set\\(\\[([\\s\\S]*?)\\]\\)')) || [])[1] || '';
  const pins = obj('export const PUBLISHED_PINS');
  const expect = {
    MAS_SRI_CITY: [3000, 4500, 5500, 10500],
    CBMT_SRI_CITY: [3000, 4500, 5500, 10500],
    KILAMBAKKAM_SRI_CITY: [3500, 5500, 6000, 11500],
  };
  const bad = [];
  for (const [id, f] of Object.entries(expect)) {
    const m = pins.match(new RegExp(id + ':\\s*\\{([\\s\\S]*?)\\n  \\}'));
    const b = m ? m[1] : '';
    ['sedan', 'suv', 'crysta', 'tempo'].forEach((v, n) => {
      if (!new RegExp(v + ':\\s*\\{\\s*fare:\\s*' + f[n] + '\\b').test(b)) bad.push(`${id}.${v}≠${f[n]}`);
    });
  }
  bad.length ? failures.push('44a. terminal pins wrong: ' + bad.join(', ')) : notes.push('OK  44a. terminal ↔ Sri City pins match owner matrix');
  const ai = setBody('ALL_INCLUSIVE_ROUTES');
  const missAI = Object.keys(expect).filter((id) => !ai.includes(`"${id}"`));
  missAI.length ? failures.push('44b. not ALL_INCLUSIVE: ' + missAI.join(', ')) : notes.push('OK  44b. all three terminal routes are ALL_INCLUSIVE');
  const dist = obj('export const PUBLISHED_DISTANCES');
  const leaked = Object.keys(expect).filter((id) => new RegExp('\\b' + id + '\\b').test(dist));
  leaked.length ? failures.push('44c. unverified distance published for ' + leaked.join(', ')) : notes.push('OK  44c. PUBLISHED_DISTANCES has no terminal ↔ Sri City entry');
  const pf = read('src/lib/pinnedFare.ts');
  const gm = pins.match(/CHENNAI_SRI_CITY:\s*\{([\s\S]*?)\n  \}/);
  const gOk = /routeId:\s*"CHENNAI_SRI_CITY"/.test(pf) && gm && [3000, 4500, 5500, 10500].every((f, n) => new RegExp(['sedan','suv','crysta','tempo'][n] + ':\\s*\\{\\s*fare:\\s*' + f + '\\b').test(gm[1])) && ai.includes('"CHENNAI_SRI_CITY"');
  gOk ? notes.push('OK  44d. generic Chennai ↔ Sri City pinned ₹3,000/₹4,500/₹5,500/₹10,500 all-inclusive') : failures.push('44d. generic Chennai ↔ Sri City pin missing or wrong');
  const inc = read('src/data/inclusionCopy.ts');
  const missInc = Object.keys(expect).filter((id) => !inc.includes(`// ${id}`));
  const cbmtOk = /\\bcmbt\\b/.test(pf) && /\\bcmbt\\b/.test(inc) && !/c\[bm\]t/.test(pf + inc);
  (missInc.length || !cbmtOk) ? failures.push('44e. inclusionCopy/CBMT matcher mismatch ' + missInc.join(', ')) : notes.push('OK  44e. inclusionCopy mirrors terminal routes; CBMT matcher correct');
}


// ── Check 46: static-page LCP parity (/contact, /service-network, /resources, /luxury-car-rental-chennai)
requires('46a. Prerender reads shared hero copy for 4 static pages', 'scripts/vite-plugin-prerender.mjs', [
  /ssrLoadModule\('\/src\/data\/staticPageHeroes\.ts'\)/,
  /ssrLoadModule\('\/src\/data\/serviceNetworkContent\.ts'\)/,
  /heroStyle: 'contact'/, /heroStyle: 'resources'/, /heroStyle: 'luxury'/, /heroStyle: 'serviceNetwork'/,
  /font-size:2\.25rem;line-height:2\.6rem/,
]);
requires('46b. /contact React H1 from shared source', 'src/pages/Contact.tsx', [/\{CONTACT_HERO\.h1\}/]);
requires('46c. /resources React hero from shared source', 'src/pages/Resources.tsx', [/\{RESOURCES_HERO\.introBefore\}/, /\{RESOURCES_HERO\.introAfter\}/]);
requires('46d. /luxury React hero from shared source', 'src/pages/LuxuryCarRental.tsx', [/\{LUXURY_HERO\.intro\}/]);
requires('46e. /service-network React hero from shared source', 'src/pages/ServiceNetwork.tsx', [/\{sn\.hero\.lede\}/]);

// ── Check 47: generic STATIC_PAGE_META fallback policy ─────────────────────
// Every STATIC_PAGE_META route without an inline intro/heroStyle must either
// get a shared hero at build time (STATIC_PAGE_META['/x'] = {...heroStyle})
// or be listed below as intentionally different / pending trace. A new route
// that silently uses the description-only fallback fails the audit.
{
  const plugin = read('scripts/vite-plugin-prerender.mjs');
  const fallbackRoutes = [...plugin.matchAll(/^\s*'(\/[^']*)': \{ title:[^\n]*$/gm)]
    .filter((m) => !/intro:|heroStyle:/.test(m[0])).map((m) => m[1]);
  const sharedOverrides = new Set([...plugin.matchAll(/STATIC_PAGE_META\['(\/[^']*)'\] = \{[^\n]*heroStyle:/g)].map((m) => m[1]));
  // Traced SAFE or not yet traced — each needs individual investigation before conversion.
  const PENDING_OR_INTENTIONAL = new Set([
    '/round-trip-taxi-chennai', // traced 2026-09-29: no hydration swap (React intro smaller)
    '/chennai-airport-drop-taxi', '/sri-city-corporate-cab', '/chennai-to-pondicherry-tour-package',
    '/about/official-profiles', '/blog/chennai-to-sri-city-cab-guide-krea-university',
    '/privacy-policy', '/terms-conditions', '/refund-policy', '/cancellation-policy', '/delivery-policy', '/data-deletion',
    '/outstation-taxi-chennai', '/one-way-cab-chennai', '/tempo-traveller-chennai',
    '/night-taxi-chennai', '/wedding-car-hire-chennai', '/faq', '/tamil-nadu', '/about', '/blog', '/hotel-comparison', '/trip-planner',
  ]);
  const unregistered = fallbackRoutes.filter((r) => !sharedOverrides.has(r) && !PENDING_OR_INTENTIONAL.has(r));
  if (unregistered.length) failures.push(`47a. Generic fallback routes without shared hero or explicit registration: ${unregistered.join(', ')}`);
  else notes.push(`OK  47a. Generic fallback policy (${fallbackRoutes.length} fallback routes; ${fallbackRoutes.filter((r) => sharedOverrides.has(r)).length} shared, ${fallbackRoutes.filter((r) => PENDING_OR_INTENTIONAL.has(r)).length} pending/intentional)`);
  const converted = ['/services', '/routes', '/locations', '/cab-booking-chennai', '/corporate-cab-chennai'];
  const missing = converted.filter((r) => !sharedOverrides.has(r));
  if (missing.length) failures.push(`47b. Converted routes lost their shared hero: ${missing.join(', ')}`);
  else notes.push('OK  47b. /services, /routes, /locations, /cab-booking-chennai prerender from staticPageHeroes');
}
requires('47c. /services React LCP paragraph from shared source', 'src/components/Services.tsx', [/\{SERVICES_SECTION_INTRO\}/]);
requires('47d. /routes React intro from shared source', 'src/pages/Routes.tsx', [/ROUTES_INTRO_SEGMENTS\.map/]);
requires('47e. /locations React intro from shared source', 'src/pages/Locations.tsx', [/\{LOCATIONS_HERO_INTRO\}/]);
requires('47f. /cab-booking-chennai React intro from shared source', 'src/pages/BookReliableCab.tsx', [/\{CAB_BOOKING_HERO_INTRO\}/]);
requires('47g. /corporate-cab-chennai React intro from shared source', 'src/pages/CorporateCabChennai.tsx', [/\{CORPORATE_CAB_HERO_INTRO\}/]);
// 47h. The prerender wrapper is a flex item of #root: without a definite width a
// wide static table stretches it past the phone screen and shrinks the first paint.
requires('47h. Prerender wrapper cannot be stretched by wide tables; /tariff hero style present', 'scripts/vite-plugin-prerender.mjs', [
  /<div style="width:100%;box-sizing:border-box;max-width:1280px;margin:0 auto;padding:1\.5rem 1rem/,
  /const introStyle = isTariffHero/,
  /heroStyle: 'corporateHero'/,
]);


// 48b–48d. Pricing truth: no ₹399 night fare, no night surcharge/surge multipliers,
// Sedan airport transfers within 15 km never below the ₹800 floor.
{
  const PRICE_FILES = ['src/pages/NightTaxiChennai.tsx', 'scripts/vite-plugin-prerender.mjs', 'src/pages/Contact.tsx',
    'src/pages/ReliableCabBookingServiceAlias.tsx', 'src/data/chennaiLocalities.ts', 'src/config/seoConfig.ts', 'index.html'];
  const bad = [];
  for (const f of PRICE_FILES) {
    const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    if (/₹\s?399\b|price:\s*"399"/.test(t)) bad.push(`${f}: ₹399 night fare`);
    if (/(?<!no |zero |without )night (surcharge|charge) (applies|of|extra)|\b[23](x|×) (surge|fare)|surge (pricing )?applies at City Cabs/i.test(t)) bad.push(`${f}: night/surge multiplier claim`);
  }
  const loc = fs.readFileSync(path.join(ROOT, 'src/data/chennaiLocalities.ts'), 'utf8');
  for (const m of loc.matchAll(/destination: "Chennai Airport", distance: "(\d+) km", fare: "₹([\d,]+)/g)) {
    if (+m[1] <= 15 && +m[2].replace(/,/g, '') < 800) bad.push(`chennaiLocalities: ${m[1]} km airport ₹${m[2]} < ₹800`);
  }
  const c = fs.readFileSync(path.join(ROOT, 'src/pages/Contact.tsx'), 'utf8');
  if (/"lowPrice":\s*"[3-7]\d{2}"/.test(c) || /airport fares from ₹[3-7]\d{2}\b/.test(c)) bad.push('Contact.tsx: sub-₹800 airport floor');
  if (bad.length) failures.push('48b. Pricing truth: ' + bad.join('; '));
  else notes.push('OK  48b. No ₹399 night fare, no surcharge/surge multiplier, Sedan ≤15 km airport ≥ ₹800');
}

// ── Report ────────────────────────────────────────────────────────────────
console.log('\nP0/P1 TRUTH-SYNC REGRESSION GUARD\n' + '='.repeat(60));
notes.forEach((n) => console.log('  ' + n));
if (failures.length) {
  console.error('\nFAILURES (' + failures.length + ')\n' + '-'.repeat(60));
  failures.forEach((f) => console.error('  ✗ ' + f));
  console.error('');
  process.exit(1);
}
console.log('\nAll truth-sync checks passed.\n');
