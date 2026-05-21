## Replace Instagram URL site-wide

Replace every occurrence of the old Instagram handles with the new official one:
`https://www.instagram.com/citycabsoutstation/`

### Old URLs found (will all be replaced)
- `https://www.instagram.com/city_taxi_chennai/` (most pages, Footer, JSON-LD sameAs)
- `https://www.instagram.com/citycabschennai` (PrivacyPolicy, TermsConditions, DeliveryPolicy, Sitemap, Sullurupeta, index.html)

### Files to update (25 hits across 22 files)
- `index.html` (sameAs JSON-LD)
- `src/components/Footer.tsx` (visible footer icon link)
- `src/components/PageStickyNav.tsx`
- `src/components/SocialShare.tsx`
- `src/pages/About.tsx`, `AirportTransfers.tsx`, `ChennaiToPondicherryTaxi.tsx`, `Contact.tsx`, `DeliveryPolicy.tsx`, `Index.tsx`, `LocalityPage.tsx`, `Locations.tsx`, `LuxuryCarRental.tsx`, `PrivacyPolicy.tsx`, `ServicesPage.tsx`, `Sitemap.tsx`, `Sullurupeta.tsx`, `TNLocationPage.tsx`, `Tariff.tsx`, `TermsConditions.tsx`
- `src/pages/routes/RoutePageTemplate.tsx`

### Method
Single `sed -i` pass over the listed files to swap both old variants → new URL. Verify with `grep` that zero old references remain.

### Memory
Update `mem://features/social-media-identity` to reflect the new Instagram handle so future code generation uses the correct URL.

### Out of scope
No layout, icon, or schema-shape changes — URL string only.
