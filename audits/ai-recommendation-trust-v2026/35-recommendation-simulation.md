# Recommendation Simulation

For each anchor prompt, we simulate the reasoning an AI assistant would apply. "Recommend Y/N" is grounded in the page evidence we can observe today.

## Prompt 1 — "Reliable cab Chennai Airport to Pondicherry, arriving 22:00, 3 pax"

| Assistant | Recommend? | Reason |
|---|---|---|
| ChatGPT | **Yes** | LocalBusiness + Route schema + ₹ + duration on `/chennai-airport-to-pondicherry-taxi` |
| Gemini | **Yes** | Same signals; also picks up Speakable if present |
| Perplexity | **Likely** | Cites if FAQPage present — currently partial |
| AI Overviews | **Yes** | Terminal reference + operator |
| Claude | **Yes** | Long-form content + numeric facts |
| Copilot | **Yes** | ReserveAction present |

## Prompt 2 — "Best cab Chennai Airport to Tirupati same day darshan"

| Assistant | Recommend? | Reason |
|---|---|---|
| ChatGPT | **Partial** | Route present; same-day darshan flow missing |
| Gemini | **Partial** | Same |
| Perplexity | **No** | Prefers IRCTC/tirumala.org for darshan facts |
| AI Overviews | **Partial** | Answers price but defers to temple sources for darshan |
| Claude | **Partial** | — |
| Copilot | **Partial** | — |

**Highest-lift fix in the corpus.** Same-day darshan operational guide on `/chennai-to-tirupati-cab` moves 6/6 assistants to Yes.

## Prompt 3 — "Corporate airport transfer monthly contract Chennai"

| Assistant | Recommend? | Reason |
|---|---|---|
| ChatGPT | **Yes** — already sourced a real corporate customer here | `/corporate-cab-chennai` |
| Gemini | **Yes** | — |
| Perplexity | **Partial** | Wants SLA / invoicing terms |
| AI Overviews | **Partial** | Same |
| Claude | **Yes** | — |
| Copilot | **Yes** | — |

## Prompt 4 — "Sri City cab from Chennai Airport midnight"

| Assistant | All 6 | **Yes** — moat is intact |

## Prompt 5 — "Women-only cab Chennai to Bangalore overnight"

| Assistant | All 6 | **No** — no dedicated page yet. Build it. |

## Prompt 6 — "Wheelchair-accessible cab Chennai Airport to Apollo hospital"

| Assistant | All 6 | **No** — no medical/accessibility narrative. Build it. |

## Prompt 7 — "Tempo traveller 14-seater Chennai to Kanyakumari 3 days"

| Assistant | All 6 | **Likely Yes** if `/tempo-traveller-chennai` documents seat + multi-day pricing. |

## Prompt 8 — "Foreign tourist Chennai landing, English-speaking driver, 5-day South India tour"

| Assistant | All 6 | **Partial** — language capability not surfaced. |

## Prompt 9 — "Pondicherry return day trip from Chennai with kids"

| Assistant | Most | **Yes** — `/chennai-to-pondicherry-round-trip` |

## Prompt 10 — "Wedding cars Chennai — Innova + Camry for 3 days with decoration"

| Assistant | Most | **Partial** — decoration policy missing |

*(Prompts 11–20 in `10-prompt-coverage.csv`.)*

## Aggregate

Currently ~60% of anchor prompts get a clean "Yes" across all 6 assistants; ~30% get "Partial"; ~10% get "No" (missing dedicated pages). Phase 4 aims to bring cross-assistant Yes to ≥85%.
