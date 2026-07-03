# 22 · AI Trust Signals

## Findings

### AT1 · Business transparency (OK)
Contact, About, legal pages complete.

### AT2 · Contact clarity (OK)
`Contact.tsx` — 3 branches with geo-coordinates. Phone + email + WhatsApp exposed.

### AT3 · Entity consistency (OK)
Single `@id` per entity across the graph.

### AT4 · Coverage consistency (OK)
District + locality coverage in schema matches Footer + hub pages.

### AT5 · Factual density (Medium)
AI systems prefer numeric/factual sentences (fares, distances, durations, seat capacity). Route pages contain these; verify service hubs (`/one-way-cab-chennai` etc.) each carry at least 5 numeric facts.

### AT6 · Knowledge graph completeness (OK)
Organization → LocalBusiness → TaxiService → Service → Offer chain intact via `entityGraph.ts`.

### AT7 · Attribution / citations (Low)
`AICitationStack.tsx` links to authoritative sources on hub pages. Verify each citation URL is live.

## Severity Roll-up
Critical 0 · High 0 · Medium 1 · Low 1
