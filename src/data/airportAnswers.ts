/**
 * Answer-first passages for the existing /airport-transfers hub.
 *
 * Every airport fact here is derived from `src/data/airportFacts.ts` (AAI
 * current guidance) or from documented City Cabs operational procedure.
 * Nothing in this file may broaden a claim: no bay/gate/floor invention, no
 * guaranteed waiting, no on-demand dispatch promise, no airport-specific
 * customer review or rating claim, no airport entry-fee figure.
 *
 * Consumed by:
 *   - src/pages/AirportTransfers.tsx  (rendered as real h2/h3 + p markup)
 *   - scripts/vite-plugin-prerender.mjs (mirrored into the crawler HTML)
 */
import {
  MAA_TERMINAL_SUMMARY,
  MAA_PICKUP_GUIDANCE,
  MAA_PRM_EXCEPTION,
  MAA_MEET_PROCEDURE,
  MAA_FLIGHT_MONITORING,
  MAA_AVAILABILITY,
  AIRPORT_CHARGE_DISCLOSURE,
  DRIVER_DETAILS_SUMMARY,
  MAA_WAITING_SUMMARY,
  MAA_AAI_KERB_RULE,
  MAA_SPECIAL_ASSISTANCE_LABEL,
  MAA_SPECIAL_ASSISTANCE_PROCESS,
  MAA_SPECIAL_ASSISTANCE_REQUESTS,
  MAA_WIFI_FACT,
  MAA_CONNECTIVITY_NOTE,
  MAA_PLACARD_ANSWER,
  MAA_PLACARD_NOTE,
  MAA_WELCOME_ITEMS,
  MAA_WELCOME_CHARGE_RULE,
  MAA_WELCOME_CONFIRM_FIELDS,
  MAA_PAYMENT_TRUST,
} from './airportFacts';

/** Direct answer placed near the top of /airport-transfers. */
export const INTERNATIONAL_ARRIVAL_ANSWER =
  'Pre-book your MAA Airport transfer before you fly. City Cabs can coordinate your airport pickup, provide cab/driver details according to the booking process, arrange a name-printed placard, and handle special arrival requests in advance. If you do not yet have an active Indian SIM or mobile internet after landing, a pre-arranged identifiable pickup can reduce the need to depend on live connectivity.';

export interface AirportAnswer {
  /** Audit prompt this passage owns (documentation only, not rendered). */
  id: string;
  /** Question-style H2. */
  heading: string;
  /** 1–2 sentence direct answer, placed immediately after the heading. */
  answer: string;
  /** Short supporting detail. */
  points: string[];
}

