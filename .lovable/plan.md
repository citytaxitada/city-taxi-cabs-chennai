# WhatsApp customer-service agent — audit and zero-paid-AI plan

Audit only. Nothing was edited, deployed or sent; one read-only GET was made to the webhook's verification URL.

## 1. Current state (verified today)

| Area | Finding |
|---|---|
| `supabase/functions/whatsapp-webhook/index.ts` (229 lines) | Deployed and publicly reachable (verification GET with a wrong token returns 403 from the function). No log entries exist, so Meta is not delivering to it. |
| Inbound security | Verifies `X-Hub-Signature-256` (HMAC-SHA256, constant-time) and fails closed. It reads `WHATSAPP_APP_SECRET`, which is not among the project secrets, so every inbound POST is rejected with 403. Inbound is effectively off. |
| Inbound handling | Reads only `entry[0].changes[0].messages[0]`; only text bodies; buttons, lists, location, voice, images fall to the generic reply. Delivery statuses are acknowledged and discarded. Nothing is stored. |
| Idempotency | None. A Meta retry would send a second reply. Errors return 500, which invites retries. |
| Reply logic | Stateless keyword `includes()` matching. Order bugs: "cab fare" gets the booking reply; "hi" matches inside "vehicle" and "this". Menu options 1–5 are advertised but not handled. No name/pickup/drop capture, no handoff, no opt-out. |
| Outbound from webhook | Graph `v18.0`, free text, response never checked, failures silent. |
| Other senders | `send-lead-notification`, `send-booking-notification`, `send-whatsapp-message` (admin, used by `src/components/admin/BookingDetailsDialog.tsx`) — all direct Graph `v18.0` with `WHATSAPP_ACCESS_TOKEN` + `WHATSAPP_PHONE_NUMBER_ID`, all free text, no templates. |
| Outbound health | All 17 rows in `public.leads` have `whatsapp_status = failed` (latest 22 Dec 2026): Graph 400 "Object with ID '859111603958928' does not exist, cannot be loaded due to missing permissions". Email status is `sent` on all 17. The stored phone number ID or token is not valid for sending. |
| Secrets present | `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_VERIFY_TOKEN`, `WHATSAPP_WABA_ID`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `BUSINESS_INBOX_EMAIL`. Missing: `WHATSAPP_APP_SECRET`, `WEBHOOK_SECRET`. |
| Fare authority | `supabase/functions/_shared/canonicalRates.ts` (per-km rates, two airport slabs, 7 fixed corridors), `_shared/rameswaram.ts` (two routes), `_shared/inclusion.ts`, guarded by `src/lib/__tests__/edgeCanonicalSync.test.ts`. Not mirrored for functions: Chennai → Madurai and Airport → Sriperumbudur owner fares (`src/data/ownerDirectionalFares.ts`), the full route list (`src/data/allRoutes.ts`), local packages beyond the 12 h line. |
| Policies | Webhook hard-codes the cancellation text. It matches `src/data/cancellationPolicy.ts` today but is not covered by a sync test. |
| Enquiry storage | `public.leads` via `create_public_lead`; allowed `contact_method` values do not include a WhatsApp conversation, and the `leads_reject_click_methods` trigger blocks `whatsapp_click`. No table holds conversations, messages, consent or opt-out. |
| Scheduler | `pg_cron` and `pg_net` are installed. Job `check-pending-bookings-15m` runs every 15 minutes, but every recent call returns 401 because `WEBHOOK_SECRET` is missing; the last pending-booking alert was logged on 9 Aug 2026. `send-booking-reminder` needs the same secret and has no schedule. |
| Existing AI | `supabase/functions/chatbot` calls Google Gemini with `GEMINI_API_KEY`. It will not be reused for WhatsApp. |
| Lovable WhatsApp connector | Not connected. On this project type it cannot receive messages, so the existing direct Meta Cloud API route stays. |

## 2. Blockers and risks

1. Sending is broken now (Graph 400 on the phone number ID). Nothing can be built on it until the ID and token are corrected.
2. `WHATSAPP_APP_SECRET` missing: inbound stays rejected.
3. `WEBHOOK_SECRET` missing: scheduled calls fail with 401, so follow-ups cannot run and pending-booking alerts are already silent.
4. Graph `v18.0` is old; the current supported version must be confirmed in Meta's changelog during Phase 0. Not checked in this audit.
5. Meta's 24-hour rule: free text is only allowed within 24 hours of the customer's last message. Later reminders need a Meta-approved template. The current lead alert sends free text to the business number, which this rule also blocks.
6. Fare coverage: a deterministic bot can quote only what is mirrored. For any other route it can give the per-km rate and minimum, never a total, because there is no verified distance on the server.
7. Human replies: if the number is API-only, staff cannot answer from the WhatsApp Business phone app. Needs your confirmation (section 5).
8. Personal data: phone numbers and messages will be stored; tables must be staff-only, with opt-out honoured before every send.
9. Free text typed by customers ("tmrw 5am", Tamil, spelling variants) will sometimes not parse; the design must hand off rather than guess.

## 3. Recommended architecture (no paid AI)

