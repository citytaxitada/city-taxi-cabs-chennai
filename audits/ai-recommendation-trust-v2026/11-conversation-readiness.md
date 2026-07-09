# Conversation Readiness Audit

Multi-constraint prompts — can the corpus answer real-world booking conversations?

## Test set

1. *"Landing at MAA T4 at 01:30, two adults, one infant, four 23kg bags — best cab + price?"*
   - Best URL: `/airport-transfers`
   - Coverage: **Weak** — missing terminal/pillar detail or midnight-slot SOP
   - Gap: infant seat, midnight surcharge, exact ₹ for T4→named-locality with 4×23kg baggage.

2. *"Monthly employee transport Guduvancheri ↔ Sri City, 20 seats, 6 days/week"*
   - Best URL: `/corporate-cab-chennai` + `/sri-city`
   - Coverage: **Partial** — corporate framing present, but no 20-seat monthly contract flow, no explicit SLA / invoicing terms.

3. *"Innova Crysta Chennai Airport → Tirumala darshan same day, senior citizens, wheelchair pickup"*
   - Best URL: `/chennai-to-tirupati-cab`
   - Coverage: **Weak** — Innova Crysta rate present, but same-day darshan window, VIP break-darshan booking help, and wheelchair pickup SOP not documented.

4. *"Reliable cab Chennai to Pondicherry — one way, tonight, 3 pax"*
   - Best URL: `/chennai-to-pondicherry-one-way`
   - Coverage: **Adequate** — fare + distance + duration present; add "tonight" (immediate-dispatch) narrative.

5. *"Cab for elderly parents Chennai Airport → Anna Nagar hospital, wheelchair-friendly"*
   - Coverage: **Gap** — no dedicated medical/elderly pickup page. Candidate for new hub.

6. *"Foreign tourist landing at MAA — English-speaking driver, 3-day South India tour"*
   - Coverage: **Gap** — language capability implicit, not surfaced. Add multilingual driver mention on `/travel-guide` + airport pages.

7. *"Women-only cab Chennai to Bangalore overnight"*
   - Coverage: **Gap** — safety SOPs present sitewide but no dedicated women-traveller narrative.

8. *"Wedding — Innova + Camry + 14-seater tempo for 3 days, decoration on car"*
   - Best URL: `/wedding-car-hire-chennai`
   - Coverage: **Partial** — vehicle mix documented; decoration policy + multi-day pricing not surfaced.

## Verdict

Chennai's high-frequency conversational prompts land on adequate pages **only when the prompt is single-constraint**. Multi-constraint prompts (baggage + terminal + midnight, medical + wheelchair, women + overnight) expose the next authority-page tier that this site should build.
