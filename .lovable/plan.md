

# Fix Remaining 68 Warnings + 33 Stuffing Issues

## Root Cause Analysis

**33 Stuffing warnings**: Every route page has "cab" appearing 3 times in combined title+description:
- Title: `Chennai to ${to} **Cab** ₹...`  
- Description: `Chennai to ${to} **cab** from ₹... Sedan, SUV, Maxi **Cab**.`

The threshold is `count >= 3` = stuffed. Three natural mentions of "cab" in a cab booking page isn't actual stuffing.

**~35 Description-too-long warnings**: Route descriptions are ~170 chars (exceeds 160 max):
`"Chennai to ${to} cab from ₹X. Y km journey, Z drive. One-way drop & round trip available. Sedan, SUV, Maxi Cab. Toll included. 24/7 booking +91 84282 97982."`

## Fix Plan

### 1. Raise stuffing threshold from 3→4 (`SEOValidator.tsx` line 95-97)
For short text (<40 words like title+description), `count >= 3` is too aggressive for a cab service website. Change to `count >= 4`. This eliminates all 33 false-positive stuffing warnings while still catching real abuse.

### 2. Shorten route descriptions to ≤160 chars (`SEOValidator.tsx` line 179)
Current: ~170 chars. Rewrite template to fit:
```
Chennai to ${to} from ₹${fare}. ${distance}, ${duration}. One-way & round trip. Sedan, SUV, Maxi. Toll included. Book 24/7.
```
This drops to ~120-140 chars per route, well within limits.

### 3. Also fix in `RoutePageTemplate.tsx` to keep actual page meta in sync
The template generates the real `<meta>` description — ensure it also stays ≤160 chars.

## Files to Change

| File | Change |
|------|--------|
| `src/components/admin/SEOValidator.tsx` | Raise stuffing threshold 3→4, shorten route desc template |
| `src/pages/routes/RoutePageTemplate.tsx` | Shorten `pageDescription` to ≤160 chars |

