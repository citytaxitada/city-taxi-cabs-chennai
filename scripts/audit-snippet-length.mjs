#!/usr/bin/env node
/**
 * Snippet Length Audit — Phase 1 SEO/AEO v3 (Section A).
 *
 * Enforces budgets on the AI Citation Stack blocks so snippets stay within
 * answer-engine-friendly lengths:
 *   - Summary: 60-80 words
 *   - Quick Facts: < 120 words
 *   - Travel Checklist: < 12 bullets
 *   - Key Takeaways: 3-5 bullets
 *
 * Parses prerendered HTML for the data-aistack markers (or known section
 * headings) and reports out-of-range pages.
 *
 * Output: audits/snippet-length.csv
 */
import { readFileSync, readdirSync, statSync, mkdirSync, existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIST = "dist";
const OUT = "audits/snippet-length.csv";

const BUDGETS = {
  summary: { kind: "words", min: 60, max: 80 },
  quickFacts: { kind: "words", min: 1, max: 120 },
  checklist: { kind: "bullets", min: 1, max: 11 },
  keyTakeaways: { kind: "bullets", min: 3, max: 5 },
};

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    const s = statSync(p);
    if (s.isDirectory()) walk(p, out);
    else if (e === "index.html") out.push(p);
  }
  return out;
}

function countWords(s) {
  return s.trim().split(/\s+/).filter(Boolean).length;
}

function findSection(html, headingRegex) {
  // Capture the contents of the <section> following a matching heading.
  const m = html.match(new RegExp(`<h2[^>]*>[^<]*${headingRegex}[^<]*</h2>([\\s\\S]*?)</section>`, "i"));
  return m ? m[1] : "";
}

function checkPage(html) {
  const findings = [];
  const summarySec = findSection(html, "Summary");
  if (summarySec) {
    const text = summarySec.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    const wc = countWords(text);
    if (wc < BUDGETS.summary.min || wc > BUDGETS.summary.max) {
      findings.push({ block: "summary", actual: wc, budget: `${BUDGETS.summary.min}-${BUDGETS.summary.max} words` });
    }
  }
  const qfSec = findSection(html, "Quick Facts");
  if (qfSec) {
    const text = qfSec.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    const wc = countWords(text);
    if (wc > BUDGETS.quickFacts.max) {
      findings.push({ block: "quickFacts", actual: wc, budget: `<${BUDGETS.quickFacts.max} words` });
    }
  }
  const ktSec = findSection(html, "Key Takeaways");
  if (ktSec) {
    const bullets = (ktSec.match(/<li\b/g) || []).length;
    if (bullets < BUDGETS.keyTakeaways.min || bullets > BUDGETS.keyTakeaways.max) {
      findings.push({ block: "keyTakeaways", actual: bullets, budget: `${BUDGETS.keyTakeaways.min}-${BUDGETS.keyTakeaways.max} bullets` });
    }
  }
  const clSec = findSection(html, "Travel Checklist");
  if (clSec) {
    const bullets = (clSec.match(/<li\b/g) || []).length;
    if (bullets > BUDGETS.checklist.max) {
      findings.push({ block: "checklist", actual: bullets, budget: `<=${BUDGETS.checklist.max} bullets` });
    }
  }
  return findings;
}

function main() {
  const files = walk(DIST);
  if (!files.length) { console.warn(`[snippet-length] no dist/ HTML`); return; }
  mkdirSync("audits", { recursive: true });
  const rows = [["url", "block", "actual", "budget"]];
  let total = 0;
  for (const f of files) {
    const url = "/" + f.replace(/^dist\/?/, "").replace(/index\.html$/, "");
    const html = readFileSync(f, "utf8");
    const findings = checkPage(html);
    if (!findings.length) rows.push([url, "ok", "", ""]);
    else { total += findings.length; for (const f2 of findings) rows.push([url, f2.block, String(f2.actual), f2.budget]); }
  }
  writeFileSync(OUT, rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n"));
  console.log(`[snippet-length] ${files.length} URLs · ${total} out-of-range → ${OUT}`);
}

main();
