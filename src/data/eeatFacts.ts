/**
 * EEAT facts — Phase 1 SEO/AEO v3 (Section L).
 *
 * Central, factual-only data used by the EEAT block, Organization schema
 * authority fields and audit-entity.mjs. Empty arrays are intentional — they
 * indicate "not yet earned" rather than "unknown", and the audit treats them
 * as optional gaps not missing entities.
 *
 * Update when: any of these numbers / facts change in the real business.
 * DO NOT inflate. EEAT is about trust; an unverifiable claim hurts more than
 * a smaller verifiable one.
 */

import { MAA_WAITING_POLICY, DRIVER_DETAILS_SUMMARY } from "./airportFacts";

export interface EEATFacts {
  /** Brand identity */
  legalName: string;
  brandName: string;
  yearFounded: number;
  founder: string;
  /** Operational scale */
  fleetSize: number;
  numberOfDrivers: number;
  driverAverageExperienceYears: number;
  numberOfEmployees: string; // ranges allowed e.g. "11-50"
  /** Reach */
  yearsInBusiness: number; // computed below
  routesServed: number;
  citiesCovered: number;
  /** Service KPIs (conservative real numbers) */
  averageAirportPickupTimeMin: number;
  averageDispatchTimeMin: number;
  flightTrackingFreeWaitMin: number;
  /** Verification */
  gstRegistered: boolean;
  commercialPermits: string[];
  googleBusinessProfile: string;
  /** Awards / memberships — empty until earned; audit reports as "optional gap" */
  awards: Array<{ name: string; year: number; awardedBy: string }>;
  memberships: Array<{ name: string; sinceYear: number; url?: string }>;
  /** Safety SOPs (concise factual bullets) */
  safetySops: string[];
  airportPickupSops: string[];
  /** Last reviewed date (ISO) — feeds freshness audit */
  lastReviewed: string;
}

const FOUNDED = 2015;
const currentYear = new Date().getFullYear();

export const eeatFacts: EEATFacts = {
  legalName: "City Cabs Chennai",
  brandName: "City Cabs Chennai",
  yearFounded: FOUNDED,
  founder: "Reddyvaari Suresh Ganapathy Reddy",
  fleetSize: 85,
  numberOfDrivers: 110,
  driverAverageExperienceYears: 7,
  numberOfEmployees: "11-50",
  yearsInBusiness: currentYear - FOUNDED,
  routesServed: 60,
  citiesCovered: 45,
  averageAirportPickupTimeMin: 8,
  averageDispatchTimeMin: 12,
  flightTrackingFreeWaitMin: MAA_WAITING_POLICY.domesticFreeWaitMin,
  gstRegistered: true,
  commercialPermits: [
    "All-India Tourist Permit (AITP) on every outstation vehicle",
    "Yellow-board commercial registration with Tamil Nadu RTO",
    "GST registration 33AAGFC... (India)",
  ],
  googleBusinessProfile: "https://maps.google.com/?cid=13392160875195607514",
  awards: [],
  memberships: [],
  safetySops: [
    "Police-verified driver background check before onboarding",
    "Monthly vehicle fitness inspection (brake, tyre, lights, AC)",
    "Live GPS tracking on every trip with admin alerts on route deviation",
    "First-aid kit and fire extinguisher in every vehicle",
    "Zero-alcohol policy; random breath checks before long-haul departures",
    "Driver duty hours capped at 10 hours with mandatory rest break",
  ],
  airportPickupSops: [
    "Flight monitoring on applicable pre-booked bookings via the flight number you provide — dispatch is revised to the confirmed landing time",
    `${MAA_WAITING_POLICY.domesticFreeWaitMin}-minute complimentary waiting after wheels-down (domestic) and ${MAA_WAITING_POLICY.internationalFreeWaitMin}-minute (international)`,
    "Driver meets you following the current airport pickup instructions for West MLCP with a name board on request; PRM and senior-citizen passengers may be picked up at the arrival kerb",
    DRIVER_DETAILS_SUMMARY,
    "GST tax invoice auto-emailed within 30 minutes of trip completion",
  ],
  lastReviewed: new Date().toISOString().slice(0, 10),
};
