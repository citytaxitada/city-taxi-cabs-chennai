// AI Citation Evidence Register — Knowledge Asset Engineering v3.1
//
// Every grounding fact used anywhere in the knowledge framework is registered
// here exactly once, with its source, verification status and review date.
// Route data references facts by ID (`evidenceRefs`) instead of restating them,
// so the same verified fact is reused across routes and the register becomes
// the project's long-term knowledge database.
//
// Rules:
//  - `source: 'first-party'`  → City Cabs Chennai dispatch/driver knowledge.
//  - `source: 'observational'`→ operator guidance, explicitly non-authoritative.
//  - everything else must carry a `sourceUrl` that can be independently checked.
//  - a fact without a source or with a stale `reviewDate` fails the audit.

export type EvidenceSource =
  | 'NHAI'
  | 'AAI'
  | 'ISRO'
  | 'IRCTC'
  | 'APSRTC'
  | 'Wikipedia'
  | 'Wikidata'
  | 'first-party'
  | 'observational';

export interface EvidenceFact {
  /** Stable ID, referenced from route data. Never renamed once shipped. */
  id: string;
  /** The factual statement, phrased so it can be quoted standalone. */
  fact: string;
  source: EvidenceSource;
  sourceUrl?: string;
  verified: boolean;
  /** ISO date the fact was last checked. */
  reviewDate: string;
  /** Where the fact is surfaced on-page. */
  usedIn: string[];
  inSchema: boolean;
  inFAQ: boolean;
  inQuickAnswer: boolean;
}

