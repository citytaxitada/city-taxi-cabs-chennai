/**
 * TTD (Tirumala Tirupati Devasthanams) Verified Knowledge Layer.
 *
 * Every pilgrim-facing fact about darshan, tokens, booking, sevas and the
 * hill is stored here ONCE, with the exact page it was read from and the
 * date it was verified. Page components render from this file only — no
 * component may hardcode a darshan price, token timing or counter location.
 *
 * Rules:
 *  - Official TTD sources outrank every other source. Where an independent
 *    guide disagrees with TTD, the TTD value is used and the guide is not
 *    cited for that fact.
 *  - Nothing is written here that the cited source does not state.
 *  - Operational facts (what our cab can and cannot do) are marked
 *    `OPERATOR` and are our own first-party statements, not TTD claims.
 *  - TTD revises timings, quotas and prices without notice. Every surface
 *    that renders these facts must also render TTD_DISCLAIMER.
 *
 * Re-verify every 180 days (scripts/audit-ttd-facts.mjs enforces this).
 */

export type TtdSourceKind = "TTD_OFFICIAL" | "INDEPENDENT_GUIDE" | "OPERATOR";

export interface TtdSource {
  kind: TtdSourceKind;
  label: string;
  url: string;
}

export const TTD_VERIFIED_ON = "2026-09-18";

export const TTD_SOURCES = {
  tirumala: {
    kind: "TTD_OFFICIAL",
    label: "Tirumala Tirupati Devasthanams — official site",
    url: "https://www.tirumala.org/",
  },
  sarvadarshanam: {
    kind: "TTD_OFFICIAL",
    label: "TTD — Sarvadarshanam",
    url: "https://www.tirumala.org/Sarvadarshanam.aspx",
  },
  ttdOnline: {
    kind: "TTD_OFFICIAL",
    label: "TTD online booking portal",
    url: "https://ttdevasthanams.ap.gov.in/",
  },
  guide: {
    kind: "INDEPENDENT_GUIDE",
    label: "Tirupati Tirumala Info (independent pilgrim guide)",
    url: "https://tirupatitirumalainfo.com/",
  },
  operator: {
    kind: "OPERATOR",
    label: "City Cabs Chennai operations desk",
    url: "https://cabschennai.in/about",
  },
} as const satisfies Record<string, TtdSource>;

export type TtdSourceKey = keyof typeof TTD_SOURCES;

export interface TtdFact {
  source: TtdSourceKey;
  verifiedOn: string;
}

export interface DarshanType extends TtdFact {
  name: string;
  cost: string;
  who: string;
  howToGet: string;
  whereIssued: string;
  typicalWait: string;
}

export interface TokenCounter extends TtdFact {
  name: string;
  location: string;
  opens: string;
  validFor: string;
}

export interface BookingOption extends TtdFact {
  title: string;
  detail: string;
  url?: string;
}

export interface ScheduleEntry extends TtdFact {
  time: string;
  ritual: string;
}

export interface NearbyTemple extends TtdFact {
  name: string;
  distanceFromTirupati: string;
  timings: string;
  note: string;
}

export interface HillPlace extends TtdFact {
  name: string;
  note: string;
}

export interface LogisticsNote extends TtdFact {
  title: string;
  detail: string;
}

const V = TTD_VERIFIED_ON;

// ── Darshan types ───────────────────────────────────────────────────────────

