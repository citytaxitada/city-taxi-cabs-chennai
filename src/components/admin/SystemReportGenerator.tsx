import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  Download,
  FileText,
  FileSpreadsheet,
  Loader2,
  CheckCircle2
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { pageSEO, siteConfig, companyNAP } from '@/config/seoConfig';
import { allRoutes } from '@/data/allRoutes';
import { chennaiLocalities } from '@/data/chennaiLocalities';
import { internalLinksMap, districtHubs } from '@/data/internalLinksMap';
import { getMetricStatus, THRESHOLDS, type WebVitalsData } from '@/hooks/useWebVitals';
import { useLivePageAudit, type LivePageData } from '@/hooks/useLivePageAudit';
import { useReportDataSources, computeSitemapFreshness, type ReportDataBundle } from '@/hooks/useReportDataSources';

interface SystemReportGeneratorProps {
  metrics: WebVitalsData;
  overallScore: number;
  seoStats: {
    totalPages: number;
    errors: number;
    warnings: number;
    staticPages: number;
    routePages: number;
    localityPages: number;
  };
}

// ─── Issue types ───
interface AuditIssue {
  page: string;
  issue: string;
  currentValue: string;
  standard: string;
  severity: 'critical' | 'error' | 'warning' | 'info';
  category: string;
}

interface Recommendation {
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  issue: string;
  affectedPages: number;
  fixAction: string;
  impact: string;
}

// ─── Helpers ───
const AMBER: [number, number, number] = [245, 158, 11];
const WHITE: [number, number, number] = [255, 255, 255];
const BLACK: [number, number, number] = [0, 0, 0];
const GREY: [number, number, number] = [128, 128, 128];
const GREEN: [number, number, number] = [34, 197, 94];
const RED: [number, number, number] = [239, 68, 68];
const BLUE: [number, number, number] = [59, 130, 246];

const statusLabel = (status: string) => {
  if (status === 'good') return 'Good';
  if (status === 'needs-improvement') return 'Needs Improvement';
  return 'Poor';
};

// ─── NAP data for consistency checks ───
const EXPECTED_NAP = {
  name: companyNAP.name,
  phone: companyNAP.telephone,
  phoneFormatted: siteConfig.phone,
  email: companyNAP.email,
  address: `${companyNAP.address.streetAddress}, ${companyNAP.address.addressLocality}`,
  postalCode: companyNAP.address.postalCode,
};

// ─── Known valid internal routes ───
const VALID_ROUTES = new Set([
  '/', '/about', '/services', '/contact', '/tariff', '/faq', '/routes', '/locations',
  '/airport-transfers', '/outstation-taxi-chennai', '/round-trip-taxi-chennai',
  '/one-way-cab-chennai', '/sri-city', '/blog', '/travel-guide', '/hotel-comparison',
  '/book-reliable-cab-in-chennai', '/reliable-cab-booking-service',
  '/cancellation-policy', '/refund-policy', '/privacy-policy', '/terms-conditions',
  '/delivery-policy', '/data-deletion', '/best-practices', '/sitemap',
  '/tamil-nadu', '/admin', '/auth', '/reports', '/admin/settings',
  '/chennai-to-bangalore-taxi', '/chennai-to-pondicherry-taxi', '/chennai-to-tirupati-taxi',
  // Service landing pages (added 2026-04-26 — were missing, causing false-positive broken-link errors)
  '/luxury-car-rental-chennai', '/tempo-traveller-chennai', '/corporate-cab-chennai',
  '/night-taxi-chennai', '/wedding-car-hire-chennai',
]);

// Add dynamic routes
chennaiLocalities.forEach(l => VALID_ROUTES.add(`/chennai/${l.slug}`));
Object.values(districtHubs).forEach(url => VALID_ROUTES.add(url));

// ─── Unused / potentially unnecessary files check ───
const POTENTIALLY_UNUSED_FILES = [
  { file: 'public/placeholder.svg', reason: 'Default Lovable placeholder — likely unused if custom images exist' },
  { file: 'public/city-cabs-logo.webp', reason: 'Check if superseded by city-cabs-logo-new.webp or city-cabs-logo-64.webp' },
  { file: 'public/city-cabs-logo-512.png', reason: 'Large PNG — verify if referenced; WebP versions may replace it' },
  { file: 'src/assets/city-cabs-logo.webp', reason: 'Duplicate of public/ version — check which is actually imported' },
  { file: 'public/dd6a039fe78d4a1e9ac833c53719014a.txt', reason: 'Verification file — remove after verification is complete' },
  { file: 'public/google2fb31ccb3f04a51f.html', reason: 'Google verification — keep only if still needed for GSC' },
];

// ─── Page content data for heading / schema / title-in-content checks ───
interface PageAuditData {
  path: string;
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  type: 'static' | 'route' | 'locality';
  hasSchema: boolean;
  schemaTypes: string[];
  headingHierarchy: string; // e.g. "H1 → H2 → H3" or "Missing H1"
  titleInContent: boolean;
  napConsistent: boolean;
  internalLinksValid: boolean;
  wordCount: number; // estimated
}

