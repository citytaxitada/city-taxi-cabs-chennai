// Real last-modified dates for static pages, used by the sitemap generator.
// Update these when you make a meaningful content change to a page.
// Falling back to BUILD_DATE keeps unmaintained entries from defaulting to "today".
//
// Format: ISO date string (YYYY-MM-DD).

export const BUILD_DATE = "2026-04-26";

export const PAGE_LASTMOD: Record<string, string> = {
  "/": "2026-04-26",
  "/services": "2026-04-20",
  "/tariff": "2026-04-15",
  "/about": "2026-03-10",
  "/contact": "2026-04-25",
  "/faq": "2026-04-10",
  "/blog": "2026-04-22",
  "/travel-guide": "2026-04-05",
  "/routes": "2026-04-25",
  "/locations": "2026-04-18",
  "/sri-city": "2026-03-28",
  "/hotel-comparison": "2026-03-15",
  "/airport-transfers": "2026-04-12",
  "/outstation-taxi-chennai": "2026-04-12",
  "/one-way-cab-chennai": "2026-04-12",
  "/round-trip-taxi-chennai": "2026-04-12",
  "/cab-booking-chennai": "2026-04-26",
  "/luxury-car-rental-chennai": "2026-04-08",
  "/tempo-traveller-chennai": "2026-04-08",
  "/corporate-cab-chennai": "2026-04-08",
  "/night-taxi-chennai": "2026-04-25",
  "/wedding-car-hire-chennai": "2026-04-08",
  "/chennai-to-pondicherry-taxi": "2026-04-25",
  "/chennai-to-tirupati-taxi": "2026-04-15",
  "/chennai-to-tirupati-cab": "2026-04-15",
  "/chennai-to-bangalore-taxi": "2026-04-15",
  "/tamil-nadu": "2026-04-22",
  "/sitemap": "2026-04-26",
  "/privacy-policy": "2025-12-01",
  "/terms-conditions": "2025-12-01",
  "/cancellation-policy": "2025-12-01",
  "/refund-policy": "2025-12-01",
  "/delivery-policy": "2025-12-01",
  "/best-practices": "2025-12-01",
  "/data-deletion": "2025-12-01",
};

export const getLastmod = (path: string): string =>
  PAGE_LASTMOD[path] ?? BUILD_DATE;
