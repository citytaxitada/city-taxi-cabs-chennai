# Reconciling the 60 Lovable Requests with the 24-Query Citation Benchmark

Two numbers exist in this project and they are frequently confused. They measure
different systems, in different directions, with different subjects.

| | Lovable AI dashboard: 60 requests | `ai-citation-benchmark-v1.0`: 24 queries |
|---|---|---|
| Direction | **Outbound** — we call a model | **Simulated inbound** — we ask a grounded model what it retrieves |
| Subject | Our own API usage | Public web retrieval of cabschennai.in |
| Transport | Lovable AI Gateway, `chat_completions` | Gemini API with Google Search grounding |
| Model | `gemini-2.5-flash-lite` | Gemini with `google_search` tool |
| Time | One 108-second burst, 2026-08-20 | Separate benchmark run |
| Success metric | HTTP 200 rate (100%) | Citation / mention of the brand |
| Result | 60 successful calls, 0.03 credits | 1 citation, 0 answer-body brand mentions, competitor-dominant in 21 of 24 |
| Tells you | Our integration works and is cheap | Public retrieval currently rarely surfaces us |
| Does **not** tell you | Anything about visibility, ranking or citation | Anything about Google AI Overviews as shown to real users, or about traffic |

## Why both can be true simultaneously

100% gateway success and near-zero citation rate are entirely compatible: the first measures
whether our HTTP calls to a model succeed; the second measures whether the public web index
surfaces our domain when a different model searches. Neither one is a Google AI Overview
measurement — **AI Overviews are not observable from inside this project by any current means**
(NOT DETERMINABLE / EXTERNAL VERIFICATION REQUIRED; Search Console does not break them out and
AI surfaces usually strip the referrer).

## Third, distinct number

`audits/ai-visibility-v1/mcp-experiment/` reports high answer-inclusion rates when MCP tools were
supplied directly to the model. That is a **fourth** measurement — a model *given* our data uses
our data. It is explicitly flagged in that audit as **NOT LIKE-FOR-LIKE** (web search and MCP
could not be combined in one request). It must never be read as evidence that MCP improves
Google AI Overview citation.

## Rule adopted by this audit

> Gateway usage is an operating-cost metric. Grounded benchmarks are a retrieval proxy.
> MCP experiments are a capability demonstration. **None of the three is a public citation
> metric, and none of the three is a traffic or revenue metric.**