export const darshanTypes: DarshanType[] = [
  {
    name: "Sarva Darshan (free, no token)",
    cost: "Free",
    who: "Open to every pilgrim — 'darshan for all'.",
    howToGet: "Walk in. No token and no online booking.",
    whereIssued: "Queue directly at Vaikuntam Queue Complex, Tirumala.",
    typicalWait:
      "TTD allots about 18 hours a day for Sarva Darshan, and about 20 hours on peak days; the wait inside the queue complex is long and varies by crowd.",
    source: "sarvadarshanam",
    verifiedOn: V,
  },
  {
    name: "Slotted Sarva Darshan (SSD token)",
    cost: "Free",
    who: "Pilgrims who can collect a token in Tirupati the day before darshan.",
    howToGet:
      "Offline only, at a TTD token counter in Tirupati. There is no online booking for SSD. Aadhaar is mandatory for everyone aged 12 and above, and each person must be present in the counter queue.",
    whereIssued: "Srinivasam Complex, Vishnu Nivasam or Bhudevi Complex.",
    typicalWait:
      "Shorter than the general free queue because the token carries a reporting slot; tokens are exhausted quickly on weekends.",
    source: "guide",
    verifiedOn: V,
  },
  {
    name: "Special Entry Darshan (₹300)",
    cost: "₹300 per person",
    who: "Pilgrims who can plan and book months ahead.",
    howToGet:
      "Online only on the TTD portal. TTD releases the quota about three months ahead (for example, April slots open in January) and it is taken up within minutes. There is currently no offline counter for ₹300 tickets.",
    whereIssued: "Report at the ATC Parking area, Tirumala, at the slot time printed on the ticket.",
    typicalWait: "Dedicated shorter queue; report on time — entry is not allowed early or more than an hour late.",
    source: "guide",
    verifiedOn: V,
  },
  {
    name: "Divya Darshan (footpath pilgrims)",
    cost: "Free",
    who: "Pilgrims who climb to Tirumala on foot via Alipiri or Srivari Mettu.",
    howToGet:
      "Collect a Divya Darshan token before the climb. Tokens are currently issued for the Srivari Mettu route only, and must be scanned at the 1,300th step on the Srivari Mettu footpath.",
    whereIssued: "Bhudevi Complex, near Alipiri bus stand.",
    typicalWait: "Report beside Vaikuntam Queue Complex 1, one hour before the time printed on the token.",
    source: "guide",
    verifiedOn: V,
  },
  {
    name: "Senior citizen, differently-abled and infant-parent darshan",
    cost: "Free",
    who: "Senior citizens, differently-abled pilgrims and parents carrying an infant, with valid ID.",
    howToGet:
      "TTD runs separate assisted entry for these categories. Days, timings and quota are revised periodically — confirm the current arrangement on the TTD site or helpline before travelling.",
    whereIssued: "Designated assisted-entry point at Tirumala.",
    typicalWait: "Shorter, assisted queue.",
    source: "tirumala",
    verifiedOn: V,
  },
  {
    name: "Arjitha sevas and Srivani Trust break darshan",
    cost: "Published by TTD per seva or donation scheme",
    who: "Pilgrims booking a paid seva, and Srivani Trust donors.",
    howToGet:
      "Booked through the TTD portal under sevas and trust schemes. Quotas, amounts and rules are set and changed by TTD — we do not quote them.",
    whereIssued: "TTD online portal.",
    typicalWait: "As printed on the seva or donation confirmation.",
    source: "ttdOnline",
    verifiedOn: V,
  },
];

// ── Token counters ──────────────────────────────────────────────────────────

export const tokenCounters: TokenCounter[] = [
  {
    name: "Srinivasam Complex",
    location: "Opposite Tirupati Central Bus Stand",
    opens: "From midnight (12:00 AM)",
    validFor: "Next day's darshan",
    source: "guide",
    verifiedOn: V,
  },
  {
    name: "Vishnu Nivasam",
    location: "Opposite Tirupati Railway Station",
    opens: "From midnight (12:00 AM)",
    validFor: "Next day's darshan",
    source: "guide",
    verifiedOn: V,
  },
  {
    name: "Bhudevi Complex",
    location: "Beside Alipiri Bus Stand (also issues Divya Darshan tokens)",
    opens: "From midnight (12:00 AM)",
    validFor: "Next day's darshan",
    source: "guide",
    verifiedOn: V,
  },
];

export const TOKEN_COUNTER_CAVEAT =
  "Counter opening times and token quotas are revised by TTD from time to time and tokens run out within a few hours on busy days. Confirm on the TTD helpline 155257 or the official TTD site before you travel.";

// ── Booking options ─────────────────────────────────────────────────────────

export const bookingOptions: BookingOption[] = [
  {
    title: "TTD online booking portal",
    detail:
      "Special Entry Darshan (₹300), arjitha sevas, accommodation and trust schemes are booked here. This is the only official seller. Keep the original ID used at booking — it is checked at entry.",
    url: "https://ttdevasthanams.ap.gov.in/",
    source: "ttdOnline",
    verifiedOn: V,
  },
  {
    title: "Quota release window",
    detail:
      "TTD releases the ₹300 Special Entry Darshan quota roughly three months in advance, and it is usually taken up within minutes of release. Plan the darshan date before you plan the cab.",
    source: "guide",
    verifiedOn: V,
  },
  {
    title: "Free darshan — no booking",
    detail:
      "Sarva Darshan needs no booking at all; SSD tokens are issued only at the Tirupati counters, never online. Anyone selling a free-darshan token is not authorised by TTD.",
    source: "sarvadarshanam",
    verifiedOn: V,
  },
  {
    title: "What we do and do not do",
    detail:
      "City Cabs Chennai provides road transport only. We do not sell, reserve or arrange darshan tickets, sevas or TTD accommodation, and we advise pilgrims never to pay a third party for them.",
    source: "operator",
    verifiedOn: V,
  },
];