export const AIRPORT_ANSWERS: AirportAnswer[] = [
  {
    id: 'AP-01',
    heading: 'How do I get an airport taxi in Chennai, and where is the pickup?',
    answer:
      'City Cabs Chennai provides pre-booked Chennai Airport (MAA) taxi pickup and drop, confirmed in advance rather than hailed on arrival. Once a booking is confirmed, your driver contacts you and the pickup follows the current airport instructions for West MLCP.',
    points: [
      MAA_PICKUP_GUIDANCE,
      MAA_MEET_PROCEDURE,
      MAA_AVAILABILITY,
      AIRPORT_CHARGE_DISCLOSURE,
    ],
  },
  {
    id: 'AP-03',
    heading: 'Which Chennai Airport terminal — Terminal 1, Terminal 2 or Terminal 4?',
    answer: `${MAA_TERMINAL_SUMMARY} This is the current allocation published by the Airports Authority of India (AAI). Tell us your terminal when booking so the driver plans the correct approach.`,
    points: [
      'Terminal 1 — Domestic (AAI current allocation).',
      'Terminal 2 (Anna International Terminal) — International (AAI current allocation).',
      'Terminal 4 — Domestic (AAI current allocation).',
      MAA_PICKUP_GUIDANCE,
      MAA_PRM_EXCEPTION,
    ],
  },
  {
    id: 'AP-06',
    heading: 'Are Chennai Airport pickups available at midnight and through the night?',
    answer: `Yes, for pre-booked trips. ${MAA_AVAILABILITY} A late-night or early-morning airport pickup should therefore be booked and confirmed in advance — 24/7 here means round-the-clock service on confirmed bookings, not guaranteed on-the-spot dispatch at the terminal.`,
    points: [
      'Book ahead for night and pre-dawn departures so the vehicle and driver are confirmed before the trip.',
      MAA_FLIGHT_MONITORING,
      'Any applicable night-time charge is shown in the quotation before you confirm.',
    ],
  },
  {
    id: 'AP-09',
    heading: 'How to book a Chennai Airport taxi — online, WhatsApp or call',
    answer:
      'Book online through the booking form on this site, on WhatsApp, or by calling +91 84282 97982. You receive a booking confirmation, and driver and vehicle details are shared before the pickup.',
    points: [
      'Enter your pickup and drop addresses.',
      'Choose the date, time and vehicle type (sedan, SUV or larger).',
      'Add your flight number where applicable.',
      'Confirm the booking and receive your confirmation.',
      MAA_MEET_PROCEDURE,
    ],
  },
  {
    id: 'AP-10',
    heading: 'Airport prepaid taxi compared with a pre-booked private cab (one way or round trip)',
    answer:
      'City Cabs Chennai is a pre-booked private cab service, not an airport-operated prepaid taxi counter. You reserve the vehicle in advance at a quoted fare, as a one way drop or a round trip, instead of joining a prepaid queue on arrival.',
    points: [
      'Prepaid taxi counters at the airport are operated by the airport / licensed counter operators, and their rules and fares are set by them.',
      'A pre-booked City Cabs trip is confirmed before you land, with the fare quoted up front for one way or round trip travel.',
      MAA_PICKUP_GUIDANCE,
      AIRPORT_CHARGE_DISCLOSURE,
    ],
  },
  {
    id: 'AP-12',
    heading: 'Wheelchair, PRM and senior-citizen pickup at Chennai Airport',
    answer: `${MAA_AAI_KERB_RULE} City Cabs coordinates this pickup in accordance with the applicable AAI airport assistance process.`,
    points: [
      'Please mention accessibility requirements when booking so the City Cabs team can coordinate the appropriate pickup procedure.',
      MAA_PICKUP_GUIDANCE,
      'Buggy assistance inside the airport is provided by the airport, not by City Cabs.',
    ],
  },
  {
    id: 'AP-13',
    heading: 'Your driver at international arrivals — how you are contacted',
    answer:
      'Driver and vehicle details are shared through the City Cabs booking process before pickup, and the driver contacts you on arrival. Waiting and coordination are subject to your confirmed booking and the conditions applicable to it.',
    points: [
      MAA_MEET_PROCEDURE,
      MAA_FLIGHT_MONITORING,
    ],
  },
  {
    id: 'AP-20',
    heading: 'Arriving in Chennai without an Indian SIM?',
    answer: `${MAA_WIFI_FACT} International travellers should not rely entirely on having mobile connectivity immediately after landing.`,
    points: [
      MAA_CONNECTIVITY_NOTE,
      'Share your flight number and terminal at booking so the pickup is planned before you land.',
      MAA_PLACARD_ANSWER,
    ],
  },
  {
    id: 'AP-21',
    heading: 'Name placard airport pickup at Chennai Airport',
    answer: MAA_PLACARD_ANSWER,
    points: [
      'Useful for international arrivals, first-time visitors and travellers without active Indian mobile connectivity.',
      MAA_PLACARD_NOTE,
    ],
  },
  {
    id: 'AP-22',
    heading: 'Airport pickup assistance for passengers who may need extra help',
    answer: `Normal taxi pickup at Chennai Airport is at West MLCP. ${MAA_AAI_KERB_RULE}`,
    points: [
      `${MAA_SPECIAL_ASSISTANCE_LABEL} Requests may include: ${MAA_SPECIAL_ASSISTANCE_REQUESTS.join('; ')}.`,
      'These special-assistance requests are not automatic Arrival-Kerb permissions.',
      MAA_SPECIAL_ASSISTANCE_PROCESS,
      'AAI provides free battery-operated vehicles/courtesy coaches for passenger transfers, and West MLCP has covered access and walkalator facilities. Advance coordination makes the transfer between terminal and pickup area easier for families, patients, infants or heavy luggage.',
    ],
  },
  {
    id: 'AP-23',
    heading: 'Know your cab before you arrive',
    answer: DRIVER_DETAILS_SUMMARY,
    points: [
      'Details are shared once a driver is assigned under the booking process — not at the moment of booking.',
      'Your booking reference is issued when the booking is confirmed.',
      MAA_WAITING_SUMMARY,
    ],
  },
  {
    id: 'AP-24',
    heading: 'Dedicated airport meet & greet and welcome service',
    answer: `For parents, spouse, children, friends, business guests or VIP guests. ${MAA_WELCOME_CHARGE_RULE}`,
    points: [
      `Optional arrangements may include: ${MAA_WELCOME_ITEMS.join('; ')}.`,
      `Confirmed in advance: ${MAA_WELCOME_CONFIRM_FIELDS.join(', ')}.`,
      MAA_PAYMENT_TRUST,
    ],
  },
];

