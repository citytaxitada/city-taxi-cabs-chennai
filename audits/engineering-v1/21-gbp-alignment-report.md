# 21 · Google Business Profile Alignment

**All items in this report are Requires Manual Verification** (GBP data lives outside the repo).

## Checklist

### GBP1 · NAP consistency
Source of truth: `mem://project/company-nap-identity`.
- Verify Name = "City Cabs Chennai" on GBP, Contact.tsx footer, LocalBusiness schema, invoice templates.
- Verify Phone matches sitewide.
- Verify Address matches primary branch in Contact.tsx.

### GBP2 · Service areas
Verify GBP service-area list matches district coverage in `src/data/districtKnowledge.ts` (adds coherence for Google Maps ranking).

### GBP3 · Categories
Primary category should be "Taxi service"; secondary "Airport shuttle service", "Car rental agency". Confirm.

### GBP4 · Landing page URL
GBP → website field should point to `https://cabschennai.in` (non-www, root).

### GBP5 · Photos + posts
Verify recent posts within last 30 days. Add fresh photos monthly.

### GBP6 · Reviews consistency
Sitewide AggregateRating = 4.8. Confirm GBP average is within ±0.2 to avoid disagreement signals.
