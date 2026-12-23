// Internal links map for content generation and validation
// Maps relevant internal links for each location type

export const internalLinksMap = {
  routes: {
    // Existing static route pages
    bangalore: '/chennai-to-bangalore-taxi',
    tirupati: '/chennai-to-tirupati-taxi',
    pondicherry: '/chennai-to-pondicherry-taxi',
    // Other destinations point to the canonical /routes hub (no fragment URLs —
    // those are not separately indexable per Google guidelines).
    madurai: '/routes',
    coimbatore: '/routes',
    trichy: '/routes',
    salem: '/routes',
    vellore: '/routes',
    kanchipuram: '/routes',
    mahabalipuram: '/routes',
    ooty: '/routes',
    kodaikanal: '/routes',
    rameshwaram: '/routes',
    thanjavur: '/routes',
    kumbakonam: '/routes',
  },
  services: {
    airport: '/airport-transfers',
    outstation: '/outstation-taxi-chennai',
    roundtrip: '/round-trip-taxi-chennai',
    oneWay: '/one-way-cab-chennai',
    luxury: '/luxury-car-rental-chennai',
    localRental: '/tariff', // Links to tariff which shows local packages
  },
  pages: {
    tariff: '/tariff',
    contact: '/contact',
    about: '/about',
    faq: '/faq',
    booking: '/#booking',
    tamilNadu: '/tamil-nadu',
    locations: '/locations',
    routes: '/routes',
  },
  cta: {
    booking: '/?service=outstation#booking',
    whatsapp: 'https://wa.me/918428297982',
    call: 'tel:+918428297982',
  }
};

// District hub pages for internal linking
export const districtHubs: Record<string, string> = {
  chennai: '/tamil-nadu/chennai',
  kanchipuram: '/tamil-nadu/kanchipuram',
  thiruvallur: '/tamil-nadu/thiruvallur',
  chengalpattu: '/tamil-nadu/chengalpattu',
  vellore: '/tamil-nadu/vellore',
  tiruvannamalai: '/tamil-nadu/tiruvannamalai',
  villupuram: '/tamil-nadu/villupuram',
  cuddalore: '/tamil-nadu/cuddalore',
  salem: '/tamil-nadu/salem',
  namakkal: '/tamil-nadu/namakkal',
  erode: '/tamil-nadu/erode',
  tiruppur: '/tamil-nadu/tiruppur',
  coimbatore: '/tamil-nadu/coimbatore',
  nilgiris: '/tamil-nadu/nilgiris',
  dindigul: '/tamil-nadu/dindigul',
  madurai: '/tamil-nadu/madurai',
  theni: '/tamil-nadu/theni',
  virudhunagar: '/tamil-nadu/virudhunagar',
  ramanathapuram: '/tamil-nadu/ramanathapuram',
  sivaganga: '/tamil-nadu/sivaganga',
  thanjavur: '/tamil-nadu/thanjavur',
  tiruvarur: '/tamil-nadu/tiruvarur',
  nagapattinam: '/tamil-nadu/nagapattinam',
  karaikal: '/tamil-nadu/karaikal',
  pudukkottai: '/tamil-nadu/pudukkottai',
  tiruchirappalli: '/tamil-nadu/tiruchirappalli',
  ariyalur: '/tamil-nadu/ariyalur',
  perambalur: '/tamil-nadu/perambalur',
  krishnagiri: '/tamil-nadu/krishnagiri',
  dharmapuri: '/tamil-nadu/dharmapuri',
  tirunelveli: '/tamil-nadu/tirunelveli',
  thoothukudi: '/tamil-nadu/thoothukudi',
  kanyakumari: '/tamil-nadu/kanyakumari',
  tenkasi: '/tamil-nadu/tenkasi',
  kallakurichi: '/tamil-nadu/kallakurichi',
  ranipet: '/tamil-nadu/ranipet',
  tirupattur: '/tamil-nadu/tirupattur',
  mayiladuthurai: '/tamil-nadu/mayiladuthurai',
};