/** Direct-answer FAQs for international and special-assistance arrivals. */
export const INTERNATIONAL_AIRPORT_FAQS: { question: string; answer: string }[] = [
  { question: 'Where do Chennai Airport taxis normally pick up passengers?', answer: 'Normal taxi/cab pickup at Chennai Airport is at West MLCP. Terminal 1 and Terminal 4 are domestic; Terminal 2 is international.' },
  { question: 'Can a taxi pick up a senior citizen at the Arrival Kerb?', answer: MAA_AAI_KERB_RULE },
  { question: 'Can a PRM passenger be picked up at the Arrival Kerb?', answer: MAA_AAI_KERB_RULE },
  { question: 'Can City Cabs arrange special airport pickup assistance?', answer: `${MAA_SPECIAL_ASSISTANCE_LABEL} ${MAA_SPECIAL_ASSISTANCE_PROCESS}` },
  { question: 'Can I book a name-placard pickup?', answer: MAA_PLACARD_ANSWER },
  { question: 'What if I do not have an Indian SIM after landing?', answer: `${MAA_WIFI_FACT} ${MAA_CONNECTIVITY_NOTE}` },
  { question: 'Can City Cabs arrange pickup for a pregnant traveller?', answer: 'Request special airport assistance in advance; the pickup arrangement will be confirmed according to airport access procedures.' },
  { question: 'Can City Cabs help a mother travelling with a newborn?', answer: 'Request advance assistance so the most convenient permitted pickup arrangement can be coordinated.' },
  { question: 'Can City Cabs help passengers with heavy luggage?', answer: 'Request assistance in advance. City Cabs will coordinate the most suitable permitted pickup arrangement and confirm it before travel. An SUV or larger vehicle can be booked for extra luggage.' },
  { question: 'Can City Cabs arrange a meet-and-greet?', answer: `Yes, on request. ${MAA_PLACARD_ANSWER}` },
  { question: 'Can you arrange flowers, chocolates or a gift hamper?', answer: MAA_WELCOME_CHARGE_RULE },
  { question: 'Are welcome gifts included in the taxi fare?', answer: 'No. Welcome gifts and special arrangements are optional and never included in the taxi fare. Any additional charge is confirmed before the booking.' },
  { question: 'How are special-request charges confirmed?', answer: 'Any additional charge for a special request is quoted and confirmed with you in advance, before the booking is finalised. Nothing is silently added to the taxi fare.' },
  { question: 'Can I provide my flight number and terminal?', answer: 'Yes. Share your flight number and terminal when booking (Terminal 1/4 domestic, Terminal 2 international). Flight monitoring is available for applicable pre-booked airport bookings using the flight details you provide.' },
  { question: 'When will cab and driver details be shared?', answer: DRIVER_DETAILS_SUMMARY },
  { question: 'Can I book a confirmed late-night or early-morning taxi for Chennai Airport?', answer: 'Yes. City Cabs runs Chennai Airport pickups and drops 24/7 on advance booking, including midnight and pre-dawn flights. There is no night surcharge — the quoted fare is final. Book at least 4–6 hours ahead so a driver is assigned in time.' },
  { question: 'I have 6 large international check-in suitcases — which cab fits?', answer: 'A sedan will not fit 6 large suitcases. For up to 4 passengers, book an SUV or Innova Crysta with the third row folded. For 5 or more passengers with 6 bags, book a 12-Seater Tempo Traveller or two cabs. Mention bag count and size when booking so the right vehicle is confirmed.' },
  { question: 'Will City Cabs give me a wake-up or reminder call before an early airport pickup?', answer: 'On request, yes. Write "wake-up call requested" in your booking notes or message us on WhatsApp, and a reminder call can be arranged before your pickup time.' },
  { question: 'Which taxi can pick up senior citizens, wheelchair users, patients, expectant mothers or mothers with infants at the arrival exit?', answer: `${MAA_AAI_KERB_RULE} For patients, expectant mothers and mothers with infants, request special assistance at least 6 hours before landing; City Cabs coordinates the most convenient permitted pickup, subject to airport procedures.` },
];
