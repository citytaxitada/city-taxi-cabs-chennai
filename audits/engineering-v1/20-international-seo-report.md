# 20 · International SEO Report

## Findings

### I1 · Hreflang registry (OK)
`src/config/hreflangLocales.ts` — 8 pruned locales (India + USA/UK/UAE/SG/AU/CA + `x-default`). Matches `mem://seo/international-nri-targeting`.

### I2 · `x-default` fallback (OK)
Present and points to non-www canonical.

### I3 · OG locale alternates (OK)
`SEOHead.tsx` emits `og:locale` = `en_IN` + alternates for each hreflang region.

### I4 · UTF-8 (OK)
`index.html` `<meta charset="UTF-8">`.

### I5 · Timezone neutrality (OK)
ISO dates used site-wide; `+05:30` offset stamped only on `article:modified_time`.

### I6 · Locale-specific content (Low)
Currently every hreflang variant points to the SAME URL. This is acceptable when content is English-only, but Google may treat it as low-value duplication if language does not vary. Retain as-is for NRI targeting.

## Severity Roll-up
Critical 0 · High 0 · Medium 0 · Low 1
