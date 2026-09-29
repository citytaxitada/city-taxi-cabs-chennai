# Gummidipoondi cluster: search, entity and service-area audit (2026-09-29)

Audit only. No code changed. Search data comes from your Google Search Console account (last 90 days, 2026-06-29 to 2026-09-26) and Google's stored index status for each URL. The page checks used the current built site.

## 1. Headline finding
**Google has not indexed /gummidipoondi yet.** Its status is "Discovered – currently not indexed": Google knows the URL from the sitemap but has never crawled it. That alone explains why the hub has no visibility. It is not a content, penalty or cannibalisation verdict. Google hasn't read the page yet.

## 2. Page-level status (Search Console)

| URL | Index status | Last crawl | Impressions (90 d) | Clicks | Avg position | Google canonical | Sitemap |
|---|---|---|---:|---:|---:|---|---|
| /gummidipoondi | **Discovered, not indexed** | never | no reported data | 0 | n/a | none chosen | priority sitemap |
| /chennai-to-gummidipoondi-taxi | Indexed | 2026-09-19 | 212 | 1 | 8.8 | self | long-tail sitemap |
| /gummidipoondi-to-chennai-taxi | Indexed | **2026-07-19** (before recent fixes) | 38 | 0 | 12.7 | self | priority sitemap |

Hub classification: **C. insufficiently discovered**. It may also be **E. too new**, since the hub was rebuilt recently. No sign of A, B or D, because the page has not been read.

## 3. Query coverage (only queries Google reported)
- "gummidipoondi to sri city / sricity distance" (all variants): ~590 impressions, 1 click, position 7–8. **Google shows /sri-city**, not the hub.
- "chennai airport to gummidipoondi (distance)": 16 impressions, position 9.5–11, shown on /airport-transfers.
- "gummidipoondi (new) airport": 3 impressions, shown on the homepage.
- No reported data for: Gummidipoondi taxi / cab / call taxi / local cab / SIPCOT taxi / industrial cab, or Gummidipoondi to Tada, Ponneri, Sullurupeta, Nellore, Tirupati or Tirumala. "No reported data" means low or no volume, or no ranking. It is not proof of zero searches.
- The forward route page's 212 impressions have no query-level rows (Google hides low-volume queries), so I can't name them.

The demand that exists right now is mostly **distance** searches (Gummidipoondi ↔ Sri City). /sri-city captures it, and that is a reasonable match, not harmful cannibalisation.

## 4. Why the forward route does better than the hub and the reverse route
- The forward route is indexed, recently crawled and linked from a blog post that Google indexed (its referring URL).
- The hub has never been crawled, so it cannot compete.
- The reverse route was last crawled 2026-07-19, so Google still holds an old version. Its 38 impressions at position 12.7 match that.
- All three pages are linked from about 490 pages, but through sitewide navigation or footer blocks. Those count as weak signals. Very few contextual, in-text links point to the hub.

## 5. Physical presence and entity check

| Location | What the code says | Classification |
|---|---|---|
| Gummidipoondi | "service area with a stationed fleet", and says 3 times that there is **no walk-in office, counter or taxi stand** | Stationed fleet / operating hub (owner-intended). **No office claim: correct** |
| Ponneri | Destination (22 km, ₹1,000 / ₹1,600) and areaServed | Verified service area. The "stationed fleet" wording for Ponneri is **not** published: correct until confirmed |
| Kavaraipettai, Elavur, Madharpakkam, Bypass | Geography along NH-16 only | Geographic context only: correct |
| Thatchoor | **Not mentioned anywhere on the hub** | Not published: correct (unverified) |
| SIPCOT / Manallur | Cited from public SIPCOT records; travel "to" these areas | Public fact plus service area: correct |
| Voltas | "among them in public regulatory records", explicitly marked as a geographic/business reference only | Public fact. **Not presented as a client: correct** |
| Sri City, Tada, Sullurupeta, Nellore | Destinations with fares | Owner-confirmed commercial facts |

Schema:
- The hub's structured data is a TaxiService and a Service, both with `provider` pointing to the existing organisation (`#organization`).
- There is **no LocalBusiness node, no address and no Gummidipoondi phone number**.
- The coordinates are labelled service-area context and are used only for a map link.
- None of this says "we have an office here". It is correct.

One gap: the page served before scripts run contains only the FAQ structured data. The TaxiService/Service data is added after scripts run, so Google sees it only if it renders the page.

## 6. Fare check (hub versus official figures)
Every figure below matches the official figures: Sullurupeta town and railway station 32 km at ₹2,200 / ₹3,300; Tirupati 114 km at ₹3,800 / ₹6,000; Tirumala 134 km at ₹4,200 / ₹6,600; Chennai and MAA ₹1,800 / ₹2,800; Sri City 32 km at ₹1,500 / ₹2,500; Tada 24 km; Ponneri 22 km at ₹1,000 / ₹1,600; Nellore 110 km at ₹3,800. None of the old figures (35 km railway station, ₹6,700, 140 km) appears on the hub. The official fare check already passes in the audit script.

## 7. Nearby-area pages
No new pages are justified today. There is no reported search demand for Kavaraipettai, Thatchoor, Elavur, the Bypass or Manallur as cab-booking searches, and there are no first-party facts that would make a page distinct. Pages built on those names would be doorway pages. Ponneri could justify a page later, but only once its stationed-fleet status is confirmed and there is demand. Keep all of them as context inside the hub.

## 8. Answer-engine check
The hub directly answers:
- taxi availability
- the Chennai fare
- the MAA fare
- Sri City
- Tirupati and Tirumala
- SIPCOT and Manallur
- office versus stationed fleet (in its FAQ and visible text)

It is also listed in llms.txt. The content is fine. The page just isn't indexed.

## 9. Recommended next steps (smallest scope, if you approve a build)
1. **You, in Search Console:** run URL Inspection → "Request indexing" on /gummidipoondi and /gummidipoondi-to-chennai-taxi. I can't do this through the API.
2. Add 3–5 **in-text contextual links** to /gummidipoondi from pages Google already indexes and shows for Gummidipoondi searches: /sri-city (the "Gummidipoondi ↔ Sri City distance" answer), /airport-transfers (the MAA → Gummidipoondi row), /chennai-to-gummidipoondi-taxi and the blog post that already links the forward route. Use natural anchor text, with no new claims.
3. On /sri-city, add one plain distance line for Gummidipoondi ↔ Sri City (32 km, already official) linking to the hub. That turns the ~590 existing impressions into a path to the hub.
4. Include the TaxiService/Service structured data in the prerendered HTML of /gummidipoondi, so Google sees it without rendering the page.
5. Move /chennai-to-gummidipoondi-taxi into the same priority sitemap as the other two pages (it is currently in the long-tail sitemap).

No new pages, no LocalBusiness node, no office wording, no fare changes, and no claims about Thatchoor or Ponneri.

## 10. What cannot be confirmed from here
- Live Google rankings for queries with no reported data.
- Maps / Business Profile visibility (Search Console covers web search only).
- The cause of the delayed crawl beyond "discovered but not yet crawled". Google does not report a reason.
