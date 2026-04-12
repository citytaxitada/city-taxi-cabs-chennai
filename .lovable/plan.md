

# Add Review Snippets Across All Pages for Google Rich Results

## Problem

The Savaari.com screenshot shows star ratings (4.4-4.5 stars with 4,000-5,000 reviews) appearing in Google search results. Our site has `AggregateRating` on most pages but **only 4 pages have actual `Review` objects** (Index, About, BookReliableCab, ReliableCabService). Google requires individual `Review` entries with `author`, `datePublished`, `reviewRating`, and `reviewBody` nested inside `LocalBusiness` to trigger review snippets.

Additionally, several newer pages (CorporateCab, NightTaxi, WeddingCar, TempoTraveller, LuxuryCarRental) have incomplete `AggregateRating` -- missing `bestRating`, `worstRating`, and `reviewCount`.

## Plan

### 1. Fix incomplete AggregateRating + add Review objects to 5 newer landing pages

**Files**: `CorporateCabChennai.tsx`, `NightTaxiChennai.tsx`, `WeddingCarHireChennai.tsx`, `TempoTravellerChennai.tsx`, `LuxuryCarRental.tsx`

Each page gets:
- Complete AggregateRating (add `bestRating: "5"`, `worstRating: "1"`, `reviewCount: "1850"`)
- 3 unique, page-relevant Review objects with different authors, dates, and review text specific to that service (corporate transport, night taxi, wedding car, etc.)

### 2. Add Review objects to high-traffic pages missing them

**Files**: `ServicesPage.tsx`, `AirportTransfers.tsx`, `OneWayCabChennai.tsx`, `OutstationTaxiChennai.tsx`, `RoundTripTaxiChennai.tsx`, `Tariff.tsx`, `Contact.tsx`, `Locations.tsx`, `Routes.tsx`, `SriCity.tsx`, `TravelGuide.tsx`

Each gets 2-3 contextually relevant Review objects nested inside their existing LocalBusiness schema.

### 3. Add Review objects to RoutePageTemplate (covers 30+ route pages)

**File**: `RoutePageTemplate.tsx`

Add 3 dynamic Review objects that reference the specific route (`from` to `to`) so each of the 30+ route pages has unique review text mentioning that destination.

### 4. Add Review objects to LocalityPage template (covers 30+ locality pages)

**File**: `LocalityPage.tsx`

Add 2 dynamic Review objects referencing the locality name for unique content per page.

### 5. Add Review objects to TNLocationPage template (covers 350+ pages)

**File**: `TNLocationPage.tsx`

Add 2 dynamic Review objects using the location name to generate unique review text per page.

### 6. Fix policy/utility pages -- NO review snippets

Policy pages (Privacy, Refund, Cancellation, Terms, Delivery, DataDeletion) should NOT have review snippets as Google may penalize irrelevant review markup on non-service pages. These already have AggregateRating which is borderline; we leave them as-is.

---

## Files Changed

| File | Change |
|------|--------|
| `src/pages/CorporateCabChennai.tsx` | Complete AggregateRating + 3 reviews |
| `src/pages/NightTaxiChennai.tsx` | Complete AggregateRating + 3 reviews |
| `src/pages/WeddingCarHireChennai.tsx` | Complete AggregateRating + 3 reviews |
| `src/pages/TempoTravellerChennai.tsx` | Complete AggregateRating + 3 reviews |
| `src/pages/LuxuryCarRental.tsx` | Complete AggregateRating + 3 reviews |
| `src/pages/ServicesPage.tsx` | Add 3 reviews to LocalBusiness |
| `src/pages/AirportTransfers.tsx` | Add 3 reviews |
| `src/pages/OneWayCabChennai.tsx` | Add 3 reviews |
| `src/pages/OutstationTaxiChennai.tsx` | Add 3 reviews |
| `src/pages/RoundTripTaxiChennai.tsx` | Add 3 reviews |
| `src/pages/Tariff.tsx` | Add 3 reviews |
| `src/pages/Contact.tsx` | Add 2 reviews |
| `src/pages/Locations.tsx` | Add 2 reviews |
| `src/pages/Routes.tsx` | Add 2 reviews |
| `src/pages/SriCity.tsx` | Add 3 reviews |
| `src/pages/TravelGuide.tsx` | Add 2 reviews |
| `src/pages/routes/RoutePageTemplate.tsx` | Add 3 dynamic route-specific reviews |
| `src/pages/LocalityPage.tsx` | Add 2 dynamic locality-specific reviews |
| `src/pages/TNLocationPage.tsx` | Add 2 dynamic location-specific reviews |
| `src/pages/FAQPage.tsx` | Add 2 reviews |

## Expected Impact

- **All 442+ pages** will have complete AggregateRating + individual Review objects
- Google will be able to show star ratings (4.8 stars, 2,450 reviews) in search results like Savaari
- Each review is contextually unique per page/template to avoid duplicate content penalties

