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
 * A — AAI Chennai Airport vehicle-access rule (tariff effective 11 October 2026).
 * Never publish a specific parking amount; charges follow the current AAI tariff.
 */
export const MAA_ACCESS_TARIFF_EFFECTIVE = '2026-10-11';

export const MAA_FREE_ACCESS_RULE =
  'Under the AAI tariff effective 11 October 2026, the 10-minute free entry-to-exit period applies to private (whiteboard) vehicles for pickup or drop-off and to commercial (yellowboard) vehicles for drop-off only. It does not apply to commercial taxi pickups.';

/** B — how City Cabs bills airport access per direction. */
export const MAA_PICKUP_ACCESS_CHARGE =
  'Airport pickup: airport parking/access and toll charges are extra at actuals as per the current AAI tariff, because the free 10-minute period does not cover commercial taxi pickups.';

/** B — owner-confirmed 2026-12-22 (Sri City) and 2026-11-06 (Pondicherry): fixed all-inclusive airport fares include parking. */
export const MAA_PINNED_PARKING_INCLUDED =
  'Exception: owner-published all-inclusive airport fares (Chennai Airport to Sri City, Pondicherry, Tirupati and Tirumala) already include airport parking.';

export const MAA_DROP_ACCESS_CHARGE =
  'Airport drop-off: no airport access charge applies when the cab enters and exits within 10 minutes; any longer stay is charged at actuals as per the current AAI tariff.';

/** B — meet & greet / placard lead time. Owner-confirmed 2026-11-08. */
export const MAA_PLACARD_LEAD_HOURS = 6;
export const MAA_PLACARD_POLICY =
  `Meet & greet with a name placard is available on request when reserved at least ${MAA_PLACARD_LEAD_HOURS} hours before pickup. Shorter-notice requests can be arranged subject to availability.`;

/** B — reservation details used to recommend a suitable vehicle. */
export const MAA_RESERVATION_CHECKLIST = [
  'Number of adults, children and infants',
  'Pets travelling with you',
  'Number of suitcases, with approximate size and weight',
  'Additional or oversized baggage (golf bags, strollers, boxes)',
  'Wheelchair or other mobility assistance needs',
] as const;

export const MAA_VEHICLE_FIT_RULE =
  'Share these details at reservation. The appropriate vehicle is recommended and confirmed based on passenger composition, declared baggage and fleet availability.';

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
  extraWaitCrysta: '₹300 per hour',
  /** Owner-confirmed 2026-11-08 for airport transfers. */
  extraWaitTempo: '₹300 per hour',
} as const;

/** B — one-line canonical waiting sentence for prose and FAQs. */
export const MAA_WAITING_SUMMARY =
  `Complimentary waiting after wheels-down is ${MAA_WAITING_POLICY.domesticFreeWaitMin} minutes for domestic arrivals and ${MAA_WAITING_POLICY.internationalFreeWaitMin} minutes for international arrivals, measured from the actual landing time when the flight number is shared at booking.`;

/** B — short badge-style label. */
export const MAA_WAITING_SHORT =
  `${MAA_WAITING_POLICY.domesticFreeWaitMin} min free wait (domestic) · ${MAA_WAITING_POLICY.internationalFreeWaitMin} min (international)`;

/** B — waiting charge disclosure beyond the complimentary window. */
export const MAA_WAITING_OVERAGE =
  `Beyond the complimentary window, waiting is charged at ${MAA_WAITING_POLICY.extraWaitSedan} for sedans, ${MAA_WAITING_POLICY.extraWaitSuv} for SUVs and ${MAA_WAITING_POLICY.extraWaitCrysta} for an Innova Crysta and ${MAA_WAITING_POLICY.extraWaitTempo} for a Tempo Traveller.`;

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

/* ------------------------------------------------------------------ */
/* International arrival + special assistance (owner brief 2026-10-08) */
/* ------------------------------------------------------------------ */

/** A — AAI: normal taxi/cab pickup point. */
export const MAA_STANDARD_PICKUP_POINT = 'West MLCP';

