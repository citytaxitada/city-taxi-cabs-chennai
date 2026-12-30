import { PONDY_TEMPO } from "./pondyTempoFacts";
import { SULLURUPETA_CENTRAL } from "./sullurupetaFacts";
import { RAMESWARAM_PRIMARY, RAMESWARAM_ALTERNATE, RAMESWARAM_META_TITLE, RAMESWARAM_META_DESCRIPTION } from "./rameswaramFacts";
// All popular routes from Chennai with filtering metadata
export interface RouteInfo {
  id: string;
  from: string;
  to: string;
  distance: number; // in km for filtering
  distanceDisplay: string;
  duration: string;
  destinationType: DestinationType;
  sedanFare: { min: number; max: number };
  suvFare: { min: number; max: number };
  maxiCabFare: { min: number; max: number };
  hasDetailedInfo: boolean; // true if detailed route info exists in routeDetails.ts
  /** Optional exact title/description — must match the prerender output. */
  metaTitle?: string;
  metaDescription?: string;
}

export type DestinationType = 'pilgrimage' | 'beach' | 'hillstation' | 'city' | 'industrial';

export type DistanceRange = 'short' | 'medium' | 'long' | 'verylong';
export type FareRange = 'budget' | 'standard' | 'premium' | 'luxury';

export const destinationTypeLabels: Record<DestinationType, string> = {
  pilgrimage: 'Pilgrimage',
  beach: 'Beach',
  hillstation: 'Hill Station',
  city: 'City',
  industrial: 'Industrial'
};

export const distanceRangeLabels: Record<DistanceRange, string> = {
  short: '0-100 km',
  medium: '100-200 km',
  long: '200-400 km',
  verylong: '400+ km'
};

export const fareRangeLabels: Record<FareRange, string> = {
  budget: 'Under ₹3,000',
  standard: '₹3,000-₹5,000',
  premium: '₹5,000-₹8,000',
  luxury: '₹8,000+'
};

export const getDistanceRange = (distance: number): DistanceRange => {
  if (distance <= 100) return 'short';
  if (distance <= 200) return 'medium';
  if (distance <= 400) return 'long';
  return 'verylong';
};

export const getFareRange = (minFare: number): FareRange => {
  if (minFare < 3000) return 'budget';
  if (minFare < 5000) return 'standard';
  if (minFare < 8000) return 'premium';
  return 'luxury';
};

