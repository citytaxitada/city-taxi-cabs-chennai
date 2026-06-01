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
  },
  // Sitewide social identity — synced with index.html Organization.sameAs
  // and used wherever we emit Organization / Person schema for E-E-A-T.
  sameAs: [
    "https://www.facebook.com/www.citytaxi.co.in/",
    "https://x.com/AirportTaxi_Cab",
    "https://www.instagram.com/citycabsoutstation/",
    "https://www.linkedin.com/in/city-taxi-461053227/",
    "https://www.youtube.com/@taxitrends",
    "https://maps.google.com/?cid=15051048667743216335"
  ],
  // Stable Author identity for BlogPosting schema (E-E-A-T signal).
  // Always emit the same @id across articles so AI crawlers (GPTBot,
  // PerplexityBot, ClaudeBot, Google-Extended) map articles to the same
  // entity instead of treating each post's author as a fresh string.
  author: {
    "@type": "Person" as const,
    "@id": "https://cabschennai.in/about#editorial-team",
    name: "City Cabs Editorial Team",
    url: "https://cabschennai.in/about",
    jobTitle: "Travel & Mobility Editors",
    worksFor: { "@id": "https://cabschennai.in/#organization" },
    knowsAbout: [
      "Outstation taxi service",
      "Chennai airport transfers",
      "Tamil Nadu travel",
      "South India tourism",
      "Cab fare pricing",
      "Pilgrim travel logistics"
    ]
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

// Page-specific SEO data for all static pages
// Each page has UNIQUE title, description, and keywords to prevent cannibalization
export const pageSEO = {
  home: {
    title: "Cabs in Chennai | Outstation Taxi | Book Now",
    description: "Book cabs in Chennai for outstation trips, airport transfers & local rides. From ₹13/km. Sedan, SUV, Tempo Traveller. Professional drivers. Book now!",
    keywords: [
      "cabs in chennai", "taxi in chennai", "car rental in chennai", "car travels in chennai",
      "drop taxi", "drop cab Chennai", "one way cab Chennai", "online cab booking",
      "cab near me", "taxi near me", "book cab online", "taxi booking online",
      "cab booking", "cab service", "taxi service", "cheapest cab service chennai",
      "outstation cab", "airport taxi", "intercity cab Chennai"
    ],
    h1: "Cabs in Chennai - Outstation & Airport Taxi Service"
  },
  services: {
    title: "Taxi Services in Chennai | Airport & Outstation",
    description: "Professional transfers, outstation trips, and local rentals. 24/7 availability, transparent pricing, verified drivers. Sedan, SUV & Maxi options.",
    keywords: [
      "cab services Chennai", "taxi in chennai", "car rental in chennai", "local taxi rental Chennai",
      "drop taxi Chennai", "drop cab service", "cab near me Chennai", "taxi near me Chennai",
      "book cab online Chennai", "taxi booking online Chennai", "outstation cab service",
      "airport transfer service", "Innova booking Chennai", "tempo traveller hire",
      "one way taxi Chennai", "intercity cab service"
    ],
    h1: "Cab Services in Chennai"
  },
  about: {
    title: "About City Cabs Chennai | Trusted Since 2015",
    description: "Trusted outstation provider since 2015. Professional drivers, well-maintained fleet, 24/7 support. Serving 10,000+ happy customers across Tamil Nadu.",
    keywords: ["City Cabs Chennai", "Chennai cab company", "trusted taxi service Chennai", "cab service provider Chennai", "best cab company Chennai"],
    h1: "About City Cabs Chennai"
  },
  contact: {
    title: "Contact City Cabs | 24/7 Booking | +91 8428297982",
    description: "Reach us for reliable transfers across Tamil Nadu. Call +91 8428297982 or email booking@cabschennai.in. Airport pickups, outstation drops, local rentals.",
    keywords: ["Chennai taxi contact", "cab booking number Chennai", "City Cabs phone", "book cab Chennai phone", "taxi helpline Chennai"],
    h1: "Contact City Cabs Chennai"
  },
  tariff: {
    title: "Chennai Cab Tariff 2026 | Rates from ₹14/km",
    description: "Outstation sedan ₹14/km, SUV ₹20/km. Airport transfer from ₹600. Local 8hr package ₹1,800. Transparent pricing with no hidden charges.",
    keywords: [
      "Chennai cab tariff", "outstation taxi rates", "Chennai airport taxi price",
      "cab fare Chennai", "taxi rate per km Chennai", "Innova Crysta rate Chennai",
      "tempo traveller rate Chennai", "cheapest cab rate Chennai", "SUV rental price Chennai"
    ],
    h1: "Chennai Cab Tariff 2026"
  },
  airportTransfers: {
    title: "Chennai Airport Transfers | MAA Pickup & Drop",
    description: "Airport pickup from ₹600. Flight tracking, meet & greet at Terminal 1 and International. Professional drivers, fixed rates, 24/7 availability.",
    keywords: [
      "Chennai airport taxi", "MAA airport cab", "airport transfer Chennai", "drop cab airport Chennai",
      "Chennai airport pickup", "airport drop taxi", "pre-book taxi India", "private car hire Chennai",
      "NRI airport transfer", "international flight cab Chennai", "airport cab near me",
      "early morning airport cab", "late night airport taxi"
    ],
    h1: "Chennai Airport Taxi Service"
  },
  routes: {
    title: "30+ Outstation Routes from Chennai | City Cabs",
    description: "Explore popular outstation routes. One-way drops to Bangalore, Pondicherry, Tirupati, Madurai. Compare fares across sedan, SUV, and Maxi options.",
    keywords: [
      "Chennai cab routes", "outstation destinations Chennai", "popular taxi routes", "drop taxi routes",
      "Chennai to Bangalore cab", "Chennai to Pondicherry taxi", "Chennai to Tirupati cab",
      "Chennai to Madurai cab", "Chennai to Coimbatore cab", "Chennai to Ooty taxi",
      "Chennai to Vellore cab", "Chennai to Salem taxi", "Chennai to Trichy cab",
      "intercity routes Chennai", "one way drop routes"
    ],
    h1: "Popular Cab Routes from Chennai"
  },
  hotelComparison: {
    title: "Compare Hotels in Chennai | Airport Distance Guide",
    description: "Compare 5-star hotels — ITC Grand Chola, Leela Palace, Taj Coromandel. See distances to airport, railway stations, malls. Plan your stay efficiently.",
    keywords: ["Chennai hotel comparison", "hotels near airport Chennai", "best hotels Chennai"],
    h1: "Compare Best Hotels in Chennai"
  },
  bookReliableCab: {
    title: "Book Reliable Cab in Chennai | Verified Drivers",
    description: "Trusted vehicles with verified drivers for airport transfers and outstation trips. Clean fleet, transparent pricing. Call +91 8428297982 to reserve.",
    keywords: ["book cab Chennai", "reliable taxi Chennai", "verified drivers Chennai", "trusted cab booking", "safe cab service Chennai"],
    h1: "Book Reliable Cab in Chennai"
  },
  oneWayCab: {
    title: "One Way Cab Chennai | Drop Taxi from ₹14/km",
    description: "Pay only for one side of the journey. No return fare charged. Sedan, SUV, and Maxi options. Instant confirmation with 24/7 availability.",
    keywords: [
      "one way cab Chennai", "drop taxi", "drop cab Chennai", "cabs in chennai", "online cab booking",
      "single side taxi", "one way taxi", "one way drop Chennai", "cheapest one way cab",
      "intercity one way cab", "drop taxi near me"
    ],
    h1: "One Way Cab Chennai"
  },
  roundTrip: {
    title: "Round Trip Taxi Chennai | ₹13/km All Inclusive",
    description: "Multi-day packages with 250km/day included. Temple tours, weekend getaways, corporate travel. Sedan, SUV, and Maxi vehicles. 24/7 online reservation.",
    keywords: [
      "round trip taxi Chennai", "car travels in chennai", "multi-day cab Chennai", "outstation tour packages",
      "weekend trip cab Chennai", "temple tour taxi", "Pongal travel taxi", "holiday cab booking"
    ],
    h1: "Round Trip Taxi from Chennai"
  },
  outstationTaxi: {
    title: "Outstation Taxi Chennai | 50+ Destinations",
    description: "Intercity travel to Bangalore, Pondicherry, Tirupati, Madurai and 50+ destinations. One-way and round trip options. Instant online confirmation.",
    keywords: [
      "outstation taxi Chennai", "intercity cab Chennai", "long distance taxi", "drop taxi outstation",
      "drop cab intercity", "outstation cab booking", "outstation cab near me",
      "cheapest outstation cab Chennai", "outstation Innova Chennai"
    ],
    h1: "Outstation Taxi from Chennai"
  },
  sriCity: {
    title: "Chennai to Sri City Cab | Krea University Taxi",
    description: "Sri City transfers from ₹3,000. Daily corporate travel, Krea University pickup. 90 km, 2 hours. Round trip and monthly packages available.",
    keywords: ["Chennai to Sri City cab", "Krea University taxi", "Sri City drop taxi"],
    h1: "Chennai to Sri City Cab Service"
  },
  locations: {
    title: "Cab Pickup Locations in Chennai | 30+ Areas",
    description: "Doorstep pickup from Anna Nagar, T Nagar, OMR, Velachery, Adyar and 30+ localities. Airport transfers, outstation drops. Find your nearest area.",
    keywords: [
      "Chennai cab locations", "taxi service areas Chennai", "cab pickup Chennai",
      "cab near me Chennai", "taxi near me Chennai", "cab service near me"
    ],
    h1: "Cab Service Locations in Chennai"
  },
  tnLocations: {
    title: "Tamil Nadu Cab Service | 350+ Locations Covered",
    description: "Outstation travel across Tamil Nadu. 350+ cities, towns, and industrial areas covered. Airport to any destination. Sedan, SUV, and Maxi vehicles.",
    keywords: ["Tamil Nadu cab service", "TN outstation taxi", "Chennai to TN cab", "Tamil Nadu drop taxi", "intercity cab Tamil Nadu"],
    h1: "Tamil Nadu Cab Service"
  },
  blog: {
    title: "Travel Blog | Tips & Guides | City Cabs Chennai",
    description: "Travel tips, destination guides, and route recommendations. Best scenic routes, travel hacks, and seasonal suggestions from local experts.",
    keywords: ["Chennai travel blog", "cab booking tips", "destination guides Chennai"],
    h1: "Travel Blog"
  },
  faq: {
    title: "FAQ | Common Questions Answered | City Cabs",
    description: "Find answers about fares, vehicle types, cancellation policy, payment methods, and 24/7 customer support. Everything you need to know before you ride.",
    keywords: ["Chennai cab FAQ", "taxi booking questions", "cab help Chennai", "cheapest cab service Chennai FAQ"],
    h1: "Frequently Asked Questions"
  },
  travelGuide: {
    title: "Chennai Travel Guide | Places to Visit & Tips",
    description: "Complete guide to tourist attractions, day trips, and weekend getaways from Chennai. Trip planning with fare estimates and expert local knowledge.",
    keywords: [
      "Chennai travel guide", "tourist places Chennai", "trip planning Chennai",
      "Pongal travel taxi", "temple tour cab Chennai", "weekend getaway Chennai",
      "hill station trip from Chennai", "beach trip Chennai cab"
    ],
    h1: "Chennai Travel Guide"
  },
  cancellationPolicy: {
    title: "Cancellation Policy | Booking Terms | City Cabs",
    description: "Free cancellation up to 6 hours before pickup. Understand modification and refund terms. Transparent policies for hassle-free travel planning.",
    keywords: ["cab cancellation policy", "Chennai taxi booking terms", "refund policy"],
    h1: "Cancellation Policy"
  },
  refundPolicy: {
    title: "Refund Policy | Payment Terms | City Cabs",
    description: "Refund processing time, eligibility criteria, and payment reversal procedures. Transparent terms designed for your peace of mind.",
    keywords: ["cab refund policy", "Chennai taxi refund", "payment refund"],
    h1: "Refund Policy"
  },
  privacyPolicy: {
    title: "Privacy Policy | Data Protection | City Cabs",
    description: "How we protect your personal information. Data collection practices, usage policies, and security measures. Your privacy matters to us.",
    keywords: ["privacy policy", "data protection Chennai cab", "personal information"],
    h1: "Privacy Policy"
  },
  termsConditions: {
    title: "Terms & Conditions | Service Agreement | City Cabs",
    description: "Booking terms, passenger responsibilities, liability, and dispute resolution. Read before using our services for a smooth experience.",
    keywords: ["terms conditions", "cab service agreement", "booking terms Chennai"],
    h1: "Terms & Conditions"
  },
  deliveryPolicy: {
    title: "Service Delivery Policy | Standards | City Cabs",
    description: "Our commitment to vehicle quality, driver standards, pickup punctuality, and customer support. What you can expect from every ride.",
    keywords: ["service delivery", "cab standards Chennai", "service commitment"],
    h1: "Service Delivery Policy"
  },
  dataDeletion: {
    title: "Data Deletion Request | Privacy Rights | City Cabs",
    description: "Request deletion of your personal data. GDPR compliant process with clear timeline. Exercise your privacy rights easily and transparently.",
    keywords: ["data deletion", "privacy rights", "delete my data"],
    h1: "Data Deletion Policy"
  },
  bestPractices: {
    title: "Booking Best Practices | Travel Tips | City Cabs",
    description: "Tips for a smooth ride experience. Pre-travel checklist, safety guidelines, payment advice. Make the most of your journey with us.",
    keywords: ["cab booking tips", "travel best practices", "Chennai taxi tips"],
    h1: "Best Practices for Cab Booking"
  },
  reliableCabService: {
    title: "Why Choose City Cabs | Trusted & Reliable",
    description: "Verified drivers, transparent pricing, 24/7 support, and clean vehicles. Discover why thousands trust us for their outstation and airport travel.",
    keywords: ["reliable cab Chennai", "trusted taxi service", "why City Cabs", "best cab service Chennai"],
    h1: "Reliable Cab Service in Chennai"
  },
  sitemap: {
    title: "Sitemap | All Pages | City Cabs Chennai",
    description: "Complete sitemap with all pages — services, routes, locations, policies, and guides. Navigate our website easily and find what you need.",
    keywords: ["sitemap", "all pages", "website navigation"],
    h1: "Sitemap"
  },
  luxuryCarRental: {
    title: "Luxury Car Rental Chennai | Innova, Fortuner, Mercedes",
    description: "Book luxury car rental in Chennai — Innova Crysta, Fortuner, Mercedes, Vellfire & Tempo Traveller. Chauffeur-driven, airport & outstation.",
    keywords: [
      "luxury car rental Chennai", "Innova Crysta hire Chennai", "Toyota Fortuner rental",
      "Mercedes rental Chennai", "premium cab booking Chennai", "drop taxi service",
      "chauffeur driven car Chennai", "Vellfire rental Chennai", "Innova booking Chennai"
    ],
    h1: "Luxury Car Rental in Chennai"
  },
  tempoTraveller: {
    title: "Tempo Traveller Chennai | 12-26 Seater | ₹25/km",
    description: "Hire tempo traveller in Chennai for group travel, weddings, pilgrimages & corporate trips. 12, 14, 17, 20 & 26 seater. AC, push-back seats. Book now!",
    keywords: [
      "tempo traveller Chennai", "tempo traveller hire Chennai", "12 seater tempo traveller",
      "minibus rental Chennai", "group travel cab Chennai", "tempo traveller booking",
      "mini bus hire Chennai", "17 seater tempo traveller", "tempo traveller near me",
      "tempo traveller for outstation"
    ],
    h1: "Tempo Traveller Hire in Chennai"
  },
  corporateCab: {
    title: "Corporate Cab Chennai | Employee Transport | Monthly",
    description: "Corporate cab service in Chennai for employee transport, client meetings & business travel. Monthly packages, dedicated drivers. GST invoice. Book now!",
    keywords: [
      "corporate cab Chennai", "employee transport Chennai", "monthly cab package Chennai",
      "corporate taxi service", "office cab booking", "IT park cab Chennai",
      "business travel Chennai", "company cab service", "corporate car rental Chennai"
    ],
    h1: "Corporate Cab Service in Chennai"
  },
  nightTaxi: {
    title: "24 Hour Taxi Chennai | Late Night & Early Morning Cab",
    description: "Round-the-clock cab service in Chennai. Late-night pickups, early-morning airport runs, red-eye flight transfers. Safe, GPS-tracked, verified drivers.",
    keywords: [
      "night taxi Chennai", "24 hour cab Chennai", "late night taxi Chennai",
      "early morning cab Chennai", "midnight taxi service",
      "women safe taxi Chennai", "24x7 taxi service Chennai", "red eye flight cab",
      "after hours cab Chennai"
    ],
    h1: "24 Hour Taxi Service in Chennai"
  },
  weddingCarHire: {
    title: "Wedding Car Hire Chennai | Marriage Car | From ₹5,000",
    description: "Wedding car hire in Chennai — decorated Innova Crysta, Fortuner, Mercedes for marriage. Guest transport with tempo traveller. Book wedding cab now!",
    keywords: [
      "wedding car hire Chennai", "marriage car booking Chennai", "wedding cab Chennai",
      "decorated car for wedding", "wedding guest transport", "bridal car Chennai",
      "event car hire Chennai", "luxury wedding car Chennai"
    ],
    h1: "Wedding Car Hire in Chennai"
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
