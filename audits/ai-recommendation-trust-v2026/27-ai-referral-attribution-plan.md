# AI Referral Attribution Plan

Goal: convert anecdotal AI-sourced bookings into a measurable monthly metric that feeds the 10% Real AI Referrals sub-score.

## Confirmed baseline (as of 2026-07-09)

- ChatGPT-sourced corporate customer — 15+ trips, ongoing.
- Gemini-sourced booking — converted to repeat customer.

## CRM fields to add (booking record)

| Field | Type | Values |
|---|---|---|
| `lead_source` | enum | direct, google_search, google_ads, whatsapp, referral, ai_assistant, other |
| `lead_source_detail` | enum | chatgpt, gemini, perplexity, claude, copilot, ai_overviews, unknown |
| `lead_source_captured_from` | enum | form_field, phone_asked, whatsapp_asked, admin_manual, url_utm |
| `ai_referral_url` | text | referring page, if captured via UTM |
| `is_repeat` | bool | derived from customer_phone match |

## Capture surfaces (additive, non-blocking)

1. **Booking form** — add optional "How did you find us?" with dedicated "AI assistant (ChatGPT / Gemini / Perplexity / other)" option.
2. **Phone booking** — driver/dispatcher asks once; logs to admin.
3. **WhatsApp** — auto-greeting includes single-tap options.
4. **UTM parameters** — add `?utm_source=chatgpt` etc. to structured data and to any link we control that AI might repeat.

## Monthly AI Report (admin)

Dashboard card + monthly export:
- AI-sourced bookings (count, revenue)
- AI conversion rate (AI leads → completed trips)
- AI repeat rate
- Top AI-referral landing pages
- Assistant breakdown (ChatGPT / Gemini / Perplexity / other)

## North-star

Once tracking is live, replace the current `Real AI Referrals = 55` estimate with the measured value in `30-final-ai-business-impact-score.md`.

Implementation belongs to Phase 4 (see file 29).
