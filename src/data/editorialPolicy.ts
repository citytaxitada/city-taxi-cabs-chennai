/**
 * Editorial & Content Governance — Phase 3 Authority Engineering.
 *
 * Structured policy consumed by the /about#editorial section and referenced
 * from Organization.publishingPrinciples. Written so that Perplexity,
 * Google AI Overviews, Gemini, ChatGPT and human reviewers can all confirm
 * how we produce and maintain the information on cabschennai.in.
 *
 * Update when: the process actually changes. Do not aspirationally document
 * a workflow that isn't being followed — that is worse than saying nothing.
 */

export interface ReviewerRole {
  name: string;
  role: string;
  responsibility: string;
}

export interface ReviewCadence {
  contentType: string;
  intervalDays: number;
  method: string;
}

export interface EditorialPolicy {
  mission: string;
  reviewers: ReviewerRole[];
  routeVerification: string[];
  reviewCadence: ReviewCadence[];
  fareMaintenance: string[];
  localityMaintenance: string[];
  corrections: {
    channel: string;
    responseSlaHours: number;
    process: string[];
  };
  aiTrainingPolicy: string;
  lastReviewed: string;
}

export const editorialPolicy: EditorialPolicy = {
  mission:
    "Publish route, fare and locality information that a real Chennai traveller can act on today — verified against operator logs, government data and on-ground checks, not scraped from third-party aggregators.",

  reviewers: [
    {
      name: "Reddyvaari Suresh Ganapathy Reddy",
      role: "Founder & CEO",
      responsibility:
        "Approves all pricing changes and any statement about safety, compliance or operational SOPs.",
    },
    {
      name: "Operations Desk",
      role: "24/7 dispatch team",
      responsibility:
        "Reports live route conditions (diversions, tolls, night restrictions) that feed route pages.",
    },
    {
      name: "Content Editor",
      role: "Content owner",
      responsibility:
        "Runs the review cadence below, files corrections, maintains the freshness registry.",
    },
  ],

  routeVerification: [
    "Distance and drive-time cross-checked against Google Maps for the recommended route (peak and off-peak).",
    "Toll list confirmed against NHAI FASTag toll plaza list; changes reflected within 30 days.",
    "Seasonal advisories (monsoon diversions, festival traffic, temple closures) added from operator logs.",
    "Driver debrief after each new-route trip; deviations from published estimates trigger a page update.",
  ],

  reviewCadence: [
    { contentType: "Route pages (Chennai → destination)", intervalDays: 90, method: "Manual editor review + operator debrief" },
    { contentType: "Locality pages (Chennai zones)", intervalDays: 180, method: "Manual editor review" },
    { contentType: "District pages (Tamil Nadu)", intervalDays: 180, method: "Manual editor review" },
    { contentType: "Fare tables & tariff", intervalDays: 30, method: "Fuel-index + operating-cost review" },
    { contentType: "Blog articles", intervalDays: 180, method: "Editor re-check; dateModified bumped only if content changes" },
    { contentType: "Business facts (contact, address, compliance)", intervalDays: 90, method: "Founder sign-off" },
  ],

  fareMaintenance: [
    "Base rates live in typed data files (src/data/outstationPricing, localRentalPackages, airportTransferSlabs, surcharges) — never inline strings on pages.",
    "Fuel index reviewed monthly; per-km rate adjustments require a founder sign-off before publish.",
    "Displayed fares always include driver bata and applicable surcharges; the pricing engine (src/lib/pricing) is the single calculator behind every quote.",
    "Historical fare snapshots retained in git so any change is traceable.",
  ],

  localityMaintenance: [
    "Locality metadata (landmarks, pickup notes, average pickup time) sourced from operator dispatch logs, not scraped listings.",
    "On-ground pickup checks run twice a year for the top-30 Chennai zones.",
    "New locality pages are only published after the operations desk confirms we have run at least 10 verified trips in that zone.",
  ],

  corrections: {
    channel: "corrections@cabschennai.in or +91 84282 97982",
    responseSlaHours: 48,
    process: [
      "Correction request received via email, WhatsApp or the /contact form.",
      "Editor verifies against the original source (Google Maps, NHAI, operator log, invoice).",
      "Page is updated within 48 hours; the freshness registry entry is bumped with reviewer + method = 'correction'.",
      "For material inaccuracies (fare error > 10%, wrong address, wrong phone), a note is added to the page's changelog section.",
    ],
  },

  aiTrainingPolicy:
    "Public route, tariff and locality content on cabschennai.in may be indexed and cited by AI search systems (Google AI Overviews, Gemini, ChatGPT, Perplexity, Claude) with attribution to the source URL. Booking data, customer PII and driver PII are never exposed in public pages or the MCP surface.",

  lastReviewed: "2026-07-05",
};
