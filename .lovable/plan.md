

## Implementation Plan: Social Share Toggle Enhancement & PageStickyNav Site-Wide Integration

This plan addresses adding YouTube, Instagram, and LinkedIn to social share with a toggle-style single icon, and applying PageStickyNav to ALL remaining pages across the site.

---

### 1. Enhanced Social Share with Toggle Dropdown

**Goal:** Combine all social share options (Facebook, Twitter, WhatsApp, LinkedIn, YouTube, Instagram, Copy Link) into a single share icon with a toggle dropdown

**Component:** `src/components/PageStickyNav.tsx`

**New Design:**
- Replace individual social icons with a single Share button
- Clicking the button toggles a dropdown/popover with all social options
- Uses Radix Popover or DropdownMenu for smooth toggle interaction
- Includes: Facebook, Twitter (X), WhatsApp, LinkedIn, YouTube, Instagram, Copy Link

**Social Links:**
```typescript
const allShareLinks = [
  { name: "Facebook", url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
  { name: "Twitter", url: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}` },
  { name: "WhatsApp", url: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}` },
  { name: "LinkedIn", url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` },
  { name: "YouTube", url: "https://www.youtube.com/@CityCabsChennai" }, // Channel link
  { name: "Instagram", url: "https://www.instagram.com/cabschennai" }, // Profile link
  { name: "Copy Link", onClick: copyLink }
];
```

**UI Pattern:**
- Single Share2 icon button on the right side of PageStickyNav
- Click toggles a dropdown panel with all 7 options in a compact grid or list
- Each option has an icon + label
- Dropdown auto-closes on selection

---

### 2. Apply PageStickyNav to ALL Remaining Pages

**Current Coverage:** Index, About, Contact, ServicesPage, Tariff, FAQPage, PrivacyPolicy, RefundPolicy, CancellationPolicy, TermsConditions, DeliveryPolicy, BestPractices, Routes, RoutePageTemplate

**Pages Needing PageStickyNav:**

| Page | File Path | Breadcrumb |
|------|-----------|------------|
| Airport Transfers | `src/pages/AirportTransfers.tsx` | Services → Airport Transfers |
| Outstation Taxi | `src/pages/OutstationTaxiChennai.tsx` | Services → Outstation Taxi |
| One Way Cab | `src/pages/OneWayCabChennai.tsx` | Services → One Way Cab |
| Round Trip Taxi | `src/pages/RoundTripTaxiChennai.tsx` | Services → Round Trip |
| Blog | `src/pages/Blog.tsx` | Blog |
| Travel Guide | `src/pages/TravelGuide.tsx` | Travel Guide |
| Sri City | `src/pages/SriCity.tsx` | Sri City |
| Locations (Chennai) | `src/pages/Locations.tsx` | Locations |
| Locality Page | `src/pages/LocalityPage.tsx` | Locations → [Locality] |
| TN Locations Index | `src/pages/TNLocationsIndex.tsx` | Tamil Nadu |
| TN Location Page | `src/pages/TNLocationPage.tsx` | Tamil Nadu → [District] → [Location] |
| Data Deletion | `src/pages/DataDeletion.tsx` | Data Deletion |
| Hotel Comparison | `src/pages/HotelComparison.tsx` | Hotel Comparison |
| Book Reliable Cab | `src/pages/BookReliableCab.tsx` | Book Reliable Cab |
| Reliable Cab Service | `src/pages/ReliableCabService.tsx` | Reliable Cab Service |
| Sitemap | `src/pages/Sitemap.tsx` | Sitemap |

**Note:** Individual route pages (ChennaiToPondicherryTaxi, ChennaiToTirupatiCab, ChennaiToBangaloreTaxi) use `RoutePageTemplate` which already has PageStickyNav applied.

---

### 3. Page Count Verification

**Static Pages (17):**
- Index, About, Contact, Services, Tariff, FAQ, Privacy, Refund, Cancellation, Terms, Delivery, Best Practices, Blog, Travel Guide, Sri City, Hotel Comparison, Data Deletion, Sitemap

**Service Pages (5):**
- Airport Transfers, Outstation, One Way, Round Trip, Routes Hub

**Route Template Pages (3+):**
- Chennai to Pondicherry, Chennai to Tirupati, Chennai to Bangalore (all use RoutePageTemplate)

**Dynamic Location Pages:**
- Locations Hub (Chennai)
- LocalityPage (50+ Chennai localities from data file)
- TNLocationsIndex
- TNLocationPage (442+ Tamil Nadu locations from database)

**Total Coverage:** All 442+ pages will have PageStickyNav through either:
1. Direct implementation (static pages)
2. Template-based (RoutePageTemplate for route pages)
3. Dynamic page components (LocalityPage, TNLocationPage)

---

### 4. Also Update SocialShare.tsx Component

The standalone `SocialShare.tsx` component is still used by some pages. Update it to match the new toggle pattern with all 7 social options.

**File:** `src/components/SocialShare.tsx`

---

## Summary of Files to Modify

| Category | Files | Changes |
|----------|-------|---------|
| Core Component | `PageStickyNav.tsx` | Add toggle dropdown with YouTube, Instagram, LinkedIn |
| Core Component | `SocialShare.tsx` | Add YouTube, Instagram, LinkedIn icons |
| Service Pages | `AirportTransfers.tsx`, `OutstationTaxiChennai.tsx`, `OneWayCabChennai.tsx`, `RoundTripTaxiChennai.tsx` | Replace breadcrumb/timestamp/social with PageStickyNav |
| Content Pages | `Blog.tsx`, `TravelGuide.tsx`, `SriCity.tsx` | Replace breadcrumb/timestamp/social with PageStickyNav |
| Location Pages | `Locations.tsx`, `LocalityPage.tsx`, `TNLocationsIndex.tsx`, `TNLocationPage.tsx` | Replace breadcrumb/timestamp/social with PageStickyNav |
| Other Pages | `DataDeletion.tsx`, `HotelComparison.tsx`, `BookReliableCab.tsx`, `ReliableCabService.tsx`, `Sitemap.tsx` | Replace breadcrumb/timestamp/social with PageStickyNav |

**Total Files:** ~20 files

---

## Technical Details

### PageStickyNav with Toggle Share Dropdown

The component will be enhanced with a Popover-based share menu:

```tsx
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Share2 } from "lucide-react";