```text
Meta WhatsApp Cloud API
   | signed POST
   v
whatsapp-webhook (Lovable Cloud function)
   verify signature -> store message (unique Meta message id = dedupe)
   -> opt-out / handoff check -> state machine -> send reply -> log result
   |                                  |
   v                                  v
whatsapp_conversations / messages   _shared fare + policy mirrors
   |
   v
leads (contact_method 'whatsapp_chat') -> send-lead-notification (email)

Existing 15-minute job -> check-pending-bookings -> also processes due WhatsApp follow-ups
```

- Hosting: the existing Lovable Cloud functions and database are enough. Functions start on demand for each message, so no separate always-on server is needed.
- Conversation engine: a pure TypeScript module in `supabase/functions/_shared/` (no network, no AI). Reply buttons and list menus do most of the work; typed text is matched against a fixed place-alias list built from canonical data.
- States: menu → service → pickup → drop → date → time → vehicle → passengers → name → summary/confirm → saved. Global commands at any step: STOP, START, AGENT, MENU.
- Quote rule: exact owner-pinned fare when both ends match a mirrored corridor (with its true inclusion note); Rameswaram asks which route first; airport gives slab wording; anything else gives the per-km rate and minimum and says the desk will confirm the total.
- Handoff: on AGENT, on two unrecognised replies, or on an unlisted route. The enquiry is saved, the business inbox is emailed (email delivery is working), the bot stays quiet for that chat, and the customer is told desk hours 05:00–22:00 IST with no callback-time promise outside them.
- Consent and opt-out: first reply states that details are used to handle the enquiry and that STOP ends messages; STOP is stored and checked before every send, including follow-ups.
- Follow-ups: no new scheduled job; the existing 15-minute job's function also sends at most one reminder inside the 24-hour window to an unfinished enquiry. Later reminders only with an approved template (Phase 3).
- Optional later: a self-hosted model (e.g. Ollama) only to map typed text to an intent or place. It needs a machine that is always on, about 8 GB RAM for a small model, a secured public address, and upkeep. The bot must work fully without it and must never take a fare from it. Not recommended for the MVP.

Costs

| Item | Cost |
|---|---|
| Bot logic, state machine, tests | Free software, no subscription |
| AI | None |
| Lovable Cloud | Usage-based: each message runs a function and a few database writes; small at taxi-enquiry volumes |
| Lovable build credits | One-off, for building each phase |
| Meta | Replies inside the customer's 24-hour window are free; template messages outside it are charged per message by Meta (check Meta's current India rate card) |
| Email alerts | Existing Resend account |

## 4. Phases and tests

Phase 0 — repair (no behaviour change for customers)
- Correct phone number ID/token; add `WHATSAPP_APP_SECRET`; restore scheduled-call authentication; move the four senders to one shared send helper on the current Graph version with response checking.
- Tests: one approved test send to your own phone; signed sample POST accepted, unsigned rejected; 15-minute job returns 200.

Phase 1 — safe receiver
- New staff-only tables `whatsapp_conversations` and `whatsapp_messages` (unique Meta message id); process every message in a delivery; record delivery statuses; always answer Meta with 200 after storing.
- Tests: duplicate delivery produces one reply; multi-message payload; status-only payload; send failure is logged, not lost.

Phase 2 — deterministic agent (MVP)
- State machine, buttons/lists, place aliases, quote rule, lead saved with a new `whatsapp_chat` method, handoff email, STOP/START, cancellation text read from a synced mirror.
- Extend the mirror and `edgeCanonicalSync` test to the Madurai and Sriperumbudur owner fares.
- Tests (vitest, pure module): every transition; each corridor quote equals canonical; Rameswaram never quotes without a route; unlisted route never yields a total; STOP blocks all sends; past dates rejected; cancellation text equals `cancellationPolicy.ts`.
- Live check: full conversation from your phone, then the lead appears in admin and the email arrives.

Phase 3 — follow-ups and staff tools
- In-window reminder through the existing job; Meta templates submitted for approval for later reminders; simple admin view of conversations with "resume bot".
- Tests: reminder sent once only; none after STOP, handoff, completion or 24 hours.

Technical details
- New files: `_shared/whatsappSend.ts`, `_shared/waFlow.ts`, `_shared/waPlaces.ts`, `_shared/policyMirror.ts`, `src/lib/__tests__/waFlow.test.ts`.
- Changed: `whatsapp-webhook/index.ts`, `check-pending-bookings/index.ts`, `send-lead-notification/index.ts`, `send-booking-notification/index.ts`, `send-whatsapp-message/index.ts`, `_shared/canonicalRates.ts`, one migration (two tables, grants, policies, lead method).
- No change to website pricing, checkout, pages or sitemaps.

## 5. What you need to provide or decide

1. Meta App Secret (App settings → Basic) to store as `WHATSAPP_APP_SECRET`.
2. The correct Phone Number ID from WhatsApp Manager and a permanent system-user token with `whatsapp_business_messaging` and `whatsapp_business_management`.
3. In the Meta app's WhatsApp configuration: callback URL set to the webhook function address (I will give it at build time), the existing verify token, and the `messages` field subscribed.
4. Confirm whether 84282 97982 is also used in the WhatsApp Business phone app; this decides how staff reply after a handoff.
5. Confirm the bot may send one reminder to unfinished enquiries, and whether paid template reminders after 24 hours are wanted.
6. Confirm the exact consent sentence and the staff contact for handoff alerts (currently the business inbox email).
7. Approval to restore scheduled-call authentication, which also revives the pending-booking alerts that stopped on 9 Aug 2026.
