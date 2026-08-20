# 06 · Failures and Anomalies

## Platform availability
| Platform | Status | Reason |
|---|---|---|
| Gemini (web-enabled, Google Search grounding) | TESTED LIVE | `GEMINI_API_KEY` present in the runtime |
| ChatGPT Search | NOT AVAILABLE FOR AUTOMATED LIVE TEST | No OpenAI credential/connection in this workspace |
| Claude Web Search | NOT AVAILABLE FOR AUTOMATED LIVE TEST | No Anthropic credential/connection |
| Perplexity | NOT AVAILABLE FOR AUTOMATED LIVE TEST | No Perplexity connector connection linked |

No credentials were created, requested, exposed or hardcoded. No login, CAPTCHA, subscription or rate-limit bypass was attempted. No results were fabricated for unavailable platforms.

## Anomalies during the live Gemini run
1. **Free-tier daily quota (20 requests/day/model) exhausted after 19 prompts** on `gemini-2.5-flash` (HTTP 429, `GenerateRequestsPerDayPerProjectPerModel-FreeTier`). Retries with backoff did not clear it.
2. **Model split (documented, not hidden):** AP-01…AP-11, AP-13…AP-19, AP-27 ran on `gemini-2.5-flash`; AP-12, AP-20…AP-26, AP-28…AP-30 ran on `gemini-2.5-flash-lite` (separate quota pool), same grounding tool, same prompt text, fresh stateless call each. The `Model` column in `01-live-ai-visibility.csv` records this per row. Cross-model comparison of the two subsets should be treated with caution.
3. **Cited City Cabs page paths are not resolvable.** Grounded citations are returned as `vertexaisearch.cloud.google.com` redirect URIs; resolving them from a non-browser client returns HTTP 403. Domain attribution (`cabschennai.in`) is certain; the exact cited path is not verifiable and is recorded as such rather than guessed.
4. **No errors, refusals or empty responses** occurred otherwise. 30/30 prompts produced a valid grounded response.

## Ready-to-run test sheet (ChatGPT Search / Claude Web Search / Perplexity)
Run each prompt verbatim, one per fresh session, web search enabled, no City Cabs URL/name/source material supplied, no `site:` operators, MCP not connected.

Primary (airport-hub-owned intents):
- AP-01 airport taxi chennai
- AP-03 chennai airport cab pickup point
- AP-04 airport taxi chennai charges
- AP-06 airport pickup midnight chennai
- AP-09 book airport transfer taxi in chennai
- AP-10 airport prepaid taxi chennai
- AP-12 wheelchair pickup chennai airport
- AP-13 airport pickup driver chennai chennai airport international arrivals with waiting

Secondary (route/locality): AP-02, AP-05, AP-07, AP-08, AP-11, AP-14 … AP-30 — full prompt text in `03-prompt-summary.csv`.

Record per response using the same column set as `01-live-ai-visibility.csv`.
