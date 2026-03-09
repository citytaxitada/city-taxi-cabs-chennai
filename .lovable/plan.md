

# 442-Page Rollout Plan: Phased Content Generation & Indexing

## Current State Assessment

```text
CONTENT READINESS (352 TN locations)
─────────────────────────────────────
Ready (700+ words):     27  ( 8%)  ← Chengalpattu, Ariyalur mostly
Partial (1-699 words): 160  (45%)  ← Have some content, need expansion
Empty (0-5 words):     165  (47%)  ← Template-only, no AI content

Meta SEO missing:        9 locations lack meta_title/description
Published:               0 (all still in draft)
FAQs:                  varies (0-11 per location)
```

### Batch 2 Target Districts (38 locations)

| District | Total | Ready (700+) | Partial | Empty | FAQs |
|----------|-------|-------------|---------|-------|------|
| Chengalpattu | 9 | 9 | 0 | 0 | 8-11 each |
| Kanchipuram | 7 | 0 | 2 | 3 | 0-8 |
| Thiruvallur | 10 | 0 | 10 | 0 | 1-7 |
| Vellore | 7 | 0 | 3 | 4 | 0-7 |
| Tirupathur | 5 | 0 | 1 | 4 | 0 |

**Chengalpattu is already complete** (all 9 at 1100-1600 words with FAQs). The real work is Kanchipuram (7), Thiruvallur (10), Vellore (7), Tirupathur (5) = **29 locations** needing content generation.

---

## Quality Standards Per Page (SEO + AEO + GEO)

Every page must have before publishing:

1. **Content**: 700+ words across `tn_location_content` items (airports, attractions, connectivity, temples, industrial zones)
2. **FAQs**: 5-10 unique questions in `tn_location_faqs` (no duplicate patterns across locations)
3. **SEO Meta**: Unique `meta_title` (≤60 chars), `meta_description` (≤155 chars), `hero_description`
4. **Schema**: Already handled by `TNLocationPage.tsx` template — @graph with WebSite, Organization, LocalBusiness, FAQPage, BreadcrumbList, Service, AggregateRating, sameAs
5. **Internal Links**: Auto-linked via `internalLinksMap.ts` nearby districts + routes
6. **Canonical**: Self-referencing via `SEOHead.tsx`
7. **No Duplicates**: ContentUniquenessScanner validation before publishing

---

## Phased Rollout Plan

### Phase 1: Batch 2 — Priority Districts (38 pages)
**Scope**: Kanchipuram, Chengalpattu, Thiruvallur, Vellore, Tirupathur

**Steps**:
1. **Validate Chengalpattu** (9 pages) — already at 700+ words. Run uniqueness check, verify FAQs are differentiated, update `content_status` to `published`
2. **Generate content** for 29 remaining locations via BulkContentGenerator:
   - Content items (700+ words) with location-type-specific prompts (temple focus for Kanchipuram, industrial for Thiruvallur/Sriperumbudur, etc.)
   - 7-10 unique FAQs per location
   - SEO metadata (meta_title, meta_description, hero_description)
3. **Preview & validate** each via ContentPreviewModal
4. **Publish** and submit to IndexNow + regenerate sitemap

### Phase 2: Chennai Metro & Nearby (27 pages)
**Scope**: Chennai (17), Ranipet (7), Krishnagiri (3 remaining)

### Phase 3: Southern Districts (65 pages)
**Scope**: Madurai (12), Tirunelveli (9), Thoothukudi (11), Ramanathapuram (10), Sivaganga (10), Virudhunagar (10), Tenkasi (3 remaining)

### Phase 4: Central & Western Districts (80 pages)
**Scope**: Salem (15), Coimbatore (12), Tiruchirappalli (12), Erode (11), Tirupur (10), Namakkal (9), Dharmapuri (8), Karur (8)

### Phase 5: Delta & Eastern Districts (70 pages)
**Scope**: Thanjavur (10), Thiruvannamalai (13), Cuddalore (11), Villupuram (10), Thiruvarur (10), Pudukkottai (13)

### Phase 6: Remaining Districts (72 pages)
**Scope**: Dindigul (11), Kanniyakumari (7), Nilgiris (7), Kallakurichi (7), Perambalur (5), Ariyalur (verify 5), Mayiladuthurai (5), Nagapattinam (5), Theni (6)

### Phase 7: Publish & Index All
1. Run ContentUniquenessScanner across all 352 pages — flag and fix duplicates
2. Batch-update `content_status` from `draft` to `published` for all validated pages
3. Regenerate sitemap via edge function
4. Submit all URLs to IndexNow
5. Submit to Google Indexing API
6. Monitor Google Search Console for indexing status

---

## Implementation Steps for Phase 1 (This Session)

### Step 1: Validate Chengalpattu (code change)
- Query all 9 Chengalpattu locations, verify word counts, FAQs, meta fields
- Update `content_status` to `published` for all 9

### Step 2: Enhance BulkContentGenerator with Validation Dashboard
Add a pre-publish validation check that shows per-location:
- Word count status (green ≥700, yellow 400-699, red <400)
- FAQ count (green ≥5, yellow 3-4, red <3)
- Meta completeness (title + description + hero)
- Uniqueness score (from ContentUniquenessScanner)
- One-click "Publish Validated" button for batch publishing

### Step 3: Add Batch Publishing + IndexNow Integration
- Add "Publish & Index" action to BulkContentGenerator
- On publish: update `content_status` to `published`, trigger IndexNow submission for those URLs
- Track publishing stats in the UI

### Step 4: Content Generation Prompts
Enhance the `generate-location-content` edge function with district-specific prompt contexts:
- **Kanchipuram**: Temple/pilgrimage focus (Ekambareswarar, Varadharaja Perumal, silk weaving)
- **Thiruvallur**: Industrial + connectivity (SIPCOT, IT corridors, Ennore port)
- **Vellore**: Fort + CMC hospital + golden temple
- **Tirupathur**: Leather industry + Javadhu hills + Yelagiri proximity

### Step 5: Run Generation for 29 Locations
Use admin BulkContentGenerator UI to:
1. Filter by each district
2. Select all locations
3. Generate content + FAQs + SEO (with `replaceExisting: true` for partials)
4. Preview and approve via ContentPreviewModal

---

## Anti-Duplicate Content Strategy

1. **Location-type differentiation**: District pages get overview content, taluk pages get local specifics, town pages get hyperlocal details
2. **10+ intro variations** in edge function prompts (already implemented)
3. **FAQ deduplication**: Edge function checks existing FAQs and avoids repeating same questions
4. **ContentUniquenessScanner**: Admin tool to scan and flag similar content patterns across pages
5. **Entity-based writing**: Each page focuses on unique local entities (temples, industries, landmarks specific to that location)

---

## Files to Modify

| File | Change |
|------|--------|
| `src/components/admin/BulkContentGenerator.tsx` | Add validation dashboard, publish+index button, district-specific prompt presets |
| `supabase/functions/generate-location-content/index.ts` | Add district-specific prompt contexts for Kanchipuram/Thiruvallur/Vellore/Tirupathur |
| `src/components/admin/LocationsManager.tsx` | Add batch publish action |

No database schema changes needed — existing tables support all required fields.

