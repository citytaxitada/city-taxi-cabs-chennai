import { PONDY_TEMPO_ROUNDTRIP } from "./pondyTempoFacts";
import { PONDY_BOOKING_PATHS } from './pondyAiStacks';
import type { RouteHubContent } from './routeHubContent';

/** Existing published package table, shared with the page rather than copied. */
export const PONDY_ROUND_TRIP_PRICING = [
  { days: '1 Day Round Trip', fare: '₹5,680', suv: '₹8,000', note: 'Same-day return · ideal for day trip with sightseeing' },
  { days: '2 Days Round Trip', fare: '₹8,900', suv: '₹11,900', note: '1 night Pondicherry + Auroville + Paradise Beach' },
  { days: '3 Days Round Trip', fare: '₹12,400', suv: '₹17,300', note: 'Pondicherry + Pichavaram + Chidambaram' },
  { days: '4 Days Round Trip', fare: '₹16,200', suv: '₹22,600', note: 'Extended tour — Tranquebar, Karaikal, Velankanni' },
];

const hub: RouteHubContent = {
  path: '/chennai-to-pondicherry-round-trip-taxi', name: 'Puducherry', aliases: ['Pondicherry', 'Pondy'],
  heading: 'Pondicherry (Puducherry) round-trip hub: coastal stays and return connections',
  intro: `${PONDY_TEMPO_ROUNDTRIP} Pondicherry and Puducherry refer to the same destination. The existing round-trip packages are ${PONDY_ROUND_TRIP_PRICING.map(p => `${p.days}: Sedan ${p.fare}, SUV ${p.suv}`).join('; ')}. The 1-day package includes up to 300 km; sightseeing and detours count towards that allowance. Build the trip around your hotel, family pace and return time rather than treating every coastal attraction as an included stop.`,
  sections: [
    {
      heading: 'ECR coast road or the Tindivanam approach',
      answer: 'The published ECR route is 150 km each way for the Chennai–Pondicherry loop. Coastal travel passes the Mahabalipuram, Kalpakkam and Marakkanam side; the NH-32 / Tindivanam approach provides a different road option. Weather, diversions and city traffic affect the actual journey. Do not reuse the standard loop distance for a hotel detour, an airport pickup or a longer inland itinerary.',
      points: [
        'For a one-day return, agree the departure, lunch stop and Chennai return address before committing to a full sightseeing list.',
        'Auroville, beach transfers and local shopping add distance and time. The 1-day extra-kilometre rates remain Sedan ₹14/km, SUV ₹18/km and Innova Crysta ₹21/km; the existing 1-day Crysta package is ₹9,000.',
        'The Tamil Nadu–Puducherry boundary does not make a new fare on this page. Use the existing all-inclusive package terms and confirm changed itineraries; we do not invent a border-entry charge.',
      ],
    },
    {
      heading: 'Hotel arrivals, White Town and a relaxed family itinerary',
      answer: 'A White Town hotel, a beach-side resort and an Auroville-area stay lead to different local travel patterns. Confirm the property’s actual address, check-in time and parking access. Promenade walks, Bharathi Park, heritage streets and the Sri Aurobindo Ashram can suit a slower visit with parents or children. Some streets and visitor areas require walking; a cab cannot guarantee doorstep access at every attraction.',
      points: [
        'Keep hotel check-in and a meal break ahead of optional sightseeing, especially after an international arrival or a long Chennai approach.',
        'Matrimandir visits need the official Auroville visitor arrangements. A cab booking is not an inner-chamber reservation or priority entry.',
        'Share infant, senior-citizen and luggage needs in advance. Mobility assistance and accessible vehicle arrangements are subject to confirmation.',
      ],
    },
    {
      heading: 'Rail, airport and bus-terminal handoffs in both directions',
      answer: 'Puducherry Railway Station, Villupuram Junction and the Puducherry bus stand serve different connections. Use the station on your ticket and send the arrival details. Puducherry Airport (PNY) is not Chennai Airport (MAA); confirm current flights with the airline rather than assuming a direct service. A return transfer to Chennai Central, Egmore, Tambaram or an airport needs the exact departure terminal and reporting time.',
      points: [
        'Chennai pickups can be from a hotel, home, railway station or bus terminal such as CMBT, Madhavaram or Kilambakkam; confirm the correct meeting point.',
        'Puducherry → Chennai one-way travel has its own reverse page. A Chennai → Puducherry → Chennai booking should preserve the round-trip choice and agreed return date.',
        'International travellers connecting through MAA should share the flight, bags and hotel address. Follow current Chennai Airport pickup instructions and confirm the airport-specific itinerary.',
      ],
    },
    {
      heading: 'Campuses, hospitals and business visitors',
      answer: 'Pondicherry University at Kalapet, Pondicherry Engineering College and JIPMER visits require the campus or hospital entrance, not only the city name. Parents visiting students, families attending consultations and business travellers can request a waiting plan or a simple drop. Ordinary cabs do not provide medical supervision or emergency treatment. Visitor passes and appointment access remain the responsibility of the host institution.',
      points: [
        'Kalapet and Sedarapet industrial-area visits: share the unit, gate, host and appointment time for a multi-stop quote.',
        'Cuddalore SIPCOT and port-related appointments are separate onward connections. Puducherry Port and Cuddalore Port visits require host access arrangements; no freight service or port-entry permission is implied.',
        'Nehru Street, Mission Street, Goubert Market and shopping visits can be scheduled around hotel and campus appointments. Agree waiting and return arrangements before the journey.',
      ],
    },
    {
      heading: 'Temple circuits, backwaters and longer coastal extensions',
      answer: 'Manakula Vinayagar temple, Chunnambar backwaters and Auroville are different experiences. Paradise Beach access depends on the current boat operator’s arrangements and weather. Pichavaram, Chidambaram, Karaikal and Velankanni extend beyond the simple city loop and work better with a carefully quoted multi-day plan. None of these places is a guaranteed inclusion just because it appears in a destination guide.',
      points: [
        'Check official temple darshan hours and visitor rules on the travel date; do not assume continuous entry or a guaranteed pooja slot.',
        'Confirm boat operation and beach safety before planning Chunnambar or Pichavaram. Tickets and third-party activities are not taxi bookings.',
        'Hogenakkal and other inland waterfall trips are not nearby Pondicherry add-ons. Discuss a separate route rather than stretching a coastal day trip into an unrealistic circuit.',
      ],
    },
  ],
  faqs: [
    { question: 'Is Puducherry round-trip booking different from Pondicherry?', answer: 'No. Both names lead to the same destination and package page. Choose the number of days, exact hotel and Chennai return point, not a different fare based on spelling.' },
    { question: 'Can I add Pichavaram or Chidambaram to a one-day loop?', answer: 'Send the proposed itinerary before booking. Longer detours consume the kilometre allowance and travel time; a multi-day plan may be more appropriate. Do not assume unlimited stops.' },
    { question: 'How do I book only the Pondicherry to Chennai return?', answer: 'Use the dedicated reverse route for a one-way drop. If the vehicle remains with you during a Chennai-origin holiday, retain the round-trip booking and confirm the return date.' },
  ],
  links: [
    { label: 'Book the Chennai–Puducherry round trip', href: PONDY_BOOKING_PATHS.roundTrip },
    { label: 'Pondicherry to Chennai one-way return', href: '/pondicherry-to-chennai-taxi' },
    { label: 'Main Pondicherry taxi guide', href: '/chennai-to-pondicherry-taxi' },
    { label: 'Pondicherry tour packages', href: '/chennai-to-pondicherry-tour-package' },
    { label: 'Chennai Airport to Pondicherry', href: '/chennai-airport-to-pondicherry-taxi' },
    { label: 'Cuddalore onward connection', href: '/chennai-to-cuddalore-taxi' },
    { label: 'Chidambaram pilgrim route', href: '/chennai-to-chidambaram-taxi' },
    { label: 'Tariff and vehicle packages', href: '/tariff' },
  ],
  sources: [
    { label: 'Puducherry official transport connections', href: 'https://puducherry-dt.gov.in/tourism/how-to-reach/' },
    { label: 'Puducherry district tourist places', href: 'https://puducherry-dt.gov.in/tourism/tourist-places/' },
    { label: 'Official Auroville visitor information', href: 'https://auroville.org/' },
  ],
};
export default hub;