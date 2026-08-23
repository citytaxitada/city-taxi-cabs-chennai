# CORE Service Areas

Generated: 2026-08-23

## Chennai

Evidence: HIGH · Services: LOCAL_RENTAL, AIRPORT_TRANSFER, ONE_WAY, ROUND_TRIP, OUTSTATION, GROUP_TRANSPORT

- src/data/businessFacts.ts#headquarters (Anna Nagar West, Chennai 600101)
- src/data/businessFacts.ts#serviceAreas ("Chennai (all zones)")
- src/data/chennaiPickupAreas.ts (first-party pickup-zone register)
- route:/ (homepage booking surface, src/App.tsx)
- route:/tariff (published Chennai local + outstation rate card)

## Chennai International Airport (MAA)

Evidence: HIGH · Services: AIRPORT_TRANSFER, ONE_WAY, ROUND_TRIP, GROUP_TRANSPORT

- src/data/airportFacts.ts (AAI terminal register: T1/T4 domestic, T2 international)
- src/data/airportAnswers.ts (first-party airport answer layer)
- route:/airport-transfers (dedicated MAA hub page, src/App.tsx)
- route:/chennai-airport-drop-taxi
- canonicalFact:CHENNAI_AIRPORT_SRI_CITY
- canonicalFact:CHENNAI_AIRPORT_PONDICHERRY
