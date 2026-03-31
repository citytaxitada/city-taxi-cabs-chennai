

# Resume Bulk Content Generation for Tamil Nadu Locations

## Current Status
- **Total active locations**: 352
- **With 700+ words**: 25 (7%)
- **Need content boost**: 327 locations (word count < 700)
- **Need FAQs (< 5)**: 194 locations
- **Have SEO metadata**: 347 locations
- **Published**: 9 locations

## What This Does

Run a batch script using the **direct Gemini API** (GEMINI_API_KEY) to generate content and FAQs for locations that are below the 700-word threshold. The script will:

1. **Fetch** all locations with `content_word_count < 700` or missing FAQs (< 5)
2. **Generate content** via the existing `generate-location-content` edge function (which already uses Gemini direct with Lovable AI fallback)
3. **Respect Gemini free tier limits**: 15 RPM / 1,500 RPD — with 5-second delay between requests
4. **Stop automatically** when rate-limited (429) or daily quota exhausted
5. **Process in priority order**: Content first (for locations with fewest words), then FAQs for locations missing them

## Quality Standards Enforced (Already in Edge Function)
- District-specific context prompts (DISTRICT_CONTENT_CONTEXT) for entity-based uniqueness
- E-E-A-T optimized: local landmarks, distances, fare estimates, NRI/international traveler focus
- 10+ content items per location across diverse types (airport, railway, temple, industrial, etc.)
- 5-8 unique FAQs per location with location-specific answers
- Duplicate detection: checks existing content before inserting
- Word count validation and automatic recalculation

## Implementation

### Single file: `src/pages/TNLocationsIndex.tsx` — No changes needed

### Script approach via Edge Function invocations
- Use the admin's BulkContentGenerator UI (already built) OR
- Write a one-off script that calls the `generate-location-content` edge function in a loop

**Recommended**: Use a `/tmp/` script that directly invokes the edge function endpoint for each location, with rate limiting, logging, and auto-stop on 429/quota errors. This avoids needing the admin UI open for hours.

### Script: `/tmp/bulk_generate.py`
- Fetches locations needing content from database (via psql)
- Calls `generate-location-content` edge function for each location
- Types to generate per location: `content` first, then `faqs` (if < 5)
- 5-second delay between requests (12 RPM, under 15 RPM limit)
- Tracks progress, logs successes/failures
- Auto-stops on 429 (rate limit) or after ~1,400 requests (safety margin under 1,500 RPD)
- Outputs summary of how many locations were processed

### Content uniqueness guarantees
- Each location gets district-specific prompts (Kanchipuram = temples/silk, Coimbatore = industrial/hill stations, etc.)
- Content types are diversified per location type (District HQ vs Taluk vs Town)
- FAQs use location-type-specific prompt templates
- Existing content is checked — `replaceExisting: false` by default to avoid overwriting good content

### SEO/AEO/GEO compliance (already built into TNLocationPage)
- JSON-LD structured data: WebPage, BreadcrumbList, LocalBusiness, FAQPage, TaxiService
- Hreflang tags via SEOHead component (20+ language-region combos)
- Geo meta tags (region, position, ICBM)
- Thin Content Guard: auto-noindex if content + FAQs missing
- Canonical URLs, OpenGraph, Twitter Cards

## Expected Output
- With Gemini free tier (1,500 RPD): ~500 location-type generations per day (content + FAQs = 2-3 calls per location)
- Estimated: **150-200 locations** fully processed per day
- Script will print progress and stop cleanly when limits hit

