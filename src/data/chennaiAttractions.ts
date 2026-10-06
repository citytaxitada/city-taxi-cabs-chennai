/**
 * Curated Chennai visitor-interest places for the one-day Trip Planner.
 * A curated selection only — not an exhaustive list of Chennai places.
 * None of these are City Cabs businesses. Extend by appending entries.
 */

export type AttractionCategory =
  | "Temples"
  | "Churches"
  | "Mosques"
  | "Beaches"
  | "Museums & Heritage"
  | "Science & Learning"
  | "Parks & Nature"
  | "Shopping"
  | "Electronics"
  | "Malls & Entertainment"
  | "Food / Culinary"
  | "Family Attractions";

export interface ChennaiAttraction {
  id: string;
  name: string;
  category: AttractionCategory;
  area: string;
  lat: number;
  lng: number;
  suggestedVisitMinutes: number;
  shortDescription: string;
  tags?: string[];
}

export const CHENNAI_ATTRACTIONS: ChennaiAttraction[] = [
  { id: "kapaleeswarar", name: "Kapaleeswarar Temple", category: "Temples", area: "Mylapore", lat: 13.0339, lng: 80.2696, suggestedVisitMinutes: 60, shortDescription: "Dravidian-style Shiva temple with a colourful gopuram.", tags: ["family", "pilgrim"] },
  { id: "parthasarathy", name: "Parthasarathy Temple", category: "Temples", area: "Triplicane", lat: 13.0539, lng: 80.2768, suggestedVisitMinutes: 45, shortDescription: "Historic Vaishnavite temple dedicated to Krishna.", tags: ["pilgrim"] },
  { id: "ashtalakshmi", name: "Ashtalakshmi Temple", category: "Temples", area: "Besant Nagar", lat: 12.9946, lng: 80.2716, suggestedVisitMinutes: 40, shortDescription: "Seaside temple dedicated to the eight forms of Lakshmi.", tags: ["family", "pilgrim"] },
  { id: "santhome", name: "San Thome Basilica", category: "Churches", area: "Santhome", lat: 13.0336, lng: 80.2778, suggestedVisitMinutes: 40, shortDescription: "Neo-Gothic basilica near Marina Beach.", tags: ["heritage"] },
  { id: "little-mount", name: "Little Mount Shrine", category: "Churches", area: "Saidapet", lat: 13.0145, lng: 80.2232, suggestedVisitMinutes: 30, shortDescription: "Historic shrine associated with St. Thomas.", tags: ["heritage"] },
  { id: "thousand-lights", name: "Thousand Lights Mosque", category: "Mosques", area: "Thousand Lights", lat: 13.0566, lng: 80.2560, suggestedVisitMinutes: 30, shortDescription: "Multi-domed mosque on Anna Salai.", tags: ["heritage"] },
  { id: "marina", name: "Marina Beach", category: "Beaches", area: "Marina", lat: 13.0500, lng: 80.2824, suggestedVisitMinutes: 60, shortDescription: "Long urban beach — best visited in the evening.", tags: ["family", "evening"] },
  { id: "elliots", name: "Elliot's Beach", category: "Beaches", area: "Besant Nagar", lat: 12.9986, lng: 80.2720, suggestedVisitMinutes: 45, shortDescription: "Quieter beach with cafés nearby.", tags: ["family", "evening"] },
  { id: "govt-museum", name: "Government Museum", category: "Museums & Heritage", area: "Egmore", lat: 13.0700, lng: 80.2568, suggestedVisitMinutes: 90, shortDescription: "Bronze gallery and archaeology collections.", tags: ["family", "heritage"] },
  { id: "fort-st-george", name: "Fort St. George", category: "Museums & Heritage", area: "Parrys", lat: 13.0797, lng: 80.2870, suggestedVisitMinutes: 60, shortDescription: "Colonial-era fort with a museum.", tags: ["heritage"] },
  { id: "valluvar-kottam", name: "Valluvar Kottam", category: "Museums & Heritage", area: "Nungambakkam", lat: 13.0500, lng: 80.2414, suggestedVisitMinutes: 30, shortDescription: "Chariot-shaped memorial to poet Thiruvalluvar.", tags: ["heritage"] },
  { id: "birla-planetarium", name: "Birla Planetarium", category: "Science & Learning", area: "Kotturpuram", lat: 13.0130, lng: 80.2420, suggestedVisitMinutes: 75, shortDescription: "Planetarium shows and science centre.", tags: ["family", "kids"] },
  { id: "theosophical", name: "Theosophical Society Gardens", category: "Parks & Nature", area: "Adyar", lat: 13.0085, lng: 80.2622, suggestedVisitMinutes: 45, shortDescription: "Green campus with the famous banyan tree.", tags: ["nature"] },
  { id: "guindy-park", name: "Guindy Children's Park", category: "Parks & Nature", area: "Guindy", lat: 13.0055, lng: 80.2323, suggestedVisitMinutes: 60, shortDescription: "Small park and snake park area next to Guindy National Park.", tags: ["family", "kids"] },
  { id: "semmozhi", name: "Semmozhi Poonga", category: "Parks & Nature", area: "Teynampet", lat: 13.0510, lng: 80.2508, suggestedVisitMinutes: 45, shortDescription: "Botanical garden in the city centre.", tags: ["nature", "family"] },
  { id: "t-nagar", name: "T. Nagar (Ranganathan Street)", category: "Shopping", area: "T. Nagar", lat: 13.0410, lng: 80.2330, suggestedVisitMinutes: 90, shortDescription: "Busy shopping district for silks and jewellery.", tags: ["shopping"] },
  { id: "pondy-bazaar", name: "Pondy Bazaar", category: "Shopping", area: "T. Nagar", lat: 13.0418, lng: 80.2405, suggestedVisitMinutes: 60, shortDescription: "Pedestrian-friendly street shopping.", tags: ["shopping"] },
  { id: "ritchie-street", name: "Ritchie Street", category: "Electronics", area: "Mount Road", lat: 13.0636, lng: 80.2660, suggestedVisitMinutes: 60, shortDescription: "Well-known electronics market.", tags: ["shopping"] },
  { id: "phoenix", name: "Phoenix MarketCity", category: "Malls & Entertainment", area: "Velachery", lat: 12.9915, lng: 80.2167, suggestedVisitMinutes: 120, shortDescription: "Large mall with shopping, dining and cinema.", tags: ["family"] },
  { id: "express-avenue", name: "Express Avenue", category: "Malls & Entertainment", area: "Royapettah", lat: 13.0587, lng: 80.2641, suggestedVisitMinutes: 90, shortDescription: "Central mall near Anna Salai.", tags: ["family"] },
  { id: "besant-nagar-food", name: "Besant Nagar Food Street", category: "Food / Culinary", area: "Besant Nagar", lat: 12.9990, lng: 80.2690, suggestedVisitMinutes: 60, shortDescription: "Cafés and street food near the beach.", tags: ["food", "evening"] },
  { id: "vandalur-zoo", name: "Arignar Anna Zoological Park", category: "Family Attractions", area: "Vandalur", lat: 12.8792, lng: 80.0818, suggestedVisitMinutes: 180, shortDescription: "Large zoo on the southern edge of Chennai.", tags: ["family", "kids"] },
  { id: "vgp", name: "VGP Universal Kingdom", category: "Family Attractions", area: "ECR, Injambakkam", lat: 12.9165, lng: 80.2510, suggestedVisitMinutes: 180, shortDescription: "Amusement park on East Coast Road.", tags: ["family", "kids"] },
];

