

# Fix Remaining Seobility Content Issues

## Current Audit Results (from screenshots)

The pre-render content fix improved structure detection, but two issues remain:

| Issue | Status | Fix |
|---|---|---|
| Only **183 words** (need 250+) | RED | Add more paragraph content in `#root` pre-render |
| **H1 words not in page content** | YELLOW | Ensure words from H1 ("Cabs", "Chennai", "Outstation", "Taxi", "Airport", "Transfers", "Local", "Rides") appear more frequently in body paragraphs |
| Only **2 paragraphs** found | YELLOW | Add 3-4 more `<p>` tags with descriptive content |
| Backlinks (1 domain) | YELLOW | External factor — cannot fix in code |

## Plan

### 1. Expand Pre-Render Content in `index.html` (lines 220-278)

Add 4 more `<p>` paragraphs within the `#root` div to bring word count from ~183 to 300+. Content will:

- Repeat H1 keywords naturally ("cabs in Chennai", "outstation taxi", "airport transfers", "local rides") in body text
- Cover topics: booking process, pricing, fleet details, service areas, why choose us
- Use proper `<p>` tags (not nav/link blocks) so Seobility counts them as paragraphs

This will fix all three remaining content issues simultaneously.

### Files Changed

1. **`index.html`** — Add 4 descriptive paragraphs to the `#root` pre-render block, expanding word count to 300+ and reinforcing H1 keywords in body content