// Inside PageStickyNav component:
<Popover>
  <PopoverTrigger asChild>
    <Button variant="ghost" size="icon" className="h-8 w-8">
      <Share2 className="h-4 w-4" />
    </Button>
  </PopoverTrigger>
  <PopoverContent className="w-48 p-2" align="end">
    <div className="grid gap-1">
      {allShareLinks.map((link) => (
        <Button
          key={link.name}
          variant="ghost"
          size="sm"
          className="justify-start"
          onClick={() => link.onClick ? link.onClick() : window.open(link.url, '_blank')}
        >
          {link.icon}
          <span className="ml-2">{link.name}</span>
        </Button>
      ))}
    </div>
  </PopoverContent>
</Popover>
```

### Social Icons SVGs

New icons to add:
- **LinkedIn:** Standard LinkedIn logo SVG
- **YouTube:** YouTube play button SVG
- **Instagram:** Instagram camera SVG

### Dynamic Breadcrumb Examples

For dynamic pages like TNLocationPage:

```tsx
const breadcrumbs = [
  { label: "Tamil Nadu", href: "/tamil-nadu" },
  { label: location.district, href: `/tamil-nadu/${districtSlug}` },
  ...(location.taluk ? [{ label: location.taluk, href: `/tamil-nadu/${districtSlug}/${talukSlug}` }] : []),
  { label: locationName } // Current page - no href
];

<PageStickyNav 
  breadcrumbs={breadcrumbs}
  shareUrl={canonicalUrl}
  shareTitle={pageTitle}
  shareDescription={pageDescription}
/>
```

### Page Transformation Pattern

For each page, the transformation removes:
- Import of Breadcrumb components
- Import of TimestampBadge
- Import of SocialShare
- Individual breadcrumb JSX
- Individual timestamp badge JSX
- Individual social share JSX

And adds:
- Import of PageStickyNav
- Single PageStickyNav component after Header

