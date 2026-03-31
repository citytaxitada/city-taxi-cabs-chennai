

# Ensure All TN Location Pages Have Unique, Indexable Content

## Current State
- **352** active locations total
- **26** have 700+ words (7%) — only these meet Google's indexing threshold
- **326** need more content (< 700 words or none)
- **183** have zero content items
- **186** have zero FAQs
- **347** have SEO metadata
- **9** published

## Problem
326 locations will fail Google Search Console indexing due to thin/missing content. Pages without sufficient unique content get "Crawled - currently not indexed" or "Discovered - currently not indexed" status.

## Plan

### Step 1: Run bulk content generation script
Write and execute a Python script (`/tmp/bulk_gen.py`) that:
- Queries all locations with `content_word_count < 700` or no FAQs, ordered by priority
- Calls the existing `generate-location-content` edge function for each location (content first, then FAQs)
- Uses 5-second delay between requests (12 RPM, under Gemini free tier 15 RPM limit)
- Tracks progress in `/tmp/progress.json` so it can resume
- Auto-stops on 429 rate limit or after ~1,400 requests (safety margin under 1,500 RPD)
- Logs successes/failures to console

**Processing order**: Locations closest to 700 words first (quickest wins), then zero-content locations.

**Per location, 2 calls**:
1. `generateType: 'content'` — produces 10+ content items (airports, temples, railways, etc.) with distances and fare estimates
2. `generateType: 'faqs'` — produces 5-8 unique FAQs about cab booking to/from that location

### Step 2: Verify content quality post-generation
Run a validation query to check:
- Word counts meet 700+ threshold
- FAQ counts >= 5
- No duplicate FAQ answers across locations (using the existing Content Uniqueness Scanner logic)

### What's Already Built (no code changes needed)
- **Edge function** (`generate-location-content`): Uses Gemini API with district-specific context prompts, E-E-A-T optimization, duplicate detection, and word count recalculation
- **TNLocationPage template**: Already renders JSON-LD (WebPage, BreadcrumbList, LocalBusiness, FAQPage, TaxiService), hreflang tags, geo meta, canonical URLs, OpenGraph/Twitter cards
- **Thin Content Guard**: Auto-adds `noindex` if content is missing
- **SEOHead component**: Provides canonical + 21 hreflang variants globally

### Expected Output
- ~150-200 locations fully processed before Gemini free tier daily limit hits
- Script can be re-run on subsequent days to process remaining locations
- Each run prints a summary of processed/failed/remaining counts

### Technical Details
- Script calls: `POST https://{SUPABASE_URL}/functions/v1/generate-location-content` with service role key auth
- Body: `{ locationId, district, taluk, cityTown, generateType, replaceExisting: false }`
- The edge function handles all AI prompting, JSON parsing, DB persistence, and word count updates

