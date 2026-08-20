#!/usr/bin/env node
/**
 * Public AI Visibility / Citation Re-Benchmark v2.0 — MEASUREMENT ONLY.
 *
 * Re-runs the exact v1 prompt set against Gemini with Google Search grounding
 * (public web only). The City Cabs MCP is never connected, declared or invoked.
 * Writes raw observations to audits/ai-visibility-v2/raw-v2.json.
 *
 * No production file is read for injection into prompts; no site: operators;
 * no City Cabs name/URL/fact hints are ever sent.
 */
import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = 'audits/ai-visibility-v2';
const RAW = path.join(OUT_DIR, 'raw-v2.json');
const KEY = process.env.GEMINI_API_KEY;
if (!KEY) throw new Error('GEMINI_API_KEY missing');

// --- prompt inventory (v1, unchanged) ---------------------------------------
function parseCsv(text) {
  const rows = [];
  let row = [], field = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') q = false;
      else field += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else if (c !== '\r') field += c;
  }
  if (field.length || row.length) { row.push(field); rows.push(row); }
  return rows.filter(r => r.length > 1);
}

const auditRows = parseCsv(fs.readFileSync('audits/fact-register-v1.0/13-airport-ai-retrieval-audit.csv', 'utf8'));
const header = auditRows[0];
const idIdx = header.indexOf('Core Prompt ID');
const pIdx = header.indexOf('Prompt');
const cIdx = header.indexOf('Intent Cluster');
const PROMPTS = auditRows.slice(1).map(r => ({ id: r[idIdx], prompt: r[pIdx], cluster: r[cIdx] }));

const MODELS = ['gemini-2.5-flash', 'gemini-2.5-flash-lite'];
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function ask(prompt) {
  let lastErr = null;
  for (const model of MODELS) {
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${KEY}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ role: 'user', parts: [{ text: prompt }] }],
              tools: [{ google_search: {} }],
            }),
          },
        );
        if (res.status === 429 || res.status >= 500) {
          lastErr = `${res.status} ${(await res.text()).slice(0, 200)}`;
          await sleep(8000 * (attempt + 1));
          continue;
        }
        if (!res.ok) { lastErr = `${res.status} ${(await res.text()).slice(0, 300)}`; break; }
        const j = await res.json();
        const cand = j.candidates?.[0];
        const text = (cand?.content?.parts || []).map(p => p.text || '').join('');
        const gm = cand?.groundingMetadata || {};
        const chunks = (gm.groundingChunks || []).map(c => ({
          uri: c.web?.uri || '',
          domain: c.web?.domain || '',
          title: c.web?.title || '',
        }));
        return { model, text, chunks, queries: gm.webSearchQueries || [] };
      } catch (e) {
        lastErr = String(e);
        await sleep(4000);
      }
    }
  }
  return { error: lastErr || 'unknown' };
}

const results = [];
for (const p of PROMPTS) {
  const t = new Date().toISOString();
  const r = await ask(p.prompt);
  results.push({ ...p, timestampUTC: t, ...r });
  console.log(`${p.id} ${r.error ? 'ERROR ' + r.error : `${r.model} chunks=${r.chunks.length}`}`);
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(RAW, JSON.stringify(results, null, 2));
  await sleep(3000);
}
console.log('done', results.length);
