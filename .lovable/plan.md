# Final Cold-Request Redirect / DNS / TLS Verification — Report Write-Out

Measurements are already done (read-only, 60 cold curl samples + header traces run this turn). The only remaining step is writing the report file. No production code, hosting, SEO, schema or redirect change is proposed.

## Measured results (already collected)

Redirect chains — all single-hop, all land on the canonical `https://cabschennai.in/`:

| Requested | Status | Location | Hops |
|---|---|---|---|
| `http://cabschennai.in/` | 301 | `https://cabschennai.in/` | 1 |
| `https://cabschennai.in/` | 200 | — | 0 |
| `http://www.cabschennai.in/` | 302 | `https://cabschennai.in/` | 1 |
| `https://www.cabschennai.in/` | 302 | `https://cabschennai.in/` | 1 |
| `/airport-transfers` | 200 | — | 0 |
| `/chennai/anna-nagar` | 200 | — | 0 |

No intermediate www ↔ non-www double transition. No chain longer than one redirect.

Cold timings (10 samples each, seconds, median / p90):

| URL | DNS | TCP | TLS | TTFB | Total |
|---|---|---|---|---|---|
| `https://cabschennai.in/` | 0.002 / 0.030 | 0.011 / 0.037 | 0.051 / 0.065 | 0.086 / 0.125 | 0.087 / 0.125 |
| `https://cabschennai.in/airport-transfers` | 0.002 / 0.029 | 0.008 / 0.035 | 0.048 / 0.062 | 0.159 / 0.203 | 0.166 / 0.205 |
| `https://cabschennai.in/chennai/anna-nagar` | 0.002 / 0.015 | 0.008 / 0.021 | 0.040 / 0.047 | 0.139 / 0.181 | 0.140 / 0.181 |
| `http://cabschennai.in/` (1 redirect) | 0.005 / 0.015 | 0.017 / 0.026 | 0.047 / 0.058 | 0.130 / 0.150 | 0.131 / 0.151 |
| `http://www.cabschennai.in/` (1 redirect) | 0.048 / 0.098 | 0.059 / 0.109 | 0.042 / 0.062 | 0.160 / 0.226 | 0.161 / 0.227 |
| `https://www.cabschennai.in/` (1 redirect) | 0.006 / 0.033 | 0.017 / 0.044 | 0.075 / 0.099 | 0.141 / 0.180 | 0.142 / 0.181 |

Interpretation split: origin/server response ≈ 40–100 ms after connection; redirect overhead ≈ 45–75 ms for non-canonical variants only; DNS ≈ 2 ms warm resolver (up to ~100 ms cold on the www label); TLS handshake ≈ 30–50 ms. All well inside thresholds. Field CrUX TTFB is dominated by mobile RTT and the hosting layer's non-cacheable HTML policy, not by origin compute, redirects, DNS or TLS.

## Deliverable

Create `audits/performance/redirect-dns-tls-final-check.md` containing the 13 required sections (test environment, URLs, chains, redirect counts, DNS/TCP/TLS/TTFB/total, median, p90, conclusion, change justification), the tables above, and the closing statement:

"TTFB/origin-serving investigation closed; no production change required."

## Out of scope

No edits to `src/`, `public/`, `index.html`, SEO/metadata, schema, canonicals, redirects, hosting config, Supabase functions, MCP or website content.
