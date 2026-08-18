# F. Entity Consistency Report

Generated 2026-08-18 · audit-only, no production source modified.

Checked across source (`src/`, `public/`, `index.html`, `llms.txt`, prerender metadata) and the generated `dist/` HTML (1024 pages).

| Facet | Expected (Tier 1) | Distinct values found | Conflicts | Verdict |
| --- | --- | --- | --- | --- |
| Business name | City Cabs Chennai | 3 | 1 | CONFLICT REPORTED |
| Phone | +91 84282 97982 | 1 | 0 | CONSISTENT |
| Email | booking@cabschennai.in | 3 | 0 | CONSISTENT |
| Website / canonical URL | https://cabschennai.in | 584 | 1 | CONFLICT REPORTED |
| Google rating | 4.8 / 5 | 3 | 0 | CONSISTENT |
| Google review count | 76 | 3 | 0 | CONSISTENT |
| Head office address | #W 303, 20th St, C-Sector, Anna Nagar West Extension, Chennai, Tamil Nadu 600101 | 10 | 0 | CONSISTENT |

## Details

### Business name

- ID-015 "City Taxi" (src/config/seoConfig.ts)

### Phone

- No conflicting values detected.

### Email

- No conflicting values detected.

### Website / canonical URL

- ID-601 "https://www.citytaxi.co.in" (src/components/Footer.tsx)

### Google rating

- No conflicting values detected.

### Google review count

- No conflicting values detected.

### Head office address

- No conflicting values detected.

> Conflicts are reported only. No automatic correction has been applied.
