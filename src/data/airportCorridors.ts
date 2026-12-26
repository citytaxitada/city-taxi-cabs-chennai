import { EKAM_PRICE_ANSWER, EKAM_ARRIVAL_NOTE } from "./ekamFacts";
/**
 * Chennai Airport (MAA) corridor web for /airport-transfers.
 *
 * MAA is the centre; each corridor is one "string" that runs both ways
 * (airport → place and place → airport). Fares are never typed here: fixed
 * fares come from PUBLISHED_PINS, the city ladder from AIRPORT_SLABS and day
 * packages from LOCAL_PACKAGES. Named hotels, campuses, hospitals and malls
 * are destination examples only — no distance, time or rating is published
 * for them, and none is a partner.
 *
 * Read by AirportCorridorExplorer.tsx and by the prerenderer through
 * renderAirportCorridorsHtml(), so raw HTML and the loaded page match.
 */
import { PUBLISHED_PINS, PUBLISHED_DISTANCES } from './canonicalFacts';
import { AIRPORT_SLABS, LOCAL_PACKAGES } from '@/lib/pricing';
import { SRI_CITY_AIRPORT_FACTS } from './sriCityAirportFacts';
import { MAA_TERMINAL_SUMMARY, MAA_AVAILABILITY, MAA_WAITING_SUMMARY, MAA_PICKUP_ACCESS_CHARGE, MAA_PINNED_PARKING_INCLUDED, MAA_DROP_ACCESS_CHARGE, MAA_VEHICLE_FIT_RULE } from './airportFacts';
import { businessFacts } from './businessFacts';

const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;
const AIRPORT = 'Chennai Airport';
const VEHICLE_LABEL: Record<string, string> = { sedan: 'Sedan', suv: 'SUV', crysta: 'Innova Crysta', tempo: 'Tempo Traveller' };

/** "Sedan ₹3,000 · SUV ₹4,500 …" for an owner-pinned airport corridor. */
export const airportPinText = (routeId: string) => {
  const pin = (PUBLISHED_PINS as Record<string, Record<string, { fare: number }>>)[routeId];
  if (!pin) throw new Error(`Missing canonical pin for ${routeId}`);
  return Object.entries(pin).map(([v, p]) => `${VEHICLE_LABEL[v] ?? v} ${inr(p.fare)}`).join(' · ');
};
const pinKm = (routeId: string) => `${(PUBLISHED_DISTANCES as Record<string, number>)[routeId]} km`;

const slab = (v: 'sedan' | 'suv', i: number) => AIRPORT_SLABS[v][i];
/** City airport transfers follow the distance ladder, never a per-place figure. */
export const AIRPORT_CITY_FARE_RULE =
  `City airport transfers use the distance-band fare for the road distance of your trip: sedan ${inr(slab('sedan', 0).price)} up to ${slab('sedan', 0).maxKm} km and ${inr(slab('sedan', 1).price)} up to ${slab('sedan', 1).maxKm} km; SUV ${inr(slab('suv', 1).price)} up to ${slab('suv', 1).maxKm} km and ${inr(slab('suv', 2).price)} up to ${slab('suv', 2).maxKm} km. The band for your exact address is shown before you confirm.`;

export const AIRPORT_DAY_PACKAGE_RULE =
  `Need the car after landing? Local packages start at ${inr(LOCAL_PACKAGES['4hr-40km'].sedan)} for 4 hours / 40 km and ${inr(LOCAL_PACKAGES['8hr-80km'].sedan)} for 8 hours / 80 km in a sedan (SUV ${inr(LOCAL_PACKAGES['4hr-40km'].suv)} and ${inr(LOCAL_PACKAGES['8hr-80km'].suv)}). A day package is a separate booking from a one-way airport transfer.`;

const q = (p: Record<string, string>) => new URLSearchParams(p).toString();
const book = (pickup: string, drop: string, serviceType: string) => `/?${q({ pickup, drop, serviceType })}#booking`;
const dayCab = (pickup: string) => `/?${q({ pickup, serviceType: 'local-cab' })}#booking`;

export interface CorridorLink { label: string; href: string }
export interface AirportCorridor {
  id: string;
  /** Short tab label. */
  tab: string;
  heading: string;
  /** Direct answer for the corridor. */
  answer: string;
  /** Canonical fare / distance lines. */
  fares: string[];
  /** Search intents: who travels this string and what to tell us. */
  intents: { label: string; text: string }[];
  /** Hotels on this string; stayUrl stays empty until an approved affiliate link exists. */
  hotels: { name: string; area: string; stayUrl?: string }[];
  arrival: CorridorLink;
  departure: CorridorLink;
  dayCab?: CorridorLink;
  links: CorridorLink[];
}