export const allRoutes: RouteInfo[] = [
  // Existing 9 routes with detailed info
  {
    id: 'chennai-pondicherry',
    from: 'Chennai',
    to: 'Pondicherry',
    distance: 150,
    distanceDisplay: '150 km',
    duration: '3 hours',
    destinationType: 'beach',
    // Owner-published fixed fares (23 Aug 2026) — see src/data/canonicalFacts.ts
    sedanFare: { min: 3200, max: 3200 },
    suvFare: { min: 4800, max: 4800 },
    maxiCabFare: { min: PONDY_TEMPO.oneWay, max: PONDY_TEMPO.oneWay },
    hasDetailedInfo: true
  },
  {
    id: 'chennai-tirupati',
    from: 'Chennai',
    to: 'Tirupati',
    distance: 160,
    distanceDisplay: '160 km',
    duration: '3 hours',
    destinationType: 'pilgrimage',
    sedanFare: { min: 3500, max: 3500 },
    suvFare: { min: 5800, max: 5800 },
    maxiCabFare: { min: 15700, max: 18500 },
    hasDetailedInfo: true
  },
  {
    id: 'chennai-nellore',
    from: 'Chennai',
    to: 'Nellore',
    distance: 180,
    distanceDisplay: '180 km',
    duration: '3.5 hours',
    destinationType: 'city',
    sedanFare: { min: 4000, max: 4500 },
    suvFare: { min: 6500, max: 7600 },
    maxiCabFare: { min: 15700, max: 18500 },
    hasDetailedInfo: true
  },
  {
    id: 'chennai-gummidipoondi',
    from: 'Chennai',
    to: 'Gummidipoondi',
    distance: 60,
    distanceDisplay: '60 km',
    duration: '1.5 hours',
    destinationType: 'industrial',
    sedanFare: { min: 1800, max: 1800 },
    suvFare: { min: 2800, max: 2800 },
    maxiCabFare: { min: 7500, max: 7500 },
    metaTitle: 'Chennai to Gummidipoondi Taxi ₹1,800 | SIPCOT Drop Cab',
    metaDescription: 'Chennai to Gummidipoondi taxi: 60 km in 1.5 hrs via NH-16. Sedan ₹1,800, SUV ₹2,800 fixed fare to town & SIPCOT industrial gates. 24/7 pre-booked drop taxi.',
    hasDetailedInfo: true
  },
  {
    id: 'chennai-bangalore',
    from: 'Chennai',
    to: 'Bangalore',
    // Owner-confirmed 2026-10-02 fixed one-way fares (src/data/bangaloreFacts.ts).
    distance: 330,
    distanceDisplay: '330 km',
    duration: '6 hours',
    destinationType: 'city',
    sedanFare: { min: 6500, max: 6500 },
    suvFare: { min: 9500, max: 9500 },
    maxiCabFare: { min: 21500, max: 21500 },
    hasDetailedInfo: true
  },
  {
    id: 'chennai-sullurupeta',
    from: 'Chennai',
    to: 'Sullurupeta',
    distance: 85,
    distanceDisplay: '85 km',
    duration: '3 hours',
    destinationType: 'city',
    // Owner-confirmed 2026-10-01 fixed one-way fares (src/data/sullurupetaFacts.ts).
    sedanFare: { min: SULLURUPETA_CENTRAL.fares.sedan, max: SULLURUPETA_CENTRAL.fares.sedan },
    suvFare: { min: 4500, max: 4500 },
    maxiCabFare: { min: 11500, max: 14000 },
    hasDetailedInfo: true
  },
  {
    id: 'chennai-sricity',
    from: 'Chennai',
    to: 'Sri City',
    // Owner-confirmed 2026-08-25: Chennai → Sri City is 90 km via NH-16.
    distance: 90,
    distanceDisplay: '90 km',
    duration: '2 hours',
    destinationType: 'industrial',
    sedanFare: { min: 3000, max: 3000 },
    suvFare: { min: 4500, max: 4500 },
    maxiCabFare: { min: 10500, max: 10500 },
    hasDetailedInfo: true,
    metaTitle: 'Chennai to Sri City Taxi | One-Way & Airport Cabs',
    metaDescription: 'Book a Chennai to Sri City taxi via NH-16 for one-way drops, airport transfers and corporate trips. Compare sedan, SUV and Tempo options before travel.'
  },
  {
    id: 'chennai-kanchipuram',
    from: 'Chennai',
    to: 'Kanchipuram',
    distance: 75,
    distanceDisplay: '75 km',
    duration: '1.5 hours',
    destinationType: 'pilgrimage',
    sedanFare: { min: 2200, max: 2500 },
    suvFare: { min: 2700, max: 3200 },
    maxiCabFare: { min: 7300, max: 7800 },
    hasDetailedInfo: true
  },
  {
    id: 'chennai-vellore',
    from: 'Chennai',
    to: 'Vellore',
    distance: 140,
    distanceDisplay: '140 km',
    duration: '3 hours',
    destinationType: 'city',
    // Owner-confirmed 2026-12-27: Sedan ₹2,800 and SUV ₹3,900 one-way, all charges included.
    sedanFare: { min: 2800, max: 2800 },
    suvFare: { min: 3900, max: 3900 },
    maxiCabFare: { min: 7800, max: 8500 },
    hasDetailedInfo: true
  },
  // NEW ROUTES - Tamil Nadu destinations
  {
    id: 'chennai-mahabalipuram',
    from: 'Chennai',
    to: 'Mahabalipuram',
    distance: 60,
    distanceDisplay: '60 km',
    duration: '1.5 hours',
    destinationType: 'beach',
    sedanFare: { min: 1800, max: 2200 },
    suvFare: { min: 2800, max: 3200 },
    maxiCabFare: { min: 7000, max: 7500 },
    hasDetailedInfo: false
  },
  {
    id: 'chennai-madurai',
    from: 'Chennai',
    to: 'Madurai',
    distance: 460,
    distanceDisplay: '460 km',
    duration: '7.5 hours',
    destinationType: 'pilgrimage',
    sedanFare: { min: 8500, max: 9500 },
    suvFare: { min: 12000, max: 13500 },
    maxiCabFare: { min: 28000, max: 32000 },
    hasDetailedInfo: false
  },
  {
    id: 'chennai-coimbatore',
    from: 'Chennai',
    to: 'Coimbatore',
    distance: 510,
    distanceDisplay: '510 km',
    duration: '8 hours',
    destinationType: 'city',
    sedanFare: { min: 9000, max: 10000 },
    suvFare: { min: 13000, max: 14500 },
    maxiCabFare: { min: 30000, max: 34000 },
    hasDetailedInfo: false
  },
  {
    id: 'chennai-thanjavur',
    from: 'Chennai',
    to: 'Thanjavur',
    distance: 340,
    distanceDisplay: '340 km',
    duration: '5.5 hours',
    destinationType: 'pilgrimage',
    sedanFare: { min: 6000, max: 6800 },
    suvFare: { min: 8500, max: 9500 },
    maxiCabFare: { min: 20000, max: 23000 },
    hasDetailedInfo: false
  },
  {
    id: 'chennai-rameswaram',
    from: 'Chennai',
    to: 'Rameswaram',
    // Owner-confirmed 2026-12-22 — see src/data/rameswaramFacts.ts (540 km / 10 h
    // via Pudukkottai–Karaikudi; 610 km / 11 h via Madurai).
    distance: 540,
    distanceDisplay: '540 km',
    duration: '10 hours',
    destinationType: 'pilgrimage',
    sedanFare: { min: RAMESWARAM_PRIMARY.sedan, max: RAMESWARAM_ALTERNATE.sedan },
    suvFare: { min: RAMESWARAM_PRIMARY.suv, max: RAMESWARAM_ALTERNATE.suv },
    metaTitle: RAMESWARAM_META_TITLE,
    metaDescription: RAMESWARAM_META_DESCRIPTION,
    maxiCabFare: { min: 35000, max: 40000 },
    hasDetailedInfo: false
  },
  {
    id: 'chennai-kodaikanal',
    from: 'Chennai',
    to: 'Kodaikanal',
    distance: 465,
    distanceDisplay: '465 km',
    duration: '8 hours',
    destinationType: 'hillstation',
    sedanFare: { min: 8500, max: 9500 },
    suvFare: { min: 12500, max: 14000 },
    maxiCabFare: { min: 29000, max: 33000 },
    hasDetailedInfo: false
  },
  {
    id: 'chennai-ooty',
    from: 'Chennai',
    to: 'Ooty',
    distance: 560,
    distanceDisplay: '560 km',
    duration: '9 hours',
    destinationType: 'hillstation',
    sedanFare: { min: 10000, max: 11500 },
    suvFare: { min: 14500, max: 16000 },
    maxiCabFare: { min: 33000, max: 38000 },
    hasDetailedInfo: false
  },
  {
    id: 'chennai-kumbakonam',
    from: 'Chennai',
    to: 'Kumbakonam',
    distance: 290,
    distanceDisplay: '290 km',
    duration: '5 hours',
    destinationType: 'pilgrimage',
    sedanFare: { min: 5200, max: 5800 },
    suvFare: { min: 7500, max: 8500 },
    maxiCabFare: { min: 17500, max: 20000 },
    hasDetailedInfo: false
  },
  {
    id: 'chennai-trichy',
    from: 'Chennai',
    to: 'Trichy',
    distance: 330,
    distanceDisplay: '330 km',
    duration: '5.5 hours',
    destinationType: 'pilgrimage',
    sedanFare: { min: 5800, max: 6500 },
    suvFare: { min: 8200, max: 9200 },
    maxiCabFare: { min: 19500, max: 22000 },
    hasDetailedInfo: false
  },
  {
    id: 'chennai-mysore',
    from: 'Chennai',
    to: 'Mysore',
    distance: 480,
    distanceDisplay: '480 km',
    duration: '8 hours',
    destinationType: 'city',
    sedanFare: { min: 8800, max: 9800 },
    suvFare: { min: 12500, max: 14000 },
    maxiCabFare: { min: 29000, max: 33000 },
    hasDetailedInfo: false
  },
  {
    id: 'chennai-yelagiri',
    from: 'Chennai',
    to: 'Yelagiri',
    distance: 230,
    distanceDisplay: '230 km',
    duration: '4 hours',
    destinationType: 'hillstation',
    sedanFare: { min: 4200, max: 4800 },
    suvFare: { min: 6000, max: 7000 },
    maxiCabFare: { min: 14000, max: 16000 },
    hasDetailedInfo: false
  },
  {
    id: 'chennai-yercaud',
    from: 'Chennai',
    to: 'Yercaud',
    distance: 365,
    distanceDisplay: '365 km',
    duration: '6 hours',
    destinationType: 'hillstation',
    sedanFare: { min: 6500, max: 7200 },
    suvFare: { min: 9200, max: 10500 },
    maxiCabFare: { min: 21500, max: 24500 },
    hasDetailedInfo: false
  },
  {
    id: 'chennai-chidambaram',
    from: 'Chennai',
    to: 'Chidambaram',
    distance: 245,
    distanceDisplay: '245 km',
    duration: '4.5 hours',
    destinationType: 'pilgrimage',
    sedanFare: { min: 4400, max: 5000 },
    suvFare: { min: 6300, max: 7200 },
    maxiCabFare: { min: 14800, max: 17000 },
    hasDetailedInfo: false
  },
  {
    id: 'chennai-thiruvannamalai',
    from: 'Chennai',
    to: 'Thiruvannamalai',
    distance: 200,
    distanceDisplay: '200 km',
    duration: '4 hours',
    destinationType: 'pilgrimage',
    sedanFare: { min: 3600, max: 4200 },
    suvFare: { min: 5200, max: 6000 },
    maxiCabFare: { min: 12000, max: 14000 },
    hasDetailedInfo: false
  },
  {
    id: 'chennai-cuddalore',
    from: 'Chennai',
    to: 'Cuddalore',
    distance: 190,
    distanceDisplay: '190 km',
    duration: '3.5 hours',
    destinationType: 'beach',
    sedanFare: { min: 3400, max: 4000 },
    suvFare: { min: 4900, max: 5700 },
    maxiCabFare: { min: 11500, max: 13500 },
    hasDetailedInfo: false
  },
  {
    id: 'chennai-salem',
    from: 'Chennai',
    to: 'Salem',
    distance: 340,
    distanceDisplay: '340 km',
    duration: '5.5 hours',
    destinationType: 'city',
    sedanFare: { min: 6000, max: 6800 },
    suvFare: { min: 8500, max: 9500 },
    maxiCabFare: { min: 20000, max: 23000 },
    hasDetailedInfo: false
  },
  {
    id: 'chennai-hosur',
    from: 'Chennai',
    to: 'Hosur',
    // Owner-confirmed 2026-08-25: Chennai→Hosur is 305 km (NH48/NH44 via
    // Vellore & Krishnagiri). The previous 45 km was the Hosur–Bengaluru leg.
    // Fares derived from src/lib/pricing.ts at 305 km.
    distance: 305,
    distanceDisplay: '305 km',
    duration: '5.5 hours',
    destinationType: 'industrial',
    sedanFare: { min: 5200, max: 5900 },
    suvFare: { min: 7500, max: 8400 },
    maxiCabFare: { min: 16100, max: 18000 },
    hasDetailedInfo: false
  },
  {
    id: 'chennai-nagapattinam',
    from: 'Chennai',
    to: 'Nagapattinam',
    distance: 320,
    distanceDisplay: '320 km',
    duration: '5.5 hours',
    destinationType: 'pilgrimage',
    sedanFare: { min: 5600, max: 6400 },
    suvFare: { min: 8000, max: 9000 },
    maxiCabFare: { min: 19000, max: 21500 },
    hasDetailedInfo: false
  },
  {
    id: 'chennai-kanyakumari',
    from: 'Chennai',
    to: 'Kanyakumari',
    distance: 700,
    distanceDisplay: '700 km',
    duration: '11 hours',
    destinationType: 'pilgrimage',
    sedanFare: { min: 12500, max: 14000 },
    suvFare: { min: 18000, max: 20000 },
    maxiCabFare: { min: 42000, max: 48000 },
    hasDetailedInfo: false
  },
  {
    id: 'chennai-hyderabad',
    from: 'Chennai',
    to: 'Hyderabad',
    distance: 630,
    distanceDisplay: '630 km',
    duration: '10 hours',
    destinationType: 'city',
    sedanFare: { min: 11500, max: 13000 },
    suvFare: { min: 16500, max: 18500 },
    maxiCabFare: { min: 38000, max: 43000 },
    hasDetailedInfo: false
  },
  {
    id: 'chennai-vijayawada',
    from: 'Chennai',
    to: 'Vijayawada',
    distance: 400,
    distanceDisplay: '400 km',
    duration: '6.5 hours',
    destinationType: 'city',
    sedanFare: { min: 7200, max: 8000 },
    suvFare: { min: 10200, max: 11500 },
    maxiCabFare: { min: 24000, max: 27000 },
    hasDetailedInfo: false
  },
  {
    id: 'chennai-auroville',
    from: 'Chennai',
    to: 'Auroville',
    distance: 160,
    distanceDisplay: '160 km',
    duration: '3 hours',
    destinationType: 'city',
    sedanFare: { min: 3200, max: 3800 },
    suvFare: { min: 4800, max: 5500 },
    maxiCabFare: { min: 12000, max: 13500 },
    hasDetailedInfo: false
  },
  {
    id: 'chennai-sriperumbudur',
    from: 'Chennai',
    to: 'Sriperumbudur',
    distance: 45,
    distanceDisplay: '45 km',
    duration: '1 hour',
    destinationType: 'industrial',
    sedanFare: { min: 1500, max: 1800 },
    suvFare: { min: 2200, max: 2600 },
    maxiCabFare: { min: 5500, max: 6500 },
    hasDetailedInfo: false
  },
  {
    id: 'chennai-tiruttani',
    from: 'Chennai',
    to: 'Tiruttani',
    distance: 85,
    distanceDisplay: '85 km',
    duration: '2 hours',
    destinationType: 'pilgrimage',
    sedanFare: { min: 2000, max: 2400 },
    suvFare: { min: 3000, max: 3500 },
    maxiCabFare: { min: 7500, max: 8500 },
    hasDetailedInfo: false
  },
  // June-2026 Phase 2 — Tada forward route (matches new reverse /tada-to-chennai-taxi)
  {
    id: 'chennai-tada',
    from: 'Chennai',
    to: 'Tada',
    distance: 85,
    distanceDisplay: '85 km',
    duration: '2 hours',
    destinationType: 'industrial',
    sedanFare: { min: 3000, max: 3500 },
    suvFare: { min: 5200, max: 6000 },
    maxiCabFare: { min: 11500, max: 13500 },
    hasDetailedInfo: true
  },
  // Phase 2 expansion — 15 additional destinations to hit 50-route target
  { id: 'chennai-tindivanam', from: 'Chennai', to: 'Tindivanam', distance: 130, distanceDisplay: '130 km', duration: '2.5 hours', destinationType: 'city', sedanFare: { min: 2400, max: 2800 }, suvFare: { min: 3500, max: 4200 }, maxiCabFare: { min: 8500, max: 10000 }, hasDetailedInfo: false },
  { id: 'chennai-villupuram', from: 'Chennai', to: 'Villupuram', distance: 160, distanceDisplay: '160 km', duration: '3 hours', destinationType: 'city', sedanFare: { min: 2900, max: 3400 }, suvFare: { min: 4200, max: 4900 }, maxiCabFare: { min: 10000, max: 11500 }, hasDetailedInfo: false },
  { id: 'chennai-tirunelveli', from: 'Chennai', to: 'Tirunelveli', distance: 620, distanceDisplay: '620 km', duration: '10 hours', destinationType: 'city', sedanFare: { min: 11500, max: 13000 }, suvFare: { min: 16500, max: 18500 }, maxiCabFare: { min: 38000, max: 43000 }, hasDetailedInfo: false },
  { id: 'chennai-tuticorin', from: 'Chennai', to: 'Tuticorin', distance: 600, distanceDisplay: '600 km', duration: '9.5 hours', destinationType: 'city', sedanFare: { min: 11000, max: 12500 }, suvFare: { min: 16000, max: 18000 }, maxiCabFare: { min: 37000, max: 42000 }, hasDetailedInfo: false },
  { id: 'chennai-karaikal', from: 'Chennai', to: 'Karaikal', distance: 290, distanceDisplay: '290 km', duration: '5 hours', destinationType: 'pilgrimage', sedanFare: { min: 5200, max: 5800 }, suvFare: { min: 7500, max: 8500 }, maxiCabFare: { min: 17500, max: 20000 }, hasDetailedInfo: false },
  { id: 'chennai-karur', from: 'Chennai', to: 'Karur', distance: 380, distanceDisplay: '380 km', duration: '6.5 hours', destinationType: 'city', sedanFare: { min: 6800, max: 7600 }, suvFare: { min: 9700, max: 10800 }, maxiCabFare: { min: 22500, max: 25500 }, hasDetailedInfo: false },
  { id: 'chennai-erode', from: 'Chennai', to: 'Erode', distance: 405, distanceDisplay: '405 km', duration: '6.5 hours', destinationType: 'city', sedanFare: { min: 7300, max: 8100 }, suvFare: { min: 10300, max: 11500 }, maxiCabFare: { min: 24000, max: 27000 }, hasDetailedInfo: false },
  { id: 'chennai-namakkal', from: 'Chennai', to: 'Namakkal', distance: 380, distanceDisplay: '380 km', duration: '6 hours', destinationType: 'city', sedanFare: { min: 6800, max: 7600 }, suvFare: { min: 9700, max: 10800 }, maxiCabFare: { min: 22500, max: 25500 }, hasDetailedInfo: false },
  { id: 'chennai-dindigul', from: 'Chennai', to: 'Dindigul', distance: 395, distanceDisplay: '395 km', duration: '6.5 hours', destinationType: 'city', sedanFare: { min: 7100, max: 7900 }, suvFare: { min: 10100, max: 11200 }, maxiCabFare: { min: 23500, max: 26500 }, hasDetailedInfo: false },
  { id: 'chennai-pudukkottai', from: 'Chennai', to: 'Pudukkottai', distance: 365, distanceDisplay: '365 km', duration: '6 hours', destinationType: 'city', sedanFare: { min: 6500, max: 7300 }, suvFare: { min: 9300, max: 10400 }, maxiCabFare: { min: 21500, max: 24500 }, hasDetailedInfo: false },
  { id: 'chennai-sivagangai', from: 'Chennai', to: 'Sivagangai', distance: 430, distanceDisplay: '430 km', duration: '7 hours', destinationType: 'city', sedanFare: { min: 7800, max: 8700 }, suvFare: { min: 11200, max: 12500 }, maxiCabFare: { min: 26000, max: 29500 }, hasDetailedInfo: false },
  { id: 'chennai-theni', from: 'Chennai', to: 'Theni', distance: 510, distanceDisplay: '510 km', duration: '8 hours', destinationType: 'hillstation', sedanFare: { min: 9200, max: 10300 }, suvFare: { min: 13200, max: 14700 }, maxiCabFare: { min: 30500, max: 34500 }, hasDetailedInfo: false },
  { id: 'chennai-krishnagiri', from: 'Chennai', to: 'Krishnagiri', distance: 270, distanceDisplay: '270 km', duration: '4.5 hours', destinationType: 'city', sedanFare: { min: 4900, max: 5500 }, suvFare: { min: 7000, max: 7900 }, maxiCabFare: { min: 16500, max: 19000 }, hasDetailedInfo: false },
  { id: 'chennai-dharmapuri', from: 'Chennai', to: 'Dharmapuri', distance: 300, distanceDisplay: '300 km', duration: '5 hours', destinationType: 'city', sedanFare: { min: 5400, max: 6100 }, suvFare: { min: 7800, max: 8700 }, maxiCabFare: { min: 18000, max: 20500 }, hasDetailedInfo: false },
  { id: 'chennai-arakkonam', from: 'Chennai', to: 'Arakkonam', distance: 70, distanceDisplay: '70 km', duration: '1.5 hours', destinationType: 'city', sedanFare: { min: 1800, max: 2200 }, suvFare: { min: 2700, max: 3200 }, maxiCabFare: { min: 7000, max: 8000 }, hasDetailedInfo: false }
];

// Filter functions
export const filterRoutes = (
  routes: RouteInfo[],
  filters: {
    destinationType?: DestinationType | 'all';
    distanceRange?: DistanceRange | 'all';
    fareRange?: FareRange | 'all';
    searchQuery?: string;
  }
): RouteInfo[] => {
  return routes.filter(route => {
    // Destination type filter
    if (filters.destinationType && filters.destinationType !== 'all') {
      if (route.destinationType !== filters.destinationType) return false;
    }
    
    // Distance range filter
    if (filters.distanceRange && filters.distanceRange !== 'all') {
      const routeDistanceRange = getDistanceRange(route.distance);
      if (routeDistanceRange !== filters.distanceRange) return false;
    }
    
    // Fare range filter (based on sedan min fare)
    if (filters.fareRange && filters.fareRange !== 'all') {
      const routeFareRange = getFareRange(route.sedanFare.min);
      if (routeFareRange !== filters.fareRange) return false;
    }
    
    // Search query filter
    if (filters.searchQuery && filters.searchQuery.trim()) {
      const query = filters.searchQuery.toLowerCase();
      if (!route.to.toLowerCase().includes(query) && 
          !route.from.toLowerCase().includes(query)) {
        return false;
      }
    }
    
    return true;
  });
};
