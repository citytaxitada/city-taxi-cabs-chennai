# 18b · Image Gap Checklist (Recommendation Only)

The current `ReverseRoutePage.tsx` template renders **zero images**. Every reverse
route ships text-only. This is a major AI-image-retrieval and Discover-surface gap.

## Recommended (additive) per route

| Asset | Purpose | Alt-text pattern |
|---|---|---|
| Origin pickup landmark photo (WebP, 1200×675) | Local expertise proof | `{from} taxi pickup at {landmark} — City Cabs Chennai` |
| NH-16 route map (SVG/WebP, 1600×900) | Journey intelligence | `{from} to Chennai route via NH-16 — {distance}, {duration}` |
| MAA airport terminal drop photo | Airport intelligence | `Chennai International Airport {terminal} drop from {from}` |
| Vehicle line-up (Sedan/SUV/Tempo) photo | Fleet transparency | `Sedan, SUV and Tempo Traveller fleet for {from} to Chennai drop taxi` |

## Metadata rules

- File name: descriptive kebab-case (`sricity-sez-gate-1-pickup.webp`) — not `IMG_1234`.
- WebP + `<img loading="lazy" width height>` to keep CLS clean.
- EXIF stripped (privacy + payload).
- Add `ImageObject` schema linked into the page WebPage `primaryImageOfPage`.
- No stock photos of unrelated airports.

## Ship-blocker

Do NOT ship without alt text; a missing/empty alt is worse than no image for AI retrieval.
