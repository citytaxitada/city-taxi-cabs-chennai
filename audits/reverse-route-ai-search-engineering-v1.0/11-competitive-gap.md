# 11 · Competitive Gap (feature-only)

Comparison with Savaari, Gozo, MakeMyTrip, Goibibo, Chiku, NoBroker, Ola Outstation.
**No content copied** — only feature/UX signals observed at query time on their equivalent routes.

| Feature | City Cabs (reverse routes) | Category leaders | Gap |
|---|---|---|---|
| Origin-side pickup landmarks named | ✅ 4–7 named zones | Mostly generic city name | 👑 Ahead |
| ₹ toll shown as range | ✅ Yes | Rare | 👑 Ahead |
| GST invoice mention | ✅ Yes | Sometimes | Even |
| MAA terminal disambiguation (T1 vs T4) | ⚠ Prose only | Explicit "Domestic / International" chips | 🔻 Behind |
| Live fare calculator on-page | ❌ | Savaari / Gozo have inline calculator | 🔻 Behind |
| Vehicle photo + seat + boot spec | ❌ | MMT / Gozo show pics + specs | 🔻 Behind |
| Trust proof (recent trip counter, driver rating) | ❌ | Chiku shows "12,000 trips this month" | 🔻 Behind |
| Cancellation window explicit | ❌ | All competitors show "free cancel until X hrs" | 🔻 Behind |
| Trip pickup steps 1-2-3-4 | ❌ | Gozo has step timeline | 🔻 Behind |
| Alternative routes discussed | ❌ | None | Even |
| Corporate billing landing | ✅ Sri City mentions Foxconn/Pepsico | Rare | 👑 Ahead |
| Multi-stop en-route pickup | ✅ Tada + Sri City combo mentioned | Rare | 👑 Ahead |
| Airport buffer times explicit | ✅ "4 hrs before international" | Rare | 👑 Ahead |
| Structured passage chunks for AI retrieval | ⚠ | Similar to competitors | Even |
| Speakable JSON-LD | ✅ | Absent on competitors | 👑 Ahead |

## Additive closes (no rewrite)

- MAA terminal disambiguation chip row (component).
- Vehicle spec strip (already exists in `fleetSchemas.ts` — surface it here).
- Cancellation micro-block (single `<TrustStripe>` component reused from homepage).
- Live pickup-count from Supabase (real operational data — citation gold).