const city = (place: string, serviceType = 'airport-transfer') => ({
  arrival: { label: `Airport → ${place}`, href: book(AIRPORT, `${place}, Chennai`, serviceType) },
  departure: { label: `${place} → Airport`, href: book(`${place}, Chennai`, AIRPORT, serviceType) },
  dayCab: { label: 'Day cab from the airport', href: dayCab(AIRPORT) },
});
const outstation = (place: string, serviceType = 'outstation-oneway') => ({
  arrival: { label: `Airport → ${place}`, href: book(AIRPORT, place, serviceType) },
  departure: { label: `${place} → Airport`, href: book(place, AIRPORT, serviceType) },
});

export const AIRPORT_CORRIDORS: AirportCorridor[] = [
  {
    id: 'guindy', tab: 'Guindy & Velachery',
    heading: 'MAA ↔ Guindy, Kathipara, Nandambakkam and Velachery',
    answer: 'This is the shortest business string from the airport: GST Road to Kathipara junction, then Guindy, Ekkatuthangal, Nandambakkam or Velachery. It suits a same-day meeting, a trade-fair visit or a hotel check-in close to the terminals.',
    fares: [AIRPORT_CITY_FARE_RULE],
    intents: [
      { label: 'Business hubs', text: 'Olympia Tech Park, Guindy Industrial Estate, DLF Cybercity at Manapakkam and Chennai Trade Centre at Nandambakkam. Give the gate, tower or hall number, because the estates have several entrances.' },
      { label: 'Colleges and research', text: 'Anna University (College of Engineering, Guindy) and IIT Madras. For admissions, convocations and hostel moves, state the entry gate and luggage count.' },
      { label: 'Hospitals', text: 'MIOT International at Manapakkam and hospitals around Guindy and Velachery. A cab is passenger transport, not an ambulance; mention wheelchairs or a patient attendant when you reserve.' },
      { label: 'Malls and shopping', text: 'Phoenix Marketcity and Palladium at Velachery. A shopping stop on the way to or from the airport is a separate stop, so request it before the fare is confirmed.' },
      { label: 'Next-day requirement', text: 'Landing late and meeting the next morning? Reserve the arrival transfer and the next-day pickup together so both drivers are assigned in advance.' },
    ],
    hotels: [
      { name: 'ITC Grand Chola', area: 'Guindy' }, { name: 'Park Hyatt Chennai', area: 'Guindy' }, { name: 'Hablis Hotel Chennai', area: 'Guindy' },
    ],
    ...city('Guindy'),
    links: [
      { label: 'Guindy cab service', href: '/chennai/guindy' }, { label: 'Velachery cab service', href: '/chennai/velachery' },
      { label: 'Corporate cabs in Chennai', href: '/corporate-cab-chennai' }, { label: 'Chennai Airport drop taxi', href: '/chennai-airport-drop-taxi' },
    ],
  },
  {
    id: 'central', tab: 'Mount Road & Central',
    heading: 'MAA ↔ Anna Salai (Mount Road), T. Nagar, Nungambakkam, Egmore and Chennai Central',
    answer: 'The city-centre string follows GST Road and Anna Salai to Teynampet, T. Nagar, Nungambakkam, Egmore and Dr. MGR Chennai Central. It carries hotel guests, consulate and office visitors, shoppers and passengers changing between a flight and a train.',
    fares: [AIRPORT_CITY_FARE_RULE],
    intents: [
      { label: 'Rail and bus junctions', text: 'Dr. MGR Chennai Central (MAS) and Chennai Egmore (MS) stations. Share the train number and departure time; a flight-to-train change needs a pickup time agreed with you, not an assumed one.' },
      { label: 'Business meetings', text: 'Offices along Anna Salai, Nungambakkam and Teynampet, and consulate appointments in the city centre. Tell us whether the cab should drop only or wait for the return.' },
      { label: 'Hospitals', text: 'Apollo Hospitals on Greams Road and Rajiv Gandhi Government General Hospital near Chennai Central. Share the block or entrance for an elderly passenger or a patient with an attendant.' },
      { label: 'Malls and markets', text: 'Express Avenue at Royapettah, Spencer Plaza on Anna Salai and the T. Nagar silk and jewellery streets around Pondy Bazaar and Usman Road.' },
      { label: 'Family airport transfers', text: 'For families receiving relatives from abroad, state adults, children and suitcase count so a sedan, SUV or Tempo Traveller is matched to the group.' },
    ],
    hotels: [
      { name: 'Taj Coromandel', area: 'Nungambakkam' }, { name: 'Hyatt Regency Chennai', area: 'Teynampet' }, { name: 'The Leela Palace Chennai', area: 'MRC Nagar' },
      { name: 'Radisson Blu Hotel Chennai City Centre', area: 'Egmore' }, { name: 'Grand Chennai by GRT Hotels', area: 'T. Nagar' },
    ],
    ...city('T. Nagar'),
    links: [
      { label: 'T. Nagar cab service', href: '/chennai/t-nagar' }, { label: 'Egmore cab service', href: '/chennai/egmore' },
      { label: 'Nungambakkam cab service', href: '/chennai/nungambakkam' }, { label: 'Mylapore cab service', href: '/chennai/mylapore' },
      { label: 'Hotel comparison', href: '/hotel-comparison' },
    ],
  },
  {
    id: 'omr', tab: 'OMR & ECR',
    heading: 'MAA ↔ OMR IT corridor (Taramani, Perungudi, Sholinganallur, Siruseri) and ECR',
    answer: 'The IT string runs from the airport towards Taramani and then down Old Mahabalipuram Road (Rajiv Gandhi Salai) through Perungudi, Thoraipakkam, Sholinganallur, Navalur and Siruseri, with East Coast Road parallel on the coast. OMR is a long stretch, so the fare depends on the tech park or apartment you name.',
    fares: [AIRPORT_CITY_FARE_RULE],
    intents: [
      { label: 'IT corridor', text: 'TIDEL Park and Ramanujan IT City at Taramani, ELCOT SEZ at Sholinganallur and SIPCOT IT Park at Siruseri. Give the company, block and security-gate name for client visits and shift-end airport drops.' },
      { label: 'Colleges', text: 'Sathyabama Institute at Sholinganallur, SSN College of Engineering at Kalavakkam and VIT Chennai near Kelambakkam. Admission-season travel with parents and luggage usually needs an SUV.' },
      { label: 'Hospitals', text: 'Chettinad Health City at Kelambakkam and hospitals along OMR. State the campus and visiting time.' },
      { label: 'Beach stays and family trips', text: 'East Coast Road resorts and Mahabalipuram are a separate, longer leg than an OMR office drop. Ask for the resort by name; Mahabalipuram has its own route page.' },
      { label: 'Reverse route', text: 'OMR to the airport crosses busy junctions at office hours. Choose a pickup time that leaves enough time for check-in, and share the flight number.' },
    ],
    hotels: [
      { name: 'Holiday Inn Chennai OMR IT Expressway', area: 'OMR' }, { name: 'Holiday Inn Express Chennai OMR Thoraipakkam', area: 'Thoraipakkam' },
    ],
    ...city('Sholinganallur, OMR'),
    links: [
      { label: 'OMR cab service', href: '/chennai/omr' }, { label: 'Sholinganallur cab service', href: '/chennai/sholinganallur' },
      { label: 'Perungudi cab service', href: '/chennai/perungudi' }, { label: 'ECR cab service', href: '/chennai/ecr' },
      { label: 'Chennai to Mahabalipuram taxi', href: '/chennai-to-mahabalipuram-taxi' },
    ],
  },
  {
    id: 'gst-south', tab: 'Tambaram & GST Road',
    heading: 'MAA ↔ Chromepet, Tambaram, Kilambakkam, Maraimalai Nagar and Chengalpattu',
    answer: 'The southern string stays on GST Road from the airport through Pallavaram, Chromepet and Tambaram to Vandalur, the Kilambakkam bus terminus, Maraimalai Nagar, Mahindra World City and Chengalpattu. It is the string for residents of the southern suburbs and for passengers joining a south-bound bus or train.',
    fares: [AIRPORT_CITY_FARE_RULE],
    intents: [
      { label: 'Bus and rail', text: 'Kalaignar Centenary Bus Terminus at Kilambakkam for south-bound buses, and Tambaram and Chengalpattu railway stations. Share the bus or train departure time.' },
      { label: 'Industrial and export zones', text: 'MEPZ special economic zone at Tambaram, the Maraimalai Nagar industrial area and Mahindra World City. Give the unit name and gate.' },
      { label: 'Colleges', text: 'Madras Christian College at Tambaram and SRM Institute of Science and Technology at Kattankulathur.' },
      { label: 'Family and local use', text: 'Vandalur zoo visits and family functions in Tambaram or Chromepet are better booked as a local package than as two one-way transfers.' },
    ],
    hotels: [],
    ...city('Tambaram'),
    links: [
      { label: 'Tambaram cab service', href: '/chennai/tambaram' }, { label: 'Chromepet cab service', href: '/chennai/chromepet' },
      { label: 'Chennai to Trichy taxi', href: '/chennai-to-trichy-taxi' }, { label: 'Chennai to Madurai taxi', href: '/chennai-to-madurai-taxi' },
    ],
  },
  {
    id: 'west', tab: 'Porur, CMBT & Anna Nagar',
    heading: 'MAA ↔ Porur, Vadapalani, Koyambedu CMBT, Anna Nagar and Poonamallee',
    answer: 'The western string leaves GST Road at Kathipara for the Inner Ring Road to Vadapalani, Koyambedu and Anna Nagar, or the Mount–Poonamallee Road to Porur and Poonamallee. It links the airport with the Koyambedu bus terminus and the western residential belt.',
    fares: [AIRPORT_CITY_FARE_RULE],
    intents: [
      { label: 'Bus terminal', text: 'Chennai Mofussil Bus Terminus (CMBT) at Koyambedu. Tell us the platform side or the private-bus office you are heading to.' },
      { label: 'Hospitals', text: 'Sri Ramachandra Hospital at Porur and hospitals at Vadapalani and Anna Nagar.' },
      { label: 'Malls', text: 'The mall at Vadapalani and VR Chennai at Anna Nagar for a stop between a flight and home.' },
      { label: 'Schools and families', text: 'School reopening and holiday travel from Anna Nagar, Mogappair and KK Nagar: give the number of children and bags so the right car is sent.' },
    ],
    hotels: [],
    ...city('Anna Nagar'),
    links: [
      { label: 'Porur cab service', href: '/chennai/porur' }, { label: 'Vadapalani cab service', href: '/chennai/vadapalani' },
      { label: 'Anna Nagar cab service', href: '/chennai/anna-nagar' }, { label: 'Mogappair cab service', href: '/chennai/mogappair' },
    ],
  },
  {
    id: 'sriperumbudur', tab: 'Sriperumbudur & Oragadam',
    heading: 'MAA ↔ Sriperumbudur, Irungattukottai, Oragadam and Kanchipuram',
    answer: 'The western industrial string connects the airport with the Sriperumbudur, Irungattukottai and Oragadam manufacturing belt on the Chennai–Bengaluru highway, and continues to Kanchipuram. These are separate estates several kilometres apart, so the fare is quoted for the exact factory gate, not for "Sriperumbudur" in general.',
    fares: [`${AIRPORT_CITY_FARE_RULE} Trips beyond the airport ladder are quoted for the actual road distance before booking.`],
    intents: [
      { label: 'Industrial corridors', text: 'SIPCOT estates at Sriperumbudur, Irungattukottai and Oragadam, used by automobile and electronics plants. Auditors, vendors and visiting engineers should send the host company, gate number and meeting time.' },
      { label: 'Colleges', text: 'Sri Venkateswara College of Engineering at Pennalur and Saveetha campuses at Thandalam.' },
      { label: 'Pilgrim and heritage stops', text: 'Rajiv Gandhi Memorial and the Ramanujar temple at Sriperumbudur, and the Kanchipuram temple circuit. Temple hours change on festival days; check the official temple or district page before travel.' },
      { label: 'Next-day requirement', text: 'Plant visits often run two or three days. Ask for the same vehicle category each morning and one consolidated invoice for the visit.' },
    ],
    hotels: [],
    ...outstation('Sriperumbudur', 'airport-transfer'),
    dayCab: { label: 'Day cab from the airport', href: dayCab(AIRPORT) },
    links: [
      { label: 'Chennai to Sriperumbudur taxi', href: '/chennai-to-sriperumbudur-taxi' }, { label: 'Chennai to Kanchipuram taxi', href: '/chennai-to-kanchipuram-taxi' },
      { label: 'Chennai to Vellore taxi', href: '/chennai-to-vellore-taxi' }, { label: 'Chennai to Bengaluru taxi', href: '/chennai-to-bangalore-taxi' },
    ],
  },
  {
    id: 'north', tab: 'Sri City & North',
    heading: 'MAA ↔ Ponneri, Gummidipoondi, Tada, Sri City and Sullurupeta',
    answer: `The northern string leaves the airport for the Outer Ring Road and NH16 towards Ponneri, Gummidipoondi, the Tamil Nadu–Andhra Pradesh border at Tada, Sri City and Sullurupeta. Chennai Airport to Sri City is ${SRI_CITY_AIRPORT_FACTS.distanceKm} km, ${SRI_CITY_AIRPORT_FACTS.durationText} via the ${SRI_CITY_AIRPORT_FACTS.routeText}. ${SRI_CITY_AIRPORT_FACTS.trafficText}`,
    fares: [
      EKAM_PRICE_ANSWER,
      `Chennai Airport ↔ Sri City (${pinKm('CHENNAI_AIRPORT_SRI_CITY')}): ${airportPinText('CHENNAI_AIRPORT_SRI_CITY')}. Fare inclusive of all charges.`,
      `Gummidipoondi → Chennai Airport (${pinKm('GUMMIDIPOONDI_AIRPORT')}): ${airportPinText('GUMMIDIPOONDI_AIRPORT')}.`,
      `Sullurupeta → Chennai Airport (${pinKm('SULLURUPETA_AIRPORT')}): ${airportPinText('SULLURUPETA_AIRPORT')}. Fare inclusive of all charges.`,
    ],
    intents: [
      { label: 'Ekam and Oneness arrivals', text: EKAM_ARRIVAL_NOTE },
      { label: 'Industrial hubs', text: 'Sri City business city, the Tada industrial cluster and SIPCOT Gummidipoondi. Overseas delegations should send the company name, zone and gate, and whether the car waits at the plant.' },
      { label: 'Ports', text: 'Kamarajar Port at Ennore and Kattupalli port for crew and officer transfers. A taxi booking does not include port-entry passes.' },
      { label: 'Interstate travel', text: 'Tada, Sri City and Sullurupeta are in Andhra Pradesh. The fixed fares listed here already include all charges; other Andhra Pradesh drops are quoted with permit and toll stated.' },
      { label: 'Office', text: `City Cabs has a branch at Tada for this corridor. Call ${businessFacts.phone} for a pickup on either side of the border.` },
    ],
    hotels: [],
    ...outstation('Sri City'),
    links: [
      { label: 'Chennai Airport to Sri City', href: '/chennai-airport-to-sri-city' }, { label: 'Sri City airport transfer', href: '/sri-city-airport-transfer' },
      { label: 'Ekam / Oneness campus transfer hub', href: '/chennai-to-tada-taxi' },
      { label: 'Sri City cab hub', href: '/sri-city' }, { label: 'Tada to Chennai taxi', href: '/tada-to-chennai-taxi' },
      { label: 'Gummidipoondi taxi service', href: '/gummidipoondi' }, { label: 'Sullurupeta taxi service', href: '/sullurupeta' },
    ],
  },
  {
    id: 'outstation', tab: 'Tirupati, Pondicherry & beyond',
    heading: 'MAA ↔ Tirupati, Tirumala, Pondicherry and other outstation destinations',
    answer: 'You can leave the airport directly for another city without entering central Chennai. Tirupati, Tirumala and Pondicherry have fixed one-way fares from the airport; other cities are quoted from the city-route tariff for the actual distance.',
    fares: [
      `Chennai Airport → Tirupati (${pinKm('CHENNAI_AIRPORT_TIRUPATI')}, one way): ${airportPinText('CHENNAI_AIRPORT_TIRUPATI')}. Fare inclusive of all charges.`,
      `Chennai Airport → Tirumala (${pinKm('CHENNAI_AIRPORT_TIRUMALA')}, one way): ${airportPinText('CHENNAI_AIRPORT_TIRUMALA')}. Fare inclusive of all charges.`,
      `Chennai Airport → Pondicherry (${pinKm('CHENNAI_AIRPORT_PONDICHERRY')}, one way): ${airportPinText('CHENNAI_AIRPORT_PONDICHERRY')}. Fare inclusive of all charges.`,
    ],
    intents: [
      { label: 'Pilgrim travel', text: 'Tirupati and Tirumala are two different fares. Darshan tickets are issued only by Tirumala Tirupati Devasthanams; a cab booking does not include or guarantee darshan.' },
      { label: 'Hospital travel', text: 'Families flying in for treatment at Vellore can go straight from the airport. Share the hospital campus and the number of attendants and bags.' },
      { label: 'Return and round trips', text: 'A return to the airport is a new one-way booking or a round trip with driver allowance; it is never an assumed free return leg. Ask for both directions in one request.' },
      { label: 'Group travel', text: 'For 8 or more passengers with luggage, ask for a Tempo Traveller and give the suitcase count.' },
    ],
    hotels: [],
    ...outstation('Tirupati'),
    links: [
      { label: 'Chennai to Tirupati taxi', href: '/chennai-to-tirupati-taxi' }, { label: 'Chennai Airport to Pondicherry taxi', href: '/chennai-airport-to-pondicherry-taxi' },
      { label: 'Pondicherry to Chennai taxi', href: '/pondicherry-to-chennai-taxi' }, { label: 'Chennai to Vellore taxi', href: '/chennai-to-vellore-taxi' },
      { label: 'Chennai to Bengaluru taxi', href: '/chennai-to-bangalore-taxi' }, { label: 'Chennai to Thiruvannamalai taxi', href: '/chennai-to-thiruvannamalai-taxi' },
      { label: 'All routes from Chennai', href: '/routes' }, { label: 'Tariff', href: '/tariff' },
    ],
  },
];

