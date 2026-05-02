## Sitemap verification result

All 3 priority routes are already correctly listed in `public/sitemap-routes.xml`:

```text
Line 11: https://cabschennai.in/chennai-to-pondicherry-taxi
Line 17: https://cabschennai.in/chennai-to-tirupati-taxi
Line 23: https://cabschennai.in/chennai-to-bangalore-taxi
```

No sitemap change needed.

## The real problem with the current homepage Top Routes block

`src/components/PopularRoutes.tsx` renders each route as a `<Card>` with an `onClick` that opens a React modal. There is **no `<a href>` to the destination page**, so Googlebot crawling the homepage sees zero internal links pointing to `/chennai-to-tirupati-taxi`, `/chennai-to-pondicherry-taxi`, or `/chennai-to-bangalore-taxi`. This is why Step 3 of the SEO plan (strengthen internal linking) matters — the cards look interactive but pass no link equity.

## Plan: rebuild the Top Routes block

### 1. Add a "Priority Routes" hero strip at the top of `PopularRoutes.tsx`

A 3-column card row above the existing 9-card grid, dedicated to the priority pages, each as a real `<Link to="/...">` anchor (crawlable by Google):

```text
+--------------------+--------------------+--------------------+
| Chennai → Tirupati | Chennai → Pondi    | Chennai → Bangalore|
| 135 km · 2.5 hr    | 150 km · 3 hr      | 350 km · 6 hr      |
| From ₹3,500        | From ₹3,000        | From ₹6,500        |
| [Book Now] →       | [Book Now] →       | [Book Now] →       |
+--------------------+--------------------+--------------------+
```

- Each card is wrapped in `<Link to="/chennai-to-tirupati-taxi">` (etc.) so Google sees direct anchor links with descriptive anchor text ("Chennai to Tirupati Taxi").
- Visually distinguished with the brand primary border + subtle gradient to mark them as priority destinations.
- Includes "Most Booked" / "Popular" / "Premium Route" badges for trust.

### 2. Convert the existing 9 popular-route cards from modal-only to dual-action

Keep the modal preview (good UX) but **add a real `<Link>` overlay** so Google sees an anchor for every route. Pattern:

- Card body becomes `<Link to={routeDetail.slug}>` for SEO.
- A small "Quick Preview" button inside still opens the modal for users who want details before navigating.
- Anchor text is the destination name, not "View Details" — gives Google semantic context.

### 3. Add a contextual text paragraph above the priority strip

One concise paragraph (~60 words) that names the 3 priority routes inline as anchor links inside flowing prose. Example:

> "Our most-booked outstation services are [Chennai to Tirupati taxi](/chennai-to-tirupati-taxi), [Chennai to Pondicherry taxi](/chennai-to-pondicherry-taxi), and [Chennai to Bangalore taxi](/chennai-to-bangalore-taxi) — together accounting for over 60% of our daily bookings."

This gives Google a second contextual anchor to each priority page (anchors inside body text carry strong relevance signals).

### 4. Footer top-routes block (small addition)

Add a tiny "Top Outstation Routes" mini-list in the Footer (3 links) so every page on the site — not just the homepage — passes link equity to the priority routes.

## Files to change

- `src/components/PopularRoutes.tsx` — add priority strip, contextual paragraph, convert cards to anchored links.
- `src/components/Footer.tsx` — add 3-link "Top Routes" mini block.
- `src/data/routeDetails.ts` — verify slugs for the 3 priority routes (read-only check; edit only if a slug is missing).

## What this delivers

- 3 crawlable anchor links to each priority route from the homepage (priority strip + contextual paragraph + existing converted card = ~3 internal links per priority page from `/`).
- 3 site-wide anchor links via the footer (every page links to the priority routes).
- Modal UX preserved for users who want a quick preview without navigating.
- No sitemap change needed (already correct).
- No design system violations — uses existing tokens, no new colors.

## Out of scope

- Generating new copy for the priority route pages themselves (that's a separate content task).
- Changing the modal contents or `RouteDetailModal` component.
- Submitting URLs to Google Search Console (manual user action per the SEO plan Step 2).