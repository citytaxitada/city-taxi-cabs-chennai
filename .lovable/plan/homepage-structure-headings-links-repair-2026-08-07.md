# Homepage Structure, Headings & Links Repair

Seobility scores: Page structure 58%, Links 86%. I reproduced both against the live app and confirmed the exact causes.

## What the audit found (measured, not assumed)

**Headings — 65 on the page**
- 7 redundant H4s: `Outstation Cab Services Chennai: Key Features & Benefits`, repeated for each of the 7 services. Pure label text wearing a heading tag.
- 2 H1s exist in the static HTML that non-JS crawlers read: one in the SEO prerender block (`City Cabs Chennai — Outstation, Airport & One-Way Drop Taxi`) and one in the static hero (`Cabs in Chennai — Outstation & Airport Drop Taxi Service`). After hydration only one survives, so browsers look fine while crawlers see two.
- UI chrome using headings: `🍪 Cookie Consent` (H2), `Call me back in 5 minutes — no email needed` (H2), `Ready to Book Your Ride?` (H3 CTA).
- FAQ hierarchy is flat: category labels (`Booking`, `Airport`, `Pricing`) and the questions under them are both H3, so no parent/child relation.

**Links — 142 total, 130 internal, 9 external**
- 8 anchors with very long text because a whole card is wrapped in one link, e.g. `Most BookedPopularChennaiTirupatiDaily darshan trips · Pre-paid temple drop📍 135 km⏱️ 2.5 hoursFare from₹3,500Book Now` and `OMR (Old Mahabalipuram Road)South ChennaiTidel Park, SIPCOT IT Park`.
- Repeated anchor text across header, sticky nav and footer: `Home` ×3, `Airport Transfers` ×3, plus `Services`, `Tariff`, `Locations`, `Contact`, `One Way Cab`, `Service Network` ×2 each.
- External links are thin (9, mostly own social profiles). All already carry `rel="noopener noreferrer"` and aria-labels — no security/accessibility issue there.

## The fix

### 1. Heading count and hierarchy
- `Services.tsx`: turn the 7 `Key Features & Benefits` H4s into a styled paragraph label — identical look, 7 fewer headings.
- `Services.tsx`: `Ready to Book Your Ride?` becomes a styled paragraph (it is a CTA, not a section).
- `CookieConsent.tsx` and `HomepageQuickCallback.tsx`: replace their H2s with `<p>` plus `aria-labelledby` on the dialog/section so accessibility is preserved.
- `FAQ.tsx`: category labels stay H3, questions drop to H4 — restores a proper H2 → H3 → H4 tree. FAQ JSON-LD is untouched.
- Net result: 65 → about 47 headings, exactly one H1 per level of the tree.

### 2. Single H1 for crawlers
- `index.html`: keep the hero H1 as the page H1 and demote the prerender SEO block's H1 to an H2 (its text is retained as supporting copy). No visible change, no copy loss, LCP element untouched.

### 3. Card links with long anchor text
Convert full-card links to the "stretched link" pattern in `PopularRoutes.tsx` (4 priority route cards) and `ServiceCoverage.tsx` (locality cards):
- The `<a>` wraps only the route/locality title, giving a short descriptive anchor such as `Chennai to Tirupati taxi` or `Velachery cabs`.
- The anchor gets an absolutely positioned overlay (`after:absolute after:inset-0`) so the entire card stays clickable and the 48×48 touch target rule holds.
- Card visuals, badges, fares and hover states stay exactly as they are.

### 4. Anchor-text diversity
- Footer navigation switches to descriptive variants where the header already uses the plain term: `Chennai cab tariff`, `Chennai airport taxi transfers`, `One-way drop taxi Chennai`, `Chennai service network`, `Contact City Cabs Chennai`. Header and sticky nav keep the short forms for usability.
- Removes the duplicate-anchor warning without changing any URL.

### 5. External link authority (small, safe addition)
- Add 2 authoritative outbound references in the footer resources column (Chennai International Airport / AAI, Tamil Nadu Transport Department) with `rel="noopener noreferrer"` and descriptive anchors. Improves the external-factors signal without touching existing links.

## Verification
- Re-run the headless heading/link counter to confirm: 1 H1 in static HTML and in the DOM, heading count under 50, no anchor over 60 characters, duplicate-anchor list reduced to navigation-only entries.
- Run `scripts/audit-seo-uniqueness.mjs` and `scripts/validate-prerender.mjs` to confirm no regression in prerendered output.

## Scope guarantees
No URL, canonical, schema, pricing or copy changes. Every edit is presentational or tag-level, reversible file by file.
