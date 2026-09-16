# Corridor Fact Fix + Google Profile Alignment

Two things confirmed by you:

1. Sullurupeta ↔ Sri City = **25 km / 45 min** (the 18 km / 25 min version is wrong).
2. Your live Google profile service-area list (from the screenshots).

## 1. Sullurupeta ↔ Sri City — one number everywhere

The wrong 18 km / 25 min / ₹450 version only lives in the pre-built page text for
the Sullurupeta page (the copy Google reads before the page loads). Correct it to
the published 25 km / 45 min · Sedan ₹1,200 · SUV ₹2,000 — in the page description,
intro, highlight lines and the two questions/answers.

## 2. The same page text has more stale numbers

While checking, the pre-built text for Sullurupeta and Sri City disagrees with your
published fare table in several other places:

| Trip | Pre-built page says | Published authority |
|---|---|---|
| Sullurupeta → Chennai Airport | 85 km · 1 h 45 m · ₹2,400 | 85 km · 2 hr · ₹3,500 |
| Sullurupeta → Tirupati | 95 km · 2 hr · ₹1,800 | 75 km · 1 hr 30 min · ₹3,200 |
| Sullurupeta → SHAR | 12 km · ₹350 | 18 km · 30 min · ₹1,800 |
| Chennai Airport → Sri City | 80 km · 1 h 45 m · ₹2,800 | 90 km · 2 hr 15 min · ₹3,000 |
| Tada Railway → Sri City | 12 km · ₹350 | 12 km · 20 min · ₹600 |

A visitor can see one price on the page and a different one in Google's snippet.
All of these get corrected to the published values. Nothing in the fare table,
booking or pricing changes — only the page text catches up to it.

The Sri City spoke pages (airport transfer, employee transport and the rest) repeat
₹2,800 for the airport run; those get the same correction so every surface agrees.

## 3. Google profile alignment

Your live profile lists: 517646, Nellore, Nayudupeta, Vellore, Mahabalipuram,
Tiruvallur, Kanchipuram, Chennai (twice), Sriperumbudur, Puducherry, Sullurupeta,
Kelambakkam, Tamil Nadu, Meenambakkam, Nanganallur, Gummidipoondi, Minjur, Ponneri,
Tada.

Recommended changes (you make them in the profile — I only produce the sheet):

- **Add Sri City** — your strongest corridor page, and it is missing.
- **Add Kavaraipettai** — now recorded on the site as a served town.
- **Remove the duplicate Chennai entry** and the bare postcode **517646**.
- **Keep** Nellore, Nayudupeta, Vellore, Mahabalipuram, Tiruvallur, Kanchipuram,
  Sriperumbudur, Puducherry — these read as drop destinations and Google allows
  them; the site will not claim stationed cars there, so there is no contradiction.
- Keep Meenambakkam, Nanganallur, Minjur, Kelambakkam as Chennai-area zones.

The alignment sheet in the project is rewritten to match this real list instead of
the shorter list I drafted before, so the sheet and the profile no longer disagree.

## 4. Guard so it cannot drift again

Extend the corridor check so the build fails if any pre-built page text states a
Sullurupeta/Sri City corridor distance, drive time or fare that differs from the
published fare table.

## Technical notes

- Edit the `/sullurupeta`, `/sri-city` and Sri City spoke blocks in
  `scripts/vite-plugin-prerender.mjs`; values sourced from
  `src/data/clusterLegFacts.ts` (single authority, unchanged).
- Rewrite `audits/gbp-corridor-alignment.md` against the observed live profile.
- Extend `scripts/audit-corridor-authority.mjs` with a prerender-vs-`clusterLegFacts`
  comparison for corridor pairs; keep it registered in `scripts/audit-all.mjs`.
- Untouched: pricing logic, booking, payments, analytics, auth, database, URLs,
  slugs, canonicals, robots, hreflang, sitemap, MCP transport. No new pages.
