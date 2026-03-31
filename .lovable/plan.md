

# Luxury Car Rental Landing Page + Booking Integration

## Overview
Three changes: (1) New luxury car rental landing page at `/luxury-car-rental-chennai`, (2) Add "Luxury" service type pill in the booking form, (3) Add luxury service entry to the Services component.

---

## 1. New Landing Page: `src/pages/LuxuryCarRental.tsx`

**Route**: `/luxury-car-rental-chennai`

**Structure** (follows existing page patterns like `BookReliableCab.tsx`):
- `SEOHead` + `Helmet` with meta title (~58 chars), description (~155 chars), keywords targeting: *luxury car rental Chennai*, *Innova Crysta hire*, *Toyota Fortuner rental*, *Mercedes rental Chennai*, *drop taxi service*, *one way cab booking*, *drop cab service from Chennai airport*, *private car hire India*, *premium cab booking Chennai*
- JSON-LD schema: `TaxiService`, `Service` (Luxury Car Rental), `LocalBusiness` with nested `AggregateRating`, `BreadcrumbList`, `FAQPage`, `Vehicle` offers
- `Header` + `PageStickyNav` with breadcrumbs
- **Hero section**: "Luxury Car Rental in Chennai" with WhatsApp CTA button
- **Fleet section**: 6 cards — Innova Crysta, Innova Hycross, Toyota Fortuner, Mercedes C-Class, Mercedes E-Class, Luxury Tempo Traveller, Toyota Vellfire — each with specs, capacity, and WhatsApp "Book Now" CTA
- **International traveler section** (~300 words): naturally integrates keywords (*drop taxi service*, *one way cab booking*, *drop cab service from Chennai airport*, *pre-book luxury taxi India*, *NRI airport transfer*)
- **Why Choose Our Luxury Fleet** section: comfort features, corporate billing, multilingual drivers
- **FAQ section**: 5-6 unique questions targeting luxury + international intent
- **Tariff placeholder**: "View Luxury Tariff" button linking to `/tariff` (provision for future dedicated luxury tariff section)
- Lazy-loaded `Footer`

**SEO standards applied**:
- Hreflang via `SEOHead` component (21 regional variants)
- Self-referencing canonical
- Geo tags
- Freshness signals (dateModified)
- All CTAs → WhatsApp link (`https://wa.me/918428297982?text=...`)

## 2. Add "Luxury" Service Type to Booking Form

**File**: `src/components/Hero.tsx` (lines 356-376)

Add a 5th pill to the service type selector:
```
{ value: "luxury", label: "Luxury", icon: Crown }
```

Import `Crown` from lucide-react. When "Luxury" is selected, the booking form behaves like outstation-oneway (pickup/drop locations, date/time). The `QuotationModal` will receive `serviceType="luxury"` — for now it can fall back to outstation pricing until a dedicated luxury pricing tier is added.

## 3. Add Luxury Service to Services Component

**File**: `src/components/Services.tsx`

Add a 7th service entry to the `services` array:
```
{
  icon: Crown,
  title: "Luxury Car Rental Chennai",
  slug: "luxury-car-rental",
  shortDescription: "Premium luxury vehicles including Innova Crysta, Fortuner, Mercedes, and Vellfire...",
  fullDescription: "~200 words covering luxury fleet, international travelers, corporate events...",
  features: ["Innova Crysta & Hycross", "Toyota Fortuner & Vellfire", "Mercedes C-Class & E-Class", "Luxury Tempo Traveller", "Chauffeur-Driven Service", "Corporate & Wedding Bookings"],
  keywords: "luxury car rental Chennai, Innova Crysta hire, premium cab booking, Mercedes rental Chennai"
}
```

## 4. Route Registration

**File**: `src/App.tsx`

Add lazy import and route:
```
const LuxuryCarRental = lazy(() => import("./pages/LuxuryCarRental"));
// Route:
<Route path="/luxury-car-rental-chennai" element={...} />
```

## 5. Navigation Links

- Add link in `Header.tsx` service pages dropdown
- Add quick link pill in `Hero.tsx` nav section (alongside Airport Transfers, One Way Cab, etc.)
- Add internal link in `src/data/internalLinksMap.ts`

---

## Files Changed
1. `src/pages/LuxuryCarRental.tsx` — **new** landing page (~500 lines)
2. `src/components/Hero.tsx` — add "Luxury" service pill
3. `src/components/Services.tsx` — add luxury service entry
4. `src/App.tsx` — add route + lazy import
5. `src/components/Header.tsx` — add to service pages nav
6. `src/data/internalLinksMap.ts` — add internal link entry

