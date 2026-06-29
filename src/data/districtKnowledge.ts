/**
 * District Knowledge — Phase 1 SEO/AEO v3 (Section H).
 *
 * Curated factual data for Tamil Nadu authority district pages. Keyed by
 * lower-cased district slug (matches the dynamic /tamil-nadu/:district route).
 * Pages without an entry fall through to the existing TNLocationPage
 * template — purely additive, zero regression.
 */

export interface DistrictKnowledge {
  slug: string;
  name: string;
  introduction: string;
  geography: string;
  economy: string;
  industries: string[];
  tourism: string[];
  famousFood: string[];
  famousTemples: string[];
  airports: string[];
  railwayStations: string[];
  nationalHighways: string[];
  busTerminals: string[];
  nearbyDistricts: string[];
  popularChennaiRoutes: Array<{ label: string; slug: string }>;
  localRentalAvailable: boolean;
  outstationNote: string;
  lastReviewed: string;
}

const today = new Date().toISOString().slice(0, 10);

export const districtKnowledge: Record<string, DistrictKnowledge> = {
  madurai: {
    slug: "madurai",
    name: "Madurai",
    introduction:
      "Madurai is the temple city of Tamil Nadu and one of the oldest continuously inhabited cities in the world, anchored by the Meenakshi Amman Temple on the banks of the Vaigai river.",
    geography:
      "Located in southern Tamil Nadu, 460 km from Chennai. Flat plains with Nagamalai and Pasumalai hills to the west; tropical wet-and-dry climate.",
    economy:
      "Religious tourism, jasmine flower export (Madurai Malli — GI tagged), automobile component manufacturing, IT growth corridor on Bypass Road.",
    industries: ["Auto components", "Textiles (Sungudi sarees)", "Jasmine trade", "Software (TIDEL Park Madurai)"],
    tourism: ["Meenakshi Amman Temple", "Thirumalai Nayakkar Mahal", "Gandhi Memorial Museum", "Alagar Kovil", "Vandiyur Mariamman Teppakulam"],
    famousFood: ["Jigarthanda", "Paruthi paal", "Madurai mutton kola urundai", "Kari dosa", "Madurai malli garland"],
    famousTemples: ["Meenakshi Amman Temple", "Alagar Kovil (Kallazhagar)", "Koodal Azhagar Temple", "Pazhamudircholai Murugan Temple"],
    airports: ["Madurai International Airport (IXM) — 12 km from city centre"],
    railwayStations: ["Madurai Junction (MDU) — major SR hub", "Madurai Kamarajar (Kodaikanal Road)"],
    nationalHighways: ["NH44 (Madurai-Kanyakumari)", "NH85 (Madurai-Cochin)", "NH38 (Madurai-Theni)"],
    busTerminals: ["MGR Integrated Bus Terminus (Mattuthavani)", "Periyar Bus Stand (city centre)", "Arappalayam (for west TN routes)"],
    nearbyDistricts: ["Theni", "Dindigul", "Sivagangai", "Virudhunagar", "Ramanathapuram"],
    popularChennaiRoutes: [
      { label: "Chennai to Madurai Taxi", slug: "chennai-to-madurai-taxi" },
      { label: "Chennai to Rameswaram Taxi", slug: "chennai-to-rameswaram-taxi" },
      { label: "Chennai to Kodaikanal Taxi", slug: "chennai-to-kodaikanal-taxi" },
    ],
    localRentalAvailable: true,
    outstationNote:
      "Chennai-Madurai is a 7-8 hour drive via NH45/NH38. Most pilgrim families choose overnight outbound (10 PM departure, 5 AM Madurai arrival) followed by Meenakshi morning darshan.",
    lastReviewed: today,
  },

  coimbatore: {
    slug: "coimbatore",
    name: "Coimbatore",
    introduction:
      "Coimbatore (Kovai) is Tamil Nadu's second-largest city and India's Manchester for textile manufacturing. Cool Western Ghats foothill climate and the gateway to Ooty, Coonoor and Munnar.",
    geography:
      "500 km west of Chennai at the Western Ghats foothills (Nilgiris). Bordered by Bhavanisagar reservoir, Siruvani forests and Marudhamalai hills.",
    economy:
      "Textiles and spinning mills, wet-grinder manufacturing (GI tagged 'Coimbatore Wet Grinder'), pump-set industry, automotive ancillaries, education hub (PSG, Amrita).",
    industries: ["Textiles", "Pump-set manufacturing", "Wet-grinder", "Automotive ancillaries", "IT (TIDEL Park Coimbatore)"],
    tourism: ["Marudhamalai Murugan Temple", "Dhyanalinga (Isha Yoga Center)", "Adiyogi Shiva statue", "VOC Park", "Black Thunder water park"],
    famousFood: ["Annapoorna idli", "Sri Krishna Sweets thirattipal", "Coimbatore mor kuzhambu", "Filter coffee"],
    famousTemples: ["Marudhamalai Murugan Temple", "Perur Pateeswarar Temple", "Eachanari Vinayagar Temple", "Dhyanalinga Yogeshwara"],
    airports: ["Coimbatore International Airport (CJB) — 12 km, direct flights to Singapore, Sharjah, Colombo"],
    railwayStations: ["Coimbatore Junction (CBE)", "Podanur Junction"],
    nationalHighways: ["NH544 (Salem-Kochi)", "NH948 (Coimbatore-Sathyamangalam)", "NH181 (Coimbatore-Gundalpet)"],
    busTerminals: ["Gandhipuram Central Bus Stand (city services)", "Singanallur Bus Stand (long-distance)", "Ukkadam Bus Stand (Pollachi/Kerala)"],
    nearbyDistricts: ["Tiruppur", "Erode", "The Nilgiris", "Palakkad (Kerala)"],
    popularChennaiRoutes: [
      { label: "Chennai to Coimbatore Taxi", slug: "chennai-to-coimbatore-taxi" },
      { label: "Chennai to Ooty Taxi", slug: "chennai-to-ooty-taxi" },
      { label: "Chennai to Pollachi Taxi", slug: "chennai-to-pollachi-taxi" },
    ],
    localRentalAvailable: true,
    outstationNote:
      "Chennai-Coimbatore is a 7-8 hour drive via NH44 (Krishnagiri-Salem) then NH544. Coimbatore is also a base for onward Ooty/Munnar trips — choose SUV for the ghat sections.",
    lastReviewed: today,
  },

  kanchipuram: {
    slug: "kanchipuram",
    name: "Kanchipuram",
    introduction:
      "Kanchipuram is the city of a thousand temples and Tamil Nadu's silk-weaving capital. 75 km southwest of Chennai on the GST Road, it is one of the seven Moksha-puris of Hinduism.",
    geography:
      "Plains district between Chennai and Vellore, watered by the Palar river. Hot summers (40°C), pleasant Nov-Feb.",
    economy:
      "Hand-woven silk sarees (Kanchipuram Silk — GI tagged), Hyundai automotive cluster at Sriperumbudur, Apollo Tyres, MEPZ-South industries.",
    industries: ["Kanchipuram silk weaving", "Automotive (Hyundai, Renault-Nissan)", "Tyre manufacturing", "Electronics SEZ"],
    tourism: ["Ekambareshwarar Temple", "Kamakshi Amman Temple", "Kailasanathar Temple", "Varadaraja Perumal Temple", "Silk weaving units"],
    famousFood: ["Kanchipuram idli (festival)", "Mookambika mess thali", "Tamil filter coffee"],
    famousTemples: ["Ekambareshwarar (Shiva — Prithvi Lingam)", "Kamakshi Amman (Shakti Peetha)", "Varadaraja Perumal (Vaishnavite)", "Kailasanathar (Pallava 8th century)"],
    airports: ["Chennai International Airport (MAA) — 65 km via GST Road"],
    railwayStations: ["Kanchipuram (CJ)", "Chengalpattu Junction (CGL, 25 km)"],
    nationalHighways: ["NH4 (now NH48) via Sriperumbudur", "NH716 to Tiruvannamalai"],
    busTerminals: ["Kanchipuram Mofussil Bus Stand"],
    nearbyDistricts: ["Chennai", "Chengalpattu", "Tiruvannamalai", "Vellore"],
    popularChennaiRoutes: [
      { label: "Chennai to Kanchipuram Taxi", slug: "chennai-to-kanchipuram-taxi" },
      { label: "Chennai to Tiruvannamalai Taxi", slug: "chennai-to-tiruvannamalai-taxi" },
      { label: "Chennai to Vellore Taxi", slug: "chennai-to-vellore-taxi" },
    ],
    localRentalAvailable: true,
    outstationNote:
      "Chennai-Kanchipuram is 90 minutes via NH48. Most bookings are temple darshan day-trips (5 temples in 6 hours) or Kanchi silk shopping runs — Sedan is sufficient for up to 4 passengers.",
    lastReviewed: today,
  },
};

export function getDistrictKnowledge(slug: string | undefined): DistrictKnowledge | undefined {
  if (!slug) return undefined;
  return districtKnowledge[slug.toLowerCase().trim()];
}
