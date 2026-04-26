# Add SEOHead full-meta snapshot tests for sample dynamic routes

Extend the existing Vitest suite with a dedicated snapshot test that locks the SEO head shape (title, description, canonical, robots, OG, Twitter) for a representative sample of `/chennai-to-{dest}-taxi` pages, plus targeted `noIndex` behaviour checks.

## What gets created

**New file** `src/pages/routes/__tests__/SEOHead.snapshot.test.tsx`

Two `describe` blocks:

### 1. Full-meta snapshot for 5 sample destinations
- Sample list: `vellore`, `mahabalipuram`, `ooty`, `bangalore`, `kanyakumari` — chosen to cover short / medium / long distance, bespoke (`bangalore`) vs dynamic, and verylong (`kanyakumari`).
- Renders `<DynamicRoutePage destOverride={dest} />` inside `MemoryRouter` with the matching `initialEntries`.
- A `captureHead()` helper reads the live `document.head` after react-helmet commits and returns a `MetaSnapshot` object: `title`, `description`, `keywords`, `canonical[]`, `robots`, `og:title/description/url`, `twitter:title/description`.
- Strong assertions (not just snapshot):
  - `title` exactly equals `Chennai to ${to} Taxi ₹${sedan} | One Way 40% Off`
  - `description` starts with `Chennai to ${to} drop taxi from ₹${sedan}.` and ends with `Book now — call 84282 97982!`
  - `keywords` contains `Chennai to ${to} cab` and `${to} drop taxi`
  - `canonical` array contains `https://cabschennai.in/chennai-to-${dest}-taxi`
  - `robots` is `null` (public pages must be indexable)
  - OG and Twitter title/description match the page's title/description
- Plus a small inline `toMatchSnapshot()` of the **structural** subset (title, canonical, robots, hasOg, hasTwitter, first 40 chars of description) — locks layout without churning on copy tweaks.

### 2. `noIndex` behaviour
- `SEOHead path="/x" noIndex` → `<meta name="robots" content="noindex,follow">` is present.
- `SEOHead path="/about"` (default) → no `robots` meta at all.
- `DynamicRoutePage destOverride="nonexistent-zzz"` → fallback path renders robots `noindex,follow` (validates the safety net we added earlier).

## Test hygiene
- `beforeEach` cleans `document.title` and removes any react-helmet-injected `meta` / `canonical` from previous tests so snapshots stay deterministic.
- Mocks `@/integrations/supabase/client` to a no-op so QuickEnquiryForm doesn't trip the test.

## Files

Created
- `src/pages/routes/__tests__/SEOHead.snapshot.test.tsx`

No production code, schema, or config changes — purely additive tests. Total runtime expected ~4 s for 8 cases.

## Verification step
After write, run `bunx vitest run src/pages/routes/__tests__/SEOHead.snapshot.test.tsx` and report the result (and the generated `__snapshots__` file).
