## Goal
Fix the Search Console issue where the requested 13 URLs are blocked by `noindex`, while leaving these 3 excluded URLs unchanged for index requirements:

- `https://cabschennai.in/delivery-policy`
- `https://cabschennai.in/auth`
- `https://cabschennai.in/data-deletion`

## Audit findings

- Search Console sitemap connection is working and the submitted sitemap index is successful: `137` submitted, `0` errors, `0` warnings.
- The live examples split into two causes:
  1. **Tamil Nadu district URLs** are affected by the site’s crawl-budget noindex rules, especially the narrow `TN_INDEXABLE_DISTRICTS` allow-list and runtime `noIndex` logic in `TNLocationPage`.
  2. **Legacy booking URLs** are intentionally forced to `noindex,follow` and canonicalized/redirected to `/cab-booking-chennai` by the prerender soft-redirect manifest.
  3. `/shop` is not a real indexable route today and can fall into the SPA/404 behavior after JavaScript renders.

## URLs to make indexable

### Tamil Nadu district URLs
- `/tamil-nadu/ramanathapuram`
- `/tamil-nadu/kallakurichi`
- `/tamil-nadu/tirupathur`
- `/tamil-nadu/virudhunagar`
- `/tamil-nadu/villupuram`
- `/tamil-nadu/tenkasi`
- `/tamil-nadu/nagapattinam`
- `/tamil-nadu/karur`
- `/tamil-nadu/thoothukudi`
- `/tamil-nadu/tiruchirappalli`

### Booking/service URLs
- `/book-reliable-cabs-in-chennai`
- `/reliable-cab-booking-service-in-chennai`
- `/shop`

## Safe implementation plan

1. **Create a precise GSC index allow-list**
   - Add a small constant for only the 13 requested paths/slugs.
   - Use this allow-list only to override `noindex` for these specific URLs.
   - This avoids broad changes to all Tamil Nadu pages or other legacy aliases.

2. **Fix Tamil Nadu district pages**
   - Update `TNLocationPage` so the 10 requested district-only URLs emit:
     - no `noindex` from `SEOHead`
     - a single `robots` meta of `index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1`
     - self-referencing canonical URL
   - Preserve existing `noindex` behavior for taluk/city/thin/unapproved pages not in this requested set.

3. **Fix sitemap inclusion for the requested Tamil Nadu URLs**
   - Add the 9 currently-missing districts to the sitemap district allow-list or equivalent generator source.
   - Keep `/tamil-nadu/tiruchirappalli` already included and ensure it remains self-canonical.
   - Ensure each requested district URL appears in exactly one child sitemap, not duplicated.

4. **Make the two legacy booking URLs indexable without duplicate-canonical damage**
   - Stop treating these two paths as soft-404/noindex redirects:
     - `/book-reliable-cabs-in-chennai`
     - `/reliable-cab-booking-service-in-chennai`
   - Register them as real routes.
   - Give each URL self-canonical metadata and unique title/description/H1/intro copy so Google does not collapse them as duplicates of `/cab-booking-chennai`.
   - Keep the remaining old aliases (`/book`, `/booking`, etc.) untouched as noindex redirects.

5. **Create an indexable `/shop` route**
   - Add a lightweight cab-service booking page for `/shop` with:
     - self canonical `https://cabschennai.in/shop`
     - indexable robots meta
     - unique SEO title/description
     - clear internal links/CTAs to booking, tariff, airport transfers, and outstation taxi pages
   - Avoid adding ecommerce/payment behavior; this will be an SEO-safe service selection page only.

6. **Update prerender metadata and fallback HTML**
   - Add static prerender metadata for the 13 requested URLs so Google’s first HTML fetch sees correct title, description, canonical, and no `noindex`.
   - Remove only the two requested booking URLs from the prerender `SOFT_404_REDIRECTS` block.
   - Keep `/auth`, `/data-deletion`, admin/report pages, and remaining soft aliases protected from indexing.

7. **Clean sitemap consistency**
   - Update `scripts/generate-sitemaps.mjs` for the 13 requested URLs.
   - Regenerate/update public sitemap files if needed so the checked-in sitemap matches the generator output.
   - Remove any noindex-only URL from submitted sitemap only if it is intentionally non-indexable and currently causing GSC submitted/noindex noise, without changing the 13 requested URLs.

8. **Verification after implementation**
   - Check code for all `noindex`/robots meta paths.
   - Verify the 13 requested URLs resolve as real routes with:
     - no `noindex`
     - one self canonical
     - sitemap inclusion
     - no soft-redirect manifest entry
   - Use live HTML checks after publish/deploy, then resubmit the sitemap index in Search Console.

## Files likely to change

- `src/pages/TNLocationPage.tsx`
- `src/data/tnIndexableDistricts.ts` or a small new SEO allow-list data file
- `src/App.tsx`
- `src/pages/BookReliableCab.tsx` or a new focused booking landing component
- new `/shop` page component
- `scripts/generate-sitemaps.mjs`
- `scripts/vite-plugin-prerender.mjs`
- generated `public/sitemap*.xml` files if required

## Safety boundaries

- No backend/database changes.
- No changes to booking form behavior, pricing, admin auth, or customer flow.
- No forced indexing for `/auth`, `/data-deletion`, or admin/report URLs.
- No broad removal of `noindex`; only the 13 user-requested URLs are fixed.