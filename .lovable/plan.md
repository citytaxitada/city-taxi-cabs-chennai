

# Resume TN Location Content Generation

## Audit Status: All 10 Items Complete ✓
All audit fixes from the previous plan are implemented and verified — no issues found.

## Content Generation Plan

### Current State
- ~158 of 352 locations fully complete (content + FAQs + SEO)
- ~194 locations need one or more content types generated
- Previous runs hit Gemini free tier limits (402/429 errors)

### Approach
Use `code--exec` with a bash script to:

1. **Query pending locations** — find locations missing content, FAQs, or SEO metadata
2. **Sequential generation** — invoke the existing `generate-location-content` edge function for each pending location (3 calls per location: content, faqs, seo)
3. **Rate limit compliance** — 5-second delay between calls (Gemini free tier: 15 RPM)
4. **Auto-stop on quota exhaustion** — exit gracefully on 402/429 errors, report progress
5. **Small batches** — process 5 locations per run to avoid execution timeouts (each call takes ~60s)

### Content Quality (Already Enforced by Edge Function)
- E-E-A-T optimized, unique content with district-specific context (`DISTRICT_CONTENT_CONTEXT`)
- Location-type differentiation (District/Taluk/Town/Corporation)
- International NRI keyword targeting for global SEO
- FAQ deduplication against existing answers
- 700+ word count validation
- No template-based or duplicate patterns

### Files Modified
None — runtime data task using existing edge function infrastructure.

