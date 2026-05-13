## Goal

Replace the Sullurupeta branch entry on the Contact page with the new **Tada Branch**, using the details from the attached Google Business Profile screenshot.

## Source of truth (from GBP screenshot)

- Name: **Car Travels - Airport Cabs in Tada**
- Category: Transportation service in Tada, Andhra Pradesh
- Address: **H2QJ+VVQ, Tirupati Rd, Tada, Andhra Pradesh 524401**

## Changes in `src/pages/Contact.tsx`

1. **Branch card (lines 77–81)** — replace the Sullurupeta object with:
  - `name: "`Car Travels - Airport Cabs in Tada
  - `address: "H2QJ+VVQ, Tirupati Rd, Tada, Andhra Pradesh 524401"`
  - `mapEmbed`: new Google Maps embed centered on Tada, AP (lat ~13.755, lng ~80.001)
2. **Structured data updates**
  - Line 167: `{ "@type": "City", "name": "Sullurupeta" }` → `"Tada"`
  - Lines 226–233: LocalBusiness entry — change `@id` to `#localbusiness-tada`, name to "City Cabs Chennai - Tada Branch", `addressLocality` to "Tada", postal code `524401`, and update geo coordinates.
  - Line 392: serviceArea name "Sullurupeta Area" → "Tada Area"
  - Line 437: description string — replace "Sullurupeta" with "Tada"
  - Line 442: City entry "Sullurupeta" → "Tada"
  - Line 465: Branch ListItem — name "Sullurupeta Branch" → "Tada Branch", URL anchor `#localbusiness-tada`
3. **SEO meta + body copy**
  - Line 475 description: swap "Sullurupeta" → "Tada"
  - Line 476 keywords: replace `Sullurupeta cab` → `Tada cab`
  - Line 749 paragraph: "Anna Nagar (HQ), Gummidipoondi, Ponneri, **Sullurupeta**, Sri City…" → "**Tada**"
  - Line 768 list item: intercity drops list — "Sullurupeta" → "Tada"
  - Line 804 service-area string: keep "Tada" (already present), remove the duplicate "Sullurupeta" token

## Out of scope

- No changes to other pages, sitemaps, routes data, or schema files. (Sullurupeta route pages, if any, remain — only the Contact branch is being rebranded as Tada per the request.)

## Verification

- Re-read the modified sections to confirm all 11 occurrences of "Sullurupeta" in `Contact.tsx` are replaced.
- Visually check the Contact page → Branches section shows Tada with the new map.