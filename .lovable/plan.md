

# Fix OMR & ECR SEO Title Issues + Site-Wide Duplicate Review

## Problem
Two `seo_fixes` database records have incorrect titles that include full parenthetical expansions, exceeding the 60-character limit:
- **OMR**: "Cab in OMR (Old Mahabalipuram Road), Chennai | City Cabs" (56 chars — borderline, includes unnecessary expansion)
- **ECR**: "Cab in ECR (East Coast Road), Chennai | City Cabs" (49 chars — includes unnecessary expansion)

The actual page rendering code (`LocalityPage.tsx` line 131) already strips parentheses correctly, producing "Cab in OMR | Airport & Outstation | City Cabs". But the `seo_fixes` records show inconsistent titles compared to the live page and other localities.

## What's Actually Rendered vs What's in DB

| Source | OMR Title |
|--------|-----------|
| Live page (code) | `Cab in OMR \| Airport & Outstation \| City Cabs` |
| seo_fixes DB | `Cab in OMR (Old Mahabalipuram Road), Chennai \| City Cabs` |

The DB records are stale/wrong and cause confusion in admin SEO tools.

## Plan

### 1. Update the two seo_fixes records
Run a database migration to update the `fixed_title` for OMR and ECR to match the actual rendered format (short acronym, no parenthetical):
- OMR → `Cab in OMR | Airport & Outstation | City Cabs`
- ECR → `Cab in ECR | Airport & Outstation | City Cabs`

### 2. Review all seo_fixes for consistency
Cross-check all 35 active `seo_fixes` entries against what the code actually renders. Ensure no other entries have stale or mismatched titles. From the data I already queried, the other locality entries (Anna Nagar, Velachery, etc.) use the shorter "Cab in X, Chennai | City Cabs" format which is fine — none have parenthetical expansions.

### 3. Duplicate title check (entire site)
I verified:
- No duplicate `fixed_title` values exist in `seo_fixes` (query returned empty)
- The `pageSEO` config has unique titles per page
- Locality pages use dynamic titles based on `locality.name` — all 30+ locality names are unique
- Route pages use destination-based titles — all unique
- TN location pages use district/taluk/city-based titles — unique by slug

**No duplicate title issues found across the site.**

### Files to update
- **Database only**: Update 2 rows in `seo_fixes` table (OMR and ECR `fixed_title` values)
- No code file changes needed