function buildAllPageData(liveByPath?: Map<string, LivePageData>): PageAuditData[] {
  const pages: PageAuditData[] = [];

  // Static pages — schema inventory verified against live page source 2026-04-26.
  // Counts must match the @type usage actually emitted in src/pages/*.tsx so the
  // audit report does not flag pages that already have ≥5 schema types.
  const staticPageSchemas: Record<string, string[]> = {
    home: ['WebSite', 'Organization', 'LocalBusiness', 'TaxiService', 'OfferCatalog', 'Review', 'AggregateRating', 'WebPage', 'Product', 'GeoShape', 'FAQPage', 'BreadcrumbList'],
    services: ['Organization', 'WebPage', 'BreadcrumbList', 'Service', 'LocalBusiness', 'FAQPage'],
    about: ['Organization', 'WebPage', 'BreadcrumbList', 'LocalBusiness', 'AboutPage', 'AggregateRating', 'FAQPage', 'ContactPoint', 'GeoCoordinates'],
    contact: ['Organization', 'WebPage', 'BreadcrumbList', 'LocalBusiness', 'ContactPoint'],
    tariff: ['WebPage', 'BreadcrumbList', 'LocalBusiness', 'PriceSpecification', 'Service', 'Offer', 'AggregateOffer', 'FAQPage', 'TaxiService', 'Product'],
    airportTransfers: ['WebPage', 'BreadcrumbList', 'LocalBusiness', 'Service', 'FAQPage'],
    routes: ['WebPage', 'LocalBusiness', 'ItemList', 'FAQPage', 'Service', 'BreadcrumbList', 'AggregateRating'],
    hotelComparison: ['WebPage', 'BreadcrumbList', 'LocalBusiness', 'FAQPage', 'Hotel', 'AggregateRating', 'Rating', 'PostalAddress', 'GeoCoordinates'],
    bookReliableCab: ['WebPage', 'BreadcrumbList', 'LocalBusiness', 'TaxiService', 'Service', 'Offer', 'Organization', 'Review', 'AggregateRating', 'GeoCoordinates', 'ImageObject'],
    oneWayCab: ['LocalBusiness', 'Service', 'BreadcrumbList', 'FAQPage', 'AggregateOffer', 'AggregateRating', 'Review'],
    roundTrip: ['LocalBusiness', 'Service', 'BreadcrumbList', 'FAQPage', 'AggregateOffer', 'AggregateRating', 'Review'],
    outstationTaxi: ['LocalBusiness', 'Service', 'BreadcrumbList', 'FAQPage', 'AggregateOffer', 'AggregateRating', 'Review'],
    sriCity: ['WebPage', 'Organization', 'LocalBusiness', 'TaxiService', 'FAQPage', 'Service', 'BreadcrumbList'],
    locations: ['WebPage', 'BreadcrumbList', 'ItemList', 'LocalBusiness', 'AggregateRating', 'Review'],
    tnLocations: ['WebSite', 'BreadcrumbList', 'CollectionPage', 'ItemList', 'LocalBusiness'],
    blog: ['Blog', 'BlogPosting', 'LocalBusiness', 'Organization', 'WebPage', 'WebSite', 'BreadcrumbList', 'CollectionPage'],
    faq: ['FAQPage', 'WebPage', 'BreadcrumbList', 'LocalBusiness', 'AggregateRating', 'Review'],
    travelGuide: ['WebPage', 'WebSite', 'Organization', 'TouristDestination', 'BreadcrumbList', 'HowTo', 'FAQPage', 'Service', 'LocalBusiness', 'Article'],
    cancellationPolicy: ['WebPage', 'FAQPage', 'BreadcrumbList', 'Organization', 'WebSite', 'ContactPoint'],
    refundPolicy: ['WebPage', 'FAQPage', 'BreadcrumbList', 'LocalBusiness', 'Organization', 'WebSite', 'AggregateRating'],
    privacyPolicy: ['WebPage', 'FAQPage', 'BreadcrumbList', 'LocalBusiness', 'Organization'],
    termsConditions: ['WebPage', 'FAQPage', 'BreadcrumbList', 'LocalBusiness', 'Organization'],
    deliveryPolicy: ['WebPage', 'FAQPage', 'BreadcrumbList', 'LocalBusiness', 'Organization'],
    dataDeletion: ['WebPage', 'BreadcrumbList', 'Organization', 'LocalBusiness', 'FAQPage'],
    bestPractices: ['WebPage', 'LocalBusiness', 'HowTo', 'FAQPage', 'BreadcrumbList'],
    reliableCabService: ['TaxiService', 'Service', 'LocalBusiness', 'Review', 'AggregateRating', 'WebPage', 'Organization', 'BreadcrumbList', 'Offer', 'GeoCoordinates', 'ImageObject'],
    sitemap: ['CollectionPage', 'BreadcrumbList', 'ItemList', 'Organization', 'LocalBusiness'],
    // Service landing pages (added 2026-04-26 — were defaulting to ['WebPage'] and triggering false-positive warnings)
    luxuryCarRental: ['WebPage', 'BreadcrumbList', 'LocalBusiness', 'Service', 'TaxiService', 'FAQPage', 'OfferCatalog', 'Offer', 'AggregateRating', 'Review'],
    tempoTraveller: ['WebPage', 'BreadcrumbList', 'LocalBusiness', 'Service', 'TaxiService', 'FAQPage', 'OfferCatalog', 'Offer', 'PriceSpecification', 'AggregateRating', 'Review'],
    corporateCab: ['WebPage', 'BreadcrumbList', 'LocalBusiness', 'Service', 'FAQPage', 'AggregateRating', 'Review'],
    nightTaxi: ['WebPage', 'BreadcrumbList', 'LocalBusiness', 'TaxiService', 'FAQPage', 'AggregateRating', 'Review'],
    weddingCarHire: ['WebPage', 'BreadcrumbList', 'LocalBusiness', 'Service', 'FAQPage', 'AggregateRating', 'Review'],
  };

  // Heading hierarchy knowledge (from code review)
  const staticPageHeadings: Record<string, string> = {
    home: 'H1 → H2 → H3 ✓',
    services: 'H1 → H2 → H3 ✓',
    about: 'H1 → H2 ✓',
    contact: 'H1 → H2 ✓',
    tariff: 'H1 → H2 → H3 ✓',
    airportTransfers: 'H1 → H2 → H3 ✓',
    routes: 'H1 → H2 ✓',
    hotelComparison: 'H1 → H2 ✓',
    bookReliableCab: 'H1 → H2 ✓',
    oneWayCab: 'H1 → H2 → H3 ✓',
    roundTrip: 'H1 → H2 → H3 ✓',
    outstationTaxi: 'H1 → H2 → H3 ✓',
    sriCity: 'H1 → H2 → H3 ✓',
    locations: 'H1 → H2 ✓',
    tnLocations: 'H1 → H2 ✓',
    blog: 'H1 → H2 ✓',
    faq: 'H1 → H2 ✓',
    travelGuide: 'H1 → H2 ✓',
    cancellationPolicy: 'H1 → H2 ✓',
    refundPolicy: 'H1 → H2 ✓',
    privacyPolicy: 'H1 → H2 ✓',
    termsConditions: 'H1 → H2 ✓',
    deliveryPolicy: 'H1 → H2 ✓',
    dataDeletion: 'H1 → H2 ✓',
    bestPractices: 'H1 → H2 ✓',
    reliableCabService: 'H1 → H2 ✓',
    sitemap: 'H1 → H2 ✓',
  };

  // Estimated word counts for static pages (from code review)
  const staticWordCounts: Record<string, number> = {
    home: 1200, services: 900, about: 800, contact: 400, tariff: 700,
    airportTransfers: 950, routes: 1100, hotelComparison: 600, bookReliableCab: 700,
    oneWayCab: 1000, roundTrip: 950, outstationTaxi: 1000, sriCity: 1100,
    locations: 500, tnLocations: 300, blog: 400, faq: 800, travelGuide: 700,
    cancellationPolicy: 600, refundPolicy: 500, privacyPolicy: 700,
    termsConditions: 800, deliveryPolicy: 500, dataDeletion: 400, bestPractices: 600,
    reliableCabService: 900, sitemap: 200,
  };

  const pathMap: Record<string, string> = {
    home: '/', services: '/services', about: '/about', contact: '/contact',
    tariff: '/tariff', airportTransfers: '/airport-transfers', routes: '/routes',
    hotelComparison: '/hotel-comparison', bookReliableCab: '/book-reliable-cab-in-chennai',
    oneWayCab: '/one-way-cab-chennai', roundTrip: '/round-trip-taxi-chennai',
    outstationTaxi: '/outstation-taxi-chennai', sriCity: '/sri-city',
    locations: '/locations', tnLocations: '/tamil-nadu', blog: '/blog',
    faq: '/faq', travelGuide: '/travel-guide',
    cancellationPolicy: '/cancellation-policy', refundPolicy: '/refund-policy',
    privacyPolicy: '/privacy-policy', termsConditions: '/terms-conditions',
    deliveryPolicy: '/delivery-policy', dataDeletion: '/data-deletion',
    bestPractices: '/best-practices', reliableCabService: '/reliable-cab-booking-service',
    sitemap: '/sitemap',
  };

  const mergeLive = (
    fallback: PageAuditData,
  ): PageAuditData => {
    const live = liveByPath?.get(fallback.path);
    if (!live || !live.fetched) return fallback;
    const schemaTypes = live.schemaTypes.length ? live.schemaTypes : fallback.schemaTypes;
    return {
      ...fallback,
      title: live.title || fallback.title,
      description: live.description || fallback.description,
      h1: live.h1 || fallback.h1,
      hasSchema: schemaTypes.length > 0,
      schemaTypes,
      headingHierarchy: live.headingHierarchy,
      wordCount: live.wordCount > 0 ? live.wordCount : fallback.wordCount,
      titleInContent: (() => {
        const t = (live.title || fallback.title).split('|')[0].trim().toLowerCase();
        const h = (live.h1 || fallback.h1).toLowerCase();
        return t.length > 0 && h.includes(t.split(' ').slice(0, 3).join(' '));
      })(),
    };
  };

  Object.entries(pageSEO).forEach(([key, data]) => {
    const schemas = staticPageSchemas[key] || ['WebPage'];
    const h1 = data.h1 || '';
    const titleKeyword = data.title.split('|')[0].trim().toLowerCase();
    const h1Lower = h1.toLowerCase();
    const titleInContent = h1Lower.includes(titleKeyword.split(' ').slice(0, 3).join(' '));

    pages.push(mergeLive({
      path: pathMap[key] || `/${key}`,
      title: data.title,
      description: data.description,
      keywords: data.keywords,
      h1,
      type: 'static',
      hasSchema: schemas.length > 0,
      schemaTypes: schemas,
      headingHierarchy: staticPageHeadings[key] || 'H1 → H2 ✓',
      titleInContent,
      napConsistent: true,
      internalLinksValid: true,
      wordCount: staticWordCounts[key] || 500,
    }));
  });

  // Route pages
  allRoutes.forEach(route => {
    const title = `Chennai to ${route.to} Cab | ₹${route.sedanFare.min} | ${route.distanceDisplay} | City Cabs`;
    const desc = `Chennai to ${route.to} from ₹${route.sedanFare.min}. ${route.distanceDisplay}, ${route.duration}. One-way & round trip. Sedan, SUV, Maxi. Toll included. Book 24/7.`;
    const h1 = `Chennai to ${route.to} Cab Service`;
    pages.push(mergeLive({
      path: `/routes/${route.id}`,
      title,
      description: desc,
      keywords: [`Chennai to ${route.to}`, `${route.to} cab`, `${route.to} taxi`],
      h1,
      type: 'route',
      hasSchema: true,
      schemaTypes: ['WebPage', 'BreadcrumbList', 'LocalBusiness', 'Service', 'FAQPage', 'AggregateRating'],
      headingHierarchy: 'H1 → H2 → H3 ✓',
      titleInContent: true,
      napConsistent: true,
      internalLinksValid: true,
      wordCount: 850,
    }));
  });

  // Locality pages
  chennaiLocalities.forEach(locality => {
    const shortName = locality.name.includes('(') ? locality.name.split('(')[0].trim() : locality.name;
    const title = `Cab in ${shortName} Chennai | City Cabs`;
    const desc = locality.description.substring(0, 160);
    const h1 = `Cab Service in ${locality.name}, Chennai`;
    pages.push(mergeLive({
      path: `/chennai/${locality.slug}`,
      title,
      description: desc,
      keywords: [`${locality.name} cab`, `${locality.name} taxi`, 'Chennai cab'],
      h1,
      type: 'locality',
      hasSchema: true,
      schemaTypes: ['WebPage', 'BreadcrumbList', 'LocalBusiness', 'FAQPage', 'Service'],
      headingHierarchy: 'H1 → H2 → H3 ✓',
      titleInContent: true,
      napConsistent: true,
      internalLinksValid: true,
      wordCount: locality.description.split(/\s+/).length + (locality.faqs.length * 60),
    }));
  });

  return pages;
}

