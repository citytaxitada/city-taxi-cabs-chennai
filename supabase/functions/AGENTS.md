# supabase/functions rules

- Online checkout and booking emails accept a stored fare only between the tariff floor and ceiling in supabase/functions/_shared/fareFloor.ts; the ceiling must stay at or above every engine and owner-pinned fare (fareTamper.test.ts) — why: the browser supplies the fare, and a ceiling below a genuine fare would block real payments.

- Rate-card tracking records production download requests (not completed saves or distinct people) through track-rate-card-download; the service-only record_rate_card_download RPC serializes numbering/idempotency, admin-only RLS protects details, and only requests 1–20 qualify for email — why: concurrent requests and public telemetry must not leak records or send duplicate alerts.

- Pondicherry Tempo tariffs use src/data/pondyTempoFacts.ts with the Deno-safe _shared/pondyTempo.ts mirror checked by pondyTempoFacts.test.ts; keep fixed drops separate from one-day return packages and general Tempo billing — why: route, quotation, checkout and assistant answers must not drift.

- The server fare check recalculates the published fare from _shared/tariffMirror.ts (airport slabs, local packages, owner-fixed fares; edgeTariffMirrorSync.test.ts) and accepts a lower amount only as an exact owner-fixed one-way fare; send-invoice also requires that check or a staff save (bookings.fare_confirmed_at) — why: the browser supplies the stored fare, so payment, email and invoice must not trust it.
- chatbot uses only caller messages with role "user" as history — why: a caller must not be able to speak as the assistant.
