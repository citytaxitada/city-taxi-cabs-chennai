// Forward-route knowledge layer — additive, opt-in, one slug at a time.
//
// Reuses the Knowledge Asset Engineering v3.1 shapes from knowledgeModules.ts
// so a forward route can carry the same evidence-backed answer layer the
// reverse routes already use, without any JSX change. A route that has no
// entry here renders exactly as it does today.
//
// Rules for anything added to this file:
//  - every factual claim is registered in src/data/knowledgeEvidence.ts with a
//    source and verification date, or is explicitly labelled first-party.
//  - no invented companies, distances, statistics, hotels, prices or contracts.
//  - unverified candidates are disclosed under `unverified`, never published.

import type {
  KnowledgeAccommodation,
  KnowledgeEntityDefinition,
  KnowledgeTravellerChain,
} from "./knowledgeModules";

export interface ForwardKnowledgeSection {
  id: string;
  /** Question-led H3. */
  heading: string;
  /** 25–60 word answer-first opening, quotable standalone. */
  answer: string;
  facts?: Array<{ label: string; value: string }>;
  details?: string[];
}

export interface ForwardRouteKnowledge {
  /** Section H2 for the whole additive layer. */
  heading: string;
  intro: string;
  sections: ForwardKnowledgeSection[];
  entityDefinitions?: KnowledgeEntityDefinition[];
  travellerChain?: KnowledgeTravellerChain;
  accommodation?: KnowledgeAccommodation;
  /** IDs resolved from the shared evidence register. */
  evidenceRefs?: string[];
  /** ISO date the layer was last reviewed. */
  reviewDate: string;
  /** Optional contextual link to a related local hub page. */
  hubLink?: { before: string; label: string; href: string; after: string };
}

