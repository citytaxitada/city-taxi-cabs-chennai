# Recommendations (§23)

Split A (evidence-supported) / B (requires owner or external verification) / C (do nothing yet). **Nothing here is implemented by this audit; every item requires separate review and approval first.** No item touches bundle, critical rendering path, hydration, providers, booking UX/logic, pricing or serviceability (§24). No MCP change is proposed (§16 — no external-discovery dependency on MCP was proven).

## A. Evidence-supported actions (still require approval before execution)

- **A1 (from G3): Build a genuine local citation layer for cabschennai.in under the City Cabs name.** The referring-domain count of 3 is the single weakest measured number in this audit. Legitimate, claimable surfaces exist in this business's own category (the same directories where City Taxi is already listed — taxi.in, helloindia.co, hindustanyellowpages.in — plus SafarCabby where City Cabs already appears). This is link/listing work, not a code change.
- **A2 (from G5): Normalize the shared-profile naming decision on paper.** Decide which brand each shared profile (Facebook slug, X handle, LinkedIn id) should publicly represent, and record the decision as an owner-approved identity rule before any profile edit.
- **A3 (from benchmark): Re-run the 24-query benchmark 2–3 times on separate days** to separate retrieval variability from stable patterns before any content-level conclusion is drawn.
- **A4 (from G2): Where City Cabs corridor pages already exist, pursue corroborating mentions under the City Cabs name on third-party surfaces** (e.g. completing the SafarCabby listing's website field, corridor-relevant directory entries) — listing-level work only, no on-site change.

## B. Requires owner / external verification (do not act without it)

- **B1 (from G1, P0): Resolve the CID conflict with the owner.** Which Google Business Profile does the owner actually manage — the one behind CID 13392160875195607514 or the live public place at CID 15051048667743216335? If both exist, one may be a duplicate. This can only be settled from GBP account access; public evidence cannot determine it. Until resolved, no schema/sameAs/CID change should be made in either direction.
- **B2 (from G4): If the owner wants the two-brand relationship publicly visible, that requires an explicit owner/business/legal decision and a separately approved phase.** Per the safeguard, no merging, redirecting, canonicalizing, de-indexing or rebranding of either domain is recommended or implied by this audit.
- **B3 (from G8): Confirm whether the 044 2794 5579 landline on the City Taxi Maps panels is current** and whether panel phone data should be updated via GBP (owner action only).
- **B4 (from G2/UENI): Verify the UENI "AAI officially recommended" claim** before any reliance on it; it is recorded strictly as the third-party page's own claim.

## C. Insufficient evidence — do nothing

- No change to content, schema, metadata, internal links, MCP, fares, or geographic modelling is supported by this audit's evidence.
- No action on the citytaxi.co.in PBN link cluster (G7) — it is a sibling-domain matter outside this project's change scope.
- No conclusion about Gemini's citation algorithm; single-run retrieval differences remain partly attributable to variability.

## Expected-outcome chain (restated)

Entity ambiguity (G1/G4/G5) → external authority weakness (G3) → domain/sibling fragmentation (G2/G4) → geographic corroboration weakness (G2/G9) → retrieval variability. Recommendations target the layers in that order: B1 resolves the entity layer first; A1/A4 build authority and corroboration; A3 measures variability before any further content work is justified.
