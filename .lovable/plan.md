# External Entity & AI Authority Audit v1.0

Audit only. No source, public files, metadata, schema, MCP, profiles, listings or deployment will be touched. The only writes are new markdown files under `audits/external-entity-authority-v1.0/`.

## Evidence already on disk (reused, not re-derived)

- `audits/ai-citation-benchmark-v1.0/query-results.csv` — the 24-query Gemini baseline (1 citation, 0 mentions, `citytaxi.co.in` 3× vs `cabschennai.in` 1×).
- `audits/entity-brand-ai-audit-v1/01-domain-identity.csv` — 34-field identity diff of the two domains (shared phone/Facebook/X; different address, email, Instagram; only `cabschennai.in` exposes a CID).
- `audits/canonical-two-brand-entity-v1/blocker-resolution/07-google-entity-evidence.csv` — two distinct Google place entities confirmed with CIDs, ratings and categories; relationship between them NOT AVAILABLE.
- `src/data/officialProfiles.ts`, `businessFacts.ts`, `canonicalFacts.ts`, `regionalAuthority.ts` — frozen first-party baseline.

## Method

1. **Identity pass (§5, §7).** Re-verify the prior domain-identity matrix against live fetches of both homepages, contact pages and every profile URL in `officialProfiles.ts`. Each identity signal gets SAME / RELATED / SEPARATE / AMBIGUOUS / NOT DETERMINABLE plus an evidence label.
2. **Google/Maps pass (§6).** Publicly observable place-panel signals only (name, category, address/service area, rating, website, phone, CID). No GBP access, no profile change.
3. **External citation inventory (§8, §13).** Web search for independent mentions of "City Cabs Chennai", the canonical phone number, and the domain; record source, URL, entity name used, geography, service context, and whether it points at `cabschennai.in`. Directories, review sites and press separated from first-party surfaces.
4. **Geographic corroboration (§9, §10, §18, §19, §20).** Per-location evidence for Chennai, MAA, Gummidipoondi, Sri City, Tada, Sullurpeta — with service-area evidence held strictly distinct from physical-branch evidence, and an explicit check that no external source presents Kerala as a regional operating state.
5. **Sibling-domain analysis (§11).** Observable comparison only: domain age/WHOIS-visible data where public, indexed surface size, brand terminology, corridor coverage, referring signals, and the 3:1 retrieval asymmetry. No hidden-ranking-factor claims. **Safeguard: do not recommend merging, redirecting, canonicalizing, de-indexing, rebranding, or otherwise altering either domain based solely on identity similarity or Gemini retrieval frequency. Any such action requires explicit owner/business/legal evidence establishing the relationship and a separate approved phase.** Existing evidence records the two Google place entities as distinct with their relationship NOT AVAILABLE; the audit output must preserve that boundary.
6. **Backlink/referring-domain audit (§12, §21).** Semrush backlink and domain analysis for `cabschennai.in`, `citytaxi.co.in` and the aggregators cited in the benchmark (Savaari, MakeMyTrip and any others in the results CSV), recorded as supporting evidence only — never as AI-citation proof.
7. **Retrieval correlation (§15).** Join the external-evidence table to the 24 benchmark rows; state correlation, and state explicitly where causation cannot be supported.

## Deliverables — `audits/external-entity-authority-v1.0/`

`README.md`, `entity-identity.md`, `google-maps-business.md`, `official-profiles.md`, `external-citations.md`, `geographic-corroboration.md`, `sibling-domain-analysis.md`, `backlink-authority.md`, `competitor-observations.md`, `ai-retrieval-analysis.md`, `gap-register.md`, `recommendations.md`.

## Rules honoured

- Every conclusion labelled OBSERVED / VERIFIED / INFERRED / NOT DETERMINABLE. No invented sources or relationships.
- Gaps classified P0 / P1 / P2 / P3 / NOT ACTIONABLE; recommendations split A (evidence-supported) / B (needs owner or external verification) / C (do nothing yet). Nothing implemented.
- MCP treated as a healthy separate channel; no MCP recommendation unless an external-discovery dependency is proven.
- The 6% external SEO score recorded as context only.
- No proposal may touch bundle, critical path, hydration, providers, booking or pricing.
- `README.md` closes with a no-changes attestation, and the audit ends with the single final classification (A–G).
- The final analysis must distinguish, in order, between: entity ambiguity → external authority weakness → domain/sibling fragmentation → geographic corroboration weakness → Gemini retrieval variability — rather than collapsing everything into "need more backlinks."
- No recommendation is implemented from this audit until `gap-register.md` and `recommendations.md` have been reviewed.

## Open item

Where a signal is only obtainable from a signed-in Google Business Profile or a paid backlink tier the workspace cannot reach, it will be recorded as NOT DETERMINABLE rather than estimated.
