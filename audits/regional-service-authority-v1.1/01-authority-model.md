# Authority Model v1.1

Generated: 2026-08-23

```text
CORE  (Chennai, MAA)
  └── CORE_CORRIDOR  (Gummidipoondi, Sri City, Tada, Sullurupeta)
        └── REGIONAL  (state-level, destination-scoped)
              └── SUPPORTED_DESTINATION  (published canonical routes)
```

Regional coverage is destination-scoped: a listed state indicates verified City Cabs Chennai outstation service to the specific destinations enumerated in supportedDestinations, not blanket coverage of every city in that state.

| Classification | Nodes |
|---|---|
| CORE | 2 |
| CORE_CORRIDOR | 4 |
| REGIONAL | 4 |
| SUPPORTED_DESTINATION | 49 |
| NOT_CLAIMED | 2 |
| **Total** | **61** |

Evidence levels: HIGH 17 · MEDIUM 6 · LOW 36 · UNVERIFIED 2

Boundaries: fares, distances and inclusions stay in `src/data/canonicalFacts.ts`
and `src/lib/pricing.ts`; nothing commercial is restated here. Zero client-side
cost — no component, route or bundle entry is added to the browser build.
