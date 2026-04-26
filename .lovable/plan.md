# Audit Fix — Bring Pondicherry page in line with Phase 9–14

## Why

`src/pages/ChennaiToPondicherryTaxi.tsx` is a bespoke 1,120-line page (rich, hand-crafted SEO content). It bypasses `RoutePageTemplate`, so it missed every Phase 9–14 upgrade. Pondicherry is one of the highest-traffic routes, so this gap costs CTR and conversions.

**Don't** convert it to use `RoutePageTemplate` — that would destroy the unique long-form content (which is the very thing that ranks it). Instead, surgically inject the 4 new components and update the meta.

## Changes

### `src/pages/ChennaiToPondicherryTaxi.tsx`

1. **Imports (line 45–47)** — add `RelatedRoutes`, `TrustStrip`, `MobileStickyCTA`, `QuickEnquiryForm`.
2. **Meta title + description (lines 62–63)** — switch to CTR-optimised:
   - Title: `Chennai to Pondicherry Taxi ₹3,000 | One Way 40% Off`
   - Description: `Chennai to Pondicherry drop taxi from ₹3,000. 150 km via ECR, ~3.5 hr. 10K+ trips, 4.8★. Sedan, SUV, Tempo. Book now — call 84282 97982!`
3. **Insert `<TrustStrip />`** immediately after the hero `</section>` (line 528).
4. **Insert `<QuickEnquiryForm from="Chennai" to="Pondicherry" />`** + `<RelatedRoutes currentTo="Pondicherry" currentDistanceKm={150} />` just above the FAQ section (line 1042).
5. **Insert `<MobileStickyCTA onBook={scrollToBooking} whatsappMessage="Hi, I want to book a Chennai → Pondicherry drop taxi. Please share fare." />`** just before `</main>` close (line 1110).

Optional 40% OFF badge in hero — skip if it clutters the rich custom hero design.

## Optional follow-up (separate, lower priority)

- Re-attach `set_booking_reference` and `sanitize_booking_insert` as `BEFORE INSERT` triggers on the `bookings` table if the original behaviour is still wanted. (Not blocking — Quick Enquiry works without them.)

## Verification

- `tsc --noEmit` clean
- View `/chennai-to-pondicherry-taxi` — sticky bar appears on mobile, trust strip under hero, Quick Enquiry above FAQ, Related Routes section present
- View page source — meta title contains "40% Off"

One small loop. No DB changes, no new components.