/**
 * A — the ONLY categories AAI confirms for taxi/cab Arrival-Kerb pickup.
 * Never add other groups here; they belong in MAA_SPECIAL_ASSISTANCE_REQUESTS.
 */
export const MAA_AAI_KERB_PICKUP_CATEGORIES = ['PRM (Persons with Reduced Mobility)', 'Senior Citizens'] as const;

export const MAA_AAI_KERB_RULE =
  'AAI states that taxis/cabs continue to be permitted to pick up PRM (Persons with Reduced Mobility) and Senior Citizens from the Arrival Kerb at all terminals, subject to applicable airport procedures.';

/** B — requests City Cabs coordinates in advance. NOT automatic AAI exemptions. */
export const MAA_SPECIAL_ASSISTANCE_REQUESTS = [
  'Pregnant traveller / expected mother with family members',
  'Mother travelling with an infant or newborn and family members',
  'Elderly passenger requiring additional assistance',
  'Passenger with unusually heavy or numerous bags/suitcases',
  'Passenger who may have difficulty walking to the normal taxi pickup area',
  'Patient travelling with attendants',
  'Other genuine mobility or arrival-assistance requirements',
] as const;

export const MAA_SPECIAL_ASSISTANCE_LABEL =
  'Special Airport Pickup Assistance — subject to advance confirmation and applicable airport access/clearance.';

export const MAA_SPECIAL_ASSISTANCE_PROCESS =
  'Please inform City Cabs in advance. We will coordinate the required airport assistance and confirm the permitted pickup arrangement and applicable charges before the journey.';

/** A — AAI Wi-Fi fact; never claim Wi-Fi fails. */
export const MAA_WIFI_FACT =
  'AAI states that Chennai Airport provides free Wi-Fi for 45 minutes, but connecting requires a valid Indian mobile number.';

export const MAA_CONNECTIVITY_NOTE =
  'Your mobile connectivity may not be ready when you arrive, so a pre-arranged, clearly identified pickup is useful. Pre-arranging the pickup, meeting location and chauffeur details before departure can make arrival simpler.';

/** B — name placard; the placard never grants vehicle access. */
export const MAA_PLACARD_ANSWER =
  `Yes. City Cabs can arrange a chauffeur with your name printed on a placard so you can identify your pickup without depending entirely on mobile connectivity after landing. Reserve it at least ${MAA_PLACARD_LEAD_HOURS} hours before pickup; shorter notice is subject to availability.`;

export const MAA_PLACARD_NOTE =
  'The placard helps you identify your chauffeur; it does not change airport vehicle-access rules. The meeting point follows the confirmed airport pickup arrangement for your booking.';

/** B — optional welcome service. Never part of the taxi fare. */
export const MAA_WELCOME_ITEMS = [
  'Fresh flower bouquet or flower box',
  'Chocolates',
  'Gift hampers or dry fruits',
  'Fresh drinking water or juices',
  'Other specifically requested gifts/items',
] as const;

export const MAA_WELCOME_CHARGE_RULE =
  'Special welcome arrangements can be requested in advance. They are not included in the taxi fare; the fare and any additional charges are aligned with the selected requirement and confirmed before the booking. Availability of every requested item is not guaranteed.';

export const MAA_WELCOME_CONFIRM_FIELDS = [
  'Airport meeting/pickup location',
  'Arrival date and time',
  'Flight number',
  'Terminal',
  'Requested arrangement',
  'Applicable additional charge',
] as const;

/** Payment trust — only verified wording. No unimplemented surcharge. */
export const MAA_PAYMENT_TRUST =
  'Secure online payment powered by Razorpay (UPI, cards, netbanking and wallets), or pay the driver. Payment terms for international cards are confirmed before payment.';

/** B — advance communication for international travellers (no reliance on airport Wi-Fi). */
export const MAA_INTL_COMMUNICATION =
  'Driver name, contact number, vehicle details and written meeting instructions are shared by WhatsApp and SMS 60–90 minutes before pickup, or by 21:00 IST the previous evening for early-morning pickups. Save them before you fly: airport Wi-Fi needs an Indian mobile number, so do not rely on it alone.';
