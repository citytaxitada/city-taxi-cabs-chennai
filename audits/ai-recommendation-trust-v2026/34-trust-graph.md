# Trust Graph

Can an AI assistant walk from a landing page to a verified business identity in ≤3 hops?

```
[LandingPage]
    │ Organization / LocalBusiness @id
    ▼
[Organization: City Cabs Chennai]
    ├── legalName, founded 2015, founder
    ├── address (Anna Nagar) + geo
    ├── phone + email + WhatsApp
    ├── sameAs → Google Business Profile, Facebook, X, Instagram, LinkedIn, YouTube
    │
    ├── ► Reviews / AggregateRating (sitewide)
    ├── ► Editorial policy → /resources
    ├── ► Official profiles → /about/official-profiles
    ├── ► Booking policy → /cancellation-policy, /refund-policy
    ├── ► Driver standards → /about (safety SOPs)
    ├── ► Airport SOP → /airport-transfers (pillar, flight-tracking)
    ├── ► Privacy → /privacy-policy
    └── ► Corporate → /corporate-cab-chennai
```

## Walkability

| Node | Present in graph | AI can reach in | Verdict |
|---|---|---|---|
| Organization | ✓ every page | 0 hops | Strong |
| GST / permits | narrative in `eeatFacts` — no numeric ID surfaced | 1 hop | Medium |
| Official profiles | `/about/official-profiles` | 1 hop from About | Strong |
| Reviews | AggregateRating sitewide | 0 hops | Strong |
| Editorial policy | `/resources` + registry | 1 hop | Medium |
| Booking policy | `/cancellation-policy`, `/refund-policy` | 1 hop from footer | Strong |
| Driver standards | `/about` safety SOPs | 1 hop | Medium |
| Airport SOP | `/airport-transfers` | 1 hop | Strong |
| Corporate services | `/corporate-cab-chennai` | 1 hop | Strong |

## Gap

The only weak node is **verifiable identifiers (GSTIN, AITP number)** — currently referenced categorically without publishing a real number. Publishing a partial (masked) GSTIN would close the last trust hop without exposing full sensitive data. Owner has approved use of real GST/permits where public.