// Nearby districts mapping for internal linking
export const nearbyDistrictsMap: Record<string, string[]> = {
  chennai: ['kanchipuram', 'chengalpattu', 'thiruvallur'],
  kanchipuram: ['chennai', 'chengalpattu', 'vellore', 'thiruvallur'],
  chengalpattu: ['chennai', 'kanchipuram', 'villupuram', 'cuddalore'],
  thiruvallur: ['chennai', 'kanchipuram', 'vellore', 'ranipet'],
  vellore: ['thiruvallur', 'kanchipuram', 'tiruvannamalai', 'ranipet', 'tirupattur'],
  tiruvannamalai: ['vellore', 'villupuram', 'krishnagiri', 'kallakurichi'],
  villupuram: ['chengalpattu', 'tiruvannamalai', 'cuddalore', 'kallakurichi'],
  cuddalore: ['villupuram', 'nagapattinam', 'ariyalur', 'mayiladuthurai'],
  salem: ['namakkal', 'erode', 'dharmapuri', 'krishnagiri', 'tiruvannamalai'],
  namakkal: ['salem', 'erode', 'tiruchirappalli', 'karur'],
  erode: ['salem', 'namakkal', 'tiruppur', 'coimbatore'],
  tiruppur: ['erode', 'coimbatore', 'dindigul', 'karur'],
  coimbatore: ['erode', 'tiruppur', 'nilgiris', 'dindigul'],
  nilgiris: ['coimbatore'],
  dindigul: ['coimbatore', 'tiruppur', 'madurai', 'theni'],
  madurai: ['dindigul', 'theni', 'virudhunagar', 'sivaganga', 'ramanathapuram'],
  theni: ['dindigul', 'madurai', 'virudhunagar'],
  virudhunagar: ['madurai', 'theni', 'thoothukudi', 'ramanathapuram', 'sivaganga'],
  ramanathapuram: ['madurai', 'sivaganga', 'virudhunagar'],
  sivaganga: ['madurai', 'ramanathapuram', 'pudukkottai'],
  thanjavur: ['tiruchirappalli', 'pudukkottai', 'tiruvarur', 'nagapattinam'],
  tiruvarur: ['thanjavur', 'nagapattinam', 'mayiladuthurai'],
  nagapattinam: ['thanjavur', 'tiruvarur', 'cuddalore', 'mayiladuthurai'],
  pudukkottai: ['thanjavur', 'sivaganga', 'tiruchirappalli'],
  tiruchirappalli: ['thanjavur', 'pudukkottai', 'ariyalur', 'perambalur', 'namakkal'],
  ariyalur: ['tiruchirappalli', 'cuddalore', 'perambalur'],
  perambalur: ['tiruchirappalli', 'ariyalur', 'salem'],
  krishnagiri: ['salem', 'dharmapuri', 'tiruvannamalai', 'vellore'],
  dharmapuri: ['salem', 'krishnagiri'],
  tirunelveli: ['thoothukudi', 'kanyakumari', 'tenkasi'],
  thoothukudi: ['tirunelveli', 'virudhunagar', 'ramanathapuram'],
  kanyakumari: ['tirunelveli', 'tenkasi'],
  tenkasi: ['tirunelveli', 'kanyakumari', 'virudhunagar'],
  kallakurichi: ['villupuram', 'tiruvannamalai', 'salem'],
  ranipet: ['vellore', 'thiruvallur', 'tirupattur'],
  tirupattur: ['vellore', 'ranipet', 'krishnagiri'],
  mayiladuthurai: ['cuddalore', 'nagapattinam', 'tiruvarur'],
};

