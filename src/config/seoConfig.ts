// Centralized SEO Configuration for 450+ pages
// This file provides unique titles, descriptions, and keywords for all pages
// to prevent duplicate content issues and improve search rankings

export const siteConfig = {
  siteName: "City Cabs Chennai",
  siteUrl: "https://cabschennai.in",
  defaultImage: "/og-image.jpg",
  phone: "+91-8428297982",
  email: "booking@cabschennai.in",
  geo: {
    region: "IN-TN",
    placename: "Chennai, Tamil Nadu",
    position: "13.0827;80.2707",
    ICBM: "13.0827, 80.2707"
  }
};

// Centralized NAP (Name, Address, Phone) for structured data consistency
export const companyNAP = {
  name: "City Cabs Chennai",
  telephone: "+918428297982",
  email: "booking@cabschennai.in",
  address: {
    "@type": "PostalAddress" as const,
    streetAddress: "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    postalCode: "600101",
    addressCountry: "IN"
  },
  openingHours: "Mo-Su 00:00-23:59",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification" as const,
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59"
  },
  responseTime: "Within 5 minutes"
};

// Top 5 Trending Keywords (Based on Google Trends 5-year data):
// 1. "cabs in chennai" - Primary (highest volume)
// 2. "taxi in chennai" - Secondary
// 3. "car rental in chennai" - For local services
// 4. "car travels in chennai" - For outstation
// 5. "drop taxi" / "one way cab" / "online cab booking" - Action keywords

