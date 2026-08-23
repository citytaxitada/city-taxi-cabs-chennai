# CORE Corridors (pinned at 4)

Generated: 2026-08-23

## Chennai → Gummidipoondi

- State: Tamil Nadu
- Routes: CHENNAI_GUMMIDIPOONDI
- Forward: VERIFIED (CHENNAI_GUMMIDIPOONDI)
- Reverse: VERIFIED (/gummidipoondi-to-chennai-taxi)
- Evidence:
  - canonicalFact:CHENNAI_GUMMIDIPOONDI
  - route:/gummidipoondi-to-chennai-taxi (reverse knowledge asset v3.1)
  - src/data/reverseRouteContent.ts#gummidipoondi-to-chennai-taxi
  - src/data/forwardRouteKnowledge.ts (industrial visitor intelligence layer)
  - src/data/knowledgeEvidence.ts (Gummidipoondi verified fact block, 2026-08-16)

## Chennai → Sri City

- State: Andhra Pradesh
- Routes: CHENNAI_SRICITY, CHENNAI_AIRPORT_SRI_CITY
- Forward: VERIFIED (CHENNAI_SRICITY)
- Reverse: VERIFIED (/sricity-to-chennai-taxi)
- Evidence:
  - canonicalFact:CHENNAI_SRICITY
  - canonicalFact:CHENNAI_AIRPORT_SRI_CITY (owner-published fare, 2026-08-23)
  - route:/sri-city (dedicated hub page)
  - route:/chennai-airport-to-sri-city
  - route:/sri-city-employee-transport
  - src/data/sriCityHubPages.ts
  - src/data/reverseRouteContent.ts#sricity-to-chennai-taxi (v3.1)

## Chennai → Tada

- State: Andhra Pradesh
- Routes: CHENNAI_TADA
- Forward: VERIFIED (CHENNAI_TADA)
- Reverse: VERIFIED (/tada-to-chennai-taxi)
- Evidence:
  - canonicalFact:CHENNAI_TADA
  - route:/tada-to-chennai-taxi (reverse knowledge asset v3.1)
  - src/data/reverseRouteContent.ts#tada-to-chennai-taxi

## Chennai → Sullurupeta

- State: Andhra Pradesh
- Routes: CHENNAI_SULLURUPETA
- Forward: VERIFIED (CHENNAI_SULLURUPETA)
- Reverse: VERIFIED (/sullurupeta-to-chennai-taxi)
- Evidence:
  - canonicalFact:CHENNAI_SULLURUPETA
  - route:/sullurupeta (dedicated hub page)
  - route:/sullurupeta-to-chennai-taxi (reverse knowledge asset v3.1)
  - src/data/reverseRouteContent.ts#sullurupeta-to-chennai-taxi

Pondicherry and Nellore were evaluated and deliberately **not** promoted:
they remain SUPPORTED_DESTINATION nodes so that "core corridor" keeps its
operational meaning.
