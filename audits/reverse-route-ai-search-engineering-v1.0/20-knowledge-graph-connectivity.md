# 20 · Knowledge Graph Connectivity

Entity presence alone doesn't drive AI retrieval — **edges** do. This report
maps the relationship graph each reverse route projects vs. what's actually
grounded in copy or JSON-LD.

## Reference graph (target)

```mermaid
graph LR
  City[Origin City] --> Corridor[NH-16 Corridor]
  City --> SEZ[SEZ / SIPCOT / APIIC]
  SEZ --> Employer[Kimberly-Clark / Daikin / LG / PepsiCo / Kellogg]
  City --> Landmark[Pulicat Lake / SHAR / Tada Falls / Krea]
  Corridor --> MAA[Chennai Intl Airport MAA]
  MAA --> T1[Terminal 1 Domestic]
  MAA --> T4[Terminal 4 International]
  City --> Chennai
  Chennai --> Hubs[T-Nagar / Anna Nagar / OMR / Egmore / Central]
  Provider[City Cabs Chennai] -->|providesService| Route[Origin → Chennai Drop Taxi]
  Route --> Fleet[Sedan / SUV / Tempo Traveller]
  Route --> Policy[GST Invoice / Inter-State Permit / 24x7]
```

## Edge coverage summary

See `20-knowledge-graph-edges.csv` for per-route rows. Common gaps across all 5 reverse routes:

- **`inSchema=no` on every edge** except the trivial Provider→Route link. The template's
  `TaxiService` node lists only two `areaServed` cities and no `knowsAbout` /
  `sameAs` targets. Adding `knowsAbout: [Place(MAA), Place(SEZ), Place(NH-16)]`
  and `sameAs` Wikipedia/Wikidata URLs for MAA, NH-16, Sri City SEZ closes this
  in a single JSON-LD append.
- **Terminal edges are text-only.** No route emits `Place` sub-nodes for T1/T4
  under the airport entity — losing the MAA→Terminal edge Gemini uses to
  disambiguate.
- **Employer edges are broken on non-Sri City routes.** Gummidipoondi SIPCOT
  mentions no tenant names → Google can't project the industrial-employer
  cluster from the page.

## Recommended (additive) fix

Extend the TaxiService JSON-LD graph with a `knowsAbout` array pointing at
canonical Wikidata URIs — no on-page copy change required:

```json
"knowsAbout": [
  { "@type": "Airport", "name": "Chennai International Airport", "iataCode": "MAA",
    "sameAs": "https://www.wikidata.org/wiki/Q503667" },
  { "@type": "Place", "name": "NH-16 (Chennai–Kolkata Highway)",
    "sameAs": "https://en.wikipedia.org/wiki/National_Highway_16_(India)" }
]
```