export const ATTRACTION_CATEGORIES: AttractionCategory[] = Array.from(
  new Set(CHENNAI_ATTRACTIONS.map((a) => a.category)),
);

export interface PlannerStartPoint {
  id: string;
  label: string;
  /** Null = user picks the address via location search. */
  coords: { lat: number; lng: number } | null;
}

export const PLANNER_START_POINTS: PlannerStartPoint[] = [
  { id: "maa", label: "Chennai Airport (MAA)", coords: { lat: 12.9941, lng: 80.1709 } },
  { id: "central", label: "MGR Chennai Central", coords: { lat: 13.0827, lng: 80.2752 } },
  { id: "egmore", label: "Chennai Egmore", coords: { lat: 13.0780, lng: 80.2610 } },
  { id: "tambaram", label: "Tambaram Railway Station", coords: { lat: 12.9249, lng: 80.1170 } },
  { id: "cmbt", label: "CMBT / Koyambedu", coords: { lat: 13.0694, lng: 80.2052 } },
  { id: "madhavaram", label: "Madhavaram", coords: { lat: 13.1488, lng: 80.2306 } },
  { id: "kcbt", label: "Kilambakkam / KCBT", coords: { lat: 12.8710, lng: 80.0800 } },
  { id: "hotel", label: "Chennai Hotel", coords: null },
  { id: "custom", label: "Custom Location", coords: null },
];
