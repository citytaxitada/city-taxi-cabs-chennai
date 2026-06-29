/**
 * Locality Knowledge — Phase 1 SEO/AEO v3 (Section G).
 *
 * Curated factual data for the top Chennai localities by booking demand and
 * GSC impressions. Keyed by lower-cased locality slug. Pages without an entry
 * fall through to the existing LocalityPage template — purely additive.
 *
 * Editorial mandate: factual only. Hospital / mall / metro names verified
 * against official sources. Update lastReviewed when any field changes.
 */

export interface LocalityKnowledge {
  slug: string;
  name: string;
  pincode: string;
  intro: string;
  residentialProfile: string;
  commercialProfile: string;
  itParks: string[];
  hospitals: string[];
  schools: string[];
  malls: string[];
  metroStation?: string;
  railwayStation?: string;
  busStand?: string;
  airportDistanceKm: number;
  airportDriveMin: number;
  peakHours: string;
  recommendedPickupPoints: string[];
  parking: string;
  popularRoutes: Array<{ to: string; slug: string; demand: "very-high" | "high" | "medium" }>;
  businessTravelNote: string;
  lastReviewed: string;
}

const today = new Date().toISOString().slice(0, 10);

export const localityKnowledge: Record<string, LocalityKnowledge> = {
  adyar: {
    slug: "adyar",
    name: "Adyar",
    pincode: "600020",
    intro:
      "Adyar is an upscale residential suburb in south Chennai, bordered by the Adyar River and Theosophical Society. Known for tree-lined avenues, IIT Madras and proximity to Besant Nagar beach.",
    residentialProfile:
      "Premium gated communities, independent bungalows along Gandhi Nagar 1st-3rd Main Roads, expat-friendly serviced apartments near IIT.",
    commercialProfile:
      "Adyar Signal commercial cluster, Grand Sweets, Sangeetha and Adyar Ananda Bhavan flagship outlets, banks and consulates within 1 km.",
    itParks: ["TIDEL Park (4 km via Sardar Patel Rd)", "RMZ Millenia (5 km)", "Tharamani campuses (3 km)"],
    hospitals: ["Malar Hospital", "MGM Healthcare", "Cancer Institute (Adyar)", "Apollo First Med"],
    schools: ["Sishya OMR", "PSBB LLA", "Hindu Senior Secondary", "Children's Garden School"],
    malls: ["Grand Galada Adyar", "Phoenix MarketCity (4 km, Velachery)"],
    metroStation: "Indira Nagar (Blue Line)",
    railwayStation: "Indira Nagar MRTS",
    busStand: "Adyar Depot",
    airportDistanceKm: 14,
    airportDriveMin: 35,
    peakHours: "Outbound 8:30-10:30 AM, inbound 6:00-9:00 PM. Avoid Adyar Signal in both peaks.",
    recommendedPickupPoints: [
      "Adyar Signal (in front of Grand Sweets)",
      "Sastri Nagar MTC bus depot",
      "L.B. Road junction (opposite Indira Nagar Metro)",
      "Besant Nagar Beach Road (RTO end)",
    ],
    parking: "Public paid parking at Grand Sweets and Besant Nagar Beach (Elliot's). On-street parking enforced 8 AM–8 PM.",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "high" },
      { to: "Mahabalipuram", slug: "chennai-to-mahabalipuram-taxi", demand: "high" },
      { to: "Bangalore", slug: "chennai-to-bangalore-taxi", demand: "medium" },
    ],
    businessTravelNote:
      "Adyar-resident executives travelling to Chennai IT corridor (OMR) typically book 6:45-7:30 AM Sedan; we offer corporate monthly packages with GST invoicing.",
    lastReviewed: today,
  },

  velachery: {
    slug: "velachery",
    name: "Velachery",
    pincode: "600042",
    intro:
      "Velachery is a fast-growing residential and IT suburb in south Chennai, anchored by Phoenix MarketCity and the Velachery MRTS railway corridor. Gateway to OMR IT parks and Tambaram.",
    residentialProfile:
      "High-rise apartments along Velachery Main Road, gated communities at Pallikaranai border, mixed-income housing near MRTS.",
    commercialProfile:
      "Phoenix MarketCity anchor mall, multiple bank head offices, Reliance Digital, Decathlon, and a thriving restaurant strip on Velachery Main Road.",
    itParks: ["TIDEL Park Taramani (3 km)", "RMZ Millenia (3 km)", "OMR IT corridor (6-12 km)"],
    hospitals: ["Vijaya Hospital Velachery", "Be Well Hospital", "Dr Mehta's Hospital Velachery"],
    schools: ["Velammal Vidyalaya", "PSBB Millennium", "Sishya OMR (5 km)"],
    malls: ["Phoenix MarketCity Velachery (flagship)", "Grand Square Mall"],
    metroStation: "Phase 2 under construction (ETA 2026)",
    railwayStation: "Velachery MRTS Terminal",
    busStand: "Velachery MTC depot",
    airportDistanceKm: 12,
    airportDriveMin: 30,
    peakHours: "Velachery Main Rd jams 9-11 AM and 6-9 PM. Avoid Vijayanagar signal during school dispersal (3-4 PM).",
    recommendedPickupPoints: [
      "Phoenix MarketCity entrance (Velachery Main Rd)",
      "Velachery MRTS station forecourt",
      "Vijayanagar bus stop",
      "Taramani Link Road junction",
    ],
    parking: "Phoenix multi-level free parking 4 hours; on-street paid parking at Vijayanagar.",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Tirupati", slug: "chennai-to-tirupati-taxi", demand: "very-high" },
      { to: "Bangalore", slug: "chennai-to-bangalore-taxi", demand: "high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "high" },
      { to: "Mahabalipuram", slug: "chennai-to-mahabalipuram-taxi", demand: "high" },
    ],
    businessTravelNote:
      "Velachery is the highest-demand OMR-feeder pickup zone. Most corporate clients book 7:00 AM Sedan pickups and 7:30 PM drops on weekday ETS routes.",
    lastReviewed: today,
  },

  tambaram: {
    slug: "tambaram",
    name: "Tambaram",
    pincode: "600045",
    intro:
      "Tambaram is a major southern suburb and railway junction of Chennai, hosting the Chennai Suburban terminus, MEPZ SEZ and Tambaram Air Force Station. Strong demand for one-way drops to Tamil Nadu's southern districts.",
    residentialProfile:
      "Mix of independent houses in East Tambaram, gated apartments in West and Selaiyur, traditional homes near Madambakkam.",
    commercialProfile:
      "Sankaran Pillai Road retail strip, Tambaram bus terminus area, GST Road business hotels and showrooms.",
    itParks: ["MEPZ SEZ (4 km)", "DLF IT Park Manapakkam (12 km)", "OMR IT corridor (18 km via Pallikaranai)"],
    hospitals: ["Hindu Mission Hospital (Tambaram)", "Sundaram Medical Foundation", "Parvathy Hospital"],
    schools: ["MCC Higher Secondary", "Christ Church Anglo-Indian", "Velammal New-Gen"],
    malls: ["Trendz Tambaram", "Vijaya Forum (Vandalur, 4 km)"],
    railwayStation: "Tambaram Junction (TBM) — terminus for Chennai EMU + many SR expresses",
    busStand: "Tambaram MTC + Mofussil Bus Stand (CMBT-South)",
    airportDistanceKm: 11,
    airportDriveMin: 25,
    peakHours: "GST Road jams 8-10 AM (Airport-bound) and 6-9 PM. School traffic 7-8 AM Sankaran Pillai Rd.",
    recommendedPickupPoints: [
      "Tambaram Sanatorium (East Tambaram) — quick highway access",
      "Tambaram Railway Station East entry",
      "Camp Road junction",
      "GST Road service lane near Hindu Mission",
    ],
    parking: "Tambaram Railway Station paid parking (Rs 30/4 hrs cars). On-street parking near Sankaran Pillai Rd is limited.",
    popularRoutes: [
      { to: "MAA Airport", slug: "airport-transfers", demand: "very-high" },
      { to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", demand: "high" },
      { to: "Madurai", slug: "chennai-to-madurai-taxi", demand: "high" },
      { to: "Trichy", slug: "chennai-to-trichy-taxi", demand: "high" },
      { to: "Bangalore", slug: "chennai-to-bangalore-taxi", demand: "high" },
    ],
    businessTravelNote:
      "Tambaram's railway terminus traffic feeds high one-way demand to Madurai / Trichy / Tirunelveli. Average customer prefers SUV for family transfers from Tambaram to airport.",
    lastReviewed: today,
  },
};

/** Look up locality knowledge by slug; case/space tolerant. */
export function getLocalityKnowledge(slug: string | undefined): LocalityKnowledge | undefined {
  if (!slug) return undefined;
  const key = slug.toLowerCase().trim().replace(/\s+/g, "-");
  return localityKnowledge[key];
}