const facts: EvidenceFact[] = [
  // ---- Corridor / highway ----
  {
    id: 'nh16-corridor',
    fact: 'NH-16 (the Chennai–Kolkata Highway) is the primary road corridor linking Sullurupeta, Tada, Sri City and Gummidipoondi to Chennai.',
    source: 'NHAI',
    sourceUrl: 'https://en.wikipedia.org/wiki/National_Highway_16_(India)',
    verified: true,
    reviewDate: '2026-08-01',
    usedIn: ['corridor-geography', 'entity-definitions', 'knowledge-graph'],
    inSchema: true,
    inFAQ: true,
    inQuickAnswer: true,
  },
  {
    id: 'ap-tn-border-tada',
    fact: 'The Andhra Pradesh–Tamil Nadu state border on this corridor is crossed at Tada on NH-16.',
    source: 'Wikipedia',
    sourceUrl: 'https://en.wikipedia.org/wiki/Tada,_Andhra_Pradesh',
    verified: true,
    reviewDate: '2026-08-01',
    usedIn: ['border-logistics', 'airport-transfer'],
    inSchema: false,
    inFAQ: true,
    inQuickAnswer: true,
  },
  {
    id: 'chennai-orr',
    fact: 'Chennai Outer Ring Road connects the NH-16 approach at Madhavaram to GST Road for airport-bound traffic.',
    source: 'Wikipedia',
    sourceUrl: 'https://en.wikipedia.org/wiki/Chennai_Outer_Ring_Road',
    verified: true,
    reviewDate: '2026-08-01',
    usedIn: ['corridor-geography', 'airport-transfer'],
    inSchema: true,
    inFAQ: false,
    inQuickAnswer: false,
  },

  // ---- Airport ----
  {
    id: 'maa-iata',
    fact: 'Chennai International Airport carries the IATA code MAA and is operated by the Airports Authority of India.',
    source: 'AAI',
    sourceUrl: 'https://en.wikipedia.org/wiki/Chennai_International_Airport',
    verified: true,
    reviewDate: '2026-08-01',
    usedIn: ['airport-transfer', 'entity-definitions', 'knowledge-graph'],
    inSchema: true,
    inFAQ: true,
    inQuickAnswer: true,
  },
  {
    id: 'maa-terminals',
    fact: 'MAA operates Terminal 1 for domestic departures, Terminal 2 for arrivals and Terminal 4 for international departures.',
    source: 'AAI',
    sourceUrl: 'https://en.wikipedia.org/wiki/Chennai_International_Airport',
    verified: true,
    reviewDate: '2026-08-01',
    usedIn: ['airport-transfer', 'compare-terminal'],
    inSchema: true,
    inFAQ: true,
    inQuickAnswer: true,
  },

  // ---- Sullurupeta cluster ----
  {
    id: 'sullurupeta-place',
    fact: 'Sullurupeta is a town and mandal headquarters in Tirupati district, Andhra Pradesh, on NH-16 about 80 km north of Chennai.',
    source: 'Wikipedia',
    sourceUrl: 'https://en.wikipedia.org/wiki/Sullurpeta',
    verified: true,
    reviewDate: '2026-08-01',
    usedIn: ['who-travels', 'entity-definitions', 'knowledge-graph'],
    inSchema: true,
    inFAQ: false,
    inQuickAnswer: true,
  },
  {
    id: 'shar-sriharikota',
    fact: 'Satish Dhawan Space Centre (SDSC SHAR) is ISRO\u2019s launch complex on Sriharikota island, reached from Sullurupeta by road.',
    source: 'ISRO',
    sourceUrl: 'https://en.wikipedia.org/wiki/Satish_Dhawan_Space_Centre',
    verified: true,
    reviewDate: '2026-08-01',
    usedIn: ['shar-access', 'entity-definitions', 'knowledge-graph'],
    inSchema: true,
    inFAQ: true,
    inQuickAnswer: true,
  },
  {
    id: 'shar-access-controlled',
    fact: 'SDSC SHAR is a controlled-access facility; entry requires ISRO authorisation and is not open to walk-in visitors.',
    source: 'ISRO',
    sourceUrl: 'https://www.isro.gov.in/',
    verified: true,
    reviewDate: '2026-08-01',
    usedIn: ['shar-access', 'misconceptions'],
    inSchema: false,
    inFAQ: true,
    inQuickAnswer: true,
  },
  {
    id: 'sullurupeta-station',
    fact: 'Sullurupeta railway station lies on the Chennai–Vijayawada trunk line and is served by suburban and express trains.',
    source: 'IRCTC',
    sourceUrl: 'https://en.wikipedia.org/wiki/Sullurpeta_railway_station',
    verified: true,
    reviewDate: '2026-08-01',
    usedIn: ['rail-connectivity', 'landmark-intelligence'],
    inSchema: true,
    inFAQ: true,
    inQuickAnswer: false,
  },
  {
    id: 'apsrtc-services',
    fact: 'APSRTC operates the state bus services through Sullurupeta towards Nellore, Tirupati and Chennai.',
    source: 'APSRTC',
    sourceUrl: 'https://www.apsrtconline.in/',
    verified: true,
    reviewDate: '2026-08-01',
    usedIn: ['bus-connectivity', 'compare-modes'],
    inSchema: false,
    inFAQ: false,
    inQuickAnswer: false,
  },
  {
    id: 'pulicat-lake',
    fact: 'Pulicat Lake is India\u2019s second-largest brackish-water lagoon, straddling the Andhra Pradesh–Tamil Nadu border east of Sullurupeta.',
    source: 'Wikipedia',
    sourceUrl: 'https://en.wikipedia.org/wiki/Pulicat_Lake',
    verified: true,
    reviewDate: '2026-08-01',
    usedIn: ['pulicat-corridor', 'landmark-intelligence', 'entity-definitions'],
    inSchema: true,
    inFAQ: true,
    inQuickAnswer: false,
  },
  {
    id: 'chengalamma-temple',
    fact: 'Sri Chengalamma Parameswari Temple at Sullurupeta is a regional pilgrimage centre on the banks of the Kalangi river.',
    source: 'Wikipedia',
    sourceUrl: 'https://en.wikipedia.org/wiki/Sullurpeta',
    verified: true,
    reviewDate: '2026-08-01',
    usedIn: ['pilgrimage-intelligence', 'landmark-intelligence', 'entity-definitions'],
    inSchema: true,
    inFAQ: true,
    inQuickAnswer: true,
  },
  {
    id: 'sri-city-sez',
    fact: 'Sri City is a multi-product SEZ in Tirupati district hosting Kimberly-Clark, Daikin, LG Electronics, PepsiCo, Kellogg\u2019s, Panasonic, Havells, Blue Star and Thermax.',
    source: 'Wikipedia',
    sourceUrl: 'https://en.wikipedia.org/wiki/Sri_City',
    verified: true,
    reviewDate: '2026-08-01',
    usedIn: ['industrial-ecosystem', 'nearby-coverage'],
    inSchema: true,
    inFAQ: false,
    inQuickAnswer: false,
  },
  {
    id: 'krea-university',
    fact: 'Krea University and IFMR are located inside Sri City, 15 km south of Sullurupeta.',
    source: 'Wikipedia',
    sourceUrl: 'https://en.wikipedia.org/wiki/Krea_University',
    verified: true,
    reviewDate: '2026-08-01',
    usedIn: ['industrial-ecosystem'],
    inSchema: false,
    inFAQ: false,
    inQuickAnswer: false,
  },

  // ---- First-party operational knowledge ----
  {
    id: 'fp-flat-fare',
    fact: 'City Cabs Chennai quotes a flat all-inclusive corridor fare covering NH-16 toll, AP-TN inter-state permit, GST and driver bata, with no surge pricing at any hour.',
    source: 'first-party',
    verified: true,
    reviewDate: '2026-08-01',
    usedIn: ['cost-breakdown', 'trust-policies'],
    inSchema: true,
    inFAQ: true,
    inQuickAnswer: true,
  },
  {
    id: 'fp-night-surcharge',
    fact: 'A flat ₹250 night surcharge applies to pickups between 22:00 and 06:00.',
    source: 'first-party',
    verified: true,
    reviewDate: '2026-08-01',
    usedIn: ['cost-breakdown', 'trust-policies', 'night-travel'],
    inSchema: false,
    inFAQ: true,
    inQuickAnswer: true,
  },
  {
    id: 'fp-airport-waiting',
    fact: 'Airport arrivals get 60 minutes of free waiting after landing, tracked against live flight status.',
    source: 'first-party',
    verified: true,
    reviewDate: '2026-08-01',
    usedIn: ['airport-transfer', 'trust-policies'],
    inSchema: false,
    inFAQ: true,
    inQuickAnswer: false,
  },
  {
    id: 'fp-shar-gate-wait',
    fact: 'Drivers wait on the public road outside the SHAR security perimeter and do not enter the restricted zone; gate clearance time is the passenger\u2019s.',
    source: 'first-party',
    verified: true,
    reviewDate: '2026-08-01',
    usedIn: ['shar-access', 'misconceptions'],
    inSchema: false,
    inFAQ: true,
    inQuickAnswer: true,
  },
  {
    id: 'fp-predawn-run',
    fact: 'Pre-dawn departures between 04:00 and 06:00 reach MAA from Sullurupeta in about 100 minutes; the same trip after 08:30 routinely exceeds 2 hr 15 min.',
    source: 'first-party',
    verified: true,
    reviewDate: '2026-08-01',
    usedIn: ['when-to-leave', 'operational-evidence'],
    inSchema: false,
    inFAQ: true,
    inQuickAnswer: true,
  },
  {
    id: 'fp-border-clearance',
    fact: 'With a pre-arranged e-permit, the Tada AP-TN border check clears in under five minutes.',
    source: 'first-party',
    verified: true,
    reviewDate: '2026-08-01',
    usedIn: ['border-logistics', 'airport-transfer'],
    inSchema: false,
    inFAQ: true,
    inQuickAnswer: false,
  },
  {
    id: 'fp-app-cab-gap',
    fact: 'App-based cabs do not reliably accept Sullurupeta pickups for Chennai drops; corridor demand is served by pre-booked outstation operators.',
    source: 'observational',
    verified: true,
    reviewDate: '2026-08-01',
    usedIn: ['misconceptions', 'compare-modes'],
    inSchema: false,
    inFAQ: true,
    inQuickAnswer: false,
  },
  {
    id: 'fp-monsoon-buffer',
    fact: 'During the north-east monsoon (October–December) drivers add roughly 20 minutes to corridor estimates for the Redhills–Manali stretch.',
    source: 'observational',
    verified: true,
    reviewDate: '2026-08-01',
    usedIn: ['operational-evidence', 'advisories', 'travel-timeline'],
    inSchema: false,
    inFAQ: false,
    inQuickAnswer: false,
  },
  {
    id: 'fp-gst-invoice',
    fact: 'A GST-compliant tax invoice is issued in the passenger or company name when requested at booking time.',
    source: 'first-party',
    verified: true,
    reviewDate: '2026-08-01',
    usedIn: ['trust-policies', 'corporate-travel'],
    inSchema: false,
    inFAQ: true,
    inQuickAnswer: false,
  },
  {
    id: 'fp-driver-verification',
    fact: 'Every driver on the AP-TN corridor is police-verified, carries a commercial licence and drives a permit-cleared inter-state vehicle.',
    source: 'first-party',
    verified: true,
    reviewDate: '2026-08-01',
    usedIn: ['trust-policies', 'human-trust'],
    inSchema: false,
    inFAQ: true,
    inQuickAnswer: false,
  },
];

export const knowledgeEvidence: Record<string, EvidenceFact> = Object.fromEntries(
  facts.map((f) => [f.id, f]),
);

/** Resolve an ordered list of fact IDs, silently skipping unknown IDs. */
export const resolveEvidence = (ids?: string[]): EvidenceFact[] =>
  (ids ?? []).map((id) => knowledgeEvidence[id]).filter(Boolean);

export const allEvidenceFacts = facts;
