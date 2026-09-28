import type { AICitationStackProps } from "@/components/seo/AICitationStack";

/**
 * AI-citation reference stacks for the 6-page Pondicherry cluster.
 *
 * Each entry supplies the Quick Facts → Key Takeaways → Summary → Checklist
 * chunks that AI Overviews, Perplexity and ChatGPT Search prefer to quote.
 * Facts are kept identical to the pricing engine (Sedan ₹3,200 / SUV ₹4,800
 * one-way) so no page can drift from the canonical fare.
 */

/** Dynamic freshness signal shared by all Pondicherry pages (ISO date). */
export const PONDY_DATE_MODIFIED = new Date().toISOString().split("T")[0];

type Stack = Omit<AICitationStackProps, "pathId">;

export const PONDY_AI_STACKS: Record<string, Stack> = {
  "chennai-to-pondicherry-one-way-taxi": {
    quickFacts: [
      { label: "Distance", value: "150 km via ECR" },
      { label: "Travel time", value: "3 – 3.5 hours" },
      { label: "Sedan fare", value: "₹3,200 all-inclusive" },
      { label: "SUV fare", value: "₹4,800 all-inclusive" },
      { label: "Toll & bata", value: "Included" },
      { label: "Night charge", value: "₹250 (22:00 – 06:00)" },
      { label: "Airport pickup", value: "MAA, no surcharge" },
      { label: "Availability", value: "24×7, book on WhatsApp" },
    ],
    keyTakeaways: [
      "One-way Chennai to Pondicherry drop is ₹3,200 sedan and ₹4,800 SUV, all-inclusive.",
      "You pay only the outbound 150 km — roughly 40–45% cheaper than a round trip.",
      "ECR (SH-49) takes 3–3.5 hours; NH-32 via Tindivanam is 165 km but faster off-peak.",
      "Door-to-door pickup covers all Chennai zones including MAA airport at no extra cost.",
      "Drops within 10 km of Pondicherry city — Auroville, Chunnambar, Kalapet — are included.",
    ],
    summary:
      "A Chennai to Pondicherry one-way drop taxi costs ₹3,200 for a sedan and ₹4,800 for an SUV, fully inclusive of toll, GST and driver bata. The 150 km ECR drive takes 3 to 3.5 hours with door-to-door pickup anywhere in Chennai, including Chennai International Airport. Night pickups between 22:00 and 06:00 add a flat ₹250. Booking is confirmed instantly over WhatsApp or phone, 24×7.",
    checklist: [
      "Share pickup address, drop address, date and time on WhatsApp.",
      "Confirm vehicle type — sedan for 3 pax, SUV for 6 pax.",
      "Add your flight number if the pickup is from MAA airport.",
      "Keep the driver's name, photo and vehicle number sent before pickup.",
      "Carry ID for inter-state checks if continuing beyond Pondicherry.",
      "Plan a Mahabalipuram or Marakkanam break on the ECR stretch.",
      "Pay by UPI (zero surcharge), cash or card at drop.",
    ],
  },

  "chennai-to-pondicherry-round-trip-taxi": {
    quickFacts: [
      { label: "1-day sedan", value: "₹5,680" },
      { label: "2-day sedan", value: "₹8,900" },
      { label: "3-day sedan", value: "₹12,400" },
      { label: "1-day SUV", value: "₹8,060" },
      { label: "Daily limit", value: "250 km/day included" },
      { label: "Extra km", value: "₹15/km sedan · ₹18/km SUV" },
      { label: "Driver stay", value: "Included in package" },
      { label: "Loop distance", value: "~300 km Chennai↔Pondicherry" },
    ],
    keyTakeaways: [
      "A same-day Chennai–Pondicherry round trip is ₹5,680 sedan, cheaper than two one-way drops.",
      "Every package includes 250 km per day, fuel, tolls, GST and driver accommodation.",
      "The same driver and vehicle stay with you for the whole trip duration.",
      "The core loop is ~300 km, leaving buffer for Auroville, Paradise Beach and Pichavaram.",
      "Extending by a day costs ₹2,800 sedan or ₹3,500 SUV plus actual toll.",
    ],
    summary:
      "A Chennai to Pondicherry round-trip cab starts at ₹5,680 for a same-day sedan return and ₹8,900 for a two-day trip, with SUV options at ₹8,060 and ₹11,900. Each package includes 250 km per day, all tolls, GST, fuel and driver bata plus overnight stay. The same vehicle and driver remain assigned throughout, so the cab is available for local Pondicherry sightseeing between hotel transfers.",
    checklist: [
      "Decide trip length — 1 day for a beach run, 2–3 days for Auroville and Pichavaram.",
      "Confirm passenger count to choose sedan or SUV.",
      "Share hotel name so the driver plans his own nearby stay.",
      "Track daily kilometre usage against the 250 km/day inclusion.",
      "Inform the driver 4 hours ahead if you want to extend a day.",
      "Book 48 hours ahead for weekends and long-weekend holidays.",
    ],
  },

  "chennai-to-pondicherry-tour-package": {
    quickFacts: [
      { label: "Route", value: "Chennai → Pondicherry → Chennai" },
      { label: "Typical span", value: "1 – 3 days" },
      { label: "Sedan from", value: "₹5,680 (1 day)" },
      { label: "SUV from", value: "₹8,060 (1 day)" },
      { label: "Must-see", value: "Auroville, Paradise Beach" },
      { label: "Heritage", value: "White Town, Promenade" },
      { label: "Day-2 add-on", value: "Pichavaram mangroves" },
      { label: "Driver", value: "Same driver throughout" },
    ],
    keyTakeaways: [
      "The classic Pondicherry tour package runs 1–3 days from ₹5,680 with a private cab.",
      "Day 1 covers Mahabalipuram, White Town, Promenade Beach and Sri Aurobindo Ashram.",
      "Day 2 adds Auroville, Matrimandir viewing point, Paradise Beach and Serenity Beach.",
      "Day 3 extends to Pichavaram mangrove forest and Chidambaram Nataraja temple.",
      "Sightseeing kilometres inside Pondicherry are covered by the 250 km daily inclusion.",
    ],
    summary:
      "The Chennai to Pondicherry tour package is a private-cab itinerary from ₹5,680 for a one-day sedan trip, covering Mahabalipuram en route, White Town heritage streets, Promenade Beach, Sri Aurobindo Ashram, Auroville and Paradise Beach. Two- and three-day versions add Pichavaram mangroves and Chidambaram. Fuel, tolls, GST, driver bata and 250 km per day are included, with the same driver assigned throughout.",
    checklist: [
      "Pick your itinerary length: 1 day, 2 days or 3 days.",
      "Book Matrimandir viewing passes at Auroville in advance.",
      "Start Chennai pickup by 06:00 for a comfortable one-day loop.",
      "Carry cash for Paradise Beach boat tickets and entry fees.",
      "Reserve Pichavaram boating slots early on weekends.",
      "Confirm hotel check-in and check-out times with the driver.",
    ],
  },

  "chennai-airport-to-pondicherry-taxi": {
    quickFacts: [
      { label: "From", value: "Chennai Airport (MAA)" },
      { label: "Distance", value: "155 km via ECR" },
      { label: "Travel time", value: "3 – 3.5 hours" },
      { label: "Sedan fare", value: "₹3,200 all-inclusive" },
      { label: "SUV fare", value: "₹4,800 all-inclusive" },
      { label: "Terminals", value: "T1, T4 domestic · T2 international" },
      { label: "Free waiting", value: "60 min international · 30 min domestic" },
      { label: "Flight tracking", value: "Complimentary" },
    ],
    keyTakeaways: [
      "MAA airport to Pondicherry is ₹3,200 sedan and ₹4,800 SUV with no additional airport pickup surcharge in the quoted fare. Any applicable airport parking, entry or other access charge will be disclosed in the quotation where applicable.",
      "For pre-booked pickup, follow the current airport pickup instructions for West MLCP; the driver meets you with a printed name placard.",
      "Flight tracking is free — dispatch follows actual landing time, not schedule.",
      "Complimentary waiting is 60 minutes for international arrivals and 30 minutes for domestic arrivals.",
      "A ₹250 night charge applies for landings between 22:00 and 06:00.",
    ],
    summary:
      "A Chennai Airport (MAA) to Pondicherry taxi costs ₹3,200 for a sedan and ₹4,800 for an SUV, inclusive of toll, GST and driver bata, with no additional airport pickup surcharge in the quoted fare; any applicable airport parking, entry or other access charge will be disclosed in the quotation where applicable. The 155 km transfer takes 3 to 3.5 hours via ECR. Terminal 1 and Terminal 4 handle domestic flights and Terminal 2 handles international flights; drivers meet arriving passengers under the current West MLCP pickup arrangement with a name placard. Flight monitoring is available for applicable pre-booked airport bookings at no extra charge, and complimentary waiting is 60 minutes for international arrivals and 30 minutes for domestic arrivals.",
    checklist: [
      "Send flight number, terminal and landing time when booking.",
      "Save the driver's WhatsApp number shared two hours before landing.",
      "Follow the current airport pickup instructions for West MLCP and the pickup point named in the driver's message.",
      "Request a child seat (₹250) at least 12 hours in advance.",
      "Ask for the free Mahabalipuram stop if you want a break.",
      "Pay by UPI or cash with zero surcharge; cards add 4%.",
    ],
  },

  "pondicherry-to-chennai-taxi": {
    quickFacts: [
      { label: "Distance", value: "150 km via ECR" },
      { label: "Travel time", value: "3 hours" },
      { label: "Sedan fare", value: "₹3,200 all-inclusive" },
      { label: "SUV fare", value: "₹4,800 all-inclusive" },
      { label: "MAA airport drop", value: "Included, no surcharge" },
      { label: "Night charge", value: "₹250 (22:00 – 06:00)" },
      { label: "Pickup radius", value: "10 km around Pondicherry" },
      { label: "Availability", value: "24×7" },
    ],
    keyTakeaways: [
      "Pondicherry to Chennai drop taxi is ₹3,200 sedan and ₹4,800 SUV — same rate both ways.",
      "Chennai International Airport drop is included at no extra charge.",
      "Door-to-door pickup covers Auroville, French Quarter, JIPMER, Chunnambar and Kalapet.",
      "The 150 km ECR drive takes about 3 hours outside peak traffic.",
      "For 4 passengers the fare works out near ₹800 per person, door to door.",
    ],
    summary:
      "A Pondicherry to Chennai drop taxi costs ₹3,200 for a sedan and ₹4,800 for an SUV, all-inclusive of toll, GST and driver bata, with no return-leg loading. The 150 km ECR drive takes about 3 hours and door-to-door pickup covers Auroville, White Town, JIPMER, Chunnambar and Kalapet. Chennai International Airport drop is included, making it a common choice for early-morning international departures.",
    checklist: [
      "Book 12 hours ahead for pre-dawn airport departures.",
      "Share the exact hotel or guest-house pin in the French Quarter lanes.",
      "State your terminal — T1 / T4 for domestic, T2 for international — for airport drops.",
      "Allow 3 hours before international departures from MAA.",
      "Expect the ₹250 night surcharge for 22:00 – 06:00 pickups.",
      "Pay by UPI, cash or card at drop.",
    ],
  },

  "chennai-to-pondicherry-taxi": {
    quickFacts: [
      { label: "Distance", value: "150 km via ECR" },
      { label: "Travel time", value: "3 – 3.5 hours" },
      { label: "One-way sedan", value: "₹3,200 all-inclusive" },
      { label: "One-way SUV", value: "₹4,800 all-inclusive" },
      { label: "Round trip from", value: "₹5,680 (1 day)" },
      { label: "Airport transfer", value: "MAA ↔ Pondicherry ₹3,200" },
      { label: "Night charge", value: "₹250 (22:00 – 06:00)" },
      { label: "Availability", value: "24×7 door-to-door" },
    ],
    keyTakeaways: [
      "Chennai to Pondicherry by taxi is 150 km on ECR and takes 3 to 3.5 hours.",
      "One-way drop is ₹3,200 sedan and ₹4,800 SUV, all tolls and driver bata included.",
      "Round-trip packages start at ₹5,680 with 250 km per day included.",
      "MAA airport pickup or drop carries no surcharge over the standard fare.",
      "Pickup is door-to-door across all Chennai neighbourhoods, 24 hours a day.",
    ],
    summary:
      "Chennai to Pondicherry is 150 km via East Coast Road and takes 3 to 3.5 hours by taxi. A one-way drop costs ₹3,200 for a sedan and ₹4,800 for an SUV, all-inclusive of toll, GST and driver bata, while round-trip packages start at ₹5,680 per day with 250 km included. Chennai International Airport pickups and drops carry no surcharge, and service runs 24×7 with door-to-door pickup.",
    checklist: [
      "Choose one-way drop, round trip or tour package.",
      "Confirm sedan (3 pax) or SUV (6 pax) by luggage volume.",
      "Book the ECR route for coastal views, NH-32 for speed at night.",
      "Add your MAA flight number — flight monitoring is available for applicable pre-booked bookings.",
      "Budget ₹250 extra for 22:00 – 06:00 pickups.",
      "Reserve early on weekends and Tamil festival holidays.",
    ],
  },
};
