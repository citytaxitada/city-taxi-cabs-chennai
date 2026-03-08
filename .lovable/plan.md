

# Fix Refresh All + Export All in Admin Settings

## What's Changing

### 1. Refresh All Button — Remove Individual Refresh Buttons
The header "Refresh All" already works via `refreshKey`. Now remove duplicate refresh buttons from each sub-component so there's one single refresh point:

| Component | Current Refresh | Action |
|-----------|----------------|--------|
| `SEODashboard.tsx` | Own `refreshKey` + Refresh button | Remove refresh button, accept `refreshKey` as prop |
| `URLAuditDashboard.tsx` | Refresh button calling `fetchAuditData` | Remove refresh button |
| `RedirectManager.tsx` | Refresh button calling `fetchRedirects` | Remove refresh button |
| `ContentUniquenessScanner.tsx` | "Scan" button (keep — it's a scan, not refresh) | Keep as-is |
| `CompactPerformanceMonitor.tsx` | Refresh icon calling `window.location.reload()` | Remove refresh icon |

### 2. Export All — Detailed Multi-Section CSV
Replace the current flat CSV export with a detailed report matching the user's uploaded CSV format. The CSV will contain clearly separated sections:

**Section 1: Static Pages** (matching uploaded format exactly)
- Page, Title, Title Length, Description, Desc Length, Keywords, Keyword Count

**Section 2: Routes**
- Route, Distance, Duration, Sedan Fare, SUV Fare, Type

**Section 3: Localities**
- Name, Zone, Slug, Pin Codes

No SEO issues, URLs, or audit data in the export — only page content data.

For JSON export, structure as `{ staticPages: [...], routes: [...], localities: [...] }`.

## Files to Change

| File | Change |
|------|--------|
| `src/pages/AdminSettings.tsx` | Update `handleDownloadAll` to match CSV format from uploaded file |
| `src/components/admin/SEODashboard.tsx` | Remove refresh button from header |
| `src/components/admin/URLAuditDashboard.tsx` | Remove refresh button |
| `src/components/admin/RedirectManager.tsx` | Remove refresh button |
| `src/components/admin/CompactPerformanceMonitor.tsx` | Remove refresh icon button |