export const AIRPORT_CORRIDOR_HEADING = 'Chennai Airport (MAA) connections: every corridor, both directions';
export const AIRPORT_CORRIDOR_INTRO =
  `Chennai International Airport (MAA) at Meenambakkam sits on GST Road, with Tirusulam suburban railway station and the Airport metro station beside it. ${MAA_TERMINAL_SUMMARY} From here City Cabs Chennai runs pre-booked transfers along eight corridors, and every corridor works in reverse for your departure. ${MAA_AVAILABILITY}`;

/** Facts that apply to every corridor, in one place. */
export const AIRPORT_CORRIDOR_COMMON = [
  MAA_WAITING_SUMMARY,
  MAA_PICKUP_ACCESS_CHARGE,
  MAA_PINNED_PARKING_INCLUDED,
  MAA_DROP_ACCESS_CHARGE,
  AIRPORT_DAY_PACKAGE_RULE,
  MAA_VEHICLE_FIT_RULE,
];

export const AIRPORT_CORRIDOR_SOURCES = [
  { label: 'Airports Authority of India — Chennai Airport', href: 'https://www.aai.aero/en/airports/chennai' },
  { label: 'Chennai Metro Rail', href: 'https://chennaimetrorail.org/' },
  { label: 'Tirumala Tirupati Devasthanams', href: 'https://www.tirumala.org/' },
];