const forwardRouteKnowledge: Record<string, ForwardRouteKnowledge> = {
  "chennai-to-gummidipoondi-taxi": {
    heading: "Gummidipoondi industrial visitor intelligence",
    hubLink: {
      before: "Already in town and need a local or onward cab? See the ",
      label: "Gummidipoondi taxi and cab service hub",
      href: "/gummidipoondi",
      after: " for trips starting from Gummidipoondi.",
    },
    intro:
      "Verified reference information for people travelling from Chennai into the Gummidipoondi industrial belt. Every statement below is either sourced from an authoritative public record or labelled as City Cabs Chennai first-party operational experience.",
    sections: [
      {
        id: "gummidipoondi-identity",
        heading: "What exactly is Gummidipoondi, and what else is it called?",
        answer:
          "Gummidipoondi is an industrial town and taluk headquarters in Tiruvallur district, Tamil Nadu, inside the Chennai Metropolitan Region. It is the northernmost assembly constituency and settlement in the state, sitting on the Tamil Nadu side of the border belt facing Andhra Pradesh.",
        facts: [
          { label: "District", value: "Tiruvallur, Tamil Nadu" },
          { label: "Region", value: "Chennai Metropolitan Region" },
          { label: "Status", value: "Taluk headquarters, industrial town" },
          { label: "Position in state", value: "Northernmost TN settlement" },
        ],
        details: [
          "Southern Railway and SIPCOT both use the spelling Gummidipoondi; directory and freight listings also carry Gummudipoondi and Gummidipundi.",
          "Because the town is intra-Tamil Nadu, a trip from Chennai stays inside one state and involves no inter-state permit paperwork.",
        ],
      },
      {
        id: "gummidipoondi-nh16",
        heading: "How does NH-16 connect Chennai to Gummidipoondi?",
        answer:
          "NH-16, the Chennai–Kolkata highway and part of the Golden Quadrilateral, runs directly through Gummidipoondi. It is the single road spine used for inbound factory travel, and it continues north past the state border towards Tada, Sri City and Nellore.",
        facts: [
          { label: "Highway", value: "NH-16 (Chennai–Kolkata)" },
          { label: "Corridor role", value: "Golden Quadrilateral segment" },
          { label: "Tada", value: "~24 km north (recorded distance)" },
          { label: "Tirupati", value: "~114 km (recorded distance)" },
        ],
        details: [
          "The town's own recorded road distances place Satyavedu about 27 km away and Nellore about 110 km away along the same corridor.",
          "GNT Road services from Tirupati, Nellore and Sullurupeta pass through the town towards the Madhavaram inter-city terminus in Chennai.",
        ],
      },
      {
        id: "gummidipoondi-maa",
        heading: "How do visitors reach Gummidipoondi from Chennai airport?",
        answer:
          "Chennai International Airport (MAA) is the arrival point for almost all inbound industrial visitors. The drive uses the Chennai Outer Ring Road to join NH-16 north, avoiding the city core, and the same alignment is used in reverse for departures.",
        details: [
          "MAA serves domestic and international operations across its terminal buildings, so visitors should confirm the terminal on their ticket before booking a pickup.",
          "First-party operational experience: inbound arrival transfers are timed to the flight, not the clock, because the Redhills–Madhavaram stretch behaves very differently before and after the morning peak.",
        ],
      },
      {
        id: "gummidipoondi-sipcot",
        heading: "What industrial areas exist at Gummidipoondi?",
        answer:
          "SIPCOT, the State Industries Promotion Corporation of Tamil Nadu, operates an industrial park at Gummidipoondi. Its official register of existing parks records the site as \"Gummidipoondi Industrial Park & Export Promotion Industrial Park\" in Thiruvallur district.",
        facts: [
          { label: "Developer", value: "SIPCOT (Government of Tamil Nadu)" },
          { label: "Official park name", value: "Gummidipoondi Industrial Park & Export Promotion Industrial Park" },
          { label: "District listing", value: "Thiruvallur" },
        ],
        details: [
          "SIPCOT lists two further Thiruvallur-district parks — Manallur and Thervoykandigai — so a visitor itinerary described only as \"SIPCOT near Chennai\" should be confirmed against the actual park name.",
          "Publicly documented tenant categories at the Gummidipoondi complex include food processing, glass and building materials, auto-component and general engineering units.",
        ],
      },
      {
        id: "gummidipoondi-villages",
        heading: "Which villages around Gummidipoondi matter for factory travel?",
        answer:
          "Industrial addresses in this belt are frequently written against nearby villages and suburbs rather than the town itself. Elavur, Kavaraipettai and Ponneri are the three names that appear most often on inbound visitor itineraries along the same NH-16 and GNT Road alignment.",
        details: [
          "Elavur is a village in Gummidipoondi taluk on NH-16 towards the state border, with its own railway station (code ELR).",
          "Kavaraipettai is a suburb in north Chennai within Tiruvallur district, recorded at about 48 km from Chennai.",
          "Ponneri is a town and taluk headquarters inside the Chennai Metropolitan Area, in the same district and on the same corridor.",
        ],
      },
      {
        id: "gummidipoondi-rail-bus",
        heading: "What rail and bus links serve Gummidipoondi?",
        answer:
          "Gummidipoondi railway station lies on the Gudur–Chennai section of the Howrah–Chennai main line, under the Chennai division of Southern Railway, and is classified as an SG-3 station. The town also has a large bus stand near its market.",
        details: [
          "Rail is a practical option for a single traveller with no equipment, but it ends at the station rather than at a factory gate.",
          "First-party operational experience: visitors carrying samples, instruments or audit files almost always ask for a door-to-gate vehicle instead of a station transfer.",
        ],
      },
      {
        id: "gummidipoondi-regional",
        heading: "How does Gummidipoondi relate to Sri City, Tada and Ponneri?",
        answer:
          "All four sit on the same NH-16 corridor north of Chennai. Gummidipoondi is the last major Tamil Nadu industrial town before the border; Tada is on the Andhra Pradesh side about 24 km north, with the Sri City SEZ beyond it, while Ponneri lies south towards Chennai.",
        details: [
          "A Gummidipoondi-only itinerary stays inside Tamil Nadu; adding Tada or Sri City makes the trip inter-state.",
          "First-party operational experience: combined Gummidipoondi and Sri City days are booked as one retained vehicle, because the two stops share a single highway run.",
        ],
      },
      {
        id: "gummidipoondi-visitor-patterns",
        heading: "How do industrial visitors actually travel to Gummidipoondi?",
        answer:
          "First-party operational experience from City Cabs Chennai dispatch, stated as observation and not as statistics: inbound travel is dominated by single-day vendor, audit and plant-inspection visits that arrive before the morning shift gate and return to Chennai the same evening.",
        details: [
          "Bookings that name the unit and the SIPCOT gate are located faster than bookings that give only the town name, because several units share the same approach road off NH-16.",
          "Overnight stays are requested mainly when a visit runs across two working days or when an early departure from MAA follows the visit.",
        ],
      },
    ],
    entityDefinitions: [
      {
        term: "Gummidipoondi",
        alsoKnownAs: ["Gummudipoondi", "Gummidipundi"],
        definition:
          "Industrial town and taluk headquarters in Tiruvallur district, Tamil Nadu, within the Chennai Metropolitan Region and on NH-16; the northernmost settlement in the state.",
        sameAs: "https://en.wikipedia.org/wiki/Gummidipoondi",
      },
      {
        term: "Gummidipoondi Industrial Park & Export Promotion Industrial Park",
        alsoKnownAs: ["SIPCOT Gummidipoondi"],
        definition:
          "SIPCOT-developed industrial park at Gummidipoondi in Thiruvallur district, listed in the corporation's official register of existing industrial parks.",
        sameAs: "https://www.sipcot.tn.gov.in/existing-industrial-parks/",
      },
      {
        term: "Gummidipoondi railway station",
        definition:
          "Station on the Gudur–Chennai section of the Howrah–Chennai main line, Chennai division of Southern Railway, classified SG-3.",
        sameAs: "https://en.wikipedia.org/wiki/Gummidipoondi_railway_station",
      },
      {
        term: "Elavur",
        definition:
          "Village in Gummidipoondi taluk on NH-16 towards the Tamil Nadu–Andhra Pradesh border, with its own railway station (code ELR).",
        sameAs: "https://en.wikipedia.org/wiki/Elavur",
      },
    ],
    travellerChain: {
      visitor:
        "Vendor and audit teams, plant-inspection engineers, corporate visitors arriving at MAA, contractors and supplier delegations",
      purpose:
        "Factory inspection, supplier audit, commissioning and service visits, and management review days",
      destination:
        "SIPCOT Gummidipoondi units, Elavur and Kavaraipettai industrial addresses, Ponneri corridor sites",
      vehicle: "Sedan (4 seats) · SUV (6–7 seats) · Tempo Traveller (12 seats)",
      travelTime: "Corridor run on NH-16 north from Chennai, timed to shift hours",
      route: "Chennai / MAA → Outer Ring Road → NH-16 → Redhills → Ponneri bypass → Elavur → Gummidipoondi",
      nearbyEntities: ["Elavur", "Kavaraipettai", "Ponneri", "Minjur", "Tada", "Sri City"],
      relatedPages: [
        { label: "Gummidipoondi to Chennai taxi", href: "/gummidipoondi-to-chennai-taxi" },
        { label: "Chennai airport transfers", href: "/chennai-airport-taxi" },
        { label: "Chennai to Sri City taxi", href: "/chennai-to-sricity-taxi" },
        { label: "Corporate cab services", href: "/corporate-cab-services" },
        { label: "Tariff and fare list", href: "/tariff" },
      ],
    },
    accommodation: {
      heading: "Where do inbound visitors stay for a Gummidipoondi factory visit?",
      answer:
        "Organised hotel inventory inside Gummidipoondi town is thin. At the last verification only one property, Leraj Courtyard, could be independently confirmed as operating in the town, so most inbound visitors either take a single overnight locally or stay in north Chennai and travel in each morning.",
      properties: [
        {
          name: "Leraj Courtyard",
          alsoKnownAs: ["Le Raj Courtyard"],
          locality: "Gummidipoondi",
          nearbyIndustrialAreas: ["Gummidipoondi Industrial Park & Export Promotion Industrial Park (SIPCOT)"],
          nearestRailwayStation: "Gummidipoondi railway station",
          relationToTown: "Inside Gummidipoondi town, on the NH-16 / GNT Road side of the taluk headquarters.",
          suitableFor: "Inbound visitors whose factory appointment starts before the first Chennai departure window would allow.",
          connectivity:
            "Reached on the same inbound corridor run from Chennai or MAA; the return leg to the airport uses NH-16 south and the Outer Ring Road.",
          verifiedOn: "2026-08-16",
          sources: [
            { label: "Official site (lerajcourtyard.com) — direct phone/email booking, no OTA listings", url: "https://www.lerajcourtyard.com/" },
          ],
        },
      ],
      journey: [
        { stage: "MAA arrival → hotel", note: "Inbound transfer timed to the flight; visitors landing late take the hotel first and hold the factory visit for the next morning." },
        { stage: "Hotel → factory gate", note: "Short in-town run to the SIPCOT approach road; the unit name and gate should be confirmed the previous evening." },
        { stage: "Factory → factory (multi-stop day)", note: "Held as one retained vehicle with waiting rather than separate trips, because return availability at factory gates is thin during shift hours." },
        { stage: "Factory → hotel", note: "Evening return after the shift change, when the Elavur–Gummidipoondi stretch is at its slowest." },
        { stage: "Hotel → MAA departure", note: "Departure leg planned with a buffer for the Redhills–Madhavaram approach; pre-booked the previous day rather than hailed on the morning." },
      ],
      firstParty: [
        "First-party dispatch observation: inbound bookings are dominated by same-day vendor, audit and inspection visits that arrive before the morning shift gate.",
        "First-party dispatch observation: multi-factory days inside the belt are run as a retained vehicle with waiting, not as separate one-way trips.",
        "First-party dispatch observation: bookings that name the unit and gate are located faster than bookings that name only the town.",
      ],
      unverified: [
        "Grey Suit / Grey Suites (Thandalam)",
        "Treebo Nestlay Rooms Gummidipoondi — no Gummidipoondi property listed at the review date",
        "SSR Paradise",
        "Raj Park Residency",
        "JFN Comfort Hotel",
        "SMR Palace Hotel",
        "Ponneri Gymkhana Club",
        "KK Residency",
        "MR Residency",
      ],
      relatedPages: [
        { label: "Gummidipoondi to Chennai taxi", href: "/gummidipoondi-to-chennai-taxi" },
        { label: "Chennai airport transfers", href: "/chennai-airport-taxi" },
      ],
    },
    evidenceRefs: [
      "gummidipoondi-town-cmr",
      "gummidipoondi-name-variants",
      "gummidipoondi-nh16-position",
      "nh16-corridor",
      "chennai-orr",
      "maa-terminals",
      "sipcot-gummidipoondi-park-official",
      "sipcot-thiruvallur-other-parks",
      "sipcot-gummidipoondi",
      "gummidipoondi-station-line",
      "gummidipoondi-station",
      "gummidipoondi-bus-stand",
      "elavur-village",
      "kavaraipettai-place",
      "ponneri-place",
      "leraj-courtyard-gummidipoondi",
      "gummidipoondi-hotel-inventory",
      "fp-gummidipoondi-hotel-pickup",
      "fp-gummidipoondi-inbound-visit",
      "fp-gummidipoondi-gate-address",
      "fp-gummidipoondi-multi-factory-day",
    ],
    reviewDate: "2026-08-16",
  },
};

export const getForwardRouteKnowledge = (slug: string): ForwardRouteKnowledge | undefined =>
  forwardRouteKnowledge[slug];

export default forwardRouteKnowledge;
