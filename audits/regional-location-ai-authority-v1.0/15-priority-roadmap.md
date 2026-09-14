# 15 — Priority roadmap (P0 → P3)

**Nothing below has been implemented.** Each item names the exact files a remediation would touch. P0 gating rule applies: no P1/P2/P3 expansion item may proceed until every P0 is resolved or explicitly classified by the owner.

---

## P0 — factual / entity contradictions on live surfaces

Each P0 is an **owner decision**, because each has two legitimate resolutions (claim with evidence, or withdraw) and the audit may not choose facts.

### P0-1 — Site-wide `areaServed` names places with no authority backing
- **Places:** Ponneri, Kavaraipettai, Gudur (P0); Redhills, Meenambakkam (P1 sub-items).
- **Files:** `index.html` (two `areaServed` lists, ~lines 347–358 and 422–444).
- **Decision:** claim each with a real authority node + evidence, or remove from the lists.
- **Blocks:** all expansion work touching those places.

### P0-2 — `#servicearea` GeoShape exceeds the claimed corridor
- **Observed:** description names Ponneri and Gudur; polygon `12.80,79.70 12.80,80.40 14.55,80.40 14.55,79.70`.
- **Files:** `index.html` (~line 270–276).
- **Decision:** restate the description to the four VERIFIED corridor towns, and confirm the polygon bounds match the corridor the owner actually serves.

### P0-3 — MCP exposes Ponneri as a service location
- **Observed:** `owner_provided`, `verifiedAt = null`, `needs_review`.
- **Files:** `src/lib/mcp/serviceLocations.ts`.
- **Decision:** must match the P0-1 outcome for Ponneri. The MCP answer and the site answer cannot differ.

### P0-4 — Blanket "South India" in the entity graph
- **Files:** `index.html` (`AdministrativeArea` entries in both `areaServed` lists; `#localbusiness` and Service descriptions).
- **Decision:** remove the blanket administrative area; the corridor `Place` and the state entries already carry the truthful scope.

---

## P1 — published contradictions with a clear correct answer

| # | Item | Files |
|---|---|---|
| P1-1 | "Branch Office" wording alongside corridor towns, against `NEAR_ME_DISCLAIMER` | `src/pages/Contact.tsx` |
| P1-2 | Ponneri visible on all 12 live pages — resolves automatically once P0-1 and P0-3 are settled | downstream of P0 |
| P1-3 | `Meenambakkam` listed as a standalone served City rather than bound to `core:maa-airport` | `index.html` |
| P1-4 | `/airport-transfers` at position 19.8 with 2,461 impressions — largest measured organic gap | `src/pages/AirportTransfers.tsx` (strengthen existing page only; no new page) |

---

## P2 — prose consistency

| # | Item | Files |
|---|---|---|
| P2-1 | "across South India" blanket wording (9 surfaces) | `src/components/PopularRoutes.tsx`, `src/components/Services.tsx`, `src/components/VoiceAssistant.tsx`, `src/data/blogPosts.ts`, `src/data/chennaiLocalities.ts`, `src/data/routeDetails.ts`, `src/pages/About.tsx`, `src/pages/LuxuryCarRental.tsx`, `src/pages/ServicesPage.tsx`, `src/pages/Sullurupeta.tsx` |
| P2-2 | Confirm `/sullurpet` and `/sullurupeta` resolve to one canonical URL | verification only |

---

## P3 — measurement coverage

| # | Item |
|---|---|
| P3-1 | Connect Bing Webmaster Tools to move Copilot/Bing from UNMEASURED to MEASURED |
| P3-2 | Establish a dated, per-query observation log for AI Overview / Gemini / ChatGPT Search / Perplexity, recording platform, query set, date, retrieval mode and limitations |
| P3-3 | Register `scripts/audit-regional-location-authority.mjs` in `scripts/audit-all.mjs` with `--strict`, so the P0 classes become a blocking gate. **Not registered yet — awaiting approval.** |

---

## Explicitly not recommended

Mass location pages · a page per unowned query · pages for Ponneri, Kavaraipettai, Gudur, Naidupeta or Venkatagiri · fake branches or addresses · additional GBP profiles · blanket South India coverage · keyword stuffing · AI-only schema · `llms.txt` as a ranking tactic · WebMCP expansion · changing any fact to improve a benchmark.
