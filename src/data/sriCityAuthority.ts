// Sri City hub authority: owner-pinned fares, local packages, branch and
// internal links shared by /sri-city, /sricity-to-chennai-taxi and prerender.
// Fares come only from PUBLISHED_PINS and LOCAL_PACKAGES — never typed here.
import { PUBLISHED_PINS } from './canonicalFacts';
import { LOCAL_PACKAGES } from '@/lib/pricing';
import { businessFacts } from './businessFacts';
import { sriCityEmployeeQuoteUrl } from './sriCityEmployeeContent';

const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;
const pin = (key: string) => {
  const p = (PUBLISHED_PINS as Record<string, Record<string, { fare: number }>>)[key];
  return { sedan: inr(p.sedan.fare), suv: inr(p.suv.fare), crysta: inr(p.crysta.fare), tempo: inr(p.tempo.fare) };
};

export const sriCityQuoteUrl = sriCityEmployeeQuoteUrl;

/** Sri City → Chennai destinations with owner-pinned all-inclusive fares. */
export const SRI_CITY_FIXED_DROPS = [
  { place: 'Chennai Airport (MAA) T1 / T2 / T4', fares: pin('CHENNAI_AIRPORT_SRI_CITY') },
  { place: 'MGR Chennai Central (MAS)', fares: pin('MAS_SRI_CITY') },
  { place: 'Koyambedu CMBT bus terminus', fares: pin('CBMT_SRI_CITY') },
  { place: 'Kilambakkam bus terminus (KCBT)', fares: pin('KILAMBAKKAM_SRI_CITY') },
];

/** Owner-confirmed sedan policy; category fares above remain corridor-specific. */
export const SRI_CITY_CHENNAI_DROP_POLICY = {
  sedanFare: (PUBLISHED_PINS.CHENNAI_SRI_CITY as Record<string, { fare: number }>).sedan.fare,
  radiusKm: 90,
};
export const SRI_CITY_CHENNAI_DROP_ANSWER = `Sri City to Chennai city sedan drops are a flat ${inr(SRI_CITY_CHENNAI_DROP_POLICY.sedanFare)} up to a ${SRI_CITY_CHENNAI_DROP_POLICY.radiusKm} km radius, including Egmore, Guindy, Tambaram and OMR. Check the exact drop location before booking; trips beyond the radius require confirmation and a quote. Other vehicle categories require a destination-specific quote unless a fixed fare is listed above.`;

/** Supported drop names, not separate published SUV/Crysta/Tempo fares. */
export const SRI_CITY_QUOTE_DROPS = [
  'Chennai Egmore (MS)', 'Tambaram', 'OMR / Sholinganallur / Siruseri IT corridor', 'Guindy / DLF IT Park Manapakkam / Porur',
  'Anna Nagar', 'T. Nagar / Alwarpet (Krea Chennai office)', 'Madhavaram bus terminus', 'Wimco Nagar metro (Blue Line)',
];

export const SRI_CITY_LOCAL_PACKAGES = (['4hr-40km', '8hr-80km', '10hr-100km'] as const).map((k) => ({
  label: k.replace('hr-', ' hr / ').replace('km', ' km'),
  sedan: inr(LOCAL_PACKAGES[k].sedan),
  suv: inr(LOCAL_PACKAGES[k].suv),
}));

const tada = businessFacts.branches.find((b) => b.locality === 'Tada')!;
export const SRI_CITY_BRANCH = {
  name: tada.name,
  address: `${tada.street}, ${tada.city}, ${tada.state} ${tada.pincode}`,
  phone: businessFacts.phone,
  tel: `tel:${businessFacts.phoneE164}`,
};

export const SRI_CITY_HUB_LINKS = [
  { label: 'Sri City cab hub', href: '/sri-city' },
  { label: 'Sri City to Chennai taxi', href: '/sricity-to-chennai-taxi' },
  { label: 'Chennai to Sri City taxi', href: '/chennai-to-sricity-taxi' },
  { label: 'Chennai Airport to Sri City', href: '/chennai-airport-to-sri-city' },
  { label: 'Sri City airport transfer', href: '/sri-city-airport-transfer' },
  { label: 'Employee transport', href: '/sri-city-employee-transport' },
  { label: 'Corporate cab', href: '/sri-city-corporate-cab' },
  { label: 'Executive cab', href: '/sri-city-executive-cab' },
  { label: 'Vendor transport', href: '/sri-city-vendor-transport' },
  { label: 'Factory visit taxi', href: '/sri-city-factory-visit-taxi' },
  { label: 'Tada taxi hub', href: '/chennai-to-tada-taxi' },
  { label: 'Sri City & Krea University guide', href: '/blog/chennai-to-sri-city-cab-guide-krea-university' },
  { label: 'Full tariff', href: '/tariff' },
  { label: 'Online cab booking', href: '/cab-booking-chennai' },
  { label: 'All routes', href: '/routes' },
];

export const SRI_CITY_AUTHORITY_ANSWERS = [
  { heading: 'Local taxi service in Sri City', answer: `Hourly local cabs inside Sri City, Tada and Sullurupeta for plant visits, gate-to-gate moves, Krea University events and temple trips: ${SRI_CITY_LOCAL_PACKAGES.map((p) => `${p.label} sedan ${p.sedan} / SUV ${p.suv}`).join('; ')}.` },
  { heading: 'Sri City to Chennai fixed fares by drop point', answer: SRI_CITY_FIXED_DROPS.map((d) => `${d.place}: sedan ${d.fares.sedan}, SUV ${d.fares.suv}, Innova Crysta ${d.fares.crysta}, Tempo Traveller ${d.fares.tempo}`).join('. ') + '. All-inclusive of toll, permit, GST, parking and driver bata; same fares in both directions.' },
  { heading: 'Chennai city sedan drops — 90 km radius', answer: `${SRI_CITY_CHENNAI_DROP_ANSWER} Drop locations include ${SRI_CITY_QUOTE_DROPS.join(', ')}.` },
  { heading: 'Local Sri City office', answer: `${SRI_CITY_BRANCH.name}, ${SRI_CITY_BRANCH.address}. Call or WhatsApp ${SRI_CITY_BRANCH.phone}.` },
];
