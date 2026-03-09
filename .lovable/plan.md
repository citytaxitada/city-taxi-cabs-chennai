

# 352-Page TN Location Rollout: Complete SEO-Ready Content Plan

## Current State Validation

| Metric | Count | Status |
|--------|-------|--------|
| Total active TN locations | 352 | ✓ |
| Pages with 700+ words | 10 | ✅ Ready |
| Pages with 0 word count | 342 | ❌ Thin content risk |
| Content rows exist but word_count=0 | ~250 | Need recalculation |

### Batch 2 Target (5 Districts): 38 Locations

| District | Total | Content Rows | FAQs | Word Count | Action |
|----------|-------|--------------|------|------------|--------|
| Chengalpattu | 9 | 127 ✓ | 127 ✓ | 0 | Expand + recalculate |
| Kanchipuram | 7 | 5 | 15 | 114 avg | Generate 6 taluks |
| Thiruvallur | 10 | 74 | 74 | 0 | Expand + recalculate |
| Vellore | 7 | 6 | 7 | 114 avg | Generate 5 taluks |
| Tirupathur | 5 | 5 | 5 | 0 | Generate all |

**Validation Finding**: Chengalpattu/Thiruvallur have content but descriptions average only ~290 chars. Need AI expansion to 700+ words per page.

---

## 7-Phase Rollout Plan (342 Pages)

### Phase 1: Chennai Metro Belt (Batch 2)
**38 pages | Week 1 | Priority: Critical (highest traffic)**

Districts: Kanchipuram, Chengalpattu, Thiruvallur, Vellore, Tirupathur

Actions:
1. Recalculate word_count for existing content
2. Use BulkContentGenerator to expand thin pages to 700+ words
3. Generate 5-7 unique FAQs per taluk (differentiated by local landmarks)
4. Update meta_description (150-160 chars) and hero_description (200+ chars)
5. Submit to IndexNow after each batch

### Phase 2: North Tamil Nadu Corridor
**58 pages | Week 2 | Priority: High**

Districts: Villupuram (10), Cuddalore (11), Thiruvannamalai (13), Krishnagiri (9), Dharmapuri (8), Ranipet (7)

Focus: Pilgrimage routes (Tiruvannamalai), industrial zones (SIPCOT), coastal tourism

### Phase 3: Central Tamil Nadu Hub
**55 pages | Week 3 | Priority: High**

Districts: Salem (15), Namakkal (9), Erode (11), Karur (8), Tiruchirappalli (12)

Focus: Textile hubs, temple circuits, industrial corridors

### Phase 4: Western Tamil Nadu
**22 pages | Week 4 | Priority: Medium**

Districts: Coimbatore (12), Tirupur (10)

Focus: Ooty connectivity, textile industry, airport transfers

### Phase 5: Southern Tamil Nadu
**70 pages | Week 5 | Priority: Medium**

Districts: Madurai (12), Dindigul (11), Theni (6), Sivaganga (10), Ramanathapuram (10), Pudukkottai (13), Tenkasi (9)

Focus: Temple tourism, Rameshwaram connectivity, hill stations

### Phase 6: Coastal Tamil Nadu
**62 pages | Week 6 | Priority: Medium**

Districts: Thanjavur (10), Nagapattinam (5), Mayiladuthurai (5), Thiruvarur (10), Thoothukudi (11), Tirunelveli (9), Kanniyakumari (7), Virudhunagar (10)

Focus: Delta region, coastal routes, Kanyakumari tourism

### Phase 7: Chennai City & Small Districts
**37 pages | Week 7 | Priority: Standard**

Districts: Chennai (17), Ariyalur (5), Perambalur (5), Kallakurichi (7), Nilgiris (7)

Focus: Chennai zones, hill station routes

---

## Content Quality Standards (Per Page)

### Word Count Target
- Minimum: 700 words
- Optimal: 900-1200 words
- Sources: AI-generated + 10+ intro variations + entity-based local data

### Schema Requirements (Auto from TNLocationPage.tsx)
```
@graph: [
  WebPage, BreadcrumbList, LocalBusiness, FAQPage,
  Service, AggregateRating, Organization (sameAs)
]
```
= 7+ schema types minimum per page ✓

### Uniqueness Rules
| Element | Variation Strategy |
|---------|-------------------|
| Title | `Cab to {Location} | {Unique USP} | City Cabs` |
| Meta description | Distance + time + fare + 1 landmark |
| Hero intro | 10+ templates by location_type (district/taluk/town) |
| FAQs | Local landmark-specific, no generic "how to book" |
| Content sections | Content_type differentiation (temple/industrial/beach) |

### AEO/GEO Compliance
- Entity extraction: District name, taluk name, landmarks
- Natural language: Question-answering format in FAQs
- No keyword stuffing: 1-2% density max
- Internal linking: Hub-spoke from district → taluks

---

## Execution Workflow (Per Batch)

```
1. Query locations needing content
   → Filter: content_word_count < 700

2. Run BulkContentGenerator
   → Type: Content + FAQs + SEO meta
   → Mode: Replace existing (for thin pages)
   → Rate limit: 100ms between requests

3. Content Validation
   → ContentUniquenessScanner: Check intro uniqueness
   → FAQ Scanner: Verify no duplicate questions
   → Word count: Confirm 700+ per page

4. SEO Audit
   → URLAuditDashboard: Classify as 'index'
   → RedirectManager: No duplicates

5. Submit for Indexing
   → IndexNow: Batch submit new URLs
   → Google Indexing API: Priority pages
```

---

## Batch 2 Immediate Actions

1. **Fix word_count calculation** for 127 Chengalpattu + 74 Thiruvallur content rows
2. **Generate content** for 32 taluk pages with 0 content:
   - Kanchipuram: 6 taluks
   - Vellore: 5 taluks
   - Tirupathur: 4 taluks
   - Thiruvallur: 9 taluks (expand existing)
   - Chengalpattu: 8 taluks (expand existing)
3. **Generate unique FAQs** (5-7 per taluk) focusing on:
   - Distance/time from Chennai
   - Local landmarks accessibility
   - Vehicle recommendations
   - Route-specific tips
4. **Update meta fields** for all 38 locations
5. **Submit to IndexNow** after completion

---

## Success Metrics

| Metric | Target |
|--------|--------|
| Pages with 700+ words | 352/352 (100%) |
| Unique intro rate | 100% (no duplicates) |
| FAQ differentiation | 100% unique per location |
| Schema validation | 10+ elements, 0 errors |
| Google indexed | 352 pages within 4 weeks |
| Thin content warnings | 0 |

