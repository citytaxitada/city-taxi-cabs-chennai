# 08 — Entity / structured-data audit

Rule applied: **structured data must match visible content, and both must match the authority layer.** A place named only in schema is still a public claim.

## Site-wide graph (`index.html`, rendered on every page)

| Node | State | Verdict |
|---|---|---|
| `Organization` | consistent with `businessFacts` | OK |
| `#localbusiness` (`LocalBusiness` + `TaxiService`) | description says "across Chennai, Tamil Nadu and **South India**" | **P1 — blanket claim** |
| `#servicearea` (`GeoShape`) | description names **Ponneri** and **Gudur**; polygon `12.80,79.70 … 14.55,80.40` | **P0 — polygon and description exceed the claimed corridor** |
| `areaServed` list A (Service node) | Chennai, Sri City, Sullurupeta, Gummidipoondi, Tirupati, Nellore, TN, AP, **South India**, corridor Place | **P0 (South India)** |
| `areaServed` list B (LocalBusiness) | adds Tada, **Kavaraipettai**, **Ponneri**, **Redhills**, **Meenambakkam**, **Gudur**, Pondicherry, Bangalore, Vellore, India, **South India** | **P0 (Kavaraipettai, Ponneri, Gudur)** / P1 (Redhills, Meenambakkam) |
| `ContactPoint.areaServed: "IN"` | country-level contact scope | acceptable — contact reach, not service claim |
| `Breadcrumb`, `FAQ`, `Offer` nodes | no location claim beyond authority | OK |
| Review / AggregateRating | none emitted anywhere (verified by `audit-review-snippets.mjs`) | OK — policy holds |

## Why this is the highest-priority item

1. It is **site-wide**: every one of the 12 live pages fetched carries it.
2. It is **machine-first**: a crawler or grounded AI reading the graph learns a coverage story the visible pages do not support — Ponneri and Kavaraipettai have **no page at all**.
3. It is the **blocking dependency** for every expansion recommendation in `15`.

## Sub-classification of the unbacked places

| Place | Also visible on a page? | Authority | Resolution path |
|---|---|---|---|
| Ponneri | no page | `unclaimedIntentCandidates` → NOT_CLAIMED | owner decides: claim it (add authority node + evidence) **or** remove it from schema and MCP |
| Kavaraipettai | no page | NOT_CLAIMED | same |
| Gudur | no page | NOT_CLAIMED | same |
| Redhills | no page; on the Chennai→NH-16 route narrative | no node; arguably inside Chennai metro | classify as an en-route waypoint, not `areaServed` |
| Meenambakkam | MAA pages | covered in substance by `core:maa-airport` | rename/bind to the MAA node rather than a standalone City |
| South India | prose on 9 surfaces | explicitly `notClaimed#gap:south-india-blanket` | remove the blanket claim |

**No repair was performed.** Each row is a decision, not an edit.
