import { BANGALORE_DIRECT_ANSWER, BANGALORE_ROUTE_1, BANGALORE_ROUTE_2_CAVEAT, BANGALORE_TIME_CAVEAT } from './bangaloreFacts';
import type { RouteHubContent } from './routeHubContent';

const hub: RouteHubContent = {
  path: '/chennai-to-bangalore-taxi', name: 'Bengaluru', aliases: ['Bangalore'],
  heading: 'Bangalore (Bengaluru) taxi connections: stations, campuses and business travel',
  intro: `${BANGALORE_DIRECT_ANSWER} Bangalore and Bengaluru identify the same city; you do not need a different booking for either spelling. Share your actual destination address rather than only “Bangalore city”, especially for a flight, hospital appointment or industrial gate.`,
  sections: [
    {
      heading: 'Chennai to Bengaluru and the return journey',
      answer: `The standard corridor is ${BANGALORE_ROUTE_1}. A Chennai departure and a Bengaluru pickup are separate directions: confirm the date, exact address and vehicle for each leg. An onward visit to Hosur, Krishnagiri or Mysuru is not automatically included in a Chennai–Bengaluru drop. ${BANGALORE_TIME_CAVEAT}`,
      points: [
        'Vellore, Ambur and Vaniyambadi are corridor towns; request meal or family breaks when confirming the journey.',
        'Bargur and Hosur connect industrial visits with the Bengaluru arrival. Additional site visits need a written itinerary.',
        `Tamil Nadu–Karnataka travel uses the standard published route. ${BANGALORE_ROUTE_2_CAVEAT}`,
      ],
    },
    {
      heading: 'Railway junctions, airport and major bus terminals',
      answer: 'KSR Bengaluru City Junction, Yesvantpur Junction and Sir M. Visvesvaraya Terminal at Baiyappanahalli are different stations. Copy the station name from your ticket and share the train number. Kempegowda International Airport (BLR) is a distinct airport destination, not a city-centre stop; confirm the terminal, flight and actual road journey before assuming the city fare or time applies.',
      points: [
        'KSR Bengaluru City and the Majestic / Kempegowda Bus Station area: confirm a convenient pickup meeting point, not a generic station entrance.',
        'Yesvantpur, Bengaluru Cantonment and SMVT: allow time for the final city approach and station access.',
        'Shantinagar and Mysore Road Satellite bus terminals: match the terminal with the bus operator’s ticket. BLR transfers need a separate destination-specific confirmation.',
      ],
    },
    {
      heading: 'IT corridors, factories and vendor visits',
      answer: 'A Whitefield hotel arrival, an Electronic City office visit and a meeting around Manyata Tech Park require different final approaches. Give the office building or factory gate, appointment time and contact person so the itinerary follows the correct business cluster. Travelling to a named company does not imply an employment shuttle contract or a partnership with that organisation.',
      points: [
        'Whitefield, Outer Ring Road, Manyata and Bagmane business areas: plan traffic buffers and distinguish a hotel drop from a multi-office trip.',
        'Peenya, Bommasandra and Bidadi industrial visits: obtain visitor permission and the precise gate from the host before departure.',
        'Hosur suppliers and Bengaluru buyers can be included in a quoted multi-stop itinerary. Port-related visits to Chennai, Ennore or Kattupalli are separate onward journeys, not nearby Bengaluru destinations.',
      ],
    },
    {
      heading: 'Universities, hospitals and family arrivals',
      answer: 'Students arriving for admission, parents visiting a campus and patients attending appointments often need more than a city name. IISc, IIM Bangalore and Christ University have specific campus entrances; confirm the campus, hostel and visiting rules with the institution. For hospital travel, tell us about luggage, a foldable wheelchair and a companion when requesting the vehicle. This is ordinary passenger transport, not an ambulance or medical assistance service.',
      points: [
        'Narayana Health City on the Bommasandra side and Manipal hospital locations: specify the branch and appointment time rather than only the hospital brand.',
        'An elderly parent or a mother with an infant may prefer planned rest breaks. Child seats and accessibility requests require availability confirmation.',
        'For international visitors landing in Chennai, book the airport pickup and Bengaluru onward trip together with the flight details; follow current airport pickup instructions.',
      ],
    },
    {
      heading: 'Markets, temples, parks and weekend extensions',
      answer: 'Bengaluru can be the base for a family visit rather than simply the end of the highway journey. Cubbon Park, Bengaluru Palace, Tipu Sultan’s Summer Palace and Bannerghatta Biological Park suit different interests and operating hours. ISKCON and the Bull Temple in Basavanagudi are separate religious visits. Use official visitor information and avoid scheduling a temple stop against an unverified darshan slot.',
      points: [
        'Commercial Street, KR Market, MG Road and shopping centres: agree a practical meeting point and allow for bags after shopping.',
        'Nandi Hills, Mysuru and Muthyalamaduvu are optional excursions outside a simple city drop. Waterfall access and road conditions must be checked before travel.',
        'A Chennai → Bengaluru → Chennai round trip should list local sightseeing, overnight stays and the return date; do not treat the one-way fixed fare as a sightseeing package.',
      ],
    },
  ],
  faqs: [
    { question: 'Does Bangalore taxi booking also cover searches for Bengaluru?', answer: 'Yes. Bangalore and Bengaluru are names for the same city. Use the existing route page and share the exact pickup and drop; the spelling does not change the published corridor facts.' },
    { question: 'Can I book Bengaluru to Chennai without a separate reverse page?', answer: 'Yes. The return booking link prefills Bengaluru as the pickup and Chennai as the drop. Confirm the pickup time and address; a return date is not implied by an outbound booking.' },
    { question: 'Are BLR airport and multi-stop business trips the same as a city drop?', answer: 'Do not assume that. Send the airport terminal or full list of stops for confirmation of route, timing and any itinerary-specific charges before booking.' },
  ],
  links: [
    { label: 'Bengaluru to Chennai booking', href: '/?pickup=Bengaluru&drop=Chennai&serviceType=outstation-oneway#booking' },
    { label: 'Bangalore fare guide', href: '/fare-from-chennai-to-bangalore' },
    { label: 'Vellore corridor', href: '/chennai-to-vellore-taxi' },
    { label: 'Krishnagiri corridor', href: '/chennai-to-krishnagiri-taxi' },
    { label: 'Local and round-trip tariff', href: '/tariff' },
    { label: 'Chennai airport transfers', href: '/airport-transfers' },
    { label: 'All route connections', href: '/routes' },
    { label: 'Booking and company contacts', href: '/cab-booking-chennai' },
  ],
  sources: [
    { label: 'Bengaluru district tourist places', href: 'https://bengaluruurban.nic.in/en/tourism/tourist-places/' },
    { label: 'Bengaluru district religious places', href: 'https://bengaluruurban.nic.in/en/tourism/religious-places/' },
    { label: 'KSRTC official bus booking', href: 'https://www.ksrtc.in/' },
  ],
};
export default hub;