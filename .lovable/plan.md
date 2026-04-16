# Bulk Content Generation for All 442 Tamil Nadu Pages

## Current State

- **352 active locations** in database, only **27 published** (9 Chengalpattu + 18 batch-published)
- **181 locations** missing FAQs entirely
- **322 locations** have thin content (< 700 words)
- **183 locations** missing content items entirely
- Edge function `generate-location-content` already supports Gemini Direct (free) with Lovable AI fallback
- `GEMINI_API_KEY` secret is already configured
- Only **7 districts** have `DISTRICT_CONTENT_CONTEXT` defined (need all 38 TN districts)
- Hreflang tags already implemented via `SEOHead.tsx` (15 regional variants + x-default)
- Review snippets, AggregateRating, FAQPage schema already on TNLocationPage

## Problem

Running 300+ locations × 3 types (content + FAQs + SEO) = 900+ API calls through the admin UI is unreliable due to rate limits, session timeouts, and browser disconnects. The Gemini free tier allows 15 RPM / 1,500 RPD — so the full generation needs ~1,000 calls spread across multiple sessions.

## Plan

### Phase 1: Expand District Context Map (all 38 districts)

**File**: `supabase/functions/generate-location-content/index.ts`

Add `DISTRICT_CONTENT_CONTEXT` entries for the remaining 31 districts not yet covered:

- Currently covered: Kanchipuram, Chengalpattu, Thiruvallur, Vellore, Tirupathur, Ranipet, Krishnagiri
- Missing: Chennai, Coimbatore, Madurai, Tiruchirappalli, Salem, Erode, Tirunelveli, Thoothukudi, Dindigul, Thanjavur, Cuddalore, Villupuram, Nagapattinam, Sivaganga, Ramanathapuram, Virudhunagar, Theni, Namakkal, Dharmapuri, Karur, Ariyalur, Perambalur, Pudukkottai, Kallakurichi, Tiruvannamalai, Mayiladuthurai, Tenkasi, Kanniyakumari, Nilgiris, plus any others

Each entry includes: `focus`, hospitals,`landmarks[]`, `industries[]`, top Paligrim temples, `culturalNotes, Educational Instituions, Famous of the locality like Kanchipuram (Silk  Sarees) Ensure students safe and secure travel point hilighted` — ensuring AI generates unique, entity-rich content per district.

### Phase 2: Create Automated Batch Generation Script

**File**: `supabase/functions/batch-generate-content/index.ts` (new edge function)

A server-side batch processor that:

1. Queries `tn_locations` for locations missing content/FAQs/SEO
2. Processes them sequentially with 4-second delays (staying within Gemini free tier 15 RPM)
3. Calls the existing `generate-location-content` logic internally (not via HTTP)
4. Tracks progress in a new `generation_progress` table or logs
5. Can be triggered from admin UI and runs server-side (no browser timeout issues)
6. Accepts parameters: `batchSize` (default 50), `generateTypes` (content/faqs/seo), `replaceExisting`, `startFrom` (offset for resuming)

Rate limit strategy:

- Gemini free: 15 RPM, 1,500 RPD → process 50 locations/batch, 3 types each = 150 calls per batch run
- Run 10 batches over ~3 days to cover all 350 locations
- Auto-fallback to Lovable AI Gateway on 429 errors

### Phase 3: Content Quality Validation & Auto-Publish

**File**: `src/components/admin/BulkContentGenerator.tsx` (update)

After each batch completes:

1. Auto-validate: 700+ words, 5+ FAQs, meta_title present
2. Auto-set `content_status = 'published'` for qualifying locations
3. Submit published URLs to IndexNow in batches of 100

### Phase 4: Sitemap Auto-Sync

**File**: `public/sitemap.xml` — After all locations are published, regenerate sitemap to include all 442+ URLs.

**File**: `supabase/functions/generate-sitemap/index.ts` — Already handles dynamic TN locations. Just needs triggering after batch publish.

### Phase 5: SEO/AEO/International Compliance Checks

Ensure every generated page meets Google Search Console indexing requirements:  
  
6. Ensure all new content are updated in the knowledge base and suggessted topics of chat bot AI and Voice assistace


| Requirement                     | Current Status                        | Action                                                               |
| ------------------------------- | ------------------------------------- | -------------------------------------------------------------------- |
| Unique content (700+ words)     | 30 locations pass                     | Phase 2 generates 12-18 items × 2-3 sentences each = 700-1,000 words |
| FAQPage schema                  | Present on TNLocationPage             | Phase 2 generates 8-12 FAQs per location                             |
| Review snippets                 | Present (AggregateRating + 2 reviews) | Already implemented                                                  |
| Hreflang tags                   | 15 variants via SEOHead.tsx           | Already covers US/UK/UAE/SG/MY/AU/CA/Gulf/EU                         |
| Canonical URLs                  | Self-referencing via SEOHead          | Already implemented                                                  |
| OfferCatalog with numberOfItems | Present                               | Already fixed                                                        |
| BreadcrumbList                  | Present with district hierarchy       | Already implemented                                                  |
| Meta title ≤ 60 chars           | AI prompted for 50-60 chars           | Validated in generation                                              |
| Meta description ≤ 160 chars    | AI prompted for 150-160 chars         | Validated in generation                                              |
| International keywords          | Prompts include NRI/airport terms     | Already in content prompt                                            |


## Files Changed


| File                                                    | Change                                                            |
| ------------------------------------------------------- | ----------------------------------------------------------------- |
| `supabase/functions/generate-location-content/index.ts` | Add 31 missing district contexts to `DISTRICT_CONTENT_CONTEXT`    |
| `supabase/functions/batch-generate-content/index.ts`    | New: server-side batch processor with rate limiting and resume    |
| `supabase/config.toml`                                  | Add config for `batch-generate-content` function                  |
| `src/components/admin/BulkContentGenerator.tsx`         | Add "Run Server Batch" button that triggers the new edge function |
| `src/pages/AdminSettings.tsx`                           | Add batch generation status display and trigger button            |


## Execution Timeline

- **Day 1**: Deploy updated edge function with all 38 district contexts. Run first batch (50 locations × 3 types)
- **Day 2-3**: Run remaining batches (50 locations each), auto-publish qualifying pages
- **Day 4**: Regenerate sitemap, submit to IndexNow + Google Indexing API
- **Expected result**: 350+ pages published with unique content, all in sitemap, all meeting rich result requirements

## Technical Details

- Gemini free tier: `gemini-2.5-flash-lite` at 15 RPM / 1,500 RPD
- Fallback: Lovable AI Gateway with `google/gemini-3-flash-preview`
- Content uniqueness: District-specific context + location-type-specific FAQ templates + existing FAQ deduplication
- Word count target: 700-1,000 words per page (12-18 content items × 40-60 words each)
- FAQ target: 8-12 unique FAQs per location with location-specific details