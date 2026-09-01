# Can AI / Search / Referral Traffic Be Distinguished Today?

| Traffic class | Distinguishable? | Basis |
|---|---|---|
| Google organic | **Partially** — `google.com` 574 appears as a referrer bucket, but organic vs paid vs Discover vs GBP is not separated inside it | VERIFIED |
| Bing | Partially — `bing.com` 68 | VERIFIED |
| DuckDuckGo | Partially — 11 | VERIFIED |
| Google app / assistant surface | Barely — `com.google.android.googlequicksearchbox` 11 | VERIFIED |
| **Google AI Overviews** | **No** | AI Overview clicks are not separated by Search Console and normally arrive without a distinguishing referrer. NOT DETERMINABLE / EXTERNAL VERIFICATION REQUIRED |
| **ChatGPT / Perplexity / Claude / Copilot referrals** | **No** | No referrer capture in the app; nothing would classify `chat.openai.com` / `perplexity.ai` even if sent. NOT DETERMINABLE |
| **MCP / AI-agent consumption** | **No** | The MCP function logs no request, client id or correlation token. An agent could read every tool and book by phone with zero trace. VERIFIED |
| Direct | Bucket exists (1,350) but is a **catch-all** that absorbs AI, app, GBP and untagged traffic | VERIFIED |
| Referral | Yes at domain level (glance, newsbytes, taboola, youtube) | VERIFIED |
| Social | Only as referral domains; no campaign layer | VERIFIED |
| WhatsApp | **No** — static `wa.me` links, no click event, no context in the prefill | OBSERVED (funnel v1.0), VERIFIED by grep |
| Phone | **No** — `tel:` carries no context by nature and no click event fires | OBSERVED |
| Email | No first-party inbound capture; contact form emails only | OBSERVED |
| Paid | None configured | OBSERVED |

## The structural point

Distinguishing AI traffic requires three things. The project currently has none of them:

```text
1. Referrer / UTM captured at first touch        -> absent
2. First touch persisted across the session      -> absent
3. That value written onto the lead/booking row  -> absent (no lead object exists)
```

Because step 3 is absent even in principle — `marketing-sales-funnel-v1.0` established there is no
persistent lead object and no source column — improving steps 1 and 2 alone would still not connect
an AI referral to revenue.

## Important boundary

Even with perfect first-party instrumentation, **AI Overview impressions and in-answer citations
remain unobservable** from inside the project. The most that can ever be achieved internally is:
"this booking came from a session whose first referrer was an AI surface, or was Direct." Anything
stronger is EXTERNAL / OWNER-VERIFICATION REQUIRED.
