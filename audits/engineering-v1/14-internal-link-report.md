# 14 · Internal Linking Report

## Findings

### L1 · Hub → spoke coverage (OK)
- `src/data/internalLinksMap.ts` centralises hub-spoke relationships.
- `src/data/topicGraph.ts` powers `TopicGraphBlock`.
- Footer links: districts, popular routes, services, legal.

### L2 · Anchor diversity (Medium)
Footer + PopularRoutes tend to use identical anchor text ("Chennai to X Taxi"). Introduce 2–3 anchor variants (`X cab from Chennai`, `Chennai → X drop taxi`) on hub → spoke links to reduce sameness.

### L3 · Depth (OK)
Every indexable page is ≤ 3 clicks from Home.

### L4 · Orphan detection (Medium)
Confirm `/hotel-comparison`, `/shop`, `/travel-guide`, `/best-practices` are linked from Header, Footer, or contextual copy. If not, they're orphans.

### L5 · Broken links (Requires Manual Verification)
Run a one-time link crawler on production (Screaming Frog or equivalent).

### L6 · Contextual links inside body copy (Medium)
Route pages should surface 3–5 in-body links to related routes + parent service. Verify template.

## Severity Roll-up
Critical 0 · High 0 · Medium 3 · Low 1
