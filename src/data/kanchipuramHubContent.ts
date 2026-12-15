import { allRoutes } from './allRoutes';
import type { RouteHubContent } from './routeHubContent';

const route = allRoutes.find(r => r.id === 'chennai-kanchipuram')!;
const range = (f: { min: number; max: number }) => `₹${f.min.toLocaleString('en-IN')}–${f.max.toLocaleString('en-IN')}`;
const hub: RouteHubContent = {
  path: '/chennai-to-kanchipuram-taxi', name: 'Kanchipuram', aliases: ['Kancheepuram', 'Kanchi'],
  heading: 'Kanchipuram taxi hub: temple circuits, silk markets and industrial connections',
  intro: `Chennai to Kanchipuram is ${route.distanceDisplay}, about ${route.duration} on the published route. The existing fare ranges are Sedan ${range(route.sedanFare)}, SUV ${range(route.suvFare)} and Tempo Traveller ${range(route.maxiCabFare)}. Kancheepuram and Kanchi are alternative names used for this destination. Confirm the exact fare and itinerary before booking; a temple circuit or factory detour is not the same service as a single drop.`,
  sections: [
    {
      heading: 'Temple darshan without an unrealistic timetable',
      answer: 'Kamakshi Amman, Ekambaranathar, Varadharaja Perumal and Kailasanathar are distinct temple stops. Plan around the official opening sessions, midday closures, festivals and your family’s walking comfort. A cab booking does not include a temple ticket, a priority queue or a guaranteed darshan appointment. Use the linked district temple directory and official visitor information to confirm the day’s arrangements before leaving Chennai.',
      points: [
        'Choose the temples in order with realistic walking and meal breaks. Elderly visitors may prefer fewer stops rather than an exhausting all-temple checklist.',
        'Kailasanathar: the district tourism page lists 6:30 am–12:30 pm and 4:00–7:30 pm visitor hours. Confirm current access before travel, particularly on festival days.',
        'For Kamakshi, Ekambaranathar and Varadharaja Perumal, verify that day’s darshan sessions with the temple. Published hours are not a promise of uninterrupted entry.',
      ],
    },
    {
      heading: 'Chennai approaches, stations and bus connections',
      answer: 'Kanchipuram is connected with Chennai through the western road corridor, with NH-48 and local approaches serving different parts of the itinerary. Kanchipuram Railway Station and the town bus stand can be the start or finish of a local journey. Walajabad, Arakkonam and Chengalpattu are separate onward connections; share the station or town name and ticket details rather than assuming they are included in a Chennai drop.',
      points: [
        'Chennai Central, Egmore, Tambaram, CMBT Koyambedu, Madhavaram and Kilambakkam pickups: confirm the actual terminal and arrival time.',
        'Chennai Airport (MAA) arrival: provide the flight and terminal when requesting the Kanchipuram transfer. Airport access and road timing need a journey-specific quote.',
        'Kanchipuram → Chennai return: request the precise temple, hotel or home pickup and your Chennai destination. A same-day return needs a round-trip itinerary, not an assumed free return leg.',
      ],
    },
    {
      heading: 'Silk shopping, markets and wedding families',
      answer: 'For silk shopping, a town-centre drop and a day visiting several sellers have different requirements. Gandhi Road and the weaving and retail areas around Kanchipuram attract families preparing for weddings and visitors looking for local craft. Send the shop addresses or cooperative names in advance. Allow room for shopping bags and avoid tying a fixed return time to an unpredictable fitting or purchase session.',
      points: [
        'Combine a short temple visit and silk shopping only after agreeing the stop sequence, time allowance and final Chennai drop.',
        'Families travelling with children, older parents or an expectant mother should state comfort needs and rest-break preferences before the vehicle is assigned.',
        'We do not promise a particular retailer’s stock, certification, discount or opening hours. Check these directly with the seller; no mall or market endorsement is implied.',
      ],
    },
    {
      heading: 'Factory gates and western Chennai industrial clusters',
      answer: 'Kanchipuram can connect business visitors with Sriperumbudur, Irungattukottai and Oragadam industrial areas, but these are separate industrial locations, not interchangeable addresses. SIPCOT’s official park directory helps identify the correct estate. An auditor, vendor or visiting engineer should obtain the host’s gate number, meeting time and entry permission before confirming a cab with multiple factory stops.',
      points: [
        'Sriperumbudur and Sunguvarchatram-side appointments: share each gate and whether the cab should wait or only drop.',
        'Oragadam and Walajabad connections: confirm the actual road sequence; extra stops and return travel require confirmation rather than an invented fixed rate.',
        'Chennai Port, Kamarajar Port at Ennore and Kattupalli visits are onward passenger journeys from this corridor. We do not offer freight haulage or port-entry authorisation through a taxi booking.',
      ],
    },
    {
      heading: 'Education, hospital visits and nearby-town extensions',
      answer: 'Campus visits to SCSVMV at Enathur, school functions and hospital appointments need the exact entrance and visiting time. A family escorting a student or patient can choose a simple drop or a quoted waiting itinerary. Chengalpattu, Tiruttani, Mahabalipuram and Vellore are possible extensions, not places automatically included within the Kanchipuram fare range. No interstate permit is introduced for an ordinary Tamil Nadu-only itinerary.',
      points: [
        'For healthcare travel, share the hospital branch, companion count and luggage or mobility requirements. Passenger cabs do not provide emergency medical care.',
        'Mahabalipuram heritage visits and Tiruttani pilgrim travel need separate stop planning and current visitor information.',
        'Ask about return travel, overnight stays and additional kilometres before booking. A Chennai–Kanchipuram distance should not be reused as the total distance of a longer multi-town circuit.',
      ],
    },
  ],
  faqs: [
    { question: 'Are Kanchipuram and Kancheepuram different taxi destinations?', answer: 'No. These names refer to the same destination in this route guide. Use one booking page, and provide the exact temple, shop, campus or factory address.' },
    { question: 'Is every temple and silk-shop stop included in the drop fare?', answer: 'No. The published route has a fare range. Confirm the stops, duration and return plan for a written quote instead of assuming an unlimited sightseeing package.' },
    { question: 'Can I return from Kanchipuram to Chennai Airport?', answer: 'Request a Kanchipuram pickup and specify Chennai Airport as the drop, together with the flight time. Confirm the full journey quote and allow for road and terminal access before booking.' },
  ],
  links: [
    { label: 'Kanchipuram to Chennai booking', href: '/?pickup=Kanchipuram&drop=Chennai&serviceType=outstation-oneway#booking' },
    { label: 'Kanchipuram district guide', href: '/tamil-nadu/kanchipuram' },
    { label: 'Sriperumbudur industrial route', href: '/chennai-to-sriperumbudur-taxi' },
    { label: 'Mahabalipuram heritage route', href: '/chennai-to-mahabalipuram-taxi' },
    { label: 'Vellore connection', href: '/chennai-to-vellore-taxi' },
    { label: 'Tariff and local packages', href: '/tariff' },
    { label: 'All Chennai routes', href: '/routes' },
    { label: 'Online cab booking', href: '/cab-booking-chennai' },
  ],
  sources: [
    { label: 'Kanchipuram district places and visitor hours', href: 'https://kancheepuram.nic.in/tourism/places-of-interest/' },
    { label: 'Official district temple directory', href: 'https://kancheepuram.nic.in/public-utility-category/temples/' },
    { label: 'SIPCOT industrial park directory', href: 'https://sipcotweb.tn.gov.in/industrial-parks' },
  ],
};
export default hub;