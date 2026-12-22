// Shared above-the-fold copy for static pages whose React hero previously
// replaced the prerendered LCP element after hydration. Consumed by the React
// pages AND scripts/vite-plugin-prerender.mjs so both paint identical text.
// Wording is the existing React wording — unchanged.

export const CONTACT_HERO = {
  h1: 'Contact City Cabs Chennai - Your Trusted Transportation Partner',
} as const;

export const RESOURCES_HERO = {
  h1: 'Chennai Cab Travel Resources',
  introBefore:
    'A single index of the travel guides, route explainers and planning content we publish — grouped by the way most travellers actually search. Every article is written or reviewed by our operations desk. See our ',
  linkLabel: 'editorial & content governance',
  linkHref: '/about#editorial',
  introAfter: ' for how these pages are maintained.',
} as const;
export const RESOURCES_HERO_INTRO =
  RESOURCES_HERO.introBefore + RESOURCES_HERO.linkLabel + RESOURCES_HERO.introAfter;

export const LUXURY_HERO = {
  h1: 'Luxury Car Rental in Chennai',
  intro:
    'Chauffeur-driven Innova Crysta, Kia Carnival, Hycross, Fortuner, Vellfire & Tempo Traveller for airport transfers, corporate travel, weddings, and outstation tours across South India.',
} as const;

// ── Generic STATIC_PAGE_META fallback pages (LCP parity) ──────────────────
// Each string is the page's actual React LCP paragraph, wording unchanged.

// /services — LCP is the intro paragraph inside <Services /> (text-lg md:text-xl).
export const SERVICES_SECTION_INTRO =
  'Comprehensive drop taxi and cab rental solutions for all your travel needs in Chennai and beyond. From airport transfers to outstation journeys, experience reliable transportation with City Cabs Chennai.';

// /locations — hero intro (text-lg).
export const LOCATIONS_HERO_INTRO =
  'City Cabs serves all major neighborhoods across Chennai. Find your locality and book reliable outstation cabs, airport transfers, and local taxi services with doorstep pickup.';

// /cab-booking-chennai — hero intro (text-xl, justify).
export const CAB_BOOKING_HERO_INTRO =
  "Experience hassle-free travel with City Cabs Chennai. Whether you need an airport transfer, planning an outstation trip, or require a full-day rental, our reliable cab service ensures comfortable and comfortable journeys. Driver and vehicle details before pickup, well-maintained vehicles, and transparent pricing are standard on every booking. 24/7 service on advance booking.";

// /corporate-cab-chennai — hero intro (text-lg md:text-xl, centered).
export const CORPORATE_CAB_HERO_INTRO =
  'Reliable employee transport, client transfers & business travel. GST invoices on request and 24/7 service on advance booking.';

// /routes — intro paragraph (prose-sm, leading-relaxed). `b: true` = <strong>.
export const ROUTES_INTRO_SEGMENTS: ReadonlyArray<{ t: string; b?: boolean }> = [
  { t: 'City Cabs Outstation offers premium ' },
  { t: 'outstation cab service from Chennai', b: true },
  { t: ' to over 30 popular destinations across Tamil Nadu, Karnataka, and Andhra Pradesh. Whether you are planning a ' },
  { t: 'Tirupati pilgrimage', b: true },
  { t: ', a relaxing ' },
  { t: 'Pondicherry beach getaway', b: true },
  { t: ', a scenic ' },
  { t: 'Ooty hill station trip', b: true },
  { t: ', or a business trip to ' },
  { t: 'Bangalore', b: true },
  { t: ', our reliable ' },
  { t: 'Chennai taxi service', b: true },
  { t: ' ensures safe and comfortable travel. Choose from our well-maintained fleet of ' },
  { t: 'Sedan, SUV, and Maxi Cab', b: true },
  { t: ' vehicle options. We provide transparent pricing with no hidden charges, ' },
  { t: '24/7 service on advance booking', b: true },
  { t: ', and instant booking confirmation. Book your ' },
  { t: 'Chennai airport taxi', b: true },
  { t: ' or ' },
  { t: 'one-way drop cab', b: true },
  { t: " today with City Cabs Chennai for " },
  { t: 'outstation cab booking', b: true },
  { t: ' service. Pickup, route and vehicle details are confirmed before travel.' },
];
export const ROUTES_INTRO = ROUTES_INTRO_SEGMENTS.map((s) => s.t).join('');

// Registry of STATIC_PAGE_META routes whose prerender hero comes from this
// file (or another dedicated shared hero module). Audited by Check 47.
export const SHARED_HERO_ROUTES = [
  '/contact', '/resources', '/luxury-car-rental-chennai',
  '/services', '/routes', '/locations', '/cab-booking-chennai', '/corporate-cab-chennai',
] as const;
