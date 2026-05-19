## Diagnosis (live probe just run from the sandbox)

| Check | Result |
|---|---|
| DNS `cabschennai.in` A | `185.158.133.1` (correct — Lovable edge) |
| DNS `www.cabschennai.in` A | `185.158.133.1` (correct) |
| `HEAD https://cabschennai.in/` | **HTTP/2 200**, served by `cloudflare`, `cf-ray: …-AMS` |
| `www → root` | `302` to `https://cabschennai.in/` ✓ |
| `http → https` | `301` to HTTPS ✓ |
| HSTS | `max-age=31536000; includeSubDomains` ✓ |
| `__cf_bm` cookie | Set on every response (Cloudflare Bot Management active) |

**Conclusion:** the **origin is healthy**. So both symptoms (PageSpeed "Unable to resolve" and you not being able to load it) are caused at the **Cloudflare edge or on the client**, not by the code I've been editing the last few days.

### Most likely causes, ranked

1. **Cloudflare Bot Management is challenging PageSpeed's Lighthouse fetcher.** When CF returns a 403/JS-challenge instead of HTML, pagespeed.web.dev shows exactly the "Unable to resolve … Try checking the URL for validity" message you screenshotted. This is the #1 cause.
2. **Stale DNS / NXDOMAIN cached on your ISP or device.** A recent republish or DNS edit can leave `8.8.8.8`/router caches serving NXDOMAIN for ~hours while everyone else sees the site fine (matches "sandbox sees 200, I don't").
3. **Cloudflare regional POP issue (AMS today)** — transient; usually resolves within minutes.
4. **Browser-level**: cached service worker (`offline.html` exists in `public/`), HSTS pinned to a bad cert, or DNS-over-HTTPS pointing at a stale resolver.

None of these are caused by the recent SEO/audit edits.

---

## Plan (one pass, scoped, no side-effects on other work)

### Phase 1 — Confirm the cause (read-only, ~2 min)

1. Re-run multi-region HEAD against the apex + a route page from the sandbox (Lighthouse-style UA + plain UA) to confirm whether CF is gating by user-agent.
2. `curl` the live HTML and grep for the CF challenge marker (`__cf_chl_`, `Just a moment...`). If present → Bot Management is the cause.
3. Fetch `/robots.txt`, `/sitemap-index.xml`, `/` and verify each returns 200 with HTML (not a challenge).
4. Inspect `seo_canonical_mismatches`, `sitemap_resubmission_log` tables for any new errors logged in the last 24h.

### Phase 2 — Safe in-repo fixes (only if the probes flag something)

Strictly scoped — will not touch routing, SEO formulas, audit report, or the SriCity work.

- **Service-worker safety:** Verify `public/offline.html` + any registered SW are not intercepting `/` with a stale cached shell. If a SW is registered, add a one-shot `unregister + caches.delete('*')` guard in `src/main.tsx` gated by a version bump so returning visitors stuck on a bad cache self-heal. (No-op if no SW is active.)
- **Robots.txt sanity:** Confirm `public/robots.txt` does not block PageSpeed or Lighthouse user-agents (current file looks clean; only spot-check).
- **Canonical guard noise:** Make sure `src/lib/canonicalGuard.ts` is not redirecting clients in a loop when CF strips the host header.
- **No build/prerender changes.** No sitemap changes. No edge function changes.

### Phase 3 — Cloudflare / Lovable remediation checklist (you action this; I document it)

Because `cabschennai.in` is fronted by Lovable's Cloudflare zone (not your own CF account), you cannot directly edit WAF/Bot Fight rules. Your remediation path:

1. **Lovable → Project Settings → Domains:** confirm `cabschennai.in` status is **Active** (not Verifying/Offline/Failed). If anything else, click **Retry**.
2. **Force a fresh publish** (Publish → Update). This re-issues the edge cache + cert binding and clears any stale config from the past 72h of rapid updates.
3. **Test from another network** (mobile data, not your Wi-Fi) and a different DNS (1.1.1.1). If it loads there but not on your Wi-Fi, it's a local DNS cache — `ipconfig /flushdns` (Windows) or restart router.
4. **Re-submit PageSpeed** after step 2; if still "Unable to resolve", open a Lovable support ticket with: domain name, screenshot, and the `cf-ray` from `curl -I https://cabschennai.in/`. They can whitelist the Lighthouse UA at the edge.
5. **GSC URL Inspection** on `https://cabschennai.in/` — if Googlebot also shows "Page fetch: Failed" with the same symptom, escalate to Lovable as a priority (indexing risk).

### Phase 4 — Lightweight monitoring (optional, only if you want it)

- Add a tiny "edge reachability" probe to `SystemReportGenerator`'s security section that pings `/` with a Lighthouse-style UA and flags non-200 / challenge responses, so this gets caught in the audit PDF next time. (Re-uses existing `useReportDataSources` security probe — additive only.)

---

## Out of scope (will NOT touch)

- Route SEO templates, title/desc formulas, SriCity page, sitemaps, prerender plugin
- Audit-report data sources (`useLivePageAudit`, `useReportDataSources`) refactored last turn
- RLS, schema, edge functions, hreflang, redirects
- Cloudflare dashboard config (you don't own the zone — Lovable does)

---

## Deliverables

1. A short diagnosis report (which of causes #1–#4 it actually is).
2. Any minimal in-repo guard from Phase 2 (only if needed).
3. A printable Cloudflare/Lovable checklist (Phase 3) you can action immediately.
4. Optional Phase 4 probe — only if you say yes.

Approve and I'll execute Phases 1–3 in a single pass.