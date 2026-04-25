## Root Cause (Confirmed from Database)

I queried the live database and found the real problem — it's NOT the AI, NOT the edge function, and Annur's content **was saved correctly**. The bug is in how the admin panel fetches status.

**Live DB facts:**
- `tn_location_content` table has **2,895 rows**
- `tn_location_faqs` table has **1,621 rows**
- Annur actually has **49 content rows + 20 FAQs** in DB ✅
- All 12 Coimbatore locations are fully published with content + FAQs ✅

**The bug:** In `BulkContentGenerator.tsx` lines 149–158, the panel does:
```ts
supabase.from('tn_location_content').select('location_id'),
supabase.from('tn_location_faqs').select('location_id'),
```
Supabase's PostgREST applies a **default 1,000-row cap** to every `.select()`. So out of 2,895 content rows and 1,621 FAQ rows, the panel only sees the first 1,000 of each — alphabetically by `id`. Any location whose rows happen to fall after that cutoff gets reported as `has_content=false` and `faq_count=0`, even though it's perfectly fine. That's why Annur shows "X 0 FAQs" and stays in the Missing list, and why "✓ Generated & saved" still shows as missing on refresh.

This also explains why entire chunks of generated content keep appearing "missing" after every batch run — the panel has been lying to you for weeks.

## Secondary Bugs To Fix While We're Here

1. **Stale selection ghost** — when you change district/status filter, `selectedIds` keeps ids of locations no longer visible. That's why the Generate button reads "1 locations × 2 types" with nothing visibly checked. Will prune `selectedIds` to only contain currently-visible ids on filter change.
2. **Misleading button label** — "1 locations × 2 types" with `1` and `2` should respect the actual selected types count and pluralize correctly.

## The Fix (small, surgical)

### File: `src/components/admin/BulkContentGenerator.tsx`

**1. Replace the broken status fetch (lines 149–158)** with a server-side aggregated count using paginated `range()` calls so we get ALL rows regardless of table size:

```ts
// Fetch ALL content + FAQ rows in 1000-row pages (Supabase hard cap)
async function fetchAllPaged(table: 'tn_location_content' | 'tn_location_faqs') {
  const PAGE = 1000;
  let from = 0;
  const all: { location_id: string }[] = [];
  while (true) {
    const { data, error } = await supabase
      .from(table)
      .select('location_id')
      .range(from, from + PAGE - 1);
    if (error) throw error;
    if (!data || data.length === 0) break;
    all.push(...data);
    if (data.length < PAGE) break;
    from += PAGE;
  }
  return all;
}

const [contentRows, faqRows] = await Promise.all([
  fetchAllPaged('tn_location_content'),
  fetchAllPaged('tn_location_faqs'),
]);
```

This guarantees the panel sees every saved row (2,895 content + 1,621 FAQ today, scaling to 50K+ later).

**2. Prune stale selections on filter change** — add a `useEffect` that drops any `selectedIds` not in the current `filteredLocations`, so the Generate button always reflects what you can actually see.

**3. Polish button label** — show `(N selected × T types)` where N pluralizes ("0 selected", "1 selected", "5 selected") and only shows the multiplication when N > 0.

## What This Does NOT Touch

- No edge function changes (generator works fine)
- No DB migrations
- No content regeneration needed — Coimbatore data is already correct in DB; the panel just couldn't see it

## Expected Outcome After Deploy

- Annur shows **✓ 606w** and **✓ 20 FAQs** (real numbers from DB)
- All 12 Coimbatore locations drop out of the "Missing Content" filter
- Generate button reads `Generate (0 selected)` and is disabled when nothing is checked
- Changing district filter clears any ghost selections from prior filter
- Status counts at the top of the page (Total / No Content / No FAQs / Thin) become accurate for the first time

## Files Changed
- `src/components/admin/BulkContentGenerator.tsx` (one function rewrite + small useEffect + label tweak)

That's it. ~30 lines of code. Ready to implement on approval.
