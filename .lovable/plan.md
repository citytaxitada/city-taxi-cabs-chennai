# Phases 9–14: Authority, Maps, CTR, Conversion, Linking, Tracking

## Scope Strategy

The brief mixes **code changes** (CTAs, schema, link weave, admin dashboard) with **strategy deliverables** (citation lists, outreach templates, GBP calendar, review templates). Strategy deliverables don't belong in the React codebase — they go to `/mnt/documents/` as a downloadable playbook PDF + companion CSVs. This keeps the bundle lean and gives you something you can hand to a VA/marketing team.

## Code Changes (in-app)

### 1. Route pages — sticky mobile CTA bar + trust strip (`RoutePageTemplate.tsx`)

- **Sticky bottom bar (mobile only)**: Call · WhatsApp · Book Now (always visible, hidden on desktop where buttons already work). 56px tall, semantic tokens.
- **Trust strip** under hero: "10,000+ trips · 4.8★ (2,450 reviews) · Since 2015 · 24/7 GPS tracked" — reuses existing schema numbers.
- **Discount badge** in hero: "40% OFF One-Way" pill (matches the brief's CTR title format).

### 2. Route page meta titles — CTR optimization

Current: `Chennai to {to} Cab ₹{sedan} | {distance}` (60 chars OK)
New: `Chennai to {to} Taxi ₹{sedan} | One Way 40% Off` (under 60, includes price hook + offer)
Description: keep existing pattern (already includes price + CTA + trust) — just inject "10K+ trips" trust factor.

### 3. Internal link weave — route ↔ route ↔ locality (`RoutePageTemplate.tsx`)

New "Related Routes" section (5 distance-similar routes) + "Pickup From" section (5 Chennai localities). Data sourced from `allRoutes.ts` (filter by ±100 km) and a small static `chennaiPickupAreas` list. Bidirectional: locality pages already link to routes via `internalLinksMap`.

### 4. Quick enquiry form (lead-flow friction reducer)

New `<QuickEnquiryForm />` component: name + phone + route only (3 fields, no date). Posts to existing `bookings` table with `status='pending'` and `service_type='enquiry'`. Embedded once on every route page above the FAQ. Uses existing Zod + reCAPTCHA stack.

### 5. Admin: Performance Tracking Dashboard

New tab in `SEODashboard.tsx` → "Rankings & Conversions":

- **Route performance table**: 48 routes × (indexable ✓, has-content ✓, has-FAQ ✓, internal-links count, last-modified)
- **Location performance table**: 96 TN locations × same columns
- **Top-20 keyword tracker**: editable list stored in a new `seo_keyword_tracker` table (admin manually inputs current SERP position weekly — no scraping API needed)
- **Conversion funnel** (from existing `bookings` table): enquiries → confirmed → completed by route, last 30 days

DB migration: one new table `seo_keyword_tracker` (keyword, target_url, position, checked_at, notes) with admin-only RLS.

## Documentation Deliverables (`/mnt/documents/`)

Generated as a single playbook bundle the user can hand to marketing/VA team:

1. `**citations-30-sites.csv**` — 32 directories with: name, URL, NAP fields required, submission type (form/email), priority (P1/P2/P3), notes
2. `**backlink-outreach-20-targets.csv**` — Chennai blogs, travel blogs, taxi/local-service directories with: site, contact, DA estimate, pitch angle
3. `**outreach-email-templates.md**` — 4 templates (cold pitch, guest post, citation request, broken-link)
4. `**gbp-domination-playbook.pdf**` — 30-day GBP calendar, 20 Q&A, 5 WhatsApp + 5 SMS review templates, 10 review-response templates, NAP standard
5. `**seo-phase9-14-summary.pdf**` — overview/index of everything above + how to use the new admin dashboard

## Out of Scope (intentional)

- **Live keyword rank scraping** — requires paid API (SerpAPI, DataForSEO). Admin enters positions manually for now; we can add an integration later.
- **Automated review-request sending** — WhatsApp Business templates already exist (`send-whatsapp-confirmation` edge fn); separate review-request automation can come in a follow-up loop.
- **Citation auto-submission** — most directories require manual form fills / phone verification.

## Verification

- `tsc --noEmit` clean
- All 48 route pages render with new sticky bar + related routes + quick enquiry
- New admin tab loads route/location tables with real counts
- 5 documents written to `/mnt/documents/` and presented as artifacts

This is one consolidated loop — no follow-ups needed unless you want the deferred items above.  
  
use the Drop taxi service  keyword where ever is possible Naturally not stuffy.