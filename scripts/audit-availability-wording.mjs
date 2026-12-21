#!/usr/bin/env node
/** Build-only policy guard. No runtime or page bundle imports. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function availabilityViolations(text) {
  const issues = [];
  text.split('\n').forEach((line, index) => {
    // Titles and customer questions may use the approved 24/7 search hook.
    if (/\b(title|pageTitle|question|name)\s*[:=]|<title>|\?/.test(line) && !/answer:|query:/.test(line)) return;
    if (/24\/7\s+(?:helpline|helpdesk|customer support|human support|emergency support)/i.test(line)) issues.push({ line: index + 1, rule: 'human-support-hours' });
    if (/\bimmediate cab\b|driver is positioned \d+ minutes|(?:receive|confirmation|driver details)[^.\n]{0,60}(?:within|in) [25] minutes/i.test(line)) issues.push({ line: index + 1, rule: 'no-instant-dispatch-promise' });
    if (/(?:call(?: you)?(?: back)?|callback|response time)[^.\n]{0,80}(?:within|in) 5 minutes/i.test(line) && !/(?:05:00|desk hours)/.test(line)) issues.push({ line: index + 1, rule: 'callback-desk-hours' });
    if (/(?:operates|serves|runs|available)\s+24\/7|24\/7 (?:availability|doorstep pickup)/i.test(line) && !/(advance|pre[- ]book|subject to.*confirm)/i.test(line)) issues.push({ line: index + 1, rule: 'advance-booking-required' });
  });
  return issues;
}

export function auditAvailability(root = process.cwd()) {
  const files = [];
  const walk = dir => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!['admin', '__tests__', '__snapshots__', 'integrations', 'test'].includes(entry.name)) walk(full);
      } else if (/\.(tsx?|mjs)$/.test(entry.name)) files.push(full);
    }
  };
  walk(path.join(root, 'src'));
  files.push(...['scripts/vite-plugin-prerender.mjs', 'supabase/functions/whatsapp-webhook/index.ts', 'supabase/functions/generate-location-content/index.ts', 'public/llms.txt'].map(p => path.join(root, p)));
  const failures = files.flatMap(file => availabilityViolations(fs.readFileSync(file, 'utf8')).map(issue => `${path.relative(root, file)}:${issue.line} ${issue.rule}`));
  if (failures.length) throw new Error(`Availability policy violations:\n${failures.join('\n')}`);
  console.log(`Availability wording guard passed (${files.length} source files).`);
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) auditAvailability();
