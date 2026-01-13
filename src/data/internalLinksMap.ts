// Internal links map for content generation and validation
// Maps relevant internal links for each location type

export const internalLinksMap = {
  routes: {
    bangalore: '/routes/chennai-to-bangalore',
    tirupati: '/routes/chennai-to-tirupati',
    pondicherry: '/routes/chennai-to-pondicherry',
    madurai: '/routes/chennai-to-madurai',
    coimbatore: '/routes/chennai-to-coimbatore',
    trichy: '/routes/chennai-to-trichy',
    salem: '/routes/chennai-to-salem',
    vellore: '/routes/chennai-to-vellore',
    kanchipuram: '/routes/chennai-to-kanchipuram',
    mahabalipuram: '/routes/chennai-to-mahabalipuram',
  },
  services: {
    airport: '/services/airport-transfers',
    outstation: '/services/outstation-cabs',
    roundtrip: '/services/round-trip',
    oneWay: '/one-way-cab-chennai',
    localRental: '/services/local-rentals',
  },
  pages: {
    tariff: '/tariff',
    contact: '/contact',
    about: '/about',
    faq: '/faq',
    booking: '/#booking',
  },
  cta: {
    booking: '/?service=outstation#booking',
    whatsapp: 'https://wa.me/918428297982',
    call: 'tel:+918428297982',
  }
};

// Top SEMRUSH-validated keywords for outstation cab industry
export const TOP_INDUSTRY_KEYWORDS = [
  'cabs in chennai',
  'cab service chennai',
  'taxi in chennai',
  'taxi service chennai',
  'outstation cab chennai',
  'outstation taxi',
  'one way cab chennai',
  'one way taxi',
  'drop taxi chennai',
  'drop cab service',
  'airport taxi chennai',
  'airport cab booking',
  'car rental chennai',
  'car travels chennai',
  'Chennai Airport to [location]',
  'book cab online chennai',
  '24/7 taxi service chennai',
];

// Keyword variations for specific content types
export const KEYWORD_VARIATIONS = {
  content: [
    'Chennai Airport to {location} cab',
    'outstation taxi from Chennai to {location}',
    'one way cab Chennai to {location}',
    'drop taxi service Chennai to {location}',
  ],
  faqs: [
    'How to book cab from Chennai Airport to {location}?',
    'What is the taxi fare from Chennai to {location}?',
    'Best cab service Chennai to {location}',
  ],
  seo: [
    'Chennai to {location} cab service',
    '{location} taxi from Chennai Airport',
    'one way drop taxi {location}',
  ],
};

// Generate location-specific keywords
export const getLocationKeywords = (locationName: string): string[] => {
  return [
    `Chennai Airport to ${locationName} cab`,
    `${locationName} taxi from Chennai`,
    `one way cab Chennai to ${locationName}`,
    `outstation taxi ${locationName}`,
    `drop taxi Chennai to ${locationName}`,
    `book cab ${locationName}`,
    `${locationName} cab service`,
    `Chennai to ${locationName} taxi fare`,
  ];
};

// Get relevant internal links based on location
export const getRelevantInternalLinks = (
  district: string, 
  includeRoutes = true
): { text: string; url: string }[] => {
  const links: { text: string; url: string }[] = [
    { text: 'Book Outstation Cab', url: internalLinksMap.cta.booking },
    { text: 'View Tariff', url: internalLinksMap.pages.tariff },
    { text: 'Airport Transfers', url: internalLinksMap.services.airport },
  ];
  
  // Add route links for nearby destinations
  if (includeRoutes) {
    const districtLower = district.toLowerCase();
    if (districtLower.includes('chennai') || districtLower.includes('kancheepuram')) {
      links.push({ text: 'Chennai to Bangalore', url: internalLinksMap.routes.bangalore });
      links.push({ text: 'Chennai to Pondicherry', url: internalLinksMap.routes.pondicherry });
    }
    if (districtLower.includes('vellore') || districtLower.includes('tiruvannamalai')) {
      links.push({ text: 'Chennai to Tirupati', url: internalLinksMap.routes.tirupati });
    }
  }
  
  return links;
};

// Validate internal link exists
export const validateInternalLink = (url: string): boolean => {
  const allLinks = [
    ...Object.values(internalLinksMap.routes),
    ...Object.values(internalLinksMap.services),
    ...Object.values(internalLinksMap.pages),
    ...Object.values(internalLinksMap.cta),
  ];
  
  return allLinks.includes(url) || url.startsWith('/tamil-nadu/') || url.startsWith('/routes/');
};