// Route to location mapping (which routes serve which districts)
export const routeToLocationsMap: Record<string, string[]> = {
  bangalore: ['vellore', 'ranipet', 'krishnagiri', 'dharmapuri'],
  tirupati: ['thiruvallur', 'ranipet', 'vellore'],
  pondicherry: ['chengalpattu', 'villupuram', 'cuddalore'],
  madurai: ['madurai', 'dindigul', 'sivaganga', 'theni'],
  coimbatore: ['coimbatore', 'erode', 'tiruppur', 'nilgiris'],
  trichy: ['tiruchirappalli', 'ariyalur', 'perambalur', 'pudukkottai'],
  salem: ['salem', 'namakkal', 'dharmapuri', 'krishnagiri'],
  vellore: ['vellore', 'ranipet', 'tirupattur', 'tiruvannamalai'],
  kanchipuram: ['kanchipuram', 'chengalpattu'],
  mahabalipuram: ['chengalpattu', 'kanchipuram'],
  ooty: ['nilgiris', 'coimbatore'],
  kodaikanal: ['dindigul', 'theni', 'madurai'],
  rameshwaram: ['ramanathapuram', 'sivaganga', 'madurai'],
  thanjavur: ['thanjavur', 'tiruvarur', 'nagapattinam'],
  kumbakonam: ['thanjavur', 'tiruvarur', 'mayiladuthurai'],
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

// Get nearby district links for a given district
export const getNearbyDistrictLinks = (district: string): { text: string; url: string }[] => {
  const districtLower = district.toLowerCase().replace(/\s+/g, '-');
  const nearby = nearbyDistrictsMap[districtLower] || [];
  
  return nearby
    .filter(d => districtHubs[d])
    .map(d => ({
      text: `Chennai to ${d.charAt(0).toUpperCase() + d.slice(1)} Cab`,
      url: districtHubs[d]
    }));
};

// Get route links that serve a specific district
export const getRoutesForDistrict = (district: string): { text: string; url: string }[] => {
  const districtLower = district.toLowerCase().replace(/\s+/g, '-');
  const routes: { text: string; url: string }[] = [];
  
  for (const [routeKey, districts] of Object.entries(routeToLocationsMap)) {
    if (districts.includes(districtLower) && internalLinksMap.routes[routeKey as keyof typeof internalLinksMap.routes]) {
      const routeName = routeKey.charAt(0).toUpperCase() + routeKey.slice(1);
      routes.push({
        text: `Chennai to ${routeName} Route`,
        url: internalLinksMap.routes[routeKey as keyof typeof internalLinksMap.routes]
      });
    }
  }
  
  return routes;
};

// Get relevant internal links based on location
export const getRelevantInternalLinks = (
  district: string, 
  includeRoutes = true,
  includeNearbyDistricts = true
): { text: string; url: string }[] => {
  const links: { text: string; url: string }[] = [
    { text: 'Book Outstation Cab', url: internalLinksMap.cta.booking },
    { text: 'View Tariff', url: internalLinksMap.pages.tariff },
    { text: 'Airport Transfers', url: internalLinksMap.services.airport },
  ];
  
  // Add route links for this district
  if (includeRoutes) {
    const routeLinks = getRoutesForDistrict(district);
    links.push(...routeLinks.slice(0, 3));
    
    // Add general route links for major destinations
    const districtLower = district.toLowerCase();
    if (districtLower.includes('chennai') || districtLower.includes('kancheepuram') || districtLower.includes('kanchipuram')) {
      links.push({ text: 'Chennai to Bangalore', url: internalLinksMap.routes.bangalore });
      links.push({ text: 'Chennai to Pondicherry', url: internalLinksMap.routes.pondicherry });
    }
    if (districtLower.includes('vellore') || districtLower.includes('tiruvannamalai')) {
      links.push({ text: 'Chennai to Tirupati', url: internalLinksMap.routes.tirupati });
    }
  }
  
  // Add nearby district links
  if (includeNearbyDistricts) {
    const nearbyLinks = getNearbyDistrictLinks(district);
    links.push(...nearbyLinks.slice(0, 3));
  }
  
  // Remove duplicates
  const seen = new Set<string>();
  return links.filter(link => {
    if (seen.has(link.url)) return false;
    seen.add(link.url);
    return true;
  });
};

// Validate internal link exists
export const validateInternalLink = (url: string): boolean => {
  const allLinks = [
    ...Object.values(internalLinksMap.routes),
    ...Object.values(internalLinksMap.services),
    ...Object.values(internalLinksMap.pages),
    ...Object.values(internalLinksMap.cta),
    ...Object.values(districtHubs),
  ];
  
  return allLinks.includes(url) || url.startsWith('/tamil-nadu/') || url.startsWith('/routes/');
};

// Get all district hub pages for sitemap
export const getAllDistrictHubUrls = (): string[] => {
  return Object.values(districtHubs);
};

// Get breadcrumb structure for a location
export const getBreadcrumbsForLocation = (
  district: string,
  taluk?: string | null,
  cityTown?: string | null
): { name: string; url: string }[] => {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Tamil Nadu', url: '/tamil-nadu' },
  ];
  
  const districtSlug = district.toLowerCase().replace(/\s+/g, '-');
  breadcrumbs.push({ name: district, url: `/tamil-nadu/${districtSlug}` });
  
  if (taluk) {
    const talukSlug = taluk.toLowerCase().replace(/\s+/g, '-');
    if (cityTown) {
      breadcrumbs.push({ name: taluk, url: `/tamil-nadu/${districtSlug}/${talukSlug}` });
      const citySlug = cityTown.toLowerCase().replace(/\s+/g, '-');
      breadcrumbs.push({ name: cityTown, url: `/tamil-nadu/${districtSlug}/${talukSlug}/${citySlug}` });
    } else {
      breadcrumbs.push({ name: taluk, url: `/tamil-nadu/${districtSlug}/${talukSlug}` });
    }
  }
  
  return breadcrumbs;
};

// Regional navigation only: no new coverage, pricing or neighbouring-distance claims.
export const REGIONAL_HUBS = [
  ["coimbatore", "Coimbatore"], ["madurai", "Madurai"], ["tiruchirappalli", "Trichy"],
  ["salem", "Salem"], ["vellore", "Vellore"], ["tirunelveli", "Tirunelveli"],
  ["erode", "Erode"], ["tirupur", "Tirupur"], ["thanjavur", "Thanjavur"],
  ["kanchipuram", "Kanchipuram"], ["thiruvallur", "Thiruvallur"], ["cuddalore", "Cuddalore"],
  ["dindigul", "Dindigul"], ["kanniyakumari", "Kanyakumari"], ["krishnagiri", "Krishnagiri"],
].map(([slug, label]) => ({ slug, label, href: `/tamil-nadu/${slug}` }));

const REGIONAL_HUB_GROUPS = [
  ["thiruvallur", "kanchipuram", "vellore", "krishnagiri", "salem", "cuddalore"],
  ["krishnagiri", "salem", "erode", "coimbatore", "tirupur", "dindigul"],
  ["dindigul", "madurai", "tirunelveli", "kanniyakumari", "tiruchirappalli", "thanjavur"],
  ["cuddalore", "thanjavur", "tiruchirappalli", "kanchipuram", "salem", "vellore"],
];

export function getRegionalHubLinks(slug: string) {
  const related = new Set(REGIONAL_HUB_GROUPS.filter(group => group.includes(slug)).flat());
  return REGIONAL_HUBS.filter(hub => hub.slug !== slug && related.has(hub.slug));
}
