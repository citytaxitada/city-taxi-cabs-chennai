#!/usr/bin/env node
/**
 * Homepage Product-Trust audit — governance for the Phase-6 additions.
 *
 * Enforces:
 *  - Hero value pills present in expected priority order.
 *  - Trust bar rating labels match SITE_RATING literally.
 *  - Entity card rows reference businessFacts fields (not hardcoded strings).
 *  - Booking flow has 6 steps including "Trip Support".
 *  - Pre-booking FAQ groups (Booking / Airport / Pricing / Payments) present.
 *  - No "Foxconn" regression on the homepage or its components.
 *
 * Emits: audits/homepage-product-trust.csv
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

mkdirSync("audits", { recursive: true });

const rows = [];
const fail = [];
const check = (id, ok, note) => { rows.push({ id, status: ok ? "ok" : "fail", note }); if (!ok) fail.push(id); };

const read = (p) => { try { return readFileSync(p, "utf8"); } catch { return ""; } };

const hero        = read("src/components/home/HeroValueStrip.tsx");
const trust       = read("src/components/home/ProductTrustBar.tsx");
const promise     = read("src/components/home/ServicePromiseBlock.tsx");
const flow        = read("src/components/home/BookingFlowStrip.tsx");
// Homepage FAQ content lives in src/data/homepageFaqFacts.ts; FAQ.tsx renders it.
const faq         = read("src/components/FAQ.tsx") + read("src/data/homepageFaqFacts.ts");
const heroCmp     = read("src/components/Hero.tsx");
const index       = read("src/pages/Index.tsx");
const rating      = read("src/config/ratingConfig.ts");
const biz         = read("src/data/businessFacts.ts");

// 1. Hero pills order
const pillOrder = ["Fixed Fare", "Verified Drivers", "WhatsApp Confirmation", "Flight Monitoring", "24×7 Dispatch", "Instant Booking"];
const idxs = pillOrder.map((p) => hero.indexOf(`"${p}"`));
check("hero.pills.order", idxs.every((n, i) => n > 0 && (i === 0 || n > idxs[i - 1])), "priority-ordered pills required");

// 2. Trust bar wired to GOOGLE_RATING (Google Business Profile, display only)
check("trust.rating.import", trust.includes('from "@/config/ratingConfig"') && trust.includes("GOOGLE_RATING"), "must derive rating from GOOGLE_RATING");
const rv = rating.match(/ratingValue:\s*"([^"]+)"/)?.[1];
const rc = rating.match(/reviewCount:\s*(\d+)/)?.[1];
check("trust.rating.values", !!rv && !!rc, `GOOGLE_RATING resolves to ${rv} / ${rc}`);

// 2b. Global regression guard — no stale "2,450 reviews" style Google-review claim.
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
const scanRoots = ["src", "public", "scripts", "index.html"];
const stale = [];
const staleRe = /2,?450\+?\s*(\+)?\s*(google\s+)?(verified\s+)?(customer\s+)?(reviews|customers)|2,?450\s*reviews/i;
const walk = (p) => {
  if (statSync(p).isDirectory()) { for (const e of readdirSync(p)) walk(join(p, e)); return; }
  if (!/\.(ts|tsx|js|mjs|html|txt|md|json)$/.test(p)) return;
  if (p.includes("tailwind.config.lov.json") || p.includes("audit-homepage-product-trust")) return;
  const src = read(p);
  src.split("\n").forEach((l, i) => { if (staleRe.test(l)) stale.push(`${p}:${i + 1}`); });
};
scanRoots.forEach((r) => { try { walk(r); } catch { /* missing path */ } });
check("rating.no.stale.claim", stale.length === 0, stale.length ? `stale review claims: ${stale.join(", ")}` : "no stale 2,450-review claims");

// 3. Entity card rows
["Established", "Headquarters", "Coverage", "Airports Served", "Booking Availability", "Payment Methods", "Cancellation"]
  .forEach((row) => check(`entity.row.${row}`, promise.includes(`"${row}"`), `entity card row "${row}" required`));
check("entity.import.businessFacts", promise.includes('from "@/data/businessFacts"'), "must source from businessFacts");

// 4. Booking flow — 6 steps incl. Trip Support
["Booking", "Confirmation", "Driver Assigned", "Driver Details Shared", "Trip Support", "Invoice Delivered"]
  .forEach((s) => check(`flow.step.${s}`, flow.includes(`"${s}"`), `booking flow step "${s}" required`));

// 5. Grouped pre-booking FAQs
["Booking", "Airport", "Pricing", "Payments & Invoice"].forEach((g) =>
  check(`faq.group.${g}`, faq.includes(`category: "${g}"`), `pre-booking FAQ group "${g}" required`));
check("faq.jsonld.includes.prebooking", faq.includes("HOMEPAGE_FAQ_FLAT"), "pre-booking FAQs must flow into JSON-LD");

// 6. Hero intent summary + strip mount
check("hero.intent.summary", heroCmp.includes("airport transfers, one-way outstation taxis"), "intent-summary sentence required in Hero.tsx");
check("hero.strip.mounted", heroCmp.includes("<HeroValueStrip"), "HeroValueStrip must be mounted");

// 7. Index.tsx wiring
["ProductTrustBar", "ServicePromiseBlock", "BookingFlowStrip"].forEach((c) =>
  check(`index.mount.${c}`, index.includes(`<${c} `) || index.includes(`<${c}/>`) || index.includes(`<${c}>`) || index.includes(`<${c}\n`), `Index.tsx must mount <${c} />`));

// 8. No Foxconn regression on homepage surface
[hero, trust, promise, flow, faq, heroCmp, index].forEach((src, i) => {
  const names = ["HeroValueStrip", "ProductTrustBar", "ServicePromiseBlock", "BookingFlowStrip", "FAQ", "Hero", "Index"];
  check(`foxconn.regression.${names[i]}`, !src.toLowerCase().includes("foxconn"), "no Foxconn on homepage surface");
});

// 9. H1 protected (byte-exact string)
check("hero.h1.protected", heroCmp.includes("Cabs in Chennai — Outstation &amp; Airport Drop Taxi Service"), "LCP H1 string must remain byte-identical");

// Emit CSV
const csv = ["id,status,note", ...rows.map((r) => `${r.id},${r.status},"${r.note.replace(/"/g, '""')}"`)].join("\n");
writeFileSync("audits/homepage-product-trust.csv", csv);

console.log(`Homepage product-trust audit: ${rows.length - fail.length}/${rows.length} passed`);
if (fail.length) {
  console.log("Failed:", fail.join(", "));
  process.exit(1);
}
