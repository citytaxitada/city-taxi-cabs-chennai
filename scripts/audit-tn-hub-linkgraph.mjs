#!/usr/bin/env node
/** Count distinct built source pages containing visible contextual district links.
 * Never count source-code strings, repeated anchors, scripts, noscript or footer links.
 * Run after build: node scripts/audit-tn-hub-linkgraph.mjs [--output=path]
 */
import { readFileSync, existsSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const hubs = ['coimbatore','madurai','tiruchirappalli','salem','vellore','tirunelveli','erode','tirupur','thanjavur','kanchipuram','thiruvallur','cuddalore','dindigul','kanniyakumari','krishnagiri'];
const sourcePaths = ['/service-network', ...hubs.map(slug => `/tamil-nadu/${slug}`)];
const inbound = new Map(hubs.map(slug => [slug, new Set()]));
const errors = [];
for (const source of sourcePaths) {
  const file = resolve('dist', `${source.slice(1)}.html`);
  if (!existsSync(file)) { errors.push(`Missing built source: ${source}`); continue; }
  const html = readFileSync(file, 'utf8').replace(/<(script|noscript|footer)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
  // Only this shared visible contextual block, not the global sitemap directory.
  const navs = [...html.matchAll(/<nav\b[^>]*aria-label="Regional district hubs"[^>]*>([\s\S]*?)<\/nav>/g)];
  for (const [, nav] of navs) {
    for (const [, target] of nav.matchAll(/href="\/tamil-nadu\/([^"?#/]+)"/g)) {
      if (!inbound.has(target)) errors.push(`Noncanonical district link: ${target}`);
      else if (source !== `/tamil-nadu/${target}`) inbound.get(target).add(source);
    }
  }
}
const results = hubs.map(slug => ({ slug, inbound_link_count: inbound.get(slug).size, source_pages: [...inbound.get(slug)], status: inbound.get(slug).size >= 5 ? 'ok' : 'weak' }));
const summary = { threshold: 5, total_hubs: hubs.length, ok_count: results.filter(r => r.status === 'ok').length, weak_count: results.filter(r => r.status === 'weak').length, errors, hubs: results };
const output = process.argv.find(arg => arg.startsWith('--output='))?.slice(9);
if (output) writeFileSync(output, JSON.stringify(summary, null, 2));
console.log('DISTINCT RENDERED CONTEXTUAL SOURCE PAGES (not source mentions)');
for (const row of results) console.log(`${row.status.toUpperCase()} ${row.slug}: ${row.inbound_link_count}`);
for (const error of errors) console.error(error);
console.log(`${summary.ok_count}/${hubs.length} hubs meet the five-page threshold; ${summary.weak_count} weak.`);
if (errors.length || summary.weak_count) process.exitCode = 1;
