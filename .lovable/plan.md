

# Resume Bulk Content Generation + Run Uniqueness Scanner

## Step 1: Check Current Progress
Query the database to determine:
- How many locations now have 700+ words (after previous batch of ~19)
- How many still need content and FAQs
- Load progress from previous runs to avoid re-processing

## Step 2: Run Bulk Generation Script
Write and execute `/tmp/bulk_gen_resume.py` that:
- Queries `tn_locations` where `content_word_count < 700`, ordered by word count DESC (closest to threshold first)
- Skips locations already processed (checks if content items exist via `tn_location_content`)
- Calls `generate-location-content` edge function for each location:
  1. `generateType: 'content'` (if < 10 content items)
  2. `generateType: 'faqs'` (if < 5 FAQs)
- 5-second delay between requests (12 RPM, under Gemini 15 RPM limit)
- Auto-stops on 429 rate limit or after ~1,400 total requests
- Prints progress summary after each location

## Step 3: Run Content Uniqueness Scanner
After generation completes (or hits rate limit), run a SQL-based duplicate scan:
- Query `tn_location_faqs` for duplicate answers (same answer text across different locations)
- Query for duplicate questions (same question pattern across locations)
- Check word counts across all locations
- Output a summary report with:
  - Total unique vs duplicate FAQs
  - Locations with low word counts
  - Content uniqueness score
  - List of specific duplicates to review

## Technical Details
- Uses `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` env vars for edge function calls
- Edge function already handles Gemini API with district-specific prompts and `replaceExisting: false`
- Duplicate detection uses normalized text comparison (lowercase, trimmed)
- Results saved to `/mnt/documents/uniqueness_report.csv`