// ── Temple day schedule (as published by TTD; varies by day) ────────────────

export const templeDaySchedule: ScheduleEntry[] = [
  { time: "02:30 – 03:00", ritual: "Suprabhatam", source: "tirumala", verifiedOn: V },
  { time: "03:30 – 04:00", ritual: "Thomala Seva", source: "tirumala", verifiedOn: V },
  { time: "04:00 – 04:15", ritual: "Koluvu and Panchanga Sravanam (Ekantam)", source: "tirumala", verifiedOn: V },
  { time: "04:15 – 05:00", ritual: "First Archana (Sahasranama Archana)", source: "tirumala", verifiedOn: V },
  { time: "06:00 – 07:00", ritual: "Ashtadala Pada Padmaradhana", source: "tirumala", verifiedOn: V },
  { time: "07:00 – 19:00", ritual: "Darshanam", source: "tirumala", verifiedOn: V },
  { time: "12:00 – 17:00", ritual: "Kalyanotsavam, Brahmotsavam, Vasantotsavam, Unjal Seva", source: "tirumala", verifiedOn: V },
  { time: "17:30 – 18:30", ritual: "Sahasra Deepalankarana Seva", source: "tirumala", verifiedOn: V },
  { time: "19:00 – 20:00", ritual: "Suddhi and night kainkaryams (Ekantam)", source: "tirumala", verifiedOn: V },
  { time: "20:00 – 00:30", ritual: "Darshanam", source: "tirumala", verifiedOn: V },
  { time: "00:45", ritual: "Ekanta Seva", source: "tirumala", verifiedOn: V },
];

export const SCHEDULE_CAVEAT =
  "TTD publishes a fresh day schedule for every date and the timings shift on seva and festival days. The above is the pattern published for a normal day — check the day schedule on tirumala.org for your travel date.";

// ── Getting up the hill (operator facts + published pathway timings) ────────

export const hillLogistics: LogisticsNote[] = [
  {
    title: "By road — Alipiri ghat",
    detail:
      "Vehicles climb from Alipiri (Tirupati) to Tirumala on the ghat road and descend by the second ghat road. Every vehicle passes the Alipiri toll gate check. Our driver takes you to the Tirumala parking area and waits there; cabs cannot be taken beyond the designated parking.",
    source: "operator",
    verifiedOn: V,
  },
  {
    title: "On foot — Alipiri footpath",
    detail:
      "3,550 steps, about 9 km, open 4 AM to 10 PM. Alipiri is about 5 km from Tirupati bus stand. Toilets and food stalls along the way. Divya Darshan tokens are currently not issued on this route.",
    source: "guide",
    verifiedOn: V,
  },
  {
    title: "On foot — Srivari Mettu",
    detail:
      "2,350 steps, about 2 km, open 6 AM to 6 PM, about 17 km from Tirupati bus stand. Divya Darshan tokens are collected at Bhudevi Complex and scanned at the 1,300th step.",
    source: "guide",
    verifiedOn: V,
  },
  {
    title: "Inside the queue complex",
    detail:
      "TTD provides free Annaprasadam to waiting pilgrims in the Vaikuntam Queue Complex, along with milk, coffee and tea. The halls are compartmented and the queue moves in an ordered system.",
    source: "sarvadarshanam",
    verifiedOn: V,
  },
  {
    title: "Dress code",
    detail:
      "Traditional dress is required. Men: dhoti with shirt, or kurta with pyjama. Women: saree, half saree, or chudidhar with pyjama. Footwear is left outside.",
    source: "guide",
    verifiedOn: V,
  },
  {
    title: "Plan the day around the token, not the cab",
    detail:
      "Fix your darshan type and slot first; we then set the Chennai pickup time backwards from it. Pilgrims collecting SSD tokens usually travel the previous evening, while ₹300 slot holders leave Chennai in the early hours.",
    source: "operator",
    verifiedOn: V,
  },
];

// ── Nearby temples ──────────────────────────────────────────────────────────

