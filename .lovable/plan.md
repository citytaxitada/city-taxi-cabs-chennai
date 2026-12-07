# Rich result schema audit and fix plan

## Audit: your file vs the site today
Already in place: TaxiService/LocalBusiness, Organization, WebSite, BreadcrumbList (57 uses), Service + OfferCatalog, FAQPage, areaServed (City/GeoCircle/AdministrativeArea), airport pickup steps (HowToStep), BlogPosting, ContactPoint, ImageObject, AggregateRating.
Not to add: VideoObject (the site has no videos), SiteNavigationElement and sitelinks search box (Google no longer uses them), ratings built from Google reviews on your own pages (Google ignores self-serving review stars).

## Fix 1 — business hours (main contradiction)
Change every 00:00–23:59 entry to 05:00–22:00, Monday–Sunday, in all 15 places. Add one line saying trips outside these hours run on advance booking.
Files: index.html, src/data/businessFacts.ts, src/config/seoConfig.ts, src/pages/Contact.tsx, About.tsx, Locations.tsx, LocalityPage.tsx, TNLocationPage.tsx, Tariff.tsx, TravelGuide.tsx, BookReliableCab.tsx, DropTaxiChennai.tsx, NightTaxiChennai.tsx, ChennaiAirportDropTaxi.tsx, supabase/functions/mcp/index.ts.
Pages should read the hours from businessFacts.ts instead of typing their own copy.

## Fix 2 — check the existing schema
- AggregateRating: show only on the homepage entity, using ratingConfig (4.8, current count). Remove any copies elsewhere.
- Make sure every page names its business with the same @id (#organization) so Google does not see duplicate businesses.
- Fares in Offer schema must match the owner-confirmed fixed fares.

## Fix 3 — guard against this happening again
Add a test that fails the build if any schema says 23:59 or publishes hours other than businessFacts.

## Checks
Tests, P0 truth sync, prerender validation, page size limits; Rich Results Test on homepage, Contact, one route, one area page after publishing.

## Technical details
Night Taxi page: the service is pre-booked night trips, so its hoursAvailable stays as office hours plus advance-booking text rather than 24h.
No changes to fares, booking, layout or speed.
