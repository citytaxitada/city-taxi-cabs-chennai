

# Fix SEO Title Warnings + Generate 10 Location Content

## Issues from Screenshots

1. **Title too long**: `/locations/omr` (70 chars) and `/locations/ecr` (63 chars) exceed the 60-char max. The template `Cab in ${locality.name} | Airport & Outstation | City Cabs` is too long when locality names include parenthetical expansions like "OMR (Old Mahabalipuram Road)".

2. **329 of 352 locations below 700 words** — content generation needs to resume. Last completed: Erode district (Sathyamangalam pending). Next 10: Sathyamangalam, 4× Kallakurichi taluks, 5× Kanniyakumari taluks.

---

## Step 1: Fix Title Length in LocalityPage.tsx

**File**: `src/pages/LocalityPage.tsx` (line 131)

Current template generates titles >60 chars for long locality names. Fix by using the short acronym form when available:

```typescript
// Smart title: use short name for acronym localities
const shortName = locality.name.includes('(') 
  ? locality.name.split('(')[0].trim() 
  : locality.name;
const pageTitle = `Cab in ${shortName} | Airport & Outstation | City Cabs`;
```

This produces:
- OMR: `Cab in OMR | Airport & Outstation | City Cabs` (46 chars) ✓
- ECR: `Cab in ECR | Airport & Outstation | City Cabs` (46 chars) ✓
- Other localities remain unchanged (already under 60 chars)

The full name still appears in the `pageDescription` and schema markup for SEO value.

## Step 2: Generate Content for 10 Locations

Use the direct Gemini API (already configured in the edge function from the previous session) to generate content for the next 10 locations without content:

1. Sathyamangalam (Erode)
2. Chinnasalem (Kallakurichi)
3. Sankarapuram (Kallakurichi)
4. Tirukoilur (Kallakurichi)
5. Ulundurpet (Kallakurichi)
6. Agasteeswaram (Kanniyakumari)
7. Kalkulam (Kanniyakumari)
8. Killiyur (Kanniyakumari)
9. Thiruvattar (Kanniyakumari)
10. Thovalai (Kanniyakumari)

Each call generates content items (targeting 700+ words), FAQs, and SEO metadata via `supabase.functions.invoke('generate-location-content')` with 5-second delays between calls to respect the 15 RPM Gemini free tier limit.

---

### Technical Details

| Item | Detail |
|------|--------|
| Title fix file | `src/pages/LocalityPage.tsx` line 131 |
| Content generation | 10 locations × 3 types = 30 API calls |
| API | Direct Gemini `gemini-2.5-flash-lite` |
| Rate limit | 5s delay between calls |
| Edge function | `generate-location-content` (already configured for direct Gemini) |