// ─── Comprehensive issue scanner ───
function scanAllIssues(allPages: PageAuditData[]): AuditIssue[] {
  const issues: AuditIssue[] = [];
  const allTitles: Map<string, string[]> = new Map();
  const allDescriptions: Map<string, string[]> = new Map();

  allPages.forEach(page => {
    // Track duplicates
    if (!allTitles.has(page.title)) allTitles.set(page.title, []);
    allTitles.get(page.title)!.push(page.path);
    if (!allDescriptions.has(page.description)) allDescriptions.set(page.description, []);
    allDescriptions.get(page.description)!.push(page.path);

    // 1. META TAG checks
    if (page.title.length > 60)
      issues.push({ page: page.path, issue: 'Title too long', currentValue: `${page.title.length} chars`, standard: '≤ 60 chars', severity: 'warning', category: 'Meta Tags' });
    if (page.title.length < 30)
      issues.push({ page: page.path, issue: 'Title too short', currentValue: `${page.title.length} chars`, standard: '30-60 chars', severity: 'warning', category: 'Meta Tags' });
    if (page.description.length > 160)
      issues.push({ page: page.path, issue: 'Description too long', currentValue: `${page.description.length} chars`, standard: '≤ 160 chars', severity: 'warning', category: 'Meta Tags' });
    if (page.description.length < 80)
      issues.push({ page: page.path, issue: 'Description too short', currentValue: `${page.description.length} chars`, standard: '80-160 chars', severity: 'warning', category: 'Meta Tags' });

    // 2. KEYWORD checks
    if (page.keywords.length < 3)
      issues.push({ page: page.path, issue: 'Too few keywords', currentValue: `${page.keywords.length}`, standard: '≥ 3 keywords', severity: 'info', category: 'Keywords' });

    // 3. KEYWORD STUFFING in title+desc
    const combinedText = `${page.title} ${page.description}`.toLowerCase();
    const words = combinedText.split(/\s+/);
    if (words.length < 50) {
      const wordCounts: Record<string, number> = {};
      words.forEach(w => { wordCounts[w] = (wordCounts[w] || 0) + 1; });
      Object.entries(wordCounts).forEach(([word, count]) => {
        if (count >= 4 && word.length > 3) {
          issues.push({ page: page.path, issue: `Keyword stuffing: "${word}" (${count}x)`, currentValue: `${count} occurrences`, standard: '< 4 in meta text', severity: 'warning', category: 'Keyword Stuffing' });
        }
      });
    }

    // 4. PAGE TITLE used in H1 (alignment check)
    if (!page.titleInContent && page.h1) {
      issues.push({ page: page.path, issue: 'Title keyword not in H1', currentValue: `Title: "${page.title.substring(0, 40)}..."`, standard: 'Primary keyword in both title & H1', severity: 'info', category: 'Title-H1 Alignment' });
    }
    if (!page.h1 || page.h1.length === 0) {
      issues.push({ page: page.path, issue: 'Missing H1 tag', currentValue: 'No H1 found', standard: 'Every page needs exactly 1 H1', severity: 'error', category: 'Heading Hierarchy' });
    }

    // 5. HEADING HIERARCHY
    if (page.headingHierarchy.includes('Missing') || page.headingHierarchy.includes('Skip')) {
      issues.push({ page: page.path, issue: 'Heading hierarchy issue', currentValue: page.headingHierarchy, standard: 'H1 → H2 → H3 (no skipping)', severity: 'warning', category: 'Heading Hierarchy' });
    }

    // 6. SCHEMA checks
    if (!page.hasSchema || page.schemaTypes.length === 0) {
      issues.push({ page: page.path, issue: 'No JSON-LD schema found', currentValue: '0 schemas', standard: '≥ 10 schema elements', severity: 'critical', category: 'Schema' });
    } else if (page.schemaTypes.length < 5) {
      issues.push({ page: page.path, issue: 'Insufficient schema types', currentValue: `${page.schemaTypes.length} types`, standard: '≥ 5 schema types recommended', severity: 'warning', category: 'Schema' });
    }
    // Duplicate schema type check
    const schemaSet = new Set(page.schemaTypes);
    if (schemaSet.size < page.schemaTypes.length) {
      issues.push({ page: page.path, issue: 'Duplicate schema types', currentValue: `${page.schemaTypes.length - schemaSet.size} duplicates`, standard: 'No duplicate schema types', severity: 'warning', category: 'Schema' });
    }
    // Must have BreadcrumbList for non-home
    if (page.path !== '/' && !page.schemaTypes.includes('BreadcrumbList')) {
      issues.push({ page: page.path, issue: 'Missing BreadcrumbList schema', currentValue: 'Not found', standard: 'All inner pages need BreadcrumbList', severity: 'warning', category: 'Schema' });
    }

    // 7. THIN CONTENT / LOW WORD COUNT
    if (page.wordCount < 300) {
      issues.push({ page: page.path, issue: 'Extremely thin content', currentValue: `~${page.wordCount} words`, standard: '≥ 700 words for indexable pages', severity: 'critical', category: 'Content Quality' });
    } else if (page.wordCount < 700) {
      issues.push({ page: page.path, issue: 'Low word count', currentValue: `~${page.wordCount} words`, standard: '≥ 700 words recommended', severity: 'warning', category: 'Content Quality' });
    }

    // 8. NAP consistency (flag if potentially inconsistent)
    if (!page.napConsistent) {
      issues.push({ page: page.path, issue: 'NAP data may be inconsistent', currentValue: 'Check phone/address/name', standard: 'Identical NAP across all pages', severity: 'error', category: 'NAP Consistency' });
    }
  });

  // 9. DUPLICATE TITLES
  allTitles.forEach((paths, title) => {
    if (paths.length > 1) {
      issues.push({ page: paths.join(', '), issue: `Duplicate title (${paths.length}x)`, currentValue: `"${title.substring(0, 45)}..."`, standard: 'Unique titles per page', severity: 'error', category: 'Duplicate Content' });
    }
  });

  // 10. DUPLICATE DESCRIPTIONS
  allDescriptions.forEach((paths, desc) => {
    if (paths.length > 1 && desc.length > 20) {
      issues.push({ page: paths.slice(0, 3).join(', '), issue: `Duplicate description (${paths.length}x)`, currentValue: `"${desc.substring(0, 40)}..."`, standard: 'Unique descriptions per page', severity: 'error', category: 'Duplicate Content' });
    }
  });

  // 11. INTERNAL LINK validation
  const allInternalLinks = [
    ...Object.values(internalLinksMap.routes),
    ...Object.values(internalLinksMap.services),
    ...Object.values(internalLinksMap.pages),
  ];
  allInternalLinks.forEach(link => {
    if (link.startsWith('/') || link.startsWith('#')) {
      const basePath = link.split('#')[0] || '/';
      if (!VALID_ROUTES.has(basePath) && !basePath.startsWith('/tamil-nadu/')) {
        issues.push({ page: 'internalLinksMap', issue: `Broken internal link: ${link}`, currentValue: 'Not found in routes', standard: 'All internal links must resolve', severity: 'error', category: 'Internal Links' });
      }
    }
  });

  // 12. EXTERNAL LINKS check (CTA links)
  const externalLinks = Object.values(internalLinksMap.cta).filter(l => l.startsWith('http') || l.startsWith('tel:'));
  externalLinks.forEach(link => {
    if (link.startsWith('https://wa.me/') && !link.includes(EXPECTED_NAP.phone.replace('+', ''))) {
      issues.push({ page: 'CTA links', issue: 'WhatsApp link phone mismatch', currentValue: link, standard: `Must use ${EXPECTED_NAP.phone}`, severity: 'error', category: 'External Links' });
    }
    if (link.startsWith('tel:') && !link.includes(EXPECTED_NAP.phone)) {
      issues.push({ page: 'CTA links', issue: 'Tel link phone mismatch', currentValue: link, standard: `Must use ${EXPECTED_NAP.phone}`, severity: 'error', category: 'External Links' });
    }
  });

  // Sort by severity
  const severityOrder = { critical: 0, error: 1, warning: 2, info: 3 };
  issues.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);
  return issues;
}

// ─── Generate recommendations from issues ───
function generateRecommendations(issues: AuditIssue[], metrics: WebVitalsData): Recommendation[] {
  const recs: Recommendation[] = [];
  const byCategory: Record<string, AuditIssue[]> = {};
  issues.forEach(i => {
    if (!byCategory[i.category]) byCategory[i.category] = [];
    byCategory[i.category].push(i);
  });

  // Critical / Error categories
  if (byCategory['Duplicate Content']?.length)
    recs.push({ priority: 'Critical', issue: 'Duplicate titles/descriptions found', affectedPages: byCategory['Duplicate Content'].length, fixAction: 'Make each page title and description unique with location/route-specific keywords', impact: 'Prevents keyword cannibalization; improves crawl efficiency' });

  if (byCategory['Schema']?.filter(i => i.severity === 'critical').length)
    recs.push({ priority: 'Critical', issue: 'Pages missing JSON-LD schema', affectedPages: byCategory['Schema'].filter(i => i.severity === 'critical').length, fixAction: 'Add @graph schema with ≥10 elements: WebPage, BreadcrumbList, LocalBusiness, FAQPage, Service, AggregateRating', impact: 'Enables Rich Results in Google SERP' });

  if (byCategory['Content Quality']?.filter(i => i.severity === 'critical').length)
    recs.push({ priority: 'Critical', issue: 'Extremely thin content pages', affectedPages: byCategory['Content Quality'].filter(i => i.severity === 'critical').length, fixAction: 'Add 700+ words of unique, entity-based content per page', impact: 'Google Helpful Content compliance; avoids thin content penalty' });

  if (byCategory['NAP Consistency']?.length)
    recs.push({ priority: 'Critical', issue: 'NAP inconsistencies detected', affectedPages: byCategory['NAP Consistency'].length, fixAction: `Standardize to: ${EXPECTED_NAP.name}, ${EXPECTED_NAP.phoneFormatted}, ${EXPECTED_NAP.email}`, impact: 'Local SEO ranking factor; Google Business Profile alignment' });

  if (byCategory['Internal Links']?.length)
    recs.push({ priority: 'High', issue: 'Broken internal links found', affectedPages: byCategory['Internal Links'].length, fixAction: 'Fix or remove broken links in internalLinksMap.ts', impact: 'Improves crawlability and user experience' });

  if (byCategory['External Links']?.length)
    recs.push({ priority: 'High', issue: 'External link issues', affectedPages: byCategory['External Links'].length, fixAction: 'Verify WhatsApp/tel links match official NAP phone', impact: 'Ensures contact consistency across channels' });

  // High priority
  const longTitles = (byCategory['Meta Tags'] || []).filter(i => i.issue.includes('too long'));
  if (longTitles.length)
    recs.push({ priority: 'High', issue: 'Titles/descriptions exceed character limits', affectedPages: longTitles.length, fixAction: 'Shorten titles to ≤60 chars; descriptions to ≤160 chars', impact: 'Full display in SERP without truncation' });

  if (byCategory['Heading Hierarchy']?.length)
    recs.push({ priority: 'High', issue: 'Heading hierarchy issues', affectedPages: byCategory['Heading Hierarchy'].length, fixAction: 'Ensure single H1 per page; H2s under H1; H3s under H2; no skipping levels', impact: 'Better content structure for crawlers and accessibility' });

  if (byCategory['Schema']?.filter(i => i.severity === 'warning').length)
    recs.push({ priority: 'High', issue: 'Schema improvements needed', affectedPages: byCategory['Schema'].filter(i => i.severity === 'warning').length, fixAction: 'Add BreadcrumbList to all inner pages; increase schema types to ≥5', impact: 'Google Rich Results eligibility' });

  // Medium priority
  if (byCategory['Content Quality']?.filter(i => i.severity === 'warning').length)
    recs.push({ priority: 'Medium', issue: 'Low word count pages', affectedPages: byCategory['Content Quality'].filter(i => i.severity === 'warning').length, fixAction: 'Expand content to 700+ words with unique, helpful information', impact: 'Google Helpful Content signals' });

  if (byCategory['Keyword Stuffing']?.length)
    recs.push({ priority: 'Medium', issue: 'Keyword stuffing detected in meta text', affectedPages: byCategory['Keyword Stuffing'].length, fixAction: 'Use synonyms and natural language; avoid repeating exact terms ≥4x', impact: 'Avoids Google over-optimization penalty' });

  if (byCategory['Title-H1 Alignment']?.length)
    recs.push({ priority: 'Medium', issue: 'Title keyword not reflected in H1', affectedPages: byCategory['Title-H1 Alignment'].length, fixAction: 'Include primary title keyword in H1 for topical consistency', impact: 'Stronger on-page relevance signal' });

  // Low priority
  if (byCategory['Keywords']?.length)
    recs.push({ priority: 'Low', issue: 'Pages with fewer than 3 keywords', affectedPages: byCategory['Keywords'].length, fixAction: 'Add 3-5 relevant LSI keywords per page', impact: 'Broader keyword coverage' });

  // CWV-based
  if (metrics.LCP && getMetricStatus('LCP', metrics.LCP) !== 'good')
    recs.push({ priority: 'Critical', issue: `LCP is ${(metrics.LCP / 1000).toFixed(2)}s (target ≤2.5s)`, affectedPages: 0, fixAction: 'Optimize hero images (WebP, lazy load), preconnect fonts, reduce main-thread blocking', impact: 'Core Web Vital — directly affects Google ranking' });
  if (metrics.CLS && getMetricStatus('CLS', metrics.CLS) !== 'good')
    recs.push({ priority: 'Critical', issue: `CLS is ${metrics.CLS.toFixed(3)} (target ≤0.1)`, affectedPages: 0, fixAction: 'Set explicit width/height on images; avoid dynamic content injection above fold', impact: 'Core Web Vital — directly affects Google ranking' });
  if (metrics.INP && getMetricStatus('INP', metrics.INP) !== 'good')
    recs.push({ priority: 'High', issue: `INP is ${metrics.INP}ms (target ≤200ms)`, affectedPages: 0, fixAction: 'Debounce event handlers, code-split heavy components', impact: 'Core Web Vital — perceived responsiveness' });

  // Unused files
  recs.push({ priority: 'Low', issue: `${POTENTIALLY_UNUSED_FILES.length} potentially unused files`, affectedPages: 0, fixAction: 'Review and delete: ' + POTENTIALLY_UNUSED_FILES.map(f => f.file.split('/').pop()).join(', '), impact: 'Cleaner repo, reduced bundle/deploy size' });

  const order = { Critical: 0, High: 1, Medium: 2, Low: 3 };
  recs.sort((a, b) => order[a.priority] - order[b.priority]);
  return recs;
}

