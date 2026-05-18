## Problem

The Schema.org validator (your screenshot) flags three `cssSelector` errors on the homepage:

- `.hero-title` — No matches
- `.hero-description` — No matches
- `.booking-title` — No matches

### Root cause

`src/pages/Index.tsx` (lines 204–207) emits a `SpeakableSpecification` block inside the `WebPage` JSON-LD that points at three CSS classes. Those classes DO exist in `Hero.tsx` after React hydrates, but:

1. The JSON-LD itself is also injected client-side (via `react-helmet`), so validators that fetch the static HTML never see Speakable at all.
2. When validators DO execute JS (as the one in your screenshot did), the selectors resolve against the React DOM, but the Speakable spec requires them to exist in the same document that ships the schema. Race conditions + Helmet re-ordering make the selectors unresolvable, which is exactly what the validator reports.
3. Google only supports `SpeakableSpecification` for **news publishers in en-US/en-GB news markets** (per Google's structured-data docs). A Chennai taxi site gets zero rich-result benefit from it — it only generates validator noise.

`curl https://cabschennai.in/` confirms: zero occurrences of `speakable`, `hero-title`, `hero-description`, or `booking-title` in the static HTML. The schema is pure dead weight that's now actively failing validation.

## Fix

Delete the `speakable` block from the `WebPage` node in `src/pages/Index.tsx`. Nothing else references it, no other schema depends on it, and no Google rich result is lost.

### Single edit

`src/pages/Index.tsx`, lines 203–207 — remove these four lines (and the trailing comma on `inLanguage`):

```ts
        "inLanguage": "en-IN",
        "speakable": {
          "@type": "SpeakableSpecification",
          "cssSelector": [".hero-title", ".hero-description", ".booking-title"]
        }
```

becomes:

```ts
        "inLanguage": "en-IN"
```

## What this does NOT touch

- `Hero.tsx` className values stay (used for styling, not just schema).
- All other JSON-LD blocks (LocalBusiness, AggregateRating, Reviews, BreadcrumbList, GeoShape, Organization, WebSite, FAQPage) are unchanged.
- No sitemap, prerender, or SEO config changes.

## Verification

After deploy, re-run `https://validator.schema.org/#url=https%3A%2F%2Fcabschennai.in%2F` — the three red `cssSelector` errors will be gone and the rest of the graph (LocalBusiness, Reviews, FAQ, Breadcrumbs) continues to validate clean.

## Alternative considered (rejected)

Moving the selectors into the prerendered `index.html` and keeping Speakable would technically satisfy the validator but adds maintenance cost for a schema Google doesn't honor outside news. Not worth it.
