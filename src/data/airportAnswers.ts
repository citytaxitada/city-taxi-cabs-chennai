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
} from './airportFacts';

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
    answer: `According to the Airports Authority of India (AAI), ${MAA_TERMINAL_SUMMARY.charAt(0).toLowerCase()}${MAA_TERMINAL_SUMMARY.slice(1)} Tell us your terminal when booking so the driver plans the correct approach.`,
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
    answer: `Under the current airport arrangement, ${MAA_PRM_EXCEPTION.charAt(0).toLowerCase()}${MAA_PRM_EXCEPTION.slice(1)} That is an airport rule, and it applies alongside the standard pre-booked pickup arrangement.`,
    points: [
      'Please mention accessibility requirements when booking so the City Cabs team can coordinate the appropriate pickup procedure.',
      MAA_PICKUP_GUIDANCE,
      'Buggy assistance inside the airport is provided by the airport, not by City Cabs.',
    ],
  },
  {
    id: 'AP-13',
    heading: 'Your driver at international arrivals — verified driver, safe travel, and how you are contacted',
    answer:
      'Driver and vehicle details are shared through the City Cabs booking process before pickup, and the driver contacts you on arrival. Waiting and coordination are subject to your confirmed booking and the conditions applicable to it.',
    points: [
      MAA_MEET_PROCEDURE,
      'Every chauffeur completes a police-verified background check before onboarding.',
      'Drivers are trained on passenger safety and courtesy; vehicles are commercially permitted and insured.',
      MAA_FLIGHT_MONITORING,
    ],
  },
];