export const nearbyTemples: NearbyTemple[] = [
  {
    name: "Sri Padmavathi Ammavari Temple, Tiruchanur",
    distanceFromTirupati: "5 km",
    timings: "6 AM – 8 PM (break 1 – 3 PM)",
    note: "TTD-managed consort temple; pilgrims traditionally visit before Tirumala. Allow 1.5 to 2 hours.",
    source: "guide",
    verifiedOn: V,
  },
  {
    name: "Sri Govindaraja Swamy Temple, Tirupati",
    distanceFromTirupati: "1.5 km from Tirupati railway station",
    timings: "5 AM – 9:30 PM (break 1 – 3 PM)",
    note: "The principal temple in Tirupati town, consecrated by Saint Ramanujacharya. Free entry.",
    source: "guide",
    verifiedOn: V,
  },
  {
    name: "Sri Kalyana Venkateswara Swamy Temple, Srinivasa Mangapuram",
    distanceFromTirupati: "12 km",
    timings: "5 AM – 9 PM",
    note: "Kalyanotsavam is far easier to attend here than at Tirumala.",
    source: "guide",
    verifiedOn: V,
  },
  {
    name: "Sri Kapila Theertham, Tirupati",
    distanceFromTirupati: "3 km",
    timings: "6 AM – 12:30 PM, 4 PM – 8 PM",
    note: "Shaivite temple at the foot of the hills with a year-round waterfall inside the complex; next to the Alipiri footpath.",
    source: "guide",
    verifiedOn: V,
  },
  {
    name: "ISKCON Temple, Tirupati",
    distanceFromTirupati: "2 km",
    timings: "4:30 AM – 8:30 PM",
    note: "Calm, uncrowded Krishna temple; free entry — a good stop with children.",
    source: "guide",
    verifiedOn: V,
  },
  {
    name: "Sri Kalahasti Temple, Sri Kalahasti",
    distanceFromTirupati: "38 km",
    timings: "6 AM – 8 PM",
    note: "Pancha Bhoota Sthalam for Vayu; Rahu-Ketu pooja runs several times a day. Plan a half day.",
    source: "guide",
    verifiedOn: V,
  },
  {
    name: "Kanipakam Sri Varasiddhi Vinayaka Swamy Temple",
    distanceFromTirupati: "60 km",
    timings: "4 AM – 9:30 PM",
    note: "Swayambhu Vinayaka shrine; busiest on Tuesdays, Thursdays and Vinayaka Chaturthi.",
    source: "guide",
    verifiedOn: V,
  },
];

// ── Places on the hill ──────────────────────────────────────────────────────

export const hillPlaces: HillPlace[] = [
  { name: "Sri Varahaswamy Temple", note: "On the bank of the Swami Pushkarini; tradition places this darshan before the main shrine.", source: "guide", verifiedOn: V },
  { name: "Swami Pushkarini", note: "The temple tank adjoining Ananda Nilayam.", source: "guide", verifiedOn: V },
  { name: "Bedi Anjaneya Swamy Temple", note: "Hanuman shrine opposite the main temple entrance.", source: "guide", verifiedOn: V },
  { name: "Akasa Ganga Theertham", note: "Sacred stream about 3 km from the temple.", source: "guide", verifiedOn: V },
  { name: "Papavinasanam Theertham", note: "Bathing theertham on the hill, popular in the early morning.", source: "guide", verifiedOn: V },
  { name: "Srivari Padalu", note: "The Lord's footprints at the top of the Srivari Mettu path.", source: "guide", verifiedOn: V },
  { name: "Silathoranam", note: "Natural rock arch, a protected geological formation near Chakra Theertham.", source: "guide", verifiedOn: V },
  { name: "Sri Venkateswara Museum", note: "TTD museum of temple history and ritual artefacts.", source: "guide", verifiedOn: V },
  { name: "Tarigonda Vengamamba Brindavanam", note: "Memorial to the poet-saint of Tirumala.", source: "guide", verifiedOn: V },
];

// ── Disclaimer (must render wherever the above is shown) ────────────────────

export const TTD_DISCLAIMER =
  "Darshan, token, seva and temple-timing information on this page is reproduced from the official Tirumala Tirupati Devasthanams (TTD) websites and an independent pilgrim guide, last verified on " +
  TTD_VERIFIED_ON +
  ". TTD revises timings, quotas and prices without notice — always confirm on tirumala.org or ttdevasthanams.ap.gov.in before you travel. City Cabs Chennai provides road transport only and does not sell or arrange darshan tickets, sevas or TTD accommodation.";

/** Destinations that carry the TTD knowledge layer (lower-cased). */
const TTD_DESTINATIONS = new Set(["tirupati", "tirumala"]);

export const hasTtdKnowledge = (destination: string): boolean =>
  TTD_DESTINATIONS.has(destination.trim().toLowerCase());

export const ttdSourcesUsed: TtdSource[] = [
  TTD_SOURCES.tirumala,
  TTD_SOURCES.sarvadarshanam,
  TTD_SOURCES.ttdOnline,
  TTD_SOURCES.guide,
];
