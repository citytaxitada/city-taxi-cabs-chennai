# Production Mobile TTFB — Root-Cause Investigation (no code changed)

One measured pass against live production. No files were modified.

## 1. Redirect chain (measured)

| Requested URL | Final URL | Hops | TTFB |
|---|---|---|---|
| `https://cabschennai.in` | `https://cabschennai.in/` | **0** | 0.225 s (cold conn) / 0.065–0.075 s (warm) |
| `https://cabschennai.in/` | same | 0 | 0.074 s |
| `https://cabschennai.in/tariff` | same | 0 | 0.194 s |
| `https://www.cabschennai.in` | `https://cabschennai.in/` | 1 (302) | 0.359 s |
| `http://cabschennai.in` | `https://cabschennai.in/` | 1 (301/HSTS) | 0.189 s |
| `http://www.cabschennai.in` | `https://cabschennai.in/` | 2 | 0.328 s |

The canonical non-www HTTPS URL is served **directly, with zero redirects**. Redirect overhead exists only on the `www`/`http` variants (one extra RTT each) — those are correct canonicalisation, not a defect, and organic traffic lands on the canonical host.

## 2. HTML response headers (measured, `/` and `/tariff`)

```text
HTTP/2 200
cache-control: no-cache, must-revalidate, max-age=0
content-encoding: gzip            (no brotli offered)
content-type: text/html; charset=utf-8
server: cloudflare
cf-ray: a2ce4a38...-CDG
x-deployment-id: cb1c3af9-...
strict-transport-security: max-age=31536000; includeSubDomains
set-cookie: __cf_bm=... (bot-management cookie, per request)
```

Absent on HTML: **`cf-cache-status`, `age`, `etag`, `last-modified`**.
Present on static assets (`/prerender-manifest.js`): `etag`.

## 3. Interpretation

1. **HTML is not edge-cached at all.** No `cf-cache-status` header is emitted for HTML, and `cache-control: no-cache, must-revalidate, max-age=0` explicitly instructs the CDN and browser never to serve a stored copy. Every real-user navigation therefore performs a full origin round trip.
2. **No conditional-revalidation fallback either.** With no `etag` and no `last-modified` on HTML, even a revalidation cannot resolve to a cheap `304` — it is always a full document fetch.
3. **Origin itself is healthy.** 65–75 ms warm TTFB, 11.9 KB gzipped homepage. The server is not slow.
4. **So the ~3 s field TTFB is connection + distance + always-origin, not server compute.** For a real Indian mobile user on 4G, an uncached HTML fetch costs DNS + TLS handshake + request + origin fetch — typically 4–6 RTTs at 150–400 ms each on congested mobile networks, plus cold-edge and bot-management overhead. Our sandbox measurement is a warm, wired, low-latency connection to the CDG edge and is not comparable. Edge caching is the single mechanism that would collapse most of those RTTs into an edge HIT; it is currently disabled for HTML.
5. Secondary observation (not the cause): HTML is served **gzip only**, not brotli — worth ~15–20 % fewer HTML bytes if the platform enables it. Also not application-controlled.

## 4. Who controls this

`cache-control: no-cache, must-revalidate, max-age=0`, the absence of `cf-cache-status`, brotli negotiation and the `__cf_bm` cookie are all emitted by the **Lovable hosting layer / its Cloudflare configuration**. They are not produced by anything in this repository:

- The build output is plain static HTML in `dist/`; it carries no header directives.
- Lovable hosting serves `dist/` as-is and does not support `_headers`, `_redirects` or `.htaccess` (recorded in project memory).
- No Vite plugin, meta tag or service-worker change can alter an origin/CDN response header for the initial HTML document. A service worker cannot help the first (CrUX-measured) navigation at all.

**Verdict: hosting/CDN-controlled. Not application-controlled.**

## 5. Conclusion

**NO CODE CHANGE RECOMMENDED.**

There is no supported project-source or Lovable project-setting fix for HTML edge caching today. The only real remedy is for the hosting layer to serve prerendered HTML with a cacheable policy (for example `cache-control: public, max-age=0, s-maxage=300, stale-while-revalidate=86400` plus an `etag`, purged on deploy), which would let Cloudflare answer navigations from the edge with a HIT.

The correct action is therefore a **support request to Lovable**, not an edit:

> Our project (custom domain `cabschennai.in`) ships fully prerendered static HTML per route. HTML is currently served with `cache-control: no-cache, must-revalidate, max-age=0`, no `etag`, and no `cf-cache-status`, so every navigation is an origin miss and our CrUX mobile TTFB is ~3 s against a ~70 ms origin. Is there a supported way to enable edge caching / `s-maxage` + `stale-while-revalidate` for HTML on published Lovable sites, with purge on deploy? Brotli for HTML would also help.

**Expected effect if that were enabled:** field TTFB from ~3.0 s toward roughly 0.6–1.2 s on Indian mobile, which flows straight through to FCP (~3.6 s → ~1.6–2.2 s) and LCP (~4.9 s → ~2.7–3.4 s), because both currently sit on top of the TTFB. CLS (0), INP (121 ms), SEO, schema, booking and prerender architecture are entirely untouched by a header policy change.

Optional zero-risk, low-value extras (only if you want them later, each independent):
- Ask whether the `www` 302 can become a 301 (cacheable, saves one RTT for the minority of users typing `www`).

## 6. What was explicitly not done

No React, hero, hydration, prerender-manifest, CSS, GTM, Supabase, booking, routing, SEO/schema, link, content, pricing, URL or design change. No CSS/JS splitting, no new caching library, no service-worker change, no repeat PageSpeed runs. Investigation ended in one pass, as instructed.

## 7. Measurement note

CrUX is a rolling 28-day field dataset. Even after the hosting layer enables HTML edge caching, the reported field TTFB/FCP/LCP will move gradually. Verify with a fresh direct measurement (a `cf-cache-status: HIT` on HTML) rather than by re-running PSI repeatedly.
