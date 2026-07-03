# 24 · Technical Debt Register

Ranked by remediation priority. Effort is engineering-days.

## Critical
| ID | Item | Effort | Risk | Regression Risk |
|---|---|---|---|---|
| TD-C1 | `tsconfig strict:false` — no type safety enforcement (report 03-T1) | 8–12 d (phased) | High long-term defect rate | Medium — surfaces existing bugs |

## High
| ID | Item | Effort | Risk | Regression Risk |
|---|---|---|---|---|
| TD-H1 | Alias page components duplicating `/cab-booking-chennai` (RT1, S6, G1) | 0.5 d | Duplicate-canonical loss in GSC | Low |
| TD-H2 | Six Sri City hub URLs on one component — uniqueness unverified (RT2, G1) | 1 d | Duplicate cluster demotion | Low |
| TD-H3 | Oversized components > 800 LOC (A4, Q3) — 9 files | 5–8 d (refactor) | Reviewability, hidden bugs | Medium |
| TD-H4 | 22 `as any` in `SystemReportGenerator.tsx` (Q2) | 1–2 d | Runtime crashes on report edge cases | Low |

## Medium
| ID | Item | Effort | Risk | Regression Risk |
|---|---|---|---|---|
| TD-M1 | Production `console.*` residue (Q1) | 0.5 d | Log noise, minor perf | Low |
| TD-M2 | Missing `ErrorBoundary` around `<Routes>` (R2) | 0.25 d | White-screen on render error | Low |
| TD-M3 | `resubmit-sitemap` edge fn without JWT/rate-limit (SEC2) | 0.5 d | Abuse / cost | Low |
| TD-M4 | Google Maps API key restrictions unverified (SEC7) | 0.1 d | Key theft, quota drain | None |
| TD-M5 | Anchor-text sameness Footer/PopularRoutes (L2) | 0.5 d | Over-optimisation signal | Low |
| TD-M6 | Speakable + comparison-table expansion top 5 routes (AI2, AI3) | 1 d | Missed AI-Overview slot | Low |
| TD-M7 | Breadcrumb coverage every prerendered URL (RR1, SC5) | 0.5 d | Missing SERP breadcrumb | Low |
| TD-M8 | Icon-only Buttons without `aria-label` audit (A11Y1) | 0.5 d | WCAG button-name failures | Low |
| TD-M9 | OfferCatalog on `/tariff` + service hubs (EG2) | 0.5 d | Missed pricing rich result | Low |

## Low
| ID | Item | Effort | Risk | Regression Risk |
|---|---|---|---|---|
| TD-L1 | Delete stale `sitemap-{pages,routes,locations}.xml` (SM1) | 0.1 d | Accidental re-index | None |
| TD-L2 | Retire drafted edge functions (`batch-generate-content`, etc.) if unused (A6) | 0.25 d | Fewer moving parts | None |
| TD-L3 | Split monolithic `routeDetails.ts` (A3) | 2 d | Merge conflict risk | Low |
| TD-L4 | Add `preload as="image"` for LCP hero (P6) | 0.1 d | LCP gain | None |
| TD-L5 | AVIF variants for hero images (P4) | 0.5 d | Bandwidth savings | None |

**Totals:** 1 Critical · 4 High · 9 Medium · 5 Low
