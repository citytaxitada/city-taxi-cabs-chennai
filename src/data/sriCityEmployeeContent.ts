import { companyNAP } from '@/config/seoConfig';
import { FLEET_CATEGORIES } from './vehicleCapacity';
import { businessFacts } from './businessFacts';

const tadaBranch = businessFacts.branches.find(branch => branch.locality === 'Tada')!;

/** Quote requests, never guaranteed automated prices or confirmed reservations. */
export const sriCityEmployeeQuoteUrl = (topic = 'Sri City employee transport') =>
  `https://wa.me/${companyNAP.telephone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hello City Cabs Chennai, please share an instant quote for ${topic}. Pickup: __. Destination: __. Travel date/time: __. Passengers and luggage: __. One-way / round trip / shift roster: __. Return date/time if needed: __.`)}`;

export const SRI_CITY_EMPLOYEE_CONTENT = {
  slug: 'sri-city-employee-transport',
  title: 'Sri City Employee Transport | SEZ Shift Cabs',
  description: 'Book Sri City employee shift cabs, station and airport transfers, industrial visits and intercity trips. Request your trip-specific quote on WhatsApp.',
  h1: 'Sri City SEZ Employee Transport',
  badges: ['Shift Transport', 'Station & Airport Links', 'Advance Booking', 'WhatsApp Quotes'],
  intro: 'Arrange Sri City employee transport with planned pickups from Tada, Sullurupeta, Naidupeta and nearby residential areas to the exact factory or campus gate. City Cabs Chennai also accepts requests for station connections, airport transfers, business visits and family outstation trips in either direction within supported service areas. Share your roster or journey details on WhatsApp for a trip-specific quote; vehicle availability and the complete booking terms are confirmed before travel.',
  highlights: [
    { label: 'Booking', value: 'Advance confirmation' },
    { label: 'Journey options', value: 'Shift / one-way / round trip' },
    { label: 'Quote', value: 'Request on WhatsApp' },
    { label: 'GST invoice', value: 'On request' },
  ],
  sections: [
    {
      heading: 'Employee shifts: housing to Sri City factory gates',
      body: 'For a general shift, rotating roster or night shift, send the actual reporting and release times rather than assuming a standard timetable. Group employees by pickup locality, include a company coordinator and agree the meeting point outside each gate. Tada, Sullurupeta, Naidupeta, Gummidipoondi and Sri City housing can be included in the proposed roster. The team reviews passenger numbers, luggage, vehicle availability and driver scheduling before confirming the assignment. Return pickups must be listed separately so a delayed shift handover does not become an unplanned connection.',
      quoteTopic: 'Sri City employee shift transport and return pickups',
    },
    {
      heading: 'Fleet selection and corporate onboarding',
      body: `Choose the vehicle around the roster and luggage, not the model name alone. ${['sedan', 'suv', 'crysta', 'tempo'].map(id => { const f = FLEET_CATEGORIES[id as keyof typeof FLEET_CATEGORIES]; return `${f.label}: ${f.recommendedPassengers} recommended passengers excluding the driver. ${f.configurationNote}`; }).join(' ')} Share procurement requirements, billing details and the required vehicle or driver documents for review. GST invoices are available on request. Factory names such as Isuzu, Daikin, Hero MotoCorp, Apollo Tyres, Alstom, Mondelez and Colgate-Palmolive describe travel destinations, not claimed customer contracts or endorsements.`,
      quoteTopic: 'Sri City corporate vehicle allocation and employee roster',
    },
    {
      heading: 'Sri City to Tirupati Airport (TIR / Renigunta) and Chennai Airport',
      body: 'Tirupati Airport, also called Renigunta Airport, is a distinct destination from Tirupati railway station and Tirumala. Provide the flight number, airport name, date and pickup address when requesting a Sri City or Tada airport drop. For an airport arrival travelling back to Sri City, share your landing time and contact number so the meeting point can be agreed. Chennai Airport connections can also be requested in both directions. Allow check-in and road-traffic buffers; the team confirms the pickup time rather than promising a fixed journey duration. Compare a direct cab with the Wimco Nagar Metro option according to luggage and train operating hours.',
      quoteTopic: 'Sri City or Tada to Tirupati Airport TIR / Renigunta, or return airport pickup',
    },
    {
      heading: 'Railway transfers: Tirupati, Sri Kalahasti, Tada and Sullurupeta',
      body: 'Book a Sri City pickup for Tirupati Railway Junction, Sri Kalahasti Railway Station, Tada Railway Station or Sullurupeta Railway Station, and request the reverse station-to-Sri City transfer when arriving. For longer rail connections, include Naidupeta, Gudur Junction and Nellore Railway Station in your enquiry. Gummidipoondi station transfers are also available on request. Share the station printed on your ticket, train number, arrival or departure time, passenger count and luggage. Agree the station exit or forecourt before travel; platform access and train punctuality are outside the taxi booking. Elderly passengers and families can ask for extra boarding time and a convenient meeting point.',
      quoteTopic: 'Sri City railway station transfer or return pickup',
    },
    {
      heading: 'Wimco Nagar railway and Blue Line Metro connections',
      body: 'A Sri City or Tada cab to Wimco Nagar can connect travellers with suburban rail or Chennai Metro, but these are different meeting points: specify Wimco Nagar Railway Station, Wimco Nagar Metro or Wimco Nagar Depot Metro. The Metro Blue Line connects the Wimco Nagar end with Chennai Central, city stops and Chennai Airport. Check current Chennai Metro service hours and your onward connection before booking; Metro tickets are separate from the taxi. A reverse pickup can be arranged from the agreed Metro entrance to Sri City. For late arrivals, heavy luggage or a tight flight connection, ask about a direct airport or city transfer instead.',
      quoteTopic: 'Sri City to Wimco Nagar railway / Metro Blue Line or return pickup',
    },
    {
      heading: 'Sri City to Bengaluru, Hosur and Tamil Nadu city transfers',
      body: 'Request Sri City to Bengaluru one-way drop taxi service for an office, hotel, home or onward travel connection. Hosur, Krishnagiri and Bargur can be specified as destinations or proposed intermediate stops. Other intercity requests include Coimbatore, Salem, Erode, Trichy (Tiruchirappalli), Cuddalore, Ranipet and Tiruppattur. Vellore transfers can serve personal, business or hospital visits. Tell us whether the trip is a single drop, a multi-stop itinerary or a return journey with waiting. Reverse pickups from these supported destinations to Sri City or Tada require their own date and availability confirmation; do not assume a one-way booking automatically reserves a return vehicle.',
      quoteTopic: 'Sri City / Tada intercity one-way drop or round trip, including Bengaluru',
    },
    {
      heading: 'Andhra Pradesh connections and family pilgrim round trips',
      body: 'Sri City and Tada enquiries can include Vijayawada, Anantapur, Chittoor, Ongole and Kavali for family, business and onward travel. Tirupati, Tirumala and Srisailam pilgrim trips can be requested as a one-way drop or a planned round trip. For Sri Kalahasti darshan, share the intended Rahu–Ketu pooja appointment and return preference. Temple entry, darshan bookings, hill-road restrictions and local access rules are not included in a cab reservation or guaranteed by the driver. Families travelling with senior citizens or children should share rest-stop and luggage needs early. Confirm each overnight halt and return pickup; an itinerary request is subject to operational review.',
      quoteTopic: 'Sri City / Tada Andhra Pradesh city transfer or family pilgrim round trip',
    },
    {
      heading: 'Sri City and Tada to Hyderabad: pickups and drops in both directions',
      body: 'Sri City and Tada to Hyderabad transfers, and Hyderabad pickups returning to Sri City or Tada, can be requested on WhatsApp. Share the exact hotel, home, office or airport address rather than only the city name. Specify one-way or round-trip travel, dates, passengers, luggage, stops and any overnight halt. The team reviews the long-distance itinerary and confirms vehicle availability and booking terms before travel. This is an owner-confirmed intercity connection, not a claim of local Hyderabad taxi service or blanket coverage of every Telangana location. No existing published route fare is changed by this quote-only service.',
      quoteTopic: 'Sri City / Tada to Hyderabad or Hyderabad pickup to Sri City / Tada',
    },
    {
      heading: 'Vellore, Arunachalam / Tiruvannamalai and Pondicherry trips',
      body: 'Plan Sri City to Vellore or Arunachalam (Tiruvannamalai / Thiruvannamalai) as a one-way drop taxi or round-trip family pilgrimage. For Arunachaleswarar Temple and Girivalam visits, discuss the intended arrival and return meeting point; festival crowds and road closures may change where vehicles can stop. Sri City and Tada to Pondicherry (Puducherry) transfers are available on request for hotel arrivals, business meetings or a family return itinerary. Include Auroville or other sightseeing stops only when required, with waiting and return arrangements confirmed in the quote. Reverse Pondicherry-to-Sri City enquiries should state the hotel address and departure time.',
      quoteTopic: 'Sri City / Tada to Vellore, Tiruvannamalai or Pondicherry, one-way or round trip',
    },
    {
      heading: 'Industrial estate connectivity: APIIC and Tamil Nadu corridors',
      body: 'Connect Sri City meetings with Mambattu, Pudi and Menakuru–Naidupeta APIIC industrial areas. Cross-state business itineraries can include Sriperumbudur, Oragadam, Guindy and Maraimalai Nagar industrial areas in Tamil Nadu. Share the exact unit address, gate, host contact and appointment time rather than only the estate name. Vendor teams can request a factory-to-factory journey or return pickup after inspections and meetings. Plant admission remains the responsibility of the host and visitor; a taxi booking does not supply an entry pass, security clearance or permission to photograph a facility. Add realistic buffers for gate queues and list every required stop before the vehicle is confirmed.',
      quoteTopic: 'Sri City industrial estate transfer: Mambattu, Pudi, Menakuru or Tamil Nadu plants',
    },
    {
      heading: 'Port transfers: Krishnapatnam, Kattupalli and Ennore',
      body: 'Business travellers, vendors and visiting teams can request Sri City or Tada passenger transfers to Krishnapatnam Port, Kattupalli Port and Kamarajar Port at Ennore, with Chennai Port connections on request. Use the port name, terminal or office address, authorised entry point and host contact in the enquiry. These are passenger taxi services, not freight movement or guaranteed dock access. Port security, visitor passes and restricted areas are controlled by the port operator. For return travel to Sri City, confirm a meeting point accessible to the vehicle and allow time for security checks. Appointment changes should be shared with the team before pickup.',
      quoteTopic: 'Sri City / Tada passenger port transfer or return pickup',
    },
    {
      heading: 'Local contact: Sri City Cabs Chennai Tada office',
      body: `${tadaBranch.name}: ${tadaBranch.street}, ${tadaBranch.city}, ${tadaBranch.state} ${tadaBranch.pincode}. Contact City Cabs Chennai on ${businessFacts.phone} for roster and journey enquiries. ${businessFacts.hoursOfOperation} The office address is shared from the same business record used on our Contact page; no third-party verification or company endorsement is implied.`,
      quoteTopic: 'Sri City Cabs Chennai Tada office transport enquiry',
    },
    {
      heading: 'How to request an instant quote on WhatsApp',
      body: 'Choose the WhatsApp link beside the relevant journey and complete the prefilled message with origin, destination, date, time, passengers and luggage. For employee transport, attach your proposed roster and billing requirements; for a round trip, add return timing, waiting, stops and any overnight stay. The team reviews the request and shares the trip-specific quote and booking terms. Ask which tolls, parking, permits and waiting arrangements apply before accepting. No fare is published on this page, and opening WhatsApp does not create a confirmed booking or guarantee an immediate automated response. Human dispatch/support is available 05:00–22:00; trips outside those hours require advance confirmation.',
      quoteTopic: 'Sri City employee transport or transfer quote',
    },
  ],
  fares: [],
  faqs: [
    { q: 'Can I request Sri City employee transport for rotating and night shifts?', a: 'Yes. Send the pickup roster, reporting and release times, gate locations and return requirements on WhatsApp. Vehicle availability and the proposed schedule are confirmed before service begins.' },
    { q: 'Can I book Sri City to Bengaluru one-way drop taxi service?', a: 'Yes, request a Sri City or Tada to Bengaluru one-way drop with the full destination address and date. A reverse pickup or round trip must be requested separately and confirmed for availability. Sri City/Tada and Hyderabad pickups and drops can also be requested in both directions.' },
    { q: 'Do you arrange Tirupati Airport and railway station transfers?', a: 'Request Tirupati Airport (TIR / Renigunta), Tirupati Junction, Sri Kalahasti, Tada, Sullurupeta, Naidupeta, Gudur, Nellore or Gummidipoondi station transfers. Specify the exact airport or station and flight or train details; reverse pickups are subject to confirmation.' },
    { q: 'Can Wimco Nagar connect Sri City travellers with Chennai Airport by Metro?', a: 'Yes. Request a cab to the agreed Wimco Nagar Metro entrance; the Blue Line connects towards Chennai city and Chennai Airport. Check current Metro hours and allow connection time. Railway and Metro meeting points are not interchangeable, and Metro tickets are separate.' },
    { q: 'Can families request Tirumala, Srisailam, Tiruvannamalai or Pondicherry round trips?', a: 'Yes. Share the itinerary, passenger needs, stops, return timing and overnight plans. Temple tickets, access permissions and darshan availability are separate from the taxi booking.' },
    { q: 'How do I check the quote for industrial, port or employee transport?', a: 'Use the WhatsApp quote link and send the exact pickup, destination, date, passengers and journey type. The team confirms availability and terms before booking; no fare is displayed on this page. Port and factory admission must be arranged with the host.' },
  ],
  ctaLabel: 'Request an Instant Quote on WhatsApp',
};

export const sriCityEmployeeSchemaNodes = () => {
  const url = `https://cabschennai.in/${SRI_CITY_EMPLOYEE_CONTENT.slug}`;
  return [
    { '@type': 'TaxiService', '@id': 'https://cabschennai.in/#localbusiness-tada',
      name: tadaBranch.name, telephone: companyNAP.telephone, url: businessFacts.website,
      address: { '@type': 'PostalAddress', streetAddress: tadaBranch.street,
        addressLocality: tadaBranch.city, addressRegion: tadaBranch.state,
        postalCode: tadaBranch.pincode, addressCountry: tadaBranch.country },
      openingHoursSpecification: companyNAP.openingHoursSpecification,
      parentOrganization: { '@id': 'https://cabschennai.in/#organization' } },
    { '@type': 'Service', '@id': `${url}#service`, name: SRI_CITY_EMPLOYEE_CONTENT.h1,
      serviceType: 'Corporate Employee Transport', description: SRI_CITY_EMPLOYEE_CONTENT.intro,
      provider: { '@id': 'https://cabschennai.in/#localbusiness-tada' },
      areaServed: ['Sri City', 'Tada', 'Sullurupeta', 'Naidupeta'].map(name => ({ '@type': 'Place', name })),
      url, potentialAction: { '@type': 'CommunicateAction', target: sriCityEmployeeQuoteUrl() } },
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: SRI_CITY_EMPLOYEE_CONTENT.title,
      description: SRI_CITY_EMPLOYEE_CONTENT.description,
      isPartOf: { '@id': 'https://cabschennai.in/#website' },
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#sri-city-employee-answer'] } },
  ];
};
