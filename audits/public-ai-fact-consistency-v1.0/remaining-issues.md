# Remaining Issues

Blocking: none.

Non-blocking observations (no action taken — outside repair scope or awaiting owner fact):

1. `index.html` prerendered shell is 44.4 KB against a 31.0 KB baseline (ceiling 45.0 KB).
   Reported as DRIFT by the perf budget for several releases; unchanged by this audit.
2. Hosur fares are `ESTIMATED` (derived from the fare engine), not owner-published.
   If the owner publishes a Hosur route card, pin it in `PUBLISHED_PINS`.
3. `districtKnowledge.ts` describes Hosur relative to Krishnagiri/Bengaluru (45 min,
   85 km to BLR) — these are different legs and are factually correct; retained.
4. Reverse-route claims were verified independently; no evidence-backed contradiction
   was found, so none were changed.
