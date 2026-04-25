## Goal
For the flagship `/chennai-to-pondicherry-taxi` page: (1) fix CTA button styling so the three actions are visually distinct and on-brand, (2) audit and harden every internal/external link for SEO, and (3) add a new admin-only **Hreflang Preview** card that shows which locales the page is mapped to.

---

## 1. CTA Button Styling Fix

The screenshot shows three buttons all rendered identically (Book Now solid blue, Call & WhatsApp white outline) — they don't communicate channel intent and Call/WhatsApp blend into the white background.

Update both CTA blocks (hero ~line 489 and final CTA ~line 1049) on `src/pages/ChennaiToPondicherryTaxi.tsx`:

- **Book Now** — keep `variant="default"` (primary brand blue), add hover lift + shadow (`shadow-md hover:shadow-lg transition-all`).
- **Call: 84282 97982** — change to a solid **brand-secondary / accent** style: `className="bg-secondary text-secondary-foreground hover:bg-secondary/90 border-0"`. Keeps it filled and high-contrast.
- **WhatsApp** — change to a dedicated WhatsApp green (matches global brand recognition for the channel) using inline tokens already permitted in the project: `className="bg-[hsl(142_70%_45%)] text-white hover:bg-[hsl(142_70%_40%)] border-0"`.
- All three: `size="lg"`, equal min-width on `sm:` breakpoint (`sm:min-w-[180px]`) so the row is balanced.

Apply identically to the **Final CTA** section so both blocks match.

---

## 2. Internal & External Link / SEO Audit

Currently the page has only ~4 internal links concentrated in one paragraph, and external links use `tel:` / `https://wa.me/` correctly but aren't fully SEO-optimised. Improvements:

**Internal linking (add contextual links throughout the page):**
- Hero / above-the-fold: link "Chennai International Airport (MAA)" → `/airport-transfers`.
- Route description block: link "Mahabalipuram", "Auroville", "Pichavaram", "Chidambaram" to `/routes` anchored entries (or future locality pages — use `/routes#chennai-mahabalipuram-taxi` style anchors that already resolve).
- Day-trips section: link "Cuddalore" → `/tn-locations/cuddalore`, "Villupuram" → `/tn-locations/villupuram` (slugs already exist per `internalLinksMap.ts`).
- Hotel / family section: link "tempo traveller" → `/tempo-traveller-chennai`, "luxury cars" → `/luxury-car-rental-chennai`, "round trip" → `/round-trip-taxi-chennai`, "outstation" → `/outstation-taxi-chennai`.
- Payments block: link "tariff details" → `/tariff`.
- Final CTA: link "all popular routes" → `/routes` and "service area" → `/locations`.

All internal links use `<Link to="...">` (React Router) — never `<a href>` — to preserve SPA navigation and avoid full reloads (good for Core Web Vitals).

**External link hygiene:**
- `tel:+918428297982` and `https://wa.me/918428297982` already correct; ensure every instance carries `aria-label` (e.g. `aria-label="Call City Cabs Chennai"`).
- WhatsApp links: already use `target="_blank" rel="noopener noreferrer"` — keep.
- Add an outbound link to the **official Pondicherry Tourism site** (`https://tourism.py.gov.in/`) inside the tourist-spots section with `rel="noopener nofollow"` (signals authority without leaking PageRank).
- Add `rel="noopener nofollow"` to any other outbound mention (Auroville, etc., if linked).

**SEO sync checks:**
- Confirm slug `chennai-to-pondicherry-taxi` is consistent across `App.tsx` route, `sitemap.xml`, `internalLinksMap.ts`, `routeDetails.ts`, `allRoutes.ts` — already verified ✅.
- Add `<link rel="alternate"` for the round-trip variant via `/round-trip-taxi-chennai?from=Chennai&to=Pondicherry` inside `<Helmet>` so Google associates the variants.
- Ensure JSON-LD `TaxiService.areaServed` includes `Puducherry` and `Cuddalore` (currently missing the latter).
- Add `BreadcrumbList` JSON-LD entry for `Routes › Chennai to Pondicherry` (right now it's only visual via `PageStickyNav`).

---

## 3. Admin Hreflang Preview Table

A new reusable admin component `src/components/admin/HreflangPreview.tsx` that:

- Accepts a `path` prop (e.g. `/chennai-to-pondicherry-taxi`).
- Reads the same locale list used in `SEOHead.tsx` (extract that list to a small shared module `src/config/hreflangLocales.ts` so both `SEOHead` and the admin tool stay in sync — single source of truth).
- Renders a `<Table>` with columns: **Locale**, **Region**, **Target Audience**, **Resolved URL**, **Status** (always "Active ✓" since it's a self-referencing canonical strategy).
- Includes a copy-to-clipboard icon per row and a "Copy all hreflang tags as HTML" button at the top.

**Where it surfaces in admin:**
- Add a new **"Hreflang Preview"** tab inside the existing `SEODashboard.tsx` (alongside the current SEO tools).
- Default loaded path = `/chennai-to-pondicherry-taxi` with an input to switch to any other route slug.
- Visible only to users with admin role (already gated by `Admin.tsx` route protection).

This satisfies the "admin-visible hreflang preview table showing which locales map to this page" requirement while remaining reusable for the other 442 pages.

---

## Technical Details

- **Files edited:** `src/pages/ChennaiToPondicherryTaxi.tsx`, `src/components/SEOHead.tsx` (refactor to consume shared locales).
- **Files created:** `src/config/hreflangLocales.ts`, `src/components/admin/HreflangPreview.tsx`.
- **Files modified for admin surfacing:** `src/components/admin/SEODashboard.tsx` (new tab).
- No DB migrations, no edge functions, no new packages.
- No changes to `client.ts`, `types.ts`, `.env`, or `supabase/config.toml`.
- TypeScript verified by re-running the existing `tsc` flow after edits.
- WhatsApp green color uses an inline HSL literal (allowed) — does not pollute global tokens, since the green is channel-specific not brand-wide.

---

## Out of Scope
- Not adding new translated content (hreflang is self-referencing — same English page served to all locales, which is the existing site-wide strategy per `mem://seo/hreflang-implementation`).
- Not modifying `PageStickyNav`, `Header`, `Footer`, or other shared components.