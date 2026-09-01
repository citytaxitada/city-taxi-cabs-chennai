# Lovable AI Dashboard — Analysis of the 60 Gemini Requests

Source: `ai_gateway_logs` for this project, window 2026-07-01 → 2026-09-01. **VERIFIED.**

## What the log actually shows

| Field | Value |
|---|---|
| Total requests in a two-month window | **60** (dashboard figure reproduced exactly) |
| Status | 60 / 60 `success (http 200)` — 100% |
| Model | `google/gemini-2.5-flash-lite` on every single request |
| Operation | `chat_completions` on every request |
| Duration | ~500 ms – 2.3 s, consistent with the ~702 ms dashboard average |
| Cost | ~0.0003 – 0.0016 credits each; ~0.03 credits total |
| **Timestamps** | **All 60 fall inside 2026-08-20T14:22:19Z – 14:24:07Z** |
| Last 7 days (2026-08-25 → 09-01) | **0 requests** |

## The decisive observation

Every one of the 60 requests occurred in a **single ~108-second burst on 20 August 2026**.
That is not the shape of organic end-user traffic, which would spread across days and hours.
It is the shape of one scripted batch.

That timestamp corresponds to the Condition-B run documented in
`audits/ai-visibility-v1/mcp-experiment/06-mcp-errors-and-limitations.md`, which states that
after the direct Gemini API quota was exhausted, Condition B was re-run on the **same model id
`gemini-2.5-flash-lite` through the Lovable AI Gateway** with OpenAI-style `tools` wire format.
30 prompts with tool-calling round-trips produce exactly this kind of ~60-call burst, and the
alternating token pattern in the log (short ~745-in/5–12-out calls interleaved with longer
~930–1,200-in/48–174-out calls) is the tool-call → tool-result → answer round trip.

Classification: **VERIFIED** that the burst is programmatic and same-day as the experiment;
**INFERRED** (strongly, from timestamp + model + shape + the experiment record) that these 60
requests *are* that experiment's calls. Payload bodies are `redacted`, so the mapping cannot be
proven request-by-request.

## What these requests are NOT — VERIFIED

They are **outbound** calls: this project acting as a *client* of a Gemini model.

They therefore carry **no proven relationship whatsoever** to any of the following:

| Claim | Status |
|---|---|
| Google Search rankings | NO RELATIONSHIP — different system, no signal is emitted |
| Gemini Search grounding of public users | NO RELATIONSHIP — these calls are ours, not the public's |
| Google AI Overviews | NO RELATIONSHIP — AI Overviews are not observable from this log at all |
| Public AI citations of cabschennai.in | NO RELATIONSHIP |
| Website visitors | NO RELATIONSHIP — no session, no referral, no page view attaches |
| Enquiries, bookings, revenue | NO RELATIONSHIP |

"100% success" means the gateway answered every call. It is an **availability** metric for our
own API usage. It says nothing about visibility, citation, ranking or demand.

## Secondary observation

The production chatbot (`supabase/functions/chatbot`) is a Lovable-AI consumer. Its absence from
the last 7 days of gateway logs means **no end user invoked the chatbot in that window**
(VERIFIED for the retained window). That is a genuine, separate signal: the on-site AI assistant
is currently unused, which is itself an unmeasured conversion surface.
