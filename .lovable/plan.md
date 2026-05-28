## Plan: permanent structured-data correction

### Goal
Fix all 6 Schema.org errors caused by invalid `departureLocation` usage and add a stronger Savaari-style `OnlineBusiness` schema without changing UI, booking logic, routes, pricing, or database behavior.

### Root cause confirmed
- The validator error is correct: `departureLocation` is not a valid property for `Trip`.
- `TaxiReservation` should use `pickupLocation`, `dropoffLocation`, and `pickupTime` at the reservation level.
- If `reservationFor` is used, it should point to the reserved service, e.g. `TaxiService`, not a `Trip` containing unsupported travel fields.
- Current invalid sources include:
  - `src/components/SEOHead.tsx`
  - `index.html` static sitewide JSON-LD
- The attached Savaari reports show a successful pattern using `OnlineBusiness`, `LocalBusiness / OnlineBusiness`, and `Product`/booking-oriented commercial schema with zero validator errors.

### Changes I will make

#### 1. Fix all `departureLocation` errors
Update every offending booking schema to remove unsupported `Trip.departureLocation` / `Trip.arrivalLocation` usage.

Use valid TaxiReservation shape:
```json
{
  "@type": "TaxiReservation",
  "reservationStatus": "https://schema.org/ReservationPending",
  "provider": { "@id": "https://cabschennai.in/#localbusiness" },
  "reservationFor": { "@id": "https://cabschennai.in/#taxiservice" },
  "pickupLocation": { "@type": "Place", "name": "Chennai" },
  "dropoffLocation": { "@type": "Place", "name": "Destination" }
}
```

For homepage/sitewide generic booking, keep `pickupLocation` as Chennai and omit exact `dropoffLocation` when destination is unknown, instead using service-level `areaServed`.

#### 2. Update `SEOHead.tsx` route booking schema
For route/location pages:
- Keep per-URL `ReserveAction` uniqueness.
- Move origin/destination into `TaxiReservation.pickupLocation` and `TaxiReservation.dropoffLocation`.
- Set `reservationFor` to a valid `TaxiService` reference/name.
- Remove all invalid `Trip.departureLocation` and `Trip.arrivalLocation` fields.

This should remove the repeated route-page validator errors permanently.

#### 3. Clean static `index.html` booking schema
In the sitewide JSON-LD:
- Fix the `ReserveAction.result.TaxiReservation` block.
- Fix the standalone `TaxiReservation` block.
- Remove the invalid nested `Trip.departureLocation` blocks.
- Keep provider, booking target, business identity, ratings, reviews, and contact data intact.

#### 4. Add dedicated Savaari-style `OnlineBusiness` node
Even though the current static schema has `@type: ["LocalBusiness", "OnlineBusiness"]`, I will add a separate explicit `OnlineBusiness` entity so validators and AI search parsers detect it clearly.

It will include relevant taxi-booking features inspired by Savaari but adapted only to City Cabs Chennai:
- `@type: "OnlineBusiness"`
- `@id: "https://cabschennai.in/#onlinebusiness"`
- name, URL, logo, image
- description focused on online cab booking
- founding date and founder
- sameAs social links
- contactPoint
- currenciesAccepted and paymentAccepted
- areaServed: Chennai, Tamil Nadu, South India, India
- hasOfferCatalog: outstation one-way, round trip, airport taxi, local rental, tempo traveller, luxury car rental
- potentialAction: valid `ReserveAction` pointing to `#booking`

#### 5. Preserve existing high-value schemas
I will not remove working schema blocks unless they directly cause validation errors.
Preserved:
- Organization
- LocalBusiness
- TaxiService
- AggregateRating 4.8 standard
- Review objects on homepage
- OfferCatalog
- WebPage
- BreadcrumbList
- GeoShape
- Fleet `Car` ItemList added previously
- Airport `Airport` subtype added previously

#### 6. Cross-validation against Savaari report
Apply only the relevant features from the attached Savaari reports:
- Explicit OnlineBusiness identity: yes
- Strong sameAs links: yes
- Cab-service description and offer catalog: yes
- Booking action: yes, but with Schema.org-valid TaxiReservation fields
- Product schema: keep limited to existing vehicle/fleet pages only; do not force generic Product onto every service page because the project memory says homepage should avoid generic Product schema and Google can flag service-as-product misuse.

### Files to edit
- `src/components/SEOHead.tsx`
- `index.html`

Potentially only these two files are required for the six `departureLocation` errors and the missing explicit OnlineBusiness detection.

### Validation after implementation
After changes are made, I will verify by:
- Searching the codebase to confirm no invalid `departureLocation` or `arrivalLocation` remains in JSON-LD.
- Checking that `TaxiReservation` now uses `pickupLocation` / `dropoffLocation` correctly.
- Confirming `OnlineBusiness` exists as a dedicated node.
- Running the available project validation/test command if appropriate.

### Safety
- No UI changes.
- No routing changes.
- No booking form logic changes.
- No pricing changes.
- No database/backend changes.
- No sitemap/canonical/hreflang changes.
- Schema-only, additive/corrective update.