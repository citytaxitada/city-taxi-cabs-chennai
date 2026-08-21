# 06 · City Taxi — Current Published State Snapshot (read-only)

Snapshot of https://citytaxi.co.in/ fetched 2026-08-21 10:41 UTC. Non-www → www (301 to `https://www.citytaxi.co.in/`). Nothing modified.

## 1 · Platform / hosting

| Signal | Value |
| --- | --- |
| Final URL | https://www.citytaxi.co.in/ |
| HTTP | 200 |
| Server | cloudflare (Cloudflare CDN/proxy) |
| Backend | PHP (PHPSESSID cookie) · `lang=en_GB` cookie |
| Cache | cf-cache-status DYNAMIC · no-store/no-cache |
| Security | HSTS preload, nosniff, X-Frame-Options SAMEORIGIN, CSP present |
| Generator meta | none observed in homepage head |

## 2 · Homepage schema (JSON-LD present)

- **LocalBusiness** — `name: "City Taxi"`, `url: https://citytaxi.co.in`, telephone **`!PHONE_NUMBER!`** (literal placeholder), address `First Floor, Thamarai Illam, 12/20, 16th St, Nehru Colony, Pazhavanthangal`, Chennai, Tamil Nadu 600061, geo 12.990722 / 80.186773, areaServed Chennai/Sri City/Tada/Sullurupeta/Gummidipoondi/Pondicherry/Tirupati/Sri Kalahasthi, openingHours Mo-Su 00:00-23:59, sameAs (Facebook + others).
- **Service** — serviceType "Taxi Booking Service", provider = LocalBusiness "City Taxi" (same address), areaServed "Chennai and Tamil Nadu".
- **BreadcrumbList**, **WebSite** (SearchAction `?s={search_term}`), **WebPage**, **FAQPage** (3 questions).

## 3 · Identity / contact findings

| Field | Value |
| --- | --- |
| @id | none explicit on LocalBusiness (no @id, no hasMap) |
| brand / alternateName | not expressed |
| hasMap / CID references | **NONE found** in fetched pages (cid refs: set()) |
| sameAs | Facebook (www.citytaxi.co.in) + social handles |
| telephone (schema) | `!PHONE_NUMBER!` placeholder (unresolved) |
| telephone (page text) | +91 84282 97982 (matches City Cabs phone) |
| email | none detected in homepage |
| address | Pazhavanthangal (Profile B) — Profile C Kannambakkam address not seen on homepage |

## 4 · Pages not separately captured

About / contact / airport / Sri City / Gummidipoondi sub-pages were not exhaustively crawled in Phase 0 (read-only homepage capture). A full per-page JSON-LD crawl belongs to the Phase 4 write-path pass once the site is reachable for edits.

## 5 · Phase-0 relevance

- No CID on citytaxi.co.in means there is no *cross-domain CID conflict* to clean; the two City Taxi CIDs (B: 12627201769963955742, C: 5986832973508693242) are not yet published on the site.
- The `!PHONE_NUMBER!` placeholder and Pazhavanthangal-only address are content/schema issues for Phase 4, out of Phase 0 scope.