// Page-specific SEO data for all static pages (~35 pages)
// Each page has UNIQUE title, description, and keywords to prevent cannibalization
export const pageSEO = {
  home: {
    title: "Cabs in Chennai | Taxi in Chennai | Outstation & Airport | 24/7",
    description: "Book cabs in Chennai for outstation trips & airport transfers. Taxi in Chennai from ₹13/km. Car rental in Chennai with professional drivers. One way cab, drop taxi service. Get quote now!",
    keywords: ["cabs in chennai", "taxi in chennai", "car rental in chennai", "car travels in chennai", "drop taxi", "one way cab Chennai", "online cab booking"],
    h1: "Cabs in Chennai - Outstation & Airport Taxi Service"
  },
  services: {
    title: "Cab Services in Chennai | Taxi in Chennai | Airport & Outstation",
    description: "Professional taxi services in Chennai - airport transfers, outstation trips, car rental in Chennai. 24/7 availability, transparent pricing, verified drivers.",
    keywords: ["cab services Chennai", "taxi in chennai", "car rental in chennai", "local taxi rental Chennai"],
    h1: "Cab Services in Chennai"
  },
  about: {
    title: "About City Cabs Chennai | Trusted Outstation Taxi Since 2015",
    description: "Chennai's trusted outstation cab provider since 2015. Professional drivers, well-maintained fleet, 24/7 support. Serving 10,000+ happy customers across Tamil Nadu.",
    keywords: ["City Cabs Chennai", "Chennai cab company", "trusted taxi service Chennai"],
    h1: "About City Cabs Chennai"
  },
  contact: {
    title: "Contact City Cabs Chennai | 24/7 Taxi Booking | +91 8428297982",
    description: "Contact City Cabs Chennai for reliable taxi services. Call +91 8428297982, email booking@cabschennai.in. 24/7 airport transfers, outstation cabs, one-way drops.",
    keywords: ["Chennai taxi contact", "cab booking number Chennai", "City Cabs phone"],
    h1: "Contact City Cabs Chennai"
  },
  tariff: {
    title: "Chennai Cab Tariff 2026 | Outstation & Airport Taxi Rates | City Cabs",
    description: "Chennai outstation cab tariff: Sedan ₹14/km, SUV ₹20/km. Airport transfer from ₹600. Local package ₹1,800. Transparent pricing, no hidden charges.",
    keywords: ["Chennai cab tariff", "outstation taxi rates", "Chennai airport taxi price"],
    h1: "Chennai Cab Tariff 2026"
  },
  airportTransfers: {
    title: "Chennai Airport Taxi Service | MAA Airport Pickup & Drop | City Cabs",
    description: "Chennai Airport taxi from ₹600. Flight tracking, meet & greet, 24/7 service. Pickup from Terminal 1 & International. Professional drivers, fixed rates.",
    keywords: ["Chennai airport taxi", "MAA airport cab", "airport transfer Chennai"],
    h1: "Chennai Airport Taxi Service"
  },
  routes: {
    title: "Popular Cab Routes from Chennai | 30+ Outstation Destinations | City Cabs",
    description: "Explore 30+ outstation cab routes from Chennai. One-way drops to Bangalore, Pondicherry, Tirupati, Madurai. Compare fares, book online 24/7.",
    keywords: ["Chennai cab routes", "outstation destinations Chennai", "popular taxi routes"],
    h1: "Popular Cab Routes from Chennai"
  },
  hotelComparison: {
    title: "Compare Best Hotels in Chennai | Distance to Airport & Stations | City Cabs",
    description: "Compare 5-star hotels in Chennai - ITC Grand Chola, Leela Palace, Taj. See distances to airport, railway stations, malls. Book airport taxi with us.",
    keywords: ["Chennai hotel comparison", "hotels near airport Chennai", "best hotels Chennai"],
    h1: "Compare Best Hotels in Chennai"
  },
  bookReliableCab: {
    title: "Book Reliable Cab in Chennai | 24/7 Verified Drivers | City Cabs",
    description: "Book trusted cabs with verified drivers for airport transfers, outstation trips. Clean vehicles, transparent pricing. Call +91 8428297982 for instant booking.",
    keywords: ["book cab Chennai", "reliable taxi Chennai", "verified drivers Chennai"],
    h1: "Book Reliable Cab in Chennai"
  },
  oneWayCab: {
    title: "One Way Cab Chennai | Drop Taxi | Pay Only One Side | City Cabs",
    description: "One-way drop taxi from Chennai. Pay only for one side journey. Best cabs in Chennai, taxi in Chennai from ₹14/km. No return fare. 24/7 online cab booking.",
    keywords: ["one way cab Chennai", "drop taxi", "cabs in chennai", "online cab booking", "single side taxi"],
    h1: "One Way Cab Chennai"
  },
  roundTrip: {
    title: "Round Trip Taxi Chennai | Car Travels in Chennai | City Cabs",
    description: "Round trip cab packages from Chennai. Car travels in Chennai ₹13/km. 250km/day included. Temple tours, weekend getaways. Book taxi online 24/7.",
    keywords: ["round trip taxi Chennai", "car travels in chennai", "multi-day cab Chennai", "outstation tour packages"],
    h1: "Round Trip Taxi from Chennai"
  },
  outstationTaxi: {
    title: "Outstation Taxi Chennai | Intercity Cab Booking | City Cabs",
    description: "Outstation taxi from Chennai to 50+ destinations. One-way & round trip. Bangalore, Pondicherry, Tirupati, Madurai. Online booking, instant confirmation.",
    keywords: ["outstation taxi Chennai", "intercity cab Chennai", "long distance taxi"],
    h1: "Outstation Taxi from Chennai"
  },
  sriCity: {
    title: "Chennai to Sri City Cab | Krea University Taxi | City Cabs",
    description: "Chennai to Sri City cab from ₹3,000. Daily corporate travel, Krea University pickup. 90 km, 2 hours. Round trip & monthly packages available.",
    keywords: ["Chennai to Sri City cab", "Krea University taxi", "Sri City drop taxi"],
    h1: "Chennai to Sri City Cab Service"
  },
  locations: {
    title: "Cab Service Locations in Chennai | 30 Localities Covered | City Cabs",
    description: "Cab pickup from 30+ Chennai localities. Anna Nagar, T Nagar, OMR, Velachery, Adyar & more. Doorstep pickup, 24/7 service. Find your area.",
    keywords: ["Chennai cab locations", "taxi service areas Chennai", "cab pickup Chennai"],
    h1: "Cab Service Locations in Chennai"
  },
  tnLocations: {
    title: "Tamil Nadu Cab Service | 350+ Locations | Chennai Outstation Taxi",
    description: "Outstation cab service across Tamil Nadu. 350+ cities, towns & industrial areas covered. Chennai airport to any TN destination. Book online 24/7.",
    keywords: ["Tamil Nadu cab service", "TN outstation taxi", "Chennai to TN cab"],
    h1: "Tamil Nadu Cab Service"
  },
  blog: {
    title: "Travel Blog | Chennai Cab Tips & Destination Guides | City Cabs",
    description: "Travel tips, destination guides, and cab booking advice. Best routes from Chennai, travel hacks, seasonal recommendations from City Cabs Chennai.",
    keywords: ["Chennai travel blog", "cab booking tips", "destination guides Chennai"],
    h1: "Travel Blog"
  },
  faq: {
    title: "Frequently Asked Questions | Chennai Cab Booking Help | City Cabs",
    description: "Find answers to common questions about Chennai cab booking, fares, cancellation policy, vehicle types, payment methods. 24/7 customer support.",
    keywords: ["Chennai cab FAQ", "taxi booking questions", "cab help Chennai"],
    h1: "Frequently Asked Questions"
  },
  travelGuide: {
    title: "Chennai Travel Guide | Tourist Places & Trip Planning | City Cabs",
    description: "Complete Chennai travel guide. Tourist attractions, day trips, weekend getaways. Plan your trip with cab fare estimates. Expert local knowledge.",
    keywords: ["Chennai travel guide", "tourist places Chennai", "trip planning Chennai"],
    h1: "Chennai Travel Guide"
  },
  cancellationPolicy: {
    title: "Cancellation Policy | Chennai Cab Booking Terms | City Cabs",
    description: "Understand our cab booking cancellation policy. Free cancellation up to 6 hours before pickup. Modification and refund terms explained.",
    keywords: ["cab cancellation policy", "Chennai taxi booking terms", "refund policy"],
    h1: "Cancellation Policy"
  },
  refundPolicy: {
    title: "Refund Policy | Chennai Cab Payment Terms | City Cabs",
    description: "Refund policy for Chennai cab bookings. Processing time, eligibility, payment reversal procedures. Transparent terms for customer peace of mind.",
    keywords: ["cab refund policy", "Chennai taxi refund", "payment refund"],
    h1: "Refund Policy"
  },
  privacyPolicy: {
    title: "Privacy Policy | Data Protection | City Cabs Chennai",
    description: "How City Cabs Chennai protects your personal information. Data collection, usage, security measures. Your privacy is our priority.",
    keywords: ["privacy policy", "data protection Chennai cab", "personal information"],
    h1: "Privacy Policy"
  },
  termsConditions: {
    title: "Terms & Conditions | Chennai Cab Service Agreement | City Cabs",
    description: "Terms and conditions for using City Cabs Chennai services. Booking terms, passenger responsibilities, liability, dispute resolution.",
    keywords: ["terms conditions", "cab service agreement", "booking terms Chennai"],
    h1: "Terms & Conditions"
  },
  deliveryPolicy: {
    title: "Service Delivery Policy | Chennai Cab Standards | City Cabs",
    description: "Our commitment to service delivery. Vehicle quality, driver standards, pickup punctuality, customer support. What you can expect from us.",
    keywords: ["service delivery", "cab standards Chennai", "service commitment"],
    h1: "Service Delivery Policy"
  },
  dataDeletion: {
    title: "Data Deletion Request | Privacy Rights | City Cabs Chennai",
    description: "Request deletion of your personal data from City Cabs Chennai. GDPR compliant process, timeline, what gets deleted. Exercise your privacy rights.",
    keywords: ["data deletion", "privacy rights", "delete my data"],
    h1: "Data Deletion Policy"
  },
  bestPractices: {
    title: "Cab Booking Best Practices | Travel Tips | City Cabs Chennai",
    description: "Tips for a smooth cab booking experience. Before booking, during travel, safety guidelines, payment advice. Make the most of your journey.",
    keywords: ["cab booking tips", "travel best practices", "Chennai taxi tips"],
    h1: "Best Practices for Cab Booking"
  },
  reliableCabService: {
    title: "Why Choose City Cabs | Reliable Chennai Taxi Service | City Cabs",
    description: "Why City Cabs Chennai is the most trusted taxi service. Verified drivers, transparent pricing, 24/7 support, clean vehicles. Our promise to you.",
    keywords: ["reliable cab Chennai", "trusted taxi service", "why City Cabs"],
    h1: "Reliable Cab Service in Chennai"
  },
  sitemap: {
    title: "Sitemap | All Pages | City Cabs Chennai",
    description: "Complete sitemap of City Cabs Chennai website. Find all pages - services, routes, locations, policies, blog posts. Navigate easily.",
    keywords: ["sitemap", "all pages", "website navigation"],
    h1: "Sitemap"
  }
};

// Helper function to get SEO data for a page
export const getPageSEO = (pageKey: keyof typeof pageSEO) => {
  return pageSEO[pageKey] || pageSEO.home;
};

// Helper function to generate canonical URL
export const getCanonicalUrl = (path: string) => {
  const cleanPath = path === "/" ? "" : path;
  return `${siteConfig.siteUrl}${cleanPath}`;
};

// Helper function to generate geo meta tags object
export const getGeoTags = () => ({
  region: siteConfig.geo.region,
  placename: siteConfig.geo.placename,
  position: siteConfig.geo.position,
  ICBM: siteConfig.geo.ICBM
});