export const AIRPORT_HOTEL_NOTE = 'Hotels named here are popular destinations, not partners of City Cabs.';

const site = businessFacts.website;
export const airportCorridorSchema = () => ({
  '@type': 'ItemList', '@id': `${site}/airport-transfers#corridors`, name: AIRPORT_CORRIDOR_HEADING,
  itemListElement: AIRPORT_CORRIDORS.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.heading, url: `${site}/airport-transfers?corridor=${c.id}#airport-corridors` })),
});

const esc = (s: string) => s.replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]!));
const a = (l: CorridorLink) => `<a href="${esc(site + l.href)}">${esc(l.label)}</a>`;

/** Same passages and links as AirportCorridorExplorer; no browser dependencies. */
export function renderAirportCorridorsHtml(): string {
  return `<section id="airport-corridors"><h2>${esc(AIRPORT_CORRIDOR_HEADING)}</h2><p>${esc(AIRPORT_CORRIDOR_INTRO)}</p>${AIRPORT_CORRIDORS.map(c =>
    `<section><h3>${esc(c.heading)}</h3><p>${esc(c.answer)}</p><ul>${c.fares.map(f => `<li>${esc(f)}</li>`).join('')}${c.intents.map(i => `<li><strong>${esc(i.label)}:</strong> ${esc(i.text)}</li>`).join('')}${c.hotels.length ? `<li><strong>Hotels:</strong> ${esc(c.hotels.map(h => `${h.name} (${h.area})`).join(', '))}. ${esc(AIRPORT_HOTEL_NOTE)}</li>` : ''}</ul><p>${[c.arrival, c.departure, ...(c.dayCab ? [c.dayCab] : []), ...c.links].map(a).join(' · ')}</p></section>`).join('')
  }<h3>Applies to every corridor</h3><ul>${AIRPORT_CORRIDOR_COMMON.map(t => `<li>${esc(t)}</li>`).join('')}</ul><h3>Official information</h3><ul>${AIRPORT_CORRIDOR_SOURCES.map(s => `<li><a href="${esc(s.href)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a></li>`).join('')}</ul></section>`;
}
