

# Resume Bulk Content Generation & Fix FAQ Validation

## Current State Analysis

| Metric | Count | Status |
|--------|-------|--------|
| Total active locations | 352 | -- |
| Published | 9 | Only Chengalpattu district |
| Draft with 700+ words + SEO ready | 19 | Ready to publish NOW |
| Draft with some content (< 700 words) | 322 | Need content regeneration |
| No content at all | 2 | Need full generation |
| Missing FAQs entirely | 181 | Need FAQ generation |
| Missing content items | 183 | Need content generation |

**Why "only 6 valid"**: The Bulk Content Generator's validation dashboard marks a location "ready" only when it has content (700+ words) + FAQs (5+) + SEO metadata. Only 9 locations meet all criteria (the published Chengalpattu ones). The rest either have thin content (< 700 words) or missing FAQs/content entirely.

**No duplicate FAQs found**: The scan shows 0 duplicate answers and 0 duplicate questions across the 1,311 FAQs -- the content is unique. The issue is **missing** content, not duplicate content.

## Plan

### Phase 1: Immediately publish 19 ready locations

These 19 locations already have 700+ words, FAQs, and SEO metadata but are stuck in "draft" status. Batch-update their `content_status` to "published" and submit to IndexNow.

Districts: Ariyalur (5), Chennai (7), Kallakurichi (2), Kanniyakumari (1), Ramanathapuram (1), Tenkasi (1), Dharmapuri (1), plus 1 more.

### Phase 2: Resume bulk FAQ generation for 181 locations

The Bulk Content Generator needs to be triggered from the admin UI to generate FAQs for the 181 locations that have zero FAQs. These span 31 districts (heaviest: Thiruvannamalai 12, Pudukkottai 12, Thoothukudi 10, Cuddalore 10).

Since the generator uses the edge function with rate limiting and fallback logic, this needs to run in batches from the admin panel. No code changes needed -- the tool already exists.

### Phase 3: Regenerate thin content for 322 locations

322 locations have content but below the 700-word threshold. The Bulk Content Generator's "Replace Existing" option should be used to regenerate content with the improved district-specific prompts that produce 700-900 word articles.

### Phase 4: Code fix -- Auto-publish qualifying locations

Currently, locations must be manually published via the admin UI. Add a "Batch Publish All Ready" button that finds all draft locations meeting the quality threshold (700+ words, 5+ FAQs, meta_title present) and publishes them in one click.

**File**: `src/components/admin/BulkContentGenerator.tsx`
- Update the `publishValidatedLocations` function to query for ALL qualifying drafts (not just selected ones)
- Add a prominent "Publish All Ready" action button

### Phase 5: Update sitemap after publishing

After publishing, regenerate the sitemap to include all newly published URLs. The edge function already handles this -- just needs to be triggered from admin settings.

---

## Files Changed

| File | Change |
|------|--------|
| `src/components/admin/BulkContentGenerator.tsx` | Add "Publish All Ready" batch action for qualifying drafts |

## Immediate Actions (no code needed)

1. Batch-publish the 19 ready locations via database update
2. User runs Bulk Content Generator from admin panel for remaining 181 FAQs + 322 thin-content locations
3. User triggers sitemap regeneration after publishing

## Expected Impact

- **Published locations**: 9 → 28+ immediately, then 200+ after generation completes
- **Indexed pages**: Should grow from 32 to 200+ over 4-8 weeks
- **FAQ coverage**: 1,311 → 2,200+ (adding ~5 FAQs × 181 locations)

