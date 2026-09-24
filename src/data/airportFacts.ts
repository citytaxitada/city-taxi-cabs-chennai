/**
 * Chennai International Airport (MAA) — authoritative fact module.
 *
 * Source of truth: Airports Authority of India (AAI) current Chennai Airport
 * terminal and passenger-facing information.
 *
 * Truth types used across the site:
 *   A = current official airport rule (AAI)
 *   B = City Cabs operational procedure
 *   C = customer-specific / PRM exception
 *
 * Do NOT restate terminal allocations or pickup instructions inline in page
 * copy — import from here so a single AAI change propagates everywhere.
 */

export type AirportTruthType = 'A' | 'B' | 'C';

/**
 * ISO date these airport facts were last verified end-to-end against AAI
 * information and owner-approved operating scope. Bump ONLY when a real
 * re-verification happens — consumers (site copy, MCP provenance) surface this
 * date and downgrade freshness to "needs_review" once it ages past 90 days.
 */
export const MAA_FACTS_VERIFIED_AT = '2026-08-19';

/** Attribution for the terminal allocation / pickup arrangement facts. */
export const MAA_SOURCE_NAME = 'Airports Authority of India';

export interface TerminalFact {
  code: 'T1' | 'T2' | 'T4';
  name: string;
  traffic: 'Domestic' | 'International';
  truthType: AirportTruthType;
}

/** A — AAI current terminal allocation. */
export const MAA_TERMINALS: TerminalFact[] = [
  { code: 'T1', name: 'Terminal 1', traffic: 'Domestic', truthType: 'A' },
  { code: 'T2', name: 'Terminal 2 (Anna International Terminal)', traffic: 'International', truthType: 'A' },
  { code: 'T4', name: 'Terminal 4', traffic: 'Domestic', truthType: 'A' },
];

/** A — short human sentence used in prose and FAQs. */
export const MAA_TERMINAL_SUMMARY =
  'Chennai Airport (MAA) operates Terminal 1 and Terminal 4 for domestic flights and Terminal 2 (Anna International Terminal) for international flights.';

export const MAA_DOMESTIC_TERMINALS = 'Terminal 1 / Terminal 4 (Domestic)';
export const MAA_INTERNATIONAL_TERMINAL = 'Terminal 2 (International)';

/** A — AAI pickup arrangement effective 29 July 2024. */
export const MAA_PICKUP_GUIDANCE =
  'For pre-booked cab pickup, follow the current airport pickup instructions provided for West MLCP. The terminals are connected to West MLCP, cab and taxi service counters are near the West MLCP ground-floor entrance, and buggy assistance is available. Pickup arrangements can vary for eligible PRM and senior-citizen assistance and current airport instructions.';

/** C — exception that must never be removed. */
export const MAA_PRM_EXCEPTION =
  'PRM and senior-citizen passengers may continue to be picked up at the arrival kerb.';

/** B — City Cabs procedure, not an airport rule. */
export const MAA_MEET_PROCEDURE =
  'City Cabs shares the driver name and contact number before pickup; the driver contacts you on arrival and follows the current airport pickup instructions. Name-board assistance is available on request.';

/** B — owner-approved flight monitoring scope. */
export const MAA_FLIGHT_MONITORING =
  'Flight monitoring is available for applicable pre-booked airport bookings using the flight details you provide.';

/** B — owner-confirmed availability scope. */
export const MAA_AVAILABILITY =
  'Pre-booked airport trips are serviced 24/7, subject to booking confirmation.';

/** B/C — charge disclosure. Airport-levied charges are never merged with City Cabs pricing. */
export const AIRPORT_CHARGE_DISCLOSURE =
  'Any applicable airport parking, entry or other access charge will be disclosed in the quotation where applicable.';

/**
 * B — CANONICAL airport waiting policy. Owner-confirmed 2026-09-24.
 * This is the ONLY source for complimentary waiting durations anywhere on the
 * site (page copy, FAQs, schema, llms.txt, prerender, MCP). Never hard-code a
 * different number — import these constants instead.
 */
export const MAA_WAITING_POLICY = {
  domesticFreeWaitMin: 30,
  internationalFreeWaitMin: 60,
  extraWaitSedan: '₹150 per hour',
  extraWaitSuv: '₹200 per hour',
  extraWaitCrysta: '₹200 per hour',
  /**
   * No Tempo Traveller airport waiting rate has been confirmed by the business
   * owner. Never publish an invented figure — quote on request instead.
   */
  extraWaitTempo: null,
} as const;

/** B — one-line canonical waiting sentence for prose and FAQs. */
export const MAA_WAITING_SUMMARY =
  `Complimentary waiting after wheels-down is ${MAA_WAITING_POLICY.domesticFreeWaitMin} minutes for domestic arrivals and ${MAA_WAITING_POLICY.internationalFreeWaitMin} minutes for international arrivals, measured from the actual landing time when the flight number is shared at booking.`;

/** B — short badge-style label. */
export const MAA_WAITING_SHORT =
  `${MAA_WAITING_POLICY.domesticFreeWaitMin} min free wait (domestic) · ${MAA_WAITING_POLICY.internationalFreeWaitMin} min (international)`;

/** B — waiting charge disclosure beyond the complimentary window. */
export const MAA_WAITING_OVERAGE =
  `Beyond the complimentary window, waiting is charged at ${MAA_WAITING_POLICY.extraWaitSedan} for sedans, ${MAA_WAITING_POLICY.extraWaitSuv} for SUVs and ${MAA_WAITING_POLICY.extraWaitCrysta} for an Innova Crysta. Tempo Traveller waiting is quoted on request.`;

/**
 * B — CANONICAL driver-details notification policy. Owner-confirmed 2026-09-24.
 * Replaces all earlier 5-minute / 30-minute / 90-minute claims.
 */
export const DRIVER_DETAILS_POLICY = {
  leadTimeMinFrom: 60,
  leadTimeMinTo: 90,
  earlyMorningCutoffIST: '21:00',
} as const;

export const DRIVER_DETAILS_SUMMARY =
  'Driver name, contact number, vehicle model and registration number are shared by WhatsApp and SMS 60–90 minutes before the scheduled pickup, or by 21:00 IST the previous evening for early-morning departures.';