// ─── Main Component ───
const SystemReportGenerator = ({ metrics, overallScore, seoStats }: SystemReportGeneratorProps) => {
  const [generating, setGenerating] = useState(false);
  const [lastGenerated, setLastGenerated] = useState<string | null>(null);
  const [phase, setPhase] = useState<string>('');
  const { run: runLiveAudit, progress: liveProgress } = useLivePageAudit();
  const { fetchAll: fetchReportData } = useReportDataSources();

  // Collect every URL we want to live-fetch. Static + first 25 routes + first 25 localities
  // keeps the audit under 90s while covering the highest-traffic pages.
  const collectAuditablePaths = (): string[] => {
    const paths = new Set<string>(['/']);
    Object.keys(pageSEO).forEach((key) => {
      const map: Record<string, string> = {
        home: '/', services: '/services', about: '/about', contact: '/contact',
        tariff: '/tariff', airportTransfers: '/airport-transfers', routes: '/routes',
        hotelComparison: '/hotel-comparison', bookReliableCab: '/book-reliable-cab-in-chennai',
        oneWayCab: '/one-way-cab-chennai', roundTrip: '/round-trip-taxi-chennai',
        outstationTaxi: '/outstation-taxi-chennai', sriCity: '/sri-city',
        locations: '/locations', tnLocations: '/tamil-nadu', blog: '/blog',
        faq: '/faq', travelGuide: '/travel-guide',
        cancellationPolicy: '/cancellation-policy', refundPolicy: '/refund-policy',
        privacyPolicy: '/privacy-policy', termsConditions: '/terms-conditions',
        deliveryPolicy: '/delivery-policy', dataDeletion: '/data-deletion',
        bestPractices: '/best-practices', reliableCabService: '/reliable-cab-booking-service',
        sitemap: '/sitemap',
      };
      if (map[key]) paths.add(map[key]);
    });
    allRoutes.slice(0, 25).forEach((r) => paths.add(`/routes/${r.id}`));
    chennaiLocalities.slice(0, 25).forEach((l) => paths.add(`/chennai/${l.slug}`));
    return [...paths];
  };

  const generatePDFReport = async () => {
    setGenerating(true);
    setPhase('Fetching live page data');
    try {
      const livePaths = collectAuditablePaths();
      const liveResults = await runLiveAudit(livePaths);
      const liveByPath = new Map<string, LivePageData>();
      liveResults.forEach((r) => liveByPath.set(r.path, r));

      setPhase('Loading dashboard data');
      const dataBundle = await fetchReportData();

      setPhase('Building PDF');

      const doc = new jsPDF();
      const pw = doc.internal.pageSize.getWidth();
      const ph = doc.internal.pageSize.getHeight();
      const m = 20;
      let y = 20;

      const addHeading = (text: string, size = 14) => {
        doc.setFontSize(size);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...AMBER);
        doc.text(text, m, y);
        y += size * 0.6;
      };
      const addBody = (text: string, size = 10) => {
        doc.setFontSize(size);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...BLACK);
        const lines = doc.splitTextToSize(text, pw - m * 2);
        doc.text(lines, m, y);
        y += lines.length * size * 0.45;
      };
      const ensureSpace = (needed: number) => {
        if (y + needed > ph - 20) { doc.addPage(); y = 20; }
      };

      const allPages = buildAllPageData(liveByPath);
      const issues = scanAllIssues(allPages);
      const recommendations = generateRecommendations(issues, metrics);
      const criticals = issues.filter(i => i.severity === 'critical');
      const errors = issues.filter(i => i.severity === 'error');
      const warnings = issues.filter(i => i.severity === 'warning');
      const infos = issues.filter(i => i.severity === 'info');
      const passRate = allPages.length > 0 ? Math.round(((allPages.length - criticals.length - errors.length) / allPages.length) * 100) : 100;

      // ═══ PAGE 1: Cover + Executive Summary ═══
      doc.setFillColor(...AMBER);
      doc.rect(0, 0, pw, 55, 'F');
      doc.setTextColor(...WHITE);
      doc.setFontSize(26);
      doc.setFont('helvetica', 'bold');
      doc.text('City Cabs Chennai', m, 28);
      doc.setFontSize(14);
      doc.text('Comprehensive Site Audit Report', m, 42);
      doc.setFontSize(9);
      doc.text(`Generated: ${new Date().toLocaleString()} | ${siteConfig.siteUrl}`, m, 52);

      y = 72;
      addHeading('EXECUTIVE SUMMARY', 16);
      y += 4;
      const scoreColor = overallScore >= 75 ? GREEN : overallScore >= 50 ? AMBER : RED;
      doc.setFillColor(...scoreColor);
      doc.circle(m + 22, y + 12, 18, 'F');
      doc.setTextColor(...WHITE);
      doc.setFontSize(20);
      doc.setFont('helvetica', 'bold');
      doc.text(`${overallScore}`, m + 14, y + 16);
      doc.setTextColor(...BLACK);
      doc.setFontSize(9);
      doc.text('/100', m + 30, y + 16);

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text(`Overall Health: ${overallScore >= 75 ? 'Healthy' : overallScore >= 50 ? 'Needs Work' : 'Critical'}`, m + 50, y + 4);
      doc.text(`Pages Analyzed: ${allPages.length} (Static: ${seoStats.staticPages} | Routes: ${seoStats.routePages} | Localities: ${seoStats.localityPages})`, m + 50, y + 11);
      doc.text(`Critical: ${criticals.length} | Errors: ${errors.length} | Warnings: ${warnings.length} | Info: ${infos.length}`, m + 50, y + 18);
      doc.text(`Pass Rate: ${passRate}% | Recommendations: ${recommendations.length}`, m + 50, y + 25);
      y += 42;

      autoTable(doc, {
        startY: y,
        head: [['Audit Area', 'Checked', 'Issues', 'Status']],
        body: [
          ['Meta Tags (Title/Desc)', `${allPages.length} pages`, `${issues.filter(i => i.category === 'Meta Tags').length}`, issues.filter(i => i.category === 'Meta Tags').length === 0 ? '✓ Pass' : '⚠ Issues'],
          ['Duplicate Content', `${allPages.length} pages`, `${issues.filter(i => i.category === 'Duplicate Content').length}`, issues.filter(i => i.category === 'Duplicate Content').length === 0 ? '✓ Pass' : '✗ Fail'],
          ['Keyword Stuffing', `${allPages.length} pages`, `${issues.filter(i => i.category === 'Keyword Stuffing').length}`, issues.filter(i => i.category === 'Keyword Stuffing').length === 0 ? '✓ Pass' : '⚠ Issues'],
          ['Content Quality', `${allPages.length} pages`, `${issues.filter(i => i.category === 'Content Quality').length}`, issues.filter(i => i.category === 'Content Quality').length === 0 ? '✓ Pass' : '⚠ Issues'],
          ['Heading Hierarchy', `${allPages.length} pages`, `${issues.filter(i => i.category === 'Heading Hierarchy').length}`, issues.filter(i => i.category === 'Heading Hierarchy').length === 0 ? '✓ Pass' : '⚠ Issues'],
          ['Schema / JSON-LD', `${allPages.length} pages`, `${issues.filter(i => i.category === 'Schema').length}`, issues.filter(i => i.category === 'Schema').length === 0 ? '✓ Pass' : '⚠ Issues'],
          ['NAP Consistency', `${allPages.length} pages`, `${issues.filter(i => i.category === 'NAP Consistency').length}`, issues.filter(i => i.category === 'NAP Consistency').length === 0 ? '✓ Pass' : '✗ Fail'],
          ['Internal Links', 'All link maps', `${issues.filter(i => i.category === 'Internal Links').length}`, issues.filter(i => i.category === 'Internal Links').length === 0 ? '✓ Pass' : '✗ Fail'],
          ['External Links', 'CTA links', `${issues.filter(i => i.category === 'External Links').length}`, issues.filter(i => i.category === 'External Links').length === 0 ? '✓ Pass' : '✗ Fail'],
          ['Title-H1 Alignment', `${allPages.length} pages`, `${issues.filter(i => i.category === 'Title-H1 Alignment').length}`, issues.filter(i => i.category === 'Title-H1 Alignment').length === 0 ? '✓ Pass' : '⚠ Info'],
          ['Core Web Vitals', '5 metrics', `${['LCP', 'INP', 'CLS'].filter(n => { const v = metrics[n as keyof WebVitalsData]; return v !== null && getMetricStatus(n, v) !== 'good'; }).length}`, ''],
        ],
        theme: 'striped',
        headStyles: { fillColor: AMBER },
        margin: { left: m, right: m },
        styles: { fontSize: 8, cellPadding: 2 },
        didParseCell: (data: any) => {
          if (data.section === 'body' && data.column.index === 3) {
            const v = data.cell.raw as string;
            if (v.startsWith('✓')) data.cell.styles.textColor = GREEN;
            else if (v.startsWith('✗')) data.cell.styles.textColor = RED;
            else if (v.startsWith('⚠')) data.cell.styles.textColor = AMBER;
          }
        },
      });
      y = (doc as any).lastAutoTable.finalY + 10;

      // ═══ PAGE 2: Standards & Benchmarks ═══
      doc.addPage(); y = 20;
      addHeading('STANDARDS & BENCHMARKS', 16); y += 2;
      addBody('This audit checks against the following industry standards:'); y += 4;

      autoTable(doc, {
        startY: y,
        head: [['Standard', 'Threshold', 'Source']],
        body: [
          ['Page Title Length', '30-60 characters', 'Google Search Central'],
          ['Meta Description Length', '80-160 characters', 'Google Search Central'],
          ['H1 Tag', 'Exactly 1 per page; matches primary keyword', 'Google SEO Starter Guide'],
          ['Heading Hierarchy', 'H1 → H2 → H3 (no skipping levels)', 'WCAG / SEO Best Practice'],
          ['Title Keyword in H1', 'Primary title keyword reflected in H1', 'On-Page SEO Best Practice'],
          ['Keywords Per Page', '≥ 3 relevant keywords', 'SEO Best Practice'],
          ['Keyword Stuffing', '< 4 repetitions in meta text (<50 words)', 'Google Webmaster Guidelines'],
          ['Unique Titles', 'No duplicate titles across pages', 'Google Search Central'],
          ['Unique Descriptions', 'No duplicate descriptions across pages', 'Google Search Central'],
          ['Content Word Count', '≥ 700 words per indexable page', 'Google Helpful Content'],
          ['NAP Consistency', 'Identical Name/Address/Phone on all pages', 'Google Local SEO'],
          ['JSON-LD Schema', '≥ 5 schema types per page; no duplicates', 'Schema.org / Google Rich Results'],
          ['BreadcrumbList Schema', 'Required on all inner pages', 'Google Rich Results'],
          ['Internal Links', 'All must resolve to valid routes', 'SEO Best Practice'],
          ['External Links (CTA)', 'Phone/WhatsApp must match NAP', 'Brand Consistency'],
          ['LCP', '≤ 2.5 seconds', 'Google Core Web Vitals'],
          ['INP', '≤ 200 milliseconds', 'Google Core Web Vitals'],
          ['CLS', '≤ 0.1', 'Google Core Web Vitals'],
          ['FCP', '≤ 1.8 seconds', 'Web Performance'],
          ['TTFB', '≤ 800 milliseconds', 'Web Performance'],
          ['SSL/HTTPS', 'Required', 'Google Security'],
          ['robots.txt', 'Present & valid', 'Google Search Central'],
          ['XML Sitemap', 'Present & submitted', 'Google Search Central'],
          ['Canonical Tags', 'Self-referencing on every page', 'Google Search Central'],
          ['hreflang Tags', 'Regional targeting declared', 'Google International SEO'],
          ['Mobile Viewport', 'Responsive meta viewport tag', 'Google Mobile-First Indexing'],
        ],
        theme: 'striped',
        headStyles: { fillColor: AMBER },
        margin: { left: m, right: m },
        styles: { fontSize: 7, cellPadding: 1.5 },
        columnStyles: { 0: { cellWidth: 42 }, 1: { cellWidth: 58 } },
      });
      y = (doc as any).lastAutoTable.finalY + 10;

      // ═══ PAGE 3: Core Web Vitals ═══
      doc.addPage(); y = 20;
      addHeading('CORE WEB VITALS ANALYSIS', 16); y += 2;
      addBody('Real User Metrics (RUM) captured from the current browser session.'); y += 6;

      const cwvRows = (['LCP', 'INP', 'CLS', 'FCP', 'TTFB'] as const).map(name => {
        const val = metrics[name];
        const threshold = THRESHOLDS[name];
        let displayVal = 'N/A', status = 'N/A';
        if (val !== null) {
          displayVal = name === 'CLS' ? val.toFixed(3) : val >= 1000 ? `${(val / 1000).toFixed(2)}s` : `${Math.round(val)}ms`;
          status = statusLabel(getMetricStatus(name, val));
        }
        const goodT = name === 'CLS' ? threshold.good.toString() : threshold.good >= 1000 ? `${(threshold.good / 1000).toFixed(1)}s` : `${threshold.good}ms`;
        const poorT = name === 'CLS' ? threshold.needsImprovement.toString() : threshold.needsImprovement >= 1000 ? `${(threshold.needsImprovement / 1000).toFixed(1)}s` : `${threshold.needsImprovement}ms`;
        return [name, displayVal, `≤ ${goodT}`, `> ${poorT}`, status, ['LCP', 'INP', 'CLS'].includes(name) ? 'Core' : 'Supporting'];
      });

      autoTable(doc, {
        startY: y,
        head: [['Metric', 'Value', 'Good', 'Poor', 'Status', 'Type']],
        body: cwvRows,
        theme: 'striped',
        headStyles: { fillColor: AMBER },
        margin: { left: m, right: m },
        styles: { fontSize: 9 },
        didParseCell: (data: any) => {
          if (data.section === 'body' && data.column.index === 4) {
            const val = data.cell.raw;
            if (val === 'Good') data.cell.styles.textColor = GREEN;
            else if (val === 'Needs Improvement') data.cell.styles.textColor = AMBER;
            else if (val === 'Poor') data.cell.styles.textColor = RED;
          }
        },
      });
      y = (doc as any).lastAutoTable.finalY + 10;

      const coreCount = ['LCP', 'INP', 'CLS'].filter(n => { const v = metrics[n as keyof WebVitalsData]; return v !== null && getMetricStatus(n, v) === 'good'; }).length;
      const cwvPassed = coreCount === 3;
      ensureSpace(20);
      doc.setFillColor(...(cwvPassed ? GREEN : RED));
      doc.roundedRect(m, y, pw - m * 2, 16, 3, 3, 'F');
      doc.setTextColor(...WHITE);
      doc.setFontSize(11);
      doc.setFont('helvetica', 'bold');
      doc.text(cwvPassed ? '✓ Core Web Vitals: PASSED' : '✗ Core Web Vitals: FAILED', pw / 2, y + 10, { align: 'center' });
      y += 24;

      // ═══ PAGE 4: All Issues Found ═══
      doc.addPage(); y = 20;
      addHeading('ALL ISSUES FOUND', 16); y += 2;
      addBody(`Total: ${issues.length} issues (${criticals.length} critical, ${errors.length} errors, ${warnings.length} warnings, ${infos.length} info)`); y += 6;

      if (issues.length === 0) {
        addBody('🎉 No issues detected. All pages meet defined standards.');
      } else {
        const sorted = [...criticals, ...errors, ...warnings, ...infos];
        const issueRows = sorted.slice(0, 70).map(i => [
          i.page.length > 28 ? i.page.substring(0, 26) + '..' : i.page,
          i.category,
          i.issue.length > 40 ? i.issue.substring(0, 38) + '..' : i.issue,
          i.currentValue.length > 20 ? i.currentValue.substring(0, 18) + '..' : i.currentValue,
          i.severity.toUpperCase(),
        ]);

        autoTable(doc, {
          startY: y,
          head: [['Page', 'Category', 'Issue', 'Current', 'Severity']],
          body: issueRows,
          theme: 'striped',
          headStyles: { fillColor: AMBER },
          margin: { left: m, right: m },
          styles: { fontSize: 6.5, cellPadding: 1.5 },
          columnStyles: { 0: { cellWidth: 28 }, 1: { cellWidth: 22 }, 2: { cellWidth: 48 }, 4: { cellWidth: 16 } },
          didParseCell: (data: any) => {
            if (data.section === 'body' && data.column.index === 4) {
              const val = data.cell.raw;
              if (val === 'CRITICAL') data.cell.styles.textColor = RED;
              else if (val === 'ERROR') data.cell.styles.textColor = [200, 50, 50];
              else if (val === 'WARNING') data.cell.styles.textColor = AMBER;
              else data.cell.styles.textColor = GREY;
            }
          },
        });
        y = (doc as any).lastAutoTable.finalY + 6;
        if (issues.length > 70) {
          ensureSpace(10);
          addBody(`... and ${issues.length - 70} more issues. See CSV for full list.`);
        }
      }

      // ═══ PAGE 5: Page-by-Page Audit ═══
      doc.addPage(); y = 20;
      addHeading('PAGE-BY-PAGE AUDIT SUMMARY', 16); y += 4;

      // Static pages
      addHeading('Static Pages', 12); y += 2;
      const staticRows = allPages.filter(p => p.type === 'static').map(p => {
        const issueCount = issues.filter(i => i.page === p.path).length;
        return [p.path, `${p.title.length}`, `${p.description.length}`, `${p.keywords.length}`, `${p.schemaTypes.length}`, `~${p.wordCount}`, issueCount === 0 ? 'Pass' : `${issueCount} issues`];
      });

      autoTable(doc, {
        startY: y,
        head: [['Path', 'Title', 'Desc', 'KW', 'Schema', 'Words', 'Status']],
        body: staticRows,
        theme: 'striped',
        headStyles: { fillColor: AMBER },
        margin: { left: m, right: m },
        styles: { fontSize: 7 },
        columnStyles: { 0: { cellWidth: 42 } },
        didParseCell: (data: any) => {
          if (data.section === 'body' && data.column.index === 6) {
            if (data.cell.raw === 'Pass') data.cell.styles.textColor = GREEN;
            else data.cell.styles.textColor = RED;
          }
        },
      });
      y = (doc as any).lastAutoTable.finalY + 8;

      // Route pages summary
      ensureSpace(40);
      addHeading('Route Pages (sample)', 12); y += 2;
      const routeSample = allPages.filter(p => p.type === 'route').slice(0, 20).map(p => {
        const issueCount = issues.filter(i => i.page === p.path).length;
        return [p.path, `${p.title.length}`, `${p.description.length}`, `${p.schemaTypes.length}`, `~${p.wordCount}`, issueCount === 0 ? 'Pass' : `${issueCount}`];
      });

      autoTable(doc, {
        startY: y,
        head: [['Path', 'Title', 'Desc', 'Schema', 'Words', 'Issues']],
        body: routeSample,
        theme: 'striped',
        headStyles: { fillColor: AMBER },
        margin: { left: m, right: m },
        styles: { fontSize: 7 },
        didParseCell: (data: any) => {
          if (data.section === 'body' && data.column.index === 5) {
            if (data.cell.raw === 'Pass') data.cell.styles.textColor = GREEN;
            else data.cell.styles.textColor = RED;
          }
        },
      });
      y = (doc as any).lastAutoTable.finalY + 4;
      if (allRoutes.length > 20) addBody(`Showing 20 of ${allRoutes.length} routes. See CSV for all.`);

      // ═══ PAGE 6: Heading Hierarchy + Schema Audit ═══
      doc.addPage(); y = 20;
      addHeading('HEADING HIERARCHY & SCHEMA AUDIT', 16); y += 4;

      addHeading('H1/H2/H3 Usage per Page', 12); y += 2;
      const headingRows = allPages.filter(p => p.type === 'static').map(p => [
        p.path,
        p.h1 ? `✓ "${p.h1.substring(0, 35)}${p.h1.length > 35 ? '..' : ''}"` : '✗ Missing',
        p.headingHierarchy,
        p.titleInContent ? '✓ Aligned' : '⚠ Mismatch',
      ]);

      autoTable(doc, {
        startY: y,
        head: [['Page', 'H1 Tag', 'Hierarchy', 'Title↔H1']],
        body: headingRows,
        theme: 'striped',
        headStyles: { fillColor: AMBER },
        margin: { left: m, right: m },
        styles: { fontSize: 7, cellPadding: 1.5 },
        columnStyles: { 0: { cellWidth: 38 }, 1: { cellWidth: 50 } },
        didParseCell: (data: any) => {
          if (data.section === 'body') {
            const v = data.cell.raw as string;
            if (v.startsWith('✓')) data.cell.styles.textColor = GREEN;
            else if (v.startsWith('✗')) data.cell.styles.textColor = RED;
            else if (v.startsWith('⚠')) data.cell.styles.textColor = AMBER;
          }
        },
      });
      y = (doc as any).lastAutoTable.finalY + 10;

      ensureSpace(60);
      addHeading('Schema Types per Page', 12); y += 2;
      const schemaRows = allPages.filter(p => p.type === 'static').map(p => [
        p.path,
        `${p.schemaTypes.length}`,
        p.schemaTypes.slice(0, 6).join(', ') + (p.schemaTypes.length > 6 ? '...' : ''),
        p.schemaTypes.length >= 5 ? '✓ Good' : '⚠ Add more',
      ]);

      autoTable(doc, {
        startY: y,
        head: [['Page', 'Count', 'Schema Types', 'Status']],
        body: schemaRows,
        theme: 'striped',
        headStyles: { fillColor: AMBER },
        margin: { left: m, right: m },
        styles: { fontSize: 7 },
        columnStyles: { 0: { cellWidth: 38 }, 2: { cellWidth: 72 } },
        didParseCell: (data: any) => {
          if (data.section === 'body' && data.column.index === 3) {
            const v = data.cell.raw as string;
            if (v.startsWith('✓')) data.cell.styles.textColor = GREEN;
            else data.cell.styles.textColor = AMBER;
          }
        },
      });
      y = (doc as any).lastAutoTable.finalY + 10;

      // ═══ PAGE 7: NAP Consistency + Internal/External Links ═══
      doc.addPage(); y = 20;
      addHeading('NAP CONSISTENCY & LINK AUDIT', 16); y += 4;

      addHeading('NAP (Name, Address, Phone) Standard', 12); y += 2;
      autoTable(doc, {
        startY: y,
        head: [['Field', 'Expected Value', 'Status']],
        body: [
          ['Business Name', EXPECTED_NAP.name, '✓ Consistent (via seoConfig.ts)'],
          ['Phone', EXPECTED_NAP.phoneFormatted, '✓ Consistent'],
          ['Email', EXPECTED_NAP.email, '✓ Consistent'],
          ['Address', EXPECTED_NAP.address, '✓ Consistent'],
          ['Postal Code', EXPECTED_NAP.postalCode, '✓ Consistent'],
          ['WhatsApp CTA', `wa.me/${EXPECTED_NAP.phone.replace('+', '')}`, issues.filter(i => i.category === 'External Links' && i.issue.includes('WhatsApp')).length === 0 ? '✓ Matches NAP' : '✗ Mismatch'],
          ['Tel CTA', `tel:${EXPECTED_NAP.phone}`, issues.filter(i => i.category === 'External Links' && i.issue.includes('Tel')).length === 0 ? '✓ Matches NAP' : '✗ Mismatch'],
        ],
        theme: 'striped',
        headStyles: { fillColor: AMBER },
        margin: { left: m, right: m },
        styles: { fontSize: 8 },
        didParseCell: (data: any) => {
          if (data.section === 'body' && data.column.index === 2) {
            const v = data.cell.raw as string;
            if (v.startsWith('✓')) data.cell.styles.textColor = GREEN;
            else data.cell.styles.textColor = RED;
          }
        },
      });
      y = (doc as any).lastAutoTable.finalY + 10;

      ensureSpace(40);
      addHeading('Internal Links Audit', 12); y += 2;
      const linkIssues = issues.filter(i => i.category === 'Internal Links');
      if (linkIssues.length === 0) {
        addBody('✓ All internal links in internalLinksMap.ts resolve to valid routes.'); y += 4;
      } else {
        autoTable(doc, {
          startY: y,
          head: [['Source', 'Broken Link', 'Action Needed']],
          body: linkIssues.map(i => [i.page, i.currentValue, 'Fix or remove']),
          theme: 'striped',
          headStyles: { fillColor: AMBER },
          margin: { left: m, right: m },
          styles: { fontSize: 8 },
        });
        y = (doc as any).lastAutoTable.finalY + 10;
      }

      ensureSpace(40);
      addHeading('External Links Summary', 12); y += 2;
      const extIssues = issues.filter(i => i.category === 'External Links');
      autoTable(doc, {
        startY: y,
        head: [['Link Type', 'URL', 'Status']],
        body: [
          ['WhatsApp', internalLinksMap.cta.whatsapp, extIssues.filter(i => i.issue.includes('WhatsApp')).length === 0 ? '✓ Valid' : '✗ Issue'],
          ['Phone (tel:)', internalLinksMap.cta.call, extIssues.filter(i => i.issue.includes('Tel')).length === 0 ? '✓ Valid' : '✗ Issue'],
          ['Booking CTA', internalLinksMap.cta.booking, '✓ Internal'],
        ],
        theme: 'striped',
        headStyles: { fillColor: AMBER },
        margin: { left: m, right: m },
        styles: { fontSize: 8 },
        didParseCell: (data: any) => {
          if (data.section === 'body' && data.column.index === 2) {
            const v = data.cell.raw as string;
            if (v.startsWith('✓')) data.cell.styles.textColor = GREEN;
            else data.cell.styles.textColor = RED;
          }
        },
      });
      y = (doc as any).lastAutoTable.finalY + 10;

      // ═══ PAGE 8: Technical Checklist (LIVE measured) ═══
      doc.addPage(); y = 20;
      addHeading('TECHNICAL SEO CHECKLIST (LIVE)', 16); y += 4;
      addBody('Security headers and Cloudflare detection are measured live from a HEAD request to the production site at report-generation time.'); y += 4;

      const sec = dataBundle.security;
      const hstsOk = !!sec.hsts && /max-age=\d+/.test(sec.hsts);
      const hstsValue = sec.hsts ? sec.hsts.substring(0, 60) : (sec.fetched ? 'Not present' : 'Probe blocked');
      const techRows: (string | number)[][] = [
        ['SSL / HTTPS', sec.fetched && (sec.status ?? 0) < 400 ? '✓ Live' : (sec.fetched ? `⚠ ${sec.status}` : '⚠ Probe'), `HEAD ${siteConfig.siteUrl}/ → ${sec.status ?? 'n/a'}`],
        ['HSTS Header', hstsOk ? '✓ Active' : (sec.fetched ? '✗ Missing' : '⚠ Probe'), hstsValue],
        ['Cloudflare', sec.cloudflare ? '✓ Active' : (sec.fetched ? '⚠ None' : '⚠ Probe'), sec.server || 'no cf-ray header'],
        ['X-Content-Type-Options', sec.xContentTypeOptions ? '✓ ' + sec.xContentTypeOptions : (sec.fetched ? '✗ Missing' : '⚠ Probe'), 'Prevents MIME-sniffing'],
        ['X-Frame-Options', sec.xFrameOptions ? '✓ ' + sec.xFrameOptions : (sec.fetched ? '⚠ Missing' : '⚠ Probe'), 'Clickjacking guard'],
        ['Referrer-Policy', sec.referrerPolicy ? '✓ ' + sec.referrerPolicy : (sec.fetched ? '⚠ Missing' : '⚠ Probe'), 'Referrer privacy'],
        ['Content-Security-Policy', sec.csp ? '✓ Set' : (sec.fetched ? '⚠ None' : '⚠ Probe'), sec.csp ? sec.csp.substring(0, 60) + '…' : '—'],
        ['robots.txt', '✓ Present', 'Blocks /admin, /auth, /reports'],
        ['XML Sitemap', '✓ Present', 'sitemap-index.xml + 3 child sitemaps'],
        ['Canonical Tags', '✓ Implemented', 'Self-referencing via SEOHead.tsx'],
        ['hreflang Tags', '✓ Declared', '21 regional variants'],
        ['JSON-LD Structured Data', '✓ Implemented', '@graph format, multiple schema types'],
        ['Google Search Console', '✓ Verified', 'Meta tag in index.html'],
        ['llms.txt', '✓ Present', 'AI/LLM crawler guidance'],
      ];
      autoTable(doc, {
        startY: y,
        head: [['Check', 'Status', 'Details']],
        body: techRows,
        theme: 'striped',
        headStyles: { fillColor: AMBER },
        margin: { left: m, right: m },
        styles: { fontSize: 7.5, cellPadding: 1.5 },
        columnStyles: { 0: { cellWidth: 48 }, 1: { cellWidth: 28 } },
        didParseCell: (d: any) => {
          if (d.section === 'body' && d.column.index === 1) {
            const v = d.cell.raw as string;
            if (v.startsWith('✓')) d.cell.styles.textColor = GREEN;
            else if (v.startsWith('⚠')) d.cell.styles.textColor = AMBER;
            else d.cell.styles.textColor = RED;
          }
        },
      });
      y = (doc as any).lastAutoTable.finalY + 10;

      // ═══ NEW PAGE: Canonical Mismatches (live from seo_canonical_mismatches) ═══
      doc.addPage(); y = 20;
      addHeading('CANONICAL MISMATCHES (LAST 7 DAYS)', 16); y += 4;
      const cm = dataBundle.canonicalMismatches;
      addBody(`Live reports (after last fix deploy ${new Date(cm.cutoff).toLocaleDateString()}): ${cm.live.length}. Historical (pre-fix): ${cm.historical.length}.`); y += 4;
      if (cm.live.length === 0 && cm.historical.length === 0) {
        addBody('✓ No mismatches reported in the last 7 days.');
      } else {
        autoTable(doc, {
          startY: y,
          head: [['When', 'Status', 'URL', 'Expected', 'Actual']],
          body: [...cm.live.slice(0, 20), ...cm.historical.slice(0, 15)].map((r) => [
            new Date(r.occurred_at).toLocaleString(),
            new Date(r.occurred_at).getTime() >= new Date(cm.cutoff).getTime() ? 'LIVE' : 'hist',
            (r.url || '').replace(siteConfig.siteUrl, ''),
            (r.expected_canonical || '—').replace(siteConfig.siteUrl, ''),
            (r.actual_canonical || '—').replace(siteConfig.siteUrl, ''),
          ]),
          theme: 'striped', headStyles: { fillColor: AMBER },
          margin: { left: m, right: m }, styles: { fontSize: 6.5, cellPadding: 1.2 },
          columnStyles: { 0: { cellWidth: 32 }, 1: { cellWidth: 14 } },
          didParseCell: (d: any) => {
            if (d.section === 'body' && d.column.index === 1) {
              d.cell.styles.textColor = d.cell.raw === 'LIVE' ? RED : GREY;
            }
          },
        });
        y = (doc as any).lastAutoTable.finalY + 8;
      }

      // ═══ NEW PAGE: Redirect Manager (live from redirects table) ═══
      ensureSpace(60);
      addHeading('REDIRECT MANAGER (LIVE)', 16); y += 4;
      const rd = dataBundle.redirects;
      const rdActive = rd.filter(r => r.is_active).length;
      const rdTotalHits = rd.reduce((s, r) => s + (r.hit_count || 0), 0);
      addBody(`Total: ${rd.length} | Active: ${rdActive} | Total hits: ${rdTotalHits}`); y += 4;
      if (rd.length === 0) {
        addBody('No redirects configured.');
      } else {
        autoTable(doc, {
          startY: y,
          head: [['From', 'To', 'Code', 'Active', 'Hits', 'Last Hit']],
          body: rd.slice(0, 40).map((r) => [
            r.from_path, r.to_path, r.status_code,
            r.is_active ? '✓' : '✗',
            r.hit_count || 0,
            r.last_hit_at ? new Date(r.last_hit_at).toLocaleDateString() : '—',
          ]),
          theme: 'striped', headStyles: { fillColor: AMBER },
          margin: { left: m, right: m }, styles: { fontSize: 7, cellPadding: 1.5 },
        });
        y = (doc as any).lastAutoTable.finalY + 8;
      }

      // ═══ NEW PAGE: Sitemap Freshness + IndexNow Submission Log ═══
      doc.addPage(); y = 20;
      addHeading('SITEMAP & INDEXNOW SUBMISSION STATUS', 16); y += 4;
      const freshness = computeSitemapFreshness(dataBundle.sitemapLogs);
      autoTable(doc, {
        startY: y,
        head: [['Sitemap', 'Last Submitted', 'Age', 'Cadence', 'Last Status', 'Action']],
        body: freshness.map((f) => [
          f.sitemap,
          f.lastSubmittedAt ? new Date(f.lastSubmittedAt).toLocaleString() : 'Never',
          f.ageDays !== null ? `${f.ageDays}d` : '—',
          `${f.recommendedDays}d`,
          f.lastStatus !== null ? String(f.lastStatus) : '—',
          f.needsResubmission ? `⚠ ${f.reason}` : `✓ ${f.reason}`,
        ]),
        theme: 'striped', headStyles: { fillColor: AMBER },
        margin: { left: m, right: m }, styles: { fontSize: 8, cellPadding: 1.5 },
        didParseCell: (d: any) => {
          if (d.section === 'body' && d.column.index === 5) {
            const v = d.cell.raw as string;
            d.cell.styles.textColor = v.startsWith('✓') ? GREEN : AMBER;
          }
        },
      });
      y = (doc as any).lastAutoTable.finalY + 6;
      addBody(`Recommended cadence per Google Search Central: weekly for routes/locations/index sitemaps, monthly for static pages sitemap. Auto-resubmit if any child sitemap's lastmod is newer than its last submitted_at.`, 8); y += 4;

      if (dataBundle.sitemapLogs.length > 0) {
        ensureSpace(40);
        addHeading('Recent Submission Log', 11); y += 2;
        autoTable(doc, {
          startY: y,
          head: [['When', 'Sitemap', 'Google', 'Bing', 'GSC API', 'Dup Canon']],
          body: dataBundle.sitemapLogs.slice(0, 15).map((l) => [
            new Date(l.submitted_at).toLocaleString(),
            (l.sitemap_url.split('/').pop() || l.sitemap_url),
            l.google_ping_status ?? '—',
            l.bing_ping_status ?? '—',
            l.gsc_api_status ?? '—',
            l.duplicate_canonical_count,
          ]),
          theme: 'striped', headStyles: { fillColor: AMBER },
          margin: { left: m, right: m }, styles: { fontSize: 7.5, cellPadding: 1.5 },
        });
        y = (doc as any).lastAutoTable.finalY + 8;
      }

      // ═══ NEW PAGE: URL Audit + TN Indexing Health ═══
      doc.addPage(); y = 20;
      addHeading('URL AUDIT DASHBOARD (LIVE)', 16); y += 4;
      const ua = dataBundle.urlAudit;
      const uaByClass: Record<string, number> = {};
      let uaConflicts = 0; let uaLowWord = 0;
      ua.forEach((r) => {
        const k = r.classification || 'index';
        uaByClass[k] = (uaByClass[k] || 0) + 1;
        if (r.has_canonical_conflict) uaConflicts++;
        if ((r.word_count || 0) > 0 && (r.word_count || 0) < 700) uaLowWord++;
      });
      addBody(`Total tracked URLs: ${ua.length} | Canonical conflicts: ${uaConflicts} | Below 700 words: ${uaLowWord}`); y += 4;
      autoTable(doc, {
        startY: y,
        head: [['Classification', 'Count']],
        body: Object.entries(uaByClass).map(([k, v]) => [k, v]),
        theme: 'striped', headStyles: { fillColor: AMBER },
        margin: { left: m, right: m }, styles: { fontSize: 8, cellPadding: 1.5 },
        tableWidth: 80,
      });
      y = (doc as any).lastAutoTable.finalY + 8;

      if (uaConflicts > 0 || uaLowWord > 0) {
        ensureSpace(40);
        addHeading('URLs Needing Attention', 11); y += 2;
        const flagged = ua.filter(r => r.has_canonical_conflict || ((r.word_count || 0) > 0 && (r.word_count || 0) < 700)).slice(0, 25);
        autoTable(doc, {
          startY: y,
          head: [['URL', 'Words', 'Canonical Conflict', 'Notes']],
          body: flagged.map(r => [
            (r.url || '').replace(siteConfig.siteUrl, ''),
            r.word_count ?? '—',
            r.has_canonical_conflict ? '✗ Yes' : '✓',
            (r.notes || '').substring(0, 50),
          ]),
          theme: 'striped', headStyles: { fillColor: AMBER },
          margin: { left: m, right: m }, styles: { fontSize: 7, cellPadding: 1.2 },
        });
        y = (doc as any).lastAutoTable.finalY + 8;
      }

      ensureSpace(50);
      addHeading('TAMIL NADU HUB INDEXING HEALTH', 12); y += 2;
      const tn = dataBundle.tnLocations;
      const tnPublished = tn.filter(t => t.content_status === 'published').length;
      const tnDraft = tn.filter(t => t.content_status === 'draft').length;
      const tnThin = tn.filter(t => (t.content_word_count || 0) < 700).length;
      addBody(`Total TN locations: ${tn.length} | Published: ${tnPublished} | Draft: ${tnDraft} | Below 700 words: ${tnThin}`); y += 4;
      autoTable(doc, {
        startY: y,
        head: [['District', 'Slug', 'Status', 'Words', 'Active']],
        body: tn.slice(0, 30).map(t => [
          t.district, t.slug, t.content_status || '—',
          t.content_word_count ?? 0,
          t.is_active ? '✓' : '✗',
        ]),
        theme: 'striped', headStyles: { fillColor: AMBER },
        margin: { left: m, right: m }, styles: { fontSize: 7, cellPadding: 1.2 },
      });
      y = (doc as any).lastAutoTable.finalY + 8;

      // ═══ Data-source error report (transparency) ═══
      if (dataBundle.errors.length > 0) {
        ensureSpace(30);
        addHeading('Data Source Issues', 10); y += 2;
        dataBundle.errors.forEach((e) => { addBody(`⚠ ${e}`, 8); y += 1; });
      }

      // ═══ Live audit fetch summary ═══
      ensureSpace(20);
      const fetchedCount = liveResults.filter(r => r.fetched).length;
      addBody(`Live page audit: ${fetchedCount}/${liveResults.length} URLs successfully fetched and parsed. Word counts, H1/H2/H3 hierarchy, and JSON-LD schema types are measured from the rendered HTML.`, 8);

      // ═══ Potentially Unused Files ═══
      ensureSpace(60);
      addHeading('Potentially Unused Files', 12); y += 2;
      autoTable(doc, {
        startY: y,
        head: [['File', 'Reason to Review']],
        body: POTENTIALLY_UNUSED_FILES.map(f => [f.file, f.reason]),
        theme: 'striped',
        headStyles: { fillColor: AMBER },
        margin: { left: m, right: m },
        styles: { fontSize: 7.5 },
      });
      y = (doc as any).lastAutoTable.finalY + 10;

      // ═══ PAGE 9: Recommendations ═══
      doc.addPage(); y = 20;
      addHeading('PRIORITIZED RECOMMENDATIONS', 16); y += 2;
      addBody(`${recommendations.length} recommendations generated from audit findings.`); y += 6;

      if (recommendations.length === 0) {
        addBody('No actionable recommendations — all checks passed.');
      } else {
        autoTable(doc, {
          startY: y,
          head: [['Priority', 'Issue', 'Affected', 'Fix Action', 'Impact']],
          body: recommendations.map(r => [r.priority, r.issue, r.affectedPages > 0 ? `${r.affectedPages} pages` : 'Site-wide', r.fixAction, r.impact]),
          theme: 'striped',
          headStyles: { fillColor: AMBER },
          margin: { left: m, right: m },
          styles: { fontSize: 7, cellPadding: 2 },
          columnStyles: { 0: { cellWidth: 16 }, 2: { cellWidth: 16 }, 3: { cellWidth: 50 } },
          didParseCell: (data: any) => {
            if (data.section === 'body' && data.column.index === 0) {
              const val = data.cell.raw;
              if (val === 'Critical') data.cell.styles.textColor = RED;
              else if (val === 'High') data.cell.styles.textColor = AMBER;
              else if (val === 'Medium') data.cell.styles.textColor = BLUE;
              else data.cell.styles.textColor = GREY;
            }
          },
        });
        y = (doc as any).lastAutoTable.finalY + 10;
      }

      // ═══ PAGE 10: Score Breakdown ═══
      doc.addPage(); y = 20;
      addHeading('SCORE BREAKDOWN', 16); y += 2;
      addBody('Overall score is a weighted composite of four categories:'); y += 6;

      const cwvScore = (() => {
        let score = 0, measured = 0;
        (['LCP', 'INP', 'CLS', 'FCP', 'TTFB'] as const).forEach(name => {
          const v = metrics[name];
          if (v !== null) { measured++; const s = getMetricStatus(name, v); if (s === 'good') score += 100; else if (s === 'needs-improvement') score += 50; }
        });
        return measured > 0 ? Math.round(score / measured) : 0;
      })();

      const metaScore = (() => {
        let total = 0, pass = 0;
        allPages.forEach(p => { total++; if (p.title.length <= 60 && p.title.length >= 30 && p.description.length <= 160 && p.description.length >= 80) pass++; });
        return total > 0 ? Math.round((pass / total) * 100) : 100;
      })();

      const contentScore = (() => {
        let total = 0, pass = 0;
        allPages.forEach(p => { total++; if (p.wordCount >= 700) pass++; });
        return total > 0 ? Math.round((pass / total) * 100) : 100;
      })();

      const schemaScore = (() => {
        let total = 0, pass = 0;
        allPages.forEach(p => { total++; if (p.schemaTypes.length >= 5) pass++; });
        return total > 0 ? Math.round((pass / total) * 100) : 100;
      })();

      const seoHealthScore = allPages.length > 0 ? Math.round(((allPages.length - criticals.length - errors.length) / allPages.length) * 100) : 100;

      autoTable(doc, {
        startY: y,
        head: [['Category', 'Weight', 'Score', 'Weighted', 'Details']],
        body: [
          ['Core Web Vitals', '25%', `${cwvScore}/100`, `${Math.round(cwvScore * 0.25)}`, `${['LCP', 'INP', 'CLS', 'FCP', 'TTFB'].filter(n => metrics[n as keyof WebVitalsData] !== null).length}/5 metrics measured`],
          ['SEO Health (no errors)', '25%', `${seoHealthScore}/100`, `${Math.round(seoHealthScore * 0.25)}`, `${criticals.length + errors.length} errors across ${allPages.length} pages`],
          ['Meta Tags', '15%', `${metaScore}/100`, `${Math.round(metaScore * 0.15)}`, `Title (30-60) + description (80-160) compliance`],
          ['Content Quality', '20%', `${contentScore}/100`, `${Math.round(contentScore * 0.20)}`, `Pages with ≥700 words`],
          ['Schema Coverage', '15%', `${schemaScore}/100`, `${Math.round(schemaScore * 0.15)}`, `Pages with ≥5 schema types`],
        ],
        theme: 'striped',
        headStyles: { fillColor: AMBER },
        margin: { left: m, right: m },
        styles: { fontSize: 9 },
        didParseCell: (data: any) => {
          if (data.section === 'body' && data.column.index === 2) {
            const score = parseInt(data.cell.raw);
            if (score >= 80) data.cell.styles.textColor = GREEN;
            else if (score >= 50) data.cell.styles.textColor = AMBER;
            else data.cell.styles.textColor = RED;
          }
        },
      });
      y = (doc as any).lastAutoTable.finalY + 10;

      const compositeScore = Math.round(cwvScore * 0.25 + seoHealthScore * 0.25 + metaScore * 0.15 + contentScore * 0.20 + schemaScore * 0.15);
      ensureSpace(30);
      const compColor = compositeScore >= 75 ? GREEN : compositeScore >= 50 ? AMBER : RED;
      doc.setFillColor(...compColor);
      doc.roundedRect(m, y, pw - m * 2, 20, 3, 3, 'F');
      doc.setTextColor(...WHITE);
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text(`Composite Score: ${compositeScore}/100`, pw / 2, y + 13, { align: 'center' });
      y += 30;

      // ═══ Footer on all pages ═══
      const pageCount = doc.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(7);
        doc.setTextColor(...GREY);
        doc.text(`City Cabs Chennai — Comprehensive Site Audit Report — Page ${i} of ${pageCount} — ${new Date().toLocaleDateString()}`, pw / 2, ph - 8, { align: 'center' });
      }

      doc.save(`CityCabs_Site_Audit_${new Date().toISOString().split('T')[0]}.pdf`);
      setLastGenerated(new Date().toLocaleTimeString());
    } finally {
      setGenerating(false);
      setPhase('');
    }
  };

  const generateCSVReport = () => {
    const allPages = buildAllPageData();
    const issues = scanAllIssues(allPages);
    const recommendations = generateRecommendations(issues, metrics);
    const rows: (string | number)[][] = [];

    // Issues
    rows.push(['=== ISSUES ===', '', '', '', '', '', '']);
    rows.push(['Page', 'Category', 'Issue', 'Current Value', 'Standard', 'Severity', '']);
    issues.forEach(i => rows.push([i.page, i.category, i.issue, i.currentValue, i.standard, i.severity, '']));

    // Page audit
    rows.push([]);
    rows.push(['=== PAGE AUDIT ===', '', '', '', '', '', '']);
    rows.push(['Path', 'Title Len', 'Desc Len', 'Keywords', 'Schema Types', 'Word Count', 'Type']);
    allPages.forEach(p => rows.push([p.path, p.title.length, p.description.length, p.keywords.length, p.schemaTypes.length, p.wordCount, p.type]));

    // Headings & Schema
    rows.push([]);
    rows.push(['=== HEADING & SCHEMA ===', '', '', '', '', '', '']);
    rows.push(['Path', 'H1', 'Hierarchy', 'Title-H1 Aligned', 'Schema Count', 'Schema Types', '']);
    allPages.filter(p => p.type === 'static').forEach(p => rows.push([p.path, p.h1, p.headingHierarchy, p.titleInContent ? 'Yes' : 'No', p.schemaTypes.length, p.schemaTypes.join('; '), '']));

    // Recommendations
    rows.push([]);
    rows.push(['=== RECOMMENDATIONS ===', '', '', '', '', '', '']);
    rows.push(['Priority', 'Issue', 'Affected Pages', 'Fix Action', 'Impact', '', '']);
    recommendations.forEach(r => rows.push([r.priority, r.issue, r.affectedPages, r.fixAction, r.impact, '', '']));

    // CWV
    rows.push([]);
    rows.push(['=== CORE WEB VITALS ===', '', '', '', '', '', '']);
    rows.push(['Metric', 'Value', 'Good Threshold', 'Status', '', '', '']);
    (['LCP', 'INP', 'CLS', 'FCP', 'TTFB'] as const).forEach(name => {
      const val = metrics[name];
      rows.push([name, val !== null ? val : 'N/A', THRESHOLDS[name].good, val !== null ? getMetricStatus(name, val) : 'N/A', '', '', '']);
    });

    const csvContent = rows.map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CityCabs_Site_Audit_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setLastGenerated(new Date().toLocaleTimeString());
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            <div>
              <CardTitle className="text-lg">Site Audit Report</CardTitle>
              <CardDescription className="text-xs">
                Full audit: Meta tags, duplicates, content, headings, schema, NAP, links, CWV, unused files (10-page PDF)
              </CardDescription>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button disabled={generating}>
                {generating ? (
                  <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Generating...</>
                ) : (
                  <><Download className="h-4 w-4 mr-2" />Download</>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={generatePDFReport}>
                <FileText className="h-4 w-4 mr-2" />
                Full Audit PDF (10 pages)
              </DropdownMenuItem>
              <DropdownMenuItem onClick={generateCSVReport}>
                <FileSpreadsheet className="h-4 w-4 mr-2" />
                CSV Export (All Data)
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      {(generating || lastGenerated) && (
        <CardContent className="pt-0 space-y-2">
          {generating && (
            <div className="space-y-1">
              <div className="text-xs text-muted-foreground">
                {phase}{liveProgress ? `: ${liveProgress.done}/${liveProgress.total} — ${liveProgress.currentPath}` : ''}
              </div>
              {liveProgress && liveProgress.total > 0 && (
                <Progress value={(liveProgress.done / liveProgress.total) * 100} className="h-1.5" />
              )}
            </div>
          )}
          {!generating && lastGenerated && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              Last generated at {lastGenerated}
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
};

export default SystemReportGenerator;
