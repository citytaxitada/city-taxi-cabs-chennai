import { SITE_CONTENT_REVISED } from "./contentRevision";
/**
 * District Knowledge — Phase 1 SEO/AEO v3 (Section H).
 *
 * Curated factual data for Tamil Nadu authority district pages. Keyed by
 * lower-cased district slug (matches the dynamic /tamil-nadu/:district route).
 * Pages without an entry fall through to the existing TNLocationPage
 * template — purely additive, zero regression.
 *
 * Batch B3 (2026-06-30): added 10 districts focused on travel/transportation
 * intent. New optional fields (pilgrimageTravel, businessTravel, medicalTravel,
 * recommendedVehicles, travelTips) hydrate the DistrictKnowledgeBlock only
 * when present, so the original 3 entries (madurai, coimbatore, kanchipuram)
 * remain functional without modification.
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
  // Optional travel/transportation extensions (Batch B3+)
  pilgrimageTravel?: string;
  businessTravel?: string;
  medicalTravel?: string;
  recommendedVehicles?: string;
  travelTips?: string[];
}

const today = SITE_CONTENT_REVISED;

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

  // ===== Batch B3 (2026-06-30): travel/transportation-focused authority hubs =====

  tiruchirappalli: {
    slug: "tiruchirappalli",
    name: "Tiruchirappalli",
    introduction:
      "Tiruchirappalli — Trichy — sits at the geographic centre of Tamil Nadu on the Kaveri river, anchored by the Rockfort Ucchi Pillayar Temple and the Srirangam Ranganathaswamy complex, the largest functioning Hindu temple in the world.",
    geography:
      "Central Tamil Nadu plains 330 km south-west of Chennai, divided by the Kaveri and its tributary Kollidam. The Rockfort granite outcrop rises 83 m over the old city; climate is hot-dry March-June and pleasant Nov-Feb.",
    economy:
      "BHEL heavy engineering, Ordnance Factory Tiruchirappalli, Golden Rock Railway Workshop, leather and fabricated metal products, education and medical hub.",
    industries: ["Heavy engineering (BHEL)", "Defence & ordnance", "Railway engineering", "Leather goods", "Higher education (NIT Trichy)"],
    tourism: ["Rockfort Ucchi Pillayar Temple", "Srirangam Ranganathaswamy Temple", "Jambukeswarar Thiruvanaikaval", "Vekkaliamman Temple", "Kallanai (Grand Anicut) dam"],
    famousFood: ["Tirunelveli-style halwa (legacy shops)", "Kaikari biryani", "Malaikottai bonda", "Filter coffee at Mambalam Mess"],
    famousTemples: ["Sri Ranganathaswamy Temple, Srirangam", "Jambukeswarar Akilandeswari, Thiruvanaikaval", "Ucchi Pillayar Rockfort", "Samayapuram Mariamman (15 km)"],
    airports: ["Tiruchirappalli International Airport (TRZ) — 7 km from city, direct flights to Singapore, Dubai, Sharjah, Kuala Lumpur, Colombo"],
    railwayStations: ["Tiruchirappalli Junction (TPJ) — divisional HQ of Southern Railway", "Srirangam (SRGM)", "Golden Rock (GOC)"],
    nationalHighways: ["NH38 (Trichy-Karur-Coimbatore)", "NH83 (Trichy-Dindigul)", "NH81 (Trichy-Chidambaram)", "NH136 (Trichy-Thanjavur)"],
    busTerminals: ["Chathiram Bus Stand (city)", "Central Bus Stand (long-distance)", "Srirangam Bus Stand"],
    nearbyDistricts: ["Karur", "Perambalur", "Pudukkottai", "Thanjavur", "Ariyalur"],
    popularChennaiRoutes: [
      { label: "Chennai to Trichy Taxi", slug: "chennai-to-trichy-taxi" },
      { label: "Chennai to Thanjavur Taxi", slug: "chennai-to-thanjavur-taxi" },
      { label: "Chennai to Kumbakonam Taxi", slug: "chennai-to-kumbakonam-taxi" },
    ],
    localRentalAvailable: true,
    outstationNote:
      "Chennai-Trichy is a 5.5-6 hour drive via NH32 (NH45) through Villupuram, Ulundurpet and Perambalur. Most bookings combine Srirangam darshan with onward Thanjavur or Rameswaram legs — a Sedan handles a 4-person family trip comfortably.",
    pilgrimageTravel:
      "Srirangam (one of 108 Divya Desams) and the Pancharanga Kshetrams draw year-round Vaishnavite pilgrims; Samayapuram Mariamman pulls heavy footfall on Aadi Tuesdays and Fridays. Many Chennai families combine Trichy with Thanjavur Brihadeeswarar and Velankanni on a 2-3 day circuit.",
    businessTravel:
      "BHEL Trichy, the Ordnance Factory and the SIDCO industrial estate at Thuvakudi pull regular business visitors; NIT Trichy hosts national-level academic conferences. Most corporate trips fly into TRZ and use a Sedan or SUV for plant visits within a 25 km radius.",
    medicalTravel:
      "Trichy is a regional medical hub anchored by Kauvery Hospital, Apollo Speciality, ABC Hospital and the Mahatma Gandhi Memorial Government Hospital — patients from Pudukkottai, Karur and Perambalur travel in for cardiac, oncology and orthopaedic care.",
    recommendedVehicles:
      "Sedan (Etios/Dzire) for a 1-4 passenger temple day-trip; SUV (Innova/Crysta) for 5-7 passenger family pilgrimages or onward Thanjavur-Velankanni legs; Tempo Traveller for 12-17 passenger Pancharanga group tours.",
    travelTips: [
      "Srirangam darshan is best between 6:30 AM and 9 AM before the granite courtyards heat up.",
      "Carry temple-appropriate attire — dhoti or veshti for men is preferred at Srirangam sanctum entry.",
      "Trichy summers (April-June) routinely cross 40°C; insist on a cab with strong AC and start outstation legs before 6 AM.",
      "Kallanai dam is a 50 km round trip from the city — combine with a Thiruvanaikaval visit on the same morning.",
    ],
    lastReviewed: today,
  },

  salem: {
    slug: "salem",
    name: "Salem",
    introduction:
      "Salem is a steel and textiles city in western Tamil Nadu, ringed by the Shevaroy (Yercaud), Nagaramalai, Jeragamalai and Kanjamalai hills. It functions as the road-and-rail pivot between Chennai, Bengaluru, Coimbatore and Yercaud hill station.",
    geography:
      "Salem district lies 340 km south-west of Chennai on the NH44 (Chennai-Bengaluru-Salem) corridor, at 278 m elevation with surrounding hills moderating temperature. The Sarabanga river drains the plains.",
    economy:
      "Salem Steel Plant (SAIL), magnesite mining, sago and tapioca processing, handloom silver anklets, textile spinning and a growing engineering-college cluster.",
    industries: ["Steel (SAIL Salem)", "Magnesite & bauxite mining", "Sago/tapioca processing", "Handloom silver ornaments", "Poultry & dairy"],
    tourism: ["Yercaud hill station (32 km, Shevaroy Hills)", "Kiliyur Falls", "Botanical Garden, Yercaud", "Mettur Dam (50 km)", "Kottai Mariamman Temple"],
    famousFood: ["Salem thattu vadai set", "Sago payasam", "Magizhampoo halwa", "Salem-style mutton biryani"],
    famousTemples: ["Sugavaneshwarar Temple, Salem", "Kottai Mariamman Temple", "Servaroyan Temple, Yercaud (hilltop)", "Sukavaneswarar Kovil"],
    airports: ["Salem Airport (SXV) — 15 km, limited regional flights; Coimbatore (CJB, 160 km) and Bengaluru (BLR, 215 km) are the practical international gateways"],
    railwayStations: ["Salem Junction (SA) — major SR junction", "Salem Town (SXT)", "Omalur (OML)"],
    nationalHighways: ["NH44 (Chennai-Bengaluru-Salem-Madurai)", "NH544 (Salem-Coimbatore-Kochi)", "NH79 (Salem-Ulundurpet)"],
    busTerminals: ["New Bus Stand (Meyyanur)", "Old Bus Stand (Anna Bus Stand)"],
    nearbyDistricts: ["Namakkal", "Dharmapuri", "Krishnagiri", "Erode", "Kallakurichi"],
    popularChennaiRoutes: [
      { label: "Chennai to Salem Taxi", slug: "chennai-to-salem-taxi" },
      { label: "Chennai to Yercaud Taxi", slug: "chennai-to-yercaud-taxi" },
      { label: "Chennai to Coimbatore Taxi", slug: "chennai-to-coimbatore-taxi" },
    ],
    localRentalAvailable: true,
    outstationNote:
      "Chennai-Salem is a 5-6 hour drive via NH48 to Krishnagiri and NH44 south. Salem is the natural overnight halt before Yercaud — the 20-hairpin ghat road needs an SUV with fresh tyres and a driver familiar with hill descents.",
    pilgrimageTravel:
      "Sugavaneshwarar and the Kottai Mariamman are the principal city temples; the Servaroyan hilltop shrine at Yercaud opens annually during the May summer festival. Many Chennai families combine Salem with the 60 km Arthanareeswarar (Tiruchengode) ardhanarishvara hilltop temple.",
    businessTravel:
      "SAIL Salem Steel Plant, the magnesite mines and the engineering-college belt (Sona, Vinayaka Mission) drive corporate travel. Most business riders book a Sedan from the airport or rail junction for in-city movement and an SUV for plant visits in Omalur or Mettur.",
    medicalTravel:
      "Vinayaka Missions Hospital, SKS Hospital and Manipal Hospital Salem serve patients from Namakkal, Dharmapuri and Krishnagiri; cardiac and orthopaedic referrals from the surrounding belt are routine.",
    recommendedVehicles:
      "Sedan for Salem city and same-day Chennai-Salem round trips; SUV (Innova/Crysta) for the Yercaud ghat and family stays; Tempo Traveller for college-batch reunions or 12+ pilgrimage groups.",
    travelTips: [
      "Avoid Yercaud ghat descent after dusk — visibility drops sharply on the unlit hairpins.",
      "Mettur dam is most photogenic when the shutters are open (typically Aug-Oct after the south-west monsoon).",
      "NH44 Krishnagiri-Salem stretch has multiple FASTag toll plazas — keep the wallet topped up before departure.",
    ],
    lastReviewed: today,
  },

  vellore: {
    slug: "vellore",
    name: "Vellore",
    introduction:
      "Vellore is north Tamil Nadu's medical-tourism capital, anchored by Christian Medical College (CMC) and the 16th-century Vellore Fort. It also houses the gold-plated Sripuram Mahalakshmi Temple and the gateway monastery town of Yelagiri Hills.",
    geography:
      "Vellore lies on the Palar river basin 140 km west of Chennai on the NH48 Chennai-Bengaluru corridor. Surrounded by the Eastern Ghats with Yelagiri (1,110 m) and Jawadhu Hills to the south-west.",
    economy:
      "Medical services (CMC ecosystem), leather processing in nearby Ranipet and Ambur, defence (Vellore Cantonment), education (VIT University, Katpadi) and the gold-temple pilgrimage economy at Sripuram.",
    industries: ["Healthcare (CMC, Apollo, Naruvi)", "Leather tanning (Ranipet-Ambur cluster)", "Higher education (VIT)", "Defence", "Match-box & silk weaving"],
    tourism: ["Sripuram Golden Temple (Thirumalaikodi)", "Vellore Fort & Jalakandeswarar Temple", "Government Museum (Fort)", "Yelagiri Hills (60 km)", "Amirthi Forest"],
    famousFood: ["Ambur-style biryani (Star, Ambur Star)", "Vaniyambadi biryani", "Vellore filter coffee", "Vellore halwa"],
    famousTemples: ["Sripuram Mahalakshmi Golden Temple", "Jalakandeswarar Temple (inside Vellore Fort)", "Balamathi Murugan Temple", "Ratnagiri Murugan (Vellore-Yelagiri belt)"],
    airports: ["Chennai International Airport (MAA) — 140 km via NH48 is the primary gateway", "Bengaluru Kempegowda (BLR) — 220 km is the western alternative"],
    railwayStations: ["Katpadi Junction (KPD) — major Chennai-Bengaluru artery", "Vellore Cantonment (VLR)", "Vellore Town"],
    nationalHighways: ["NH48 (Chennai-Bengaluru)", "NH75 (Vellore-Krishnagiri)", "NH716 (Vellore-Tiruvannamalai-Villupuram)"],
    busTerminals: ["Vellore New Bus Stand (Bagayam)", "Katpadi Bus Stand"],
    nearbyDistricts: ["Ranipet", "Tirupathur", "Tiruvannamalai", "Krishnagiri", "Chittoor (AP)"],
    popularChennaiRoutes: [
      { label: "Chennai to Vellore Taxi", slug: "chennai-to-vellore-taxi" },
      { label: "Chennai to Yelagiri Taxi", slug: "chennai-to-yelagiri-taxi" },
      { label: "Chennai to Tiruvannamalai Taxi", slug: "chennai-to-tiruvannamalai-taxi" },
    ],
    localRentalAvailable: true,
    outstationNote:
      "Chennai-Vellore is a 2.5-3 hour drive via NH48 (Chennai-Sriperumbudur-Walajapet-Vellore). CMC appointment patients usually book a 6 AM Chennai pickup to reach OPD registration by 9 AM; same-day round-trip with airport drop on return is the most common pattern.",
    pilgrimageTravel:
      "Sripuram Golden Temple is the marquee destination — open 8 AM-8 PM with mandatory dress code and no electronics inside the star path. Most Chennai pilgrims pair it with the Jalakandeswarar (Vellore Fort) and the Arunachaleswarar at Tiruvannamalai (85 km onward).",
    businessTravel:
      "VIT University, the Ranipet-Ambur leather cluster and CMC's research wings generate steady corporate trips. Sedan is preferred for in-city movement; SUV for Ranipet plant visits which sit 20-25 km east on NH48.",
    medicalTravel:
      "CMC Vellore is one of India's top three multi-speciality hospitals — heavy inbound from West Bengal, Bangladesh, the Northeast and the Middle East. Apollo KH, Naruvi and Sri Narayani Hospital handle elective and emergency care. Always pre-book an SUV for wheelchair-accessible airport pickup with a confirmed return time.",
    recommendedVehicles:
      "Sedan (Etios/Dzire) for the Chennai-Vellore day round trip and CMC OPD runs; SUV (Innova/Crysta) for medical patients with attendants and luggage, or for the Yelagiri ghat; Tempo Traveller for VIT alumni reunions or multi-family pilgrimage groups.",
    travelTips: [
      "Sripuram bans cameras, phones and electronics beyond the entry gate — leave them locked in the cab.",
      "CMC OPD registration windows shut by 11:30 AM on weekdays; plan a 6 AM Chennai departure.",
      "NH48 has two electronic toll plazas (Sriperumbudur and Walajapet) — keep FASTag balance ready.",
      "Ambur biryani stops on NH48 are ideal for a return-leg dinner halt.",
    ],
    lastReviewed: today,
  },

  tirunelveli: {
    slug: "tirunelveli",
    name: "Tirunelveli",
    introduction:
      "Tirunelveli — affectionately Nellai — is southern Tamil Nadu's commercial and educational capital on the banks of the Thamirabarani river, famous worldwide for its iru-thalai-mangai halwa and the Nellaiappar-Kanthimathi twin temple.",
    geography:
      "650 km south of Chennai on the NH44 corridor, flanked by the Western Ghats (Mahendragiri, Agastyarkoodam) to the west. The Thamirabarani is the only perennial river in southern Tamil Nadu, making the district unusually green.",
    economy:
      "Education (MS University, Government Medical College), Tuticorin Port-linked logistics, paddy and banana cultivation, halwa GI export, wind-energy belt at Aralvaimozhi.",
    industries: ["Wind power generation", "Halwa (Iruttu Kadai)", "Paddy & banana", "Higher education", "Cement (Madras Cements satellite)"],
    tourism: ["Nellaiappar Temple", "Courtallam (Kutralam) Falls — 60 km", "Manimuthar Dam", "Papanasam Falls", "Kalakkad Mundanthurai Tiger Reserve"],
    famousFood: ["Tirunelveli halwa (Iruttu Kadai)", "Sirumalai-banana payasam", "Nellai parotta", "Pothi sappadu", "Naatu kozhi kuzhambu"],
    famousTemples: ["Nellaiappar–Kanthimathi Temple", "Sankaranarayanar Kovil (Sankarankoil)", "Krishnapuram Venkatachalapathy", "Tiruchendur Murugan (60 km)"],
    airports: ["Tuticorin Airport (TCR) — 40 km is the closest", "Madurai International (IXM) — 165 km", "Thiruvananthapuram (TRV) — 120 km is convenient for the Kanyakumari belt"],
    railwayStations: ["Tirunelveli Junction (TEN) — principal southern terminus", "Palayamkottai (PYK)"],
    nationalHighways: ["NH44 (Madurai-Kanyakumari corridor)", "NH138 (Tirunelveli-Tiruchendur)", "NH944 (Tirunelveli-Tenkasi-Sengottai)"],
    busTerminals: ["Tirunelveli New Bus Stand (Veinthankulam)", "Palayamkottai Bus Stand"],
    nearbyDistricts: ["Tenkasi", "Thoothukudi", "Kanniyakumari", "Virudhunagar"],
    popularChennaiRoutes: [
      { label: "Chennai to Tirunelveli Taxi", slug: "chennai-to-tirunelveli-taxi" },
      { label: "Chennai to Kanyakumari Taxi", slug: "chennai-to-kanyakumari-taxi" },
      { label: "Chennai to Madurai Taxi", slug: "chennai-to-madurai-taxi" },
    ],
    localRentalAvailable: true,
    outstationNote:
      "Chennai-Tirunelveli is a 10-11 hour drive via NH32-NH38-NH44; most riders prefer an overnight 9 PM Chennai departure and a 7 AM Nellaiappar darshan. An SUV is recommended for the long single-driver journey.",
    pilgrimageTravel:
      "Nellaiappar (one of the Pancha Sabhai temples — Tamira Sabhai) and Sankarankoil are the district anchors. The Navathirupathi (9 Vishnu temples on the Thamirabarani) and Tiruchendur Murugan are the most-booked add-on circuits — plan 2 nights minimum from Chennai.",
    businessTravel:
      "MS University, the wind-energy belt around Aralvaimozhi and Tuticorin port logistics drive most corporate trips. Sedan is sufficient for in-city; SUV for Aralvaimozhi/Tuticorin (50-60 km legs).",
    medicalTravel:
      "Government Tirunelveli Medical College Hospital is the regional tertiary referral; Galaxy Hospitals and Pothigai Hospital handle private elective care for the Tenkasi-Thoothukudi belt.",
    recommendedVehicles:
      "SUV (Innova/Crysta) is the default for Chennai-Tirunelveli given the 650 km distance and overnight driving; Tempo Traveller for 12-17 passenger Nellai-Tiruchendur-Kanyakumari pilgrimage tours.",
    travelTips: [
      "Iruttu Kadai halwa is sold only after 8 PM at the Nellaiappar east-tower outlet — plan dinner around it.",
      "Courtallam falls peak between June and September; verify with police pickets before bathing — flows can swell within minutes.",
      "Long Chennai-Tirunelveli runs need a dual-driver SUV booking to stay within 8-hour driving limits.",
    ],
    lastReviewed: today,
  },

  thanjavur: {
    slug: "thanjavur",
    name: "Thanjavur",
    introduction:
      "Thanjavur — the rice bowl of Tamil Nadu and the Chola dynasty's medieval capital — is a UNESCO heartland built around the 1,000-year-old Brihadeeswarar Temple, the bronze-icon workshops of Swamimalai and the Saraswathi Mahal library.",
    geography:
      "Cauvery delta district 320 km south of Chennai, almost flat, criss-crossed by the Kollidam, Vennaru and Vadavar irrigation channels. Tropical climate, with the south-west and north-east monsoons feeding the paddy economy.",
    economy:
      "Cauvery-irrigated paddy cultivation, Thanjavur painting and bronze idol craft, classical-music tourism, art and culture education (Tamil University), pump-set manufacturing.",
    industries: ["Paddy & rice milling", "Thanjavur painting & bronze icons (Swamimalai)", "Veena making", "Pump-sets", "Cultural tourism"],
    tourism: ["Brihadeeswarar Temple (UNESCO)", "Thanjavur Maratha Palace & Art Gallery", "Saraswathi Mahal Library", "Swamimalai bronze workshops", "Thirumayam-Pudukkottai belt"],
    famousFood: ["Thanjavur degree filter coffee", "Pori urundai", "Adirasam", "Kola urundai", "Kumbakonam-style filter coffee"],
    famousTemples: ["Brihadeeswarar (Peruvudaiyar Kovil)", "Swamimalai Murugan (one of 6 Padai Veedu)", "Punnainallur Mariamman", "Airavatesvara, Darasuram (35 km, UNESCO)"],
    airports: ["Tiruchirappalli International (TRZ) — 60 km is the practical airport", "Madurai (IXM) — 200 km is the long alternative"],
    railwayStations: ["Thanjavur Junction (TJ)", "Thanjavur East", "Kumbakonam (KMU, 40 km)"],
    nationalHighways: ["NH36 (Thanjavur-Nagapattinam)", "NH136 (Trichy-Thanjavur)", "NH83 (Thanjavur-Madurai via Pudukkottai)"],
    busTerminals: ["New Bus Stand (Karanthai)", "Old Bus Stand (city)"],
    nearbyDistricts: ["Tiruchirappalli", "Pudukkottai", "Nagapattinam", "Mayiladuthurai", "Ariyalur"],
    popularChennaiRoutes: [
      { label: "Chennai to Thanjavur Taxi", slug: "chennai-to-thanjavur-taxi" },
      { label: "Chennai to Kumbakonam Taxi", slug: "chennai-to-kumbakonam-taxi" },
      { label: "Chennai to Trichy Taxi", slug: "chennai-to-trichy-taxi" },
    ],
    localRentalAvailable: true,
    outstationNote:
      "Chennai-Thanjavur is a 7 hour drive via NH32 (Tindivanam-Villupuram-Ulundurpet) and NH36. Most Chennai bookings are temple-and-bronze tours combining Thanjavur, Kumbakonam and Darasuram across 2 days — pre-book an SUV for the multi-stop route.",
    pilgrimageTravel:
      "Brihadeeswarar morning abhishekam (6-7 AM) and the Navagraha temple circuit (Suryanar-Thingaloor-Vaitheeswaran etc.) around Kumbakonam form the dominant pilgrimage flow. Mahamaham bathing at Kumbakonam (every 12 years) creates the heaviest taxi demand.",
    businessTravel:
      "Tamil University, the bronze-craft GI cluster at Swamimalai and the rice-milling belt drive moderate corporate travel; defence cooperative orders for Thanjavur paintings also bring institutional buyers.",
    medicalTravel:
      "Thanjavur Medical College Hospital and Meenakshi Mission satellite drive regional referrals; advanced tertiary care still routes via Trichy (Kauvery, Apollo) — keep Trichy airport on speed-dial.",
    recommendedVehicles:
      "SUV (Innova/Crysta) for Chennai-Thanjavur with onward Kumbakonam/Navagraha legs; Sedan for solo cultural tourists; Tempo Traveller for Navagraha pilgrimage groups (typically 12-15 people, 2-day itinerary).",
    travelTips: [
      "Brihadeeswarar bans tripods; the Vimana shadow trick is best photographed between 10 AM and 12 noon.",
      "Navagraha circuits are best done on a Sunday or full-moon day for shorter darshan queues.",
      "Carry small denominations for Swamimalai bronze workshops; many craftsmen operate without card terminals.",
    ],
    lastReviewed: today,
  },

  tirupur: {
    slug: "tirupur",
    name: "Tiruppur",
    introduction:
      "Tiruppur (Tirupur) is India's knitwear-export capital — over 60% of the country's cotton hosiery exports ship from its 6,000+ knitting, dyeing and garment units, anchored on the Noyyal river between Coimbatore and Erode.",
    geography:
      "Western Tamil Nadu plains on NH544 between Coimbatore (50 km west) and Erode (50 km east). Hot, dry climate; the Noyyal and Amaravathi are the principal watercourses; Bhavanisagar reservoir is the irrigation lifeline.",
    economy:
      "Cotton knitwear exports (Dollar, Eastman, Poppys), garment processing, ginning and spinning, ancillary dyeing units, logistics around the Tiruppur dry port.",
    industries: ["Knitwear & hosiery exports", "Garment processing", "Spinning mills", "Dyeing & finishing", "Textile machinery"],
    tourism: ["Avinashi Lingeswarar Temple (15 km)", "Sivanmalai Murugan Temple", "Tiruppur Kumaran Memorial", "Amaravathi reservoir (Tirupur-Udumalpet belt)"],
    famousFood: ["Tirupur Kola urundai", "Kongu-style chicken kulambu", "Pallipalayam chicken", "Sigappu kolambu", "Filter coffee"],
    famousTemples: ["Avinashi Lingeswarar", "Sivanmalai Subramaniaswamy", "Pavalakkaaran Pettai Mariamman", "Tirumuruganpoondi Murugan"],
    airports: ["Coimbatore International (CJB) — 60 km is the everyday gateway for buyers and merchandisers"],
    railwayStations: ["Tiruppur Railway Station (TUP) — Chennai-Coimbatore main line", "Avinashi (AVS)"],
    nationalHighways: ["NH544 (Salem-Coimbatore-Kochi)", "NH381A (Avinashi-Ooty)"],
    busTerminals: ["Tiruppur New Bus Stand", "Tiruppur Old Bus Stand"],
    nearbyDistricts: ["Coimbatore", "Erode", "Karur", "The Nilgiris"],
    popularChennaiRoutes: [
      { label: "Chennai to Coimbatore Taxi", slug: "chennai-to-coimbatore-taxi" },
      { label: "Chennai to Erode Taxi", slug: "chennai-to-erode-taxi" },
      { label: "Chennai to Ooty Taxi", slug: "chennai-to-ooty-taxi" },
    ],
    localRentalAvailable: true,
    outstationNote:
      "Chennai-Tiruppur is best routed via Coimbatore (8 hour drive via NH44-NH544). Most riders combine Tiruppur factory visits with a Coimbatore stay; airport pickups from CJB to Tiruppur factories take 75-90 minutes.",
    pilgrimageTravel:
      "Avinashi Lingeswarar (one of the Paadal Petra Sthalams) and Sivanmalai are the standard half-day temple circuit; international buyers frequently extend with a Marudhamalai-Perur visit in Coimbatore.",
    businessTravel:
      "Tiruppur is overwhelmingly a B2B destination — buying houses, merchandisers, compliance auditors and brand representatives fly into CJB and use Sedans for in-city movement and SUVs for multi-factory visits across Avinashi and Mangalam Road.",
    medicalTravel:
      "Sri Kumaran Hospitals, KMCH satellite and the Government Medical College handle most local care; complex cases route to PSG Hospitals or Kovai Medical Center in Coimbatore (50 km).",
    recommendedVehicles:
      "Sedan for solo buyer airport-hotel-factory runs; SUV (Innova/Crysta) for buyer groups with sample bags; Tempo Traveller for fashion-week buying trips coordinating 8-12 brand reps.",
    travelTips: [
      "Schedule factory visits between 10 AM and 4 PM — most knitwear units pause shipping in the late evening.",
      "Tiruppur summer heat (April-June) is severe; brief drivers on extended AC running and frequent water stops.",
      "Carry a printed factory address — Tiruppur unit addresses on Google Maps are often incomplete on the eastern by-pass.",
    ],
    lastReviewed: today,
  },

  erode: {
    slug: "erode",
    name: "Erode",
    introduction:
      "Erode — the 'Turmeric City' on the banks of the Cauvery and the Bhavani — is the western Tamil Nadu hub for turmeric trade, handloom textiles and the confluence-pilgrimage town of Bhavani (Sangameswarar Temple, the second Triveni after Prayag).",
    geography:
      "Western Tamil Nadu plains between Coimbatore and Salem on NH544/NH81. The Cauvery, Bhavani and Noyyal converge in the district; Bhavanisagar reservoir is the major irrigation source.",
    economy:
      "Turmeric trading and processing (Erode is Asia's largest turmeric market), handloom and powerloom textiles, oil milling, electroplating, leather, dairy.",
    industries: ["Turmeric trade", "Handloom & powerloom textiles", "Oil milling", "Leather", "Electroplating"],
    tourism: ["Sangameswarar Temple, Bhavani", "Periyar Memorial House", "Vellode Birds Sanctuary", "Thindal Murugan Temple", "Bhavanisagar Dam"],
    famousFood: ["Erode-style chicken biryani", "Bhavani turmeric milk", "Kongu chicken kulambu", "Manaparai murukku", "Filter coffee"],
    famousTemples: ["Sangameswarar Temple, Bhavani (Triveni Sangamam)", "Thindal Murugan", "Arudra Kabaleeswarar, Erode Fort", "Periya Mariamman, Chennimalai"],
    airports: ["Coimbatore International (CJB) — 90 km is the closest international gateway", "Salem (SXV) — 65 km for limited domestic"],
    railwayStations: ["Erode Junction (ED) — major SR junction with all-night halts", "Bhavani (BVI)"],
    nationalHighways: ["NH544 (Salem-Coimbatore-Kochi)", "NH81 (Erode-Chidambaram via Karur-Trichy)"],
    busTerminals: ["Erode New Bus Stand (Surampatti)", "Bhavani Bus Stand"],
    nearbyDistricts: ["Coimbatore", "Tiruppur", "Karur", "Namakkal", "Salem"],
    popularChennaiRoutes: [
      { label: "Chennai to Erode Taxi", slug: "chennai-to-erode-taxi" },
      { label: "Chennai to Salem Taxi", slug: "chennai-to-salem-taxi" },
      { label: "Chennai to Coimbatore Taxi", slug: "chennai-to-coimbatore-taxi" },
    ],
    localRentalAvailable: true,
    outstationNote:
      "Chennai-Erode is a 7-8 hour drive via NH48-NH44 (Krishnagiri-Salem) then NH544 west. Many bookings combine an Erode turmeric-market visit with the Bhavani Sangameswarar Triveni darshan — a Sedan handles a 1-day round trip from Coimbatore.",
    pilgrimageTravel:
      "The Bhavani Sangameswarar Temple (confluence of Cauvery, Bhavani and the mythic Amudha Nadhi) is the headline pilgrimage stop; pair it with Thindal Murugan and Chennimalai's Periya Mariamman for a half-day circuit.",
    businessTravel:
      "Turmeric-trade buyers, handloom merchandisers from Tiruppur-Karur, and edible-oil distributors form the bulk of business travel. Sedan is sufficient inside the city; SUV for the Bhavanisagar belt and Chennimalai cooperative weaver visits.",
    medicalTravel:
      "Government Erode Medical College Hospital and Lotus Eye Care anchor local care; complex tertiary cases route to KMCH and PSG Hospitals in Coimbatore (90 km west).",
    recommendedVehicles:
      "Sedan for solo turmeric-market visits and family-of-four temple runs; SUV for Bhavanisagar/Chennimalai loops; Tempo Traveller for cooperative-society weaver tours.",
    travelTips: [
      "Erode turmeric market opens at 6 AM — early arrival catches the freshest auctions; closes by 11 AM.",
      "Bhavani temple is closed midday (12-4 PM); plan arrival before 11 AM or after 4 PM.",
      "Bhavanisagar dam-overflow weeks (Aug-Oct) attract heavy weekend crowds — book vehicles in advance.",
    ],
    lastReviewed: today,
  },

  dindigul: {
    slug: "dindigul",
    name: "Dindigul",
    introduction:
      "Dindigul — the gateway to Kodaikanal hill station and home to the legendary Dindigul biryani — sits at the foothills of the Sirumalai range, anchored by the granite Dindigul Rock Fort that rises 280 m over the plains.",
    geography:
      "South-central Tamil Nadu plains 420 km south-west of Chennai, between Madurai (65 km south) and Karur (90 km north). The Sirumalai, Kodaikanal and Palni hills frame the western edge.",
    economy:
      "Tannery and leather (a SIDCO leather cluster), lock manufacturing (Dindigul Locks — GI tagged), grape and coffee plantations on Sirumalai, biryani-tourism micro-economy, spinning mills.",
    industries: ["Dindigul lock manufacturing", "Leather & tanning", "Coffee & grape plantations", "Spinning mills", "Tobacco curing"],
    tourism: ["Dindigul Rock Fort", "Sirumalai Hills (40 km)", "Kodaikanal hill station (60 km west)", "Palani Murugan Temple (60 km)", "Begambur Mosque"],
    famousFood: ["Dindigul Thalappakatti biryani", "Sirumalai chinna naadan banana", "Dindigul mutton chukka", "Sundakkai vatha kuzhambu"],
    famousTemples: ["Abirami Amman Temple (Rock Fort base)", "Begampur Veera Anjaneyar", "Palani Dhandayuthapani Swamy (60 km — one of Arupadai Veedu)", "Kottai Murugan, Dindigul"],
    airports: ["Madurai International (IXM) — 65 km is the primary airport", "Tiruchirappalli (TRZ) — 130 km is the alternate"],
    railwayStations: ["Dindigul Junction (DG)", "Ambathurai (ABI)"],
    nationalHighways: ["NH44 (Salem-Madurai-Kanyakumari)", "NH83 (Trichy-Dindigul-Theni-Bodi)"],
    busTerminals: ["Dindigul New Bus Stand (Palani Road)", "Old Bus Stand (city)"],
    nearbyDistricts: ["Madurai", "Karur", "Theni", "Tiruchirappalli", "Tiruppur"],
    popularChennaiRoutes: [
      { label: "Chennai to Dindigul Taxi", slug: "chennai-to-dindigul-taxi" },
      { label: "Chennai to Kodaikanal Taxi", slug: "chennai-to-kodaikanal-taxi" },
      { label: "Chennai to Madurai Taxi", slug: "chennai-to-madurai-taxi" },
    ],
    localRentalAvailable: true,
    outstationNote:
      "Chennai-Dindigul is a 7-7.5 hour drive via NH32-NH38-NH44. Most Chennai families use Dindigul as the dinner-biryani stop before the Kodaikanal ghat climb — book an SUV for the 60 km hairpin section to Kodai.",
    pilgrimageTravel:
      "Palani Dhandayuthapani (one of the six Arupadai Veedu Murugan shrines) is the dominant pilgrimage anchor — typical itinerary is Chennai-Dindigul-Palani (1 night) with onward Madurai or Kodaikanal. Thaipusam and Panguni Uthiram drive peak demand.",
    businessTravel:
      "Lock-manufacturing units in Yagappa Nagar, SIDCO leather and the Sirumalai coffee belt drive small but steady B2B trips; agri-procurement teams for grape and banana also book in Dec-Feb.",
    medicalTravel:
      "Government Dindigul Medical College Hospital, Apollo KH Dindigul and Vidhya Hospital handle most local care; cardiac and oncology referrals usually route to Madurai's Meenakshi Mission or Apollo Specialty.",
    recommendedVehicles:
      "Sedan for in-city and Palani day-trips; SUV (Innova/Crysta) mandatory for the Kodaikanal ghat with strong engine braking; Tempo Traveller for Palani-Madurai-Kodai group tours.",
    travelTips: [
      "Original Thalappakatti biryani is best at the Palani Road branches — peak rush 1 PM and 8 PM.",
      "Kodaikanal entry now requires an e-pass on weekends per the Kodai municipality circular — verify before departure.",
      "Palani hilltop access via the rope-car shortens darshan; sandalwood mountain abhishekam slots fill before 8 AM.",
    ],
    lastReviewed: today,
  },

  kanniyakumari: {
    slug: "kanniyakumari",
    name: "Kanniyakumari",
    introduction:
      "Kanniyakumari is the southern tip of mainland India, where the Bay of Bengal, Arabian Sea and Indian Ocean visibly meet at the Triveni Sangam. It draws sunrise-sunset tourists, the Vivekananda Rock Memorial pilgrim flow and Catholic Marian devotees at the Our Lady of Ransom Basilica.",
    geography:
      "Southernmost Tamil Nadu district 700 km from Chennai, bordered by Kerala on the west; Western Ghats rise to 1,829 m at Agastyarkoodam. Tri-coastal climate with the heaviest rainfall coming from both south-west and north-east monsoons.",
    economy:
      "Tourism (sunrise-sunset and Vivekananda Rock), wind power (Aralvaimozhi pass — one of India's largest wind corridors), fisheries, rubber and clove plantations, palm-jaggery processing.",
    industries: ["Tourism & hospitality", "Wind power", "Marine fisheries", "Cloves, rubber & cashew", "Palm jaggery"],
    tourism: ["Vivekananda Rock Memorial", "Thiruvalluvar Statue (133 ft)", "Triveni Sangamam beach", "Padmanabhapuram Palace (35 km)", "Suchindram Thanumalayan Temple"],
    famousFood: ["Kumari fish meals", "Palm jaggery (panai vellam)", "Sothi (coconut-milk curry)", "Kerala-style appam-stew", "Plantain chips"],
    famousTemples: ["Bhagavathy Amman Temple, Kanyakumari", "Suchindram Thanumalayan", "Mandaikadu Bhagavathy", "Our Lady of Ransom Basilica"],
    airports: ["Thiruvananthapuram International (TRV, Kerala) — 90 km is the primary international gateway", "Tuticorin (TCR) — 145 km is the domestic alternate"],
    railwayStations: ["Kanniyakumari (CAPE) — terminus of the longest Indian Railways route (Vivek Express)", "Nagercoil Junction (NCJ)"],
    nationalHighways: ["NH44 (Srinagar-Kanyakumari, terminus)", "NH66 (Kanyakumari-Mumbai west-coast corridor)"],
    busTerminals: ["Kanyakumari Bus Stand", "Nagercoil Bus Stand (Vadasery)"],
    nearbyDistricts: ["Tirunelveli", "Thoothukudi", "Thiruvananthapuram (Kerala)"],
    popularChennaiRoutes: [
      { label: "Chennai to Kanyakumari Taxi", slug: "chennai-to-kanyakumari-taxi" },
      { label: "Chennai to Tirunelveli Taxi", slug: "chennai-to-tirunelveli-taxi" },
      { label: "Chennai to Madurai Taxi", slug: "chennai-to-madurai-taxi" },
    ],
    localRentalAvailable: true,
    outstationNote:
      "Chennai-Kanyakumari is 700 km — a single-day drive is impractical. Most riders break the journey at Madurai (overnight 1) and Kanyakumari (overnight 2), returning via Tirunelveli-Tiruchendur. An SUV with dual-driver is the standard configuration.",
    pilgrimageTravel:
      "Bhagavathy Amman (the virgin-goddess shrine that gives the cape its name), Suchindram Thanumalayan and the Vivekananda Rock Memorial form the principal Hindu circuit; Our Lady of Ransom Basilica draws Catholic pilgrims, especially during the December feast.",
    businessTravel:
      "Wind-energy operators (Aralvaimozhi pass), seafood-export agents and tourism-trade conferences drive modest business flows; most corporate riders fly into TRV (Thiruvananthapuram) and use an SUV cross-state.",
    medicalTravel:
      "Specialty referrals from Kanyakumari typically route to Nagercoil (Government Kanyakumari Medical College) or onward to Thiruvananthapuram for cardiac and oncology.",
    recommendedVehicles:
      "SUV (Innova/Crysta) mandatory for the 700 km Chennai outbound with dual-driver assignment; Tempo Traveller for 12-17 passenger pilgrimage groups doing the Madurai-Rameswaram-Kanyakumari-Tirunelveli circuit.",
    travelTips: [
      "Sunrise viewing slots at the Triveni shoreline fill by 5:30 AM — leave the hotel by 5 AM.",
      "Vivekananda Rock ferry operates roughly 8 AM-4 PM; queues are heaviest 10 AM-12 noon — head to the first ferry of the day.",
      "Carry a light woollen — sea winds at the rock memorial drop comfort temperature even in May.",
      "Cross-state Tamil Nadu-Kerala movement near Cape Comorin needs FASTag and the driver's all-India tourist permit copy.",
    ],
    lastReviewed: today,
  },

  thiruvallur: {
    slug: "thiruvallur",
    name: "Thiruvallur",
    introduction:
      "Thiruvallur is Chennai's north-western neighbour district, home to the ancient Veera Raghava Perumal Temple at Thiruvallur town, the Avadi defence-manufacturing belt, and the satellite-residential corridors of Avadi, Tiruverkadu and Tiruttani.",
    geography:
      "Coastal-plain district immediately north-west of Chennai, bounded by the Bay of Bengal in the east and Andhra Pradesh (Chittoor) in the north. The Cooum and Kosasthalaiyar rivers and the Poondi reservoir define the inland watershed.",
    economy:
      "Defence and heavy vehicles (Heavy Vehicles Factory Avadi, CVRDE), automotive ancillaries on the NH16 corridor, Chennai water supply (Poondi-Cholavaram-Red Hills network), satellite-residential expansion at Avadi-Tiruverkadu-Tiruvallur.",
    industries: ["Defence manufacturing (HVF Avadi, CVRDE)", "Automotive ancillaries", "Water reservoirs (Chennai supply)", "Cement & ceramics", "Residential real estate"],
    tourism: ["Veera Raghava Perumal Temple, Thiruvallur", "Tiruttani Subramanya Swamy Temple (one of Arupadai Veedu)", "Pulicat Lake bird sanctuary", "Poondi reservoir", "Avadi Heritage Centre"],
    famousFood: ["Tiruttani prasadam panchamirtham", "Avadi mutton biryani belt", "Pulicat fresh seafood meals"],
    famousTemples: ["Veera Raghava Perumal, Thiruvallur (one of 108 Divya Desams)", "Tiruttani Subramanya Swamy (Arupadai Veedu)", "Periya Pazhayanur Bhagavathy, Thiruvalangadu", "Vaikuntha Perumal, Uttiramerur (border)"],
    airports: ["Chennai International Airport (MAA) — 40-55 km depending on town, accessed via Outer Ring Road and NH16"],
    railwayStations: ["Tiruvallur (TRL) — Chennai-Arakkonam suburban and main line", "Tiruttani (TRT)", "Avadi (AVD)", "Arakkonam Junction (AJJ, border)"],
    nationalHighways: ["NH16 (Chennai-Kolkata, the AP-bound spine)", "NH716 (Tiruttani-Tirupati branch)"],
    busTerminals: ["Tiruvallur Bus Stand", "Avadi Bus Stand", "Tiruttani Bus Stand"],
    nearbyDistricts: ["Chennai", "Ranipet", "Vellore", "Chittoor (AP)"],
    popularChennaiRoutes: [
      { label: "Chennai to Tiruttani Taxi", slug: "chennai-to-tiruttani-taxi" },
      { label: "Chennai to Tirupati Taxi", slug: "chennai-to-tirupati-taxi" },
      { label: "Chennai to Sriperumbudur Taxi", slug: "chennai-to-sriperumbudur-taxi" },
    ],
    localRentalAvailable: true,
    outstationNote:
      "Thiruvallur town is 45 km from Chennai (1 hour via NH16); Tiruttani is 85 km (2 hours). Most Chennai pilgrim bookings are 1-day Tiruttani Murugan darshan trips combined with the Thiruvallur Veera Raghava Perumal stop. Sedan is sufficient for up to 4 passengers.",
    pilgrimageTravel:
      "Tiruttani Subramanya Swamy (one of the six Arupadai Veedu) is the marquee pilgrimage destination — Krithigai days (monthly), Aadi Krithigai and Vaikasi Visakham draw the heaviest crowds. Many Chennai families add Thiruvalangadu Bhagavathy and the Thiruvallur Veera Raghava Perumal as the standard 1-day circuit.",
    businessTravel:
      "Heavy Vehicles Factory Avadi, the CVRDE defence R&D campus and the NH16 industrial belt (Gummidipoondi, Manali) generate steady corporate movement; most trips originate from Chennai airport with Sedan/SUV in-city use.",
    medicalTravel:
      "Local care anchors at Government Thiruvallur Medical College Hospital and Saveetha Medical College Hospital (Thandalam); tertiary referrals route into the Chennai hospital corridor (Apollo, MIOT, Fortis Malar).",
    recommendedVehicles:
      "Sedan (Etios/Dzire) for the Tiruttani-Thiruvallur 1-day temple circuit; SUV (Innova/Crysta) for combined Tirupati-Tiruttani 2-day darshan; Tempo Traveller for 12-17 passenger Murugan-Perumal pilgrimage groups.",
    travelTips: [
      "Tiruttani temple closes 12:30-4 PM — plan morning darshan with a 6 AM Chennai start.",
      "Pulicat Lake bird-watching is best Nov-Feb at sunrise; carry binoculars and avoid weekend midday.",
      "NH16 northbound has heavy lorry traffic past Gummidipoondi — book an driver for the Tirupati corridor.",
    ],
    lastReviewed: today,
  },

  // ===== Batch B4 (2026-06-30): demand-ranked travel/transportation authority hubs =====

  krishnagiri: {
    slug: "krishnagiri",
    name: "Krishnagiri",
    introduction:
      "Krishnagiri sits on the Chennai-Bangalore NH44 corridor at the granite gateway of Tamil Nadu's northwest, anchored by the Krishnagiri fort hill and the Hosur industrial belt that hosts TVS, Ashok Leyland and Titan facilities.",
    geography:
      "Rocky plateau country 260 km west of Chennai on the Eastern Ghats fringe; elevations 300-600 m keep temperatures 4-5°C cooler than Chennai in summer. The Thenpennai (Ponnaiyar) river drains the district.",
    economy:
      "Automotive and auto-component manufacturing (Hosur), mango cultivation and pulp export, granite quarrying, silk and sericulture around Denkanikottai.",
    industries: ["Automotive & two-wheelers (Hosur)", "Electronics & EMS", "Mango pulp export", "Granite & building stone", "Sericulture"],
    tourism: ["Krishnagiri Dam & Reservoir Park", "Rayakottai Fort", "Kelavarapalli Dam", "Thally hills (weekend escape)", "Sri Chamarajasagar backwaters"],
    famousFood: ["Krishnagiri mango (GI-tagged Salem-Krishnagiri belt)", "Ragi mudde with country chicken", "Hosur-style biryani", "Sugarcane juice on NH44"],
    famousTemples: ["Chandra Choodeswarar Temple, Hosur", "Kaigal Falls Anjaneya (near border)", "Rayakottai Ranganatha Swamy", "Melumalai Murugan Temple"],
    airports: ["Kempegowda International Airport, Bengaluru (BLR) — 85 km from Hosur, primary air gateway", "Chennai International Airport (MAA) — 265 km for eastern district"],
    railwayStations: ["Hosur (HSRA) — on Bangalore-Salem line", "Krishnagiri has no direct rail; nearest is Dharmapuri (DPJ) 45 km"],
    nationalHighways: ["NH44 (Chennai-Bangalore-Kanyakumari golden quadrilateral)", "NH844 (Krishnagiri-Tiruvannamalai)", "NH77 (Hosur-Denkanikottai)"],
    busTerminals: ["Krishnagiri New Bus Stand", "Hosur Central Bus Stand (24/7 Bangalore services)"],
    nearbyDistricts: ["Dharmapuri", "Vellore", "Tiruvannamalai", "Bengaluru Rural (Karnataka)"],
    popularChennaiRoutes: [
      { label: "Chennai to Krishnagiri Taxi", slug: "chennai-to-krishnagiri-taxi" },
      { label: "Chennai to Hosur Taxi", slug: "chennai-to-hosur-taxi" },
      { label: "Chennai to Bangalore Taxi", slug: "chennai-to-bangalore-taxi" },
    ],
    localRentalAvailable: true,
    outstationNote:
      "Chennai-Krishnagiri is a 4-4.5 hour drive via NH48/NH44 through Sriperumbudur, Vellore and Vaniyambadi. Hosur onward adds 45 minutes. Bookings peak on Fridays for Bangalore weekend transfers; a Sedan handles a 1-4 pax business trip while Innova/Crysta suits weekend families continuing to Yelagiri or Bangalore.",
    pilgrimageTravel:
      "Local pilgrimage is modest — Melumalai Murugan and the Chandra Choodeswarar Sivan temple in Hosur are the main day-trip stops. Most Chennai groups treat Krishnagiri as a halt en route to Male Mahadeshwara (MM Hills) or Ghati Subramanya beyond the Karnataka border.",
    businessTravel:
      "Hosur SIPCOT and the surrounding auto/electronics cluster (TVS Motor, Ashok Leyland, Titan, Caterpillar, Delphi-TVS) generate the district's heaviest corporate volume. Fly BLR and use a Sedan/SUV for the 90-minute Hosur transfer, or take a Chennai-Hosur cab for door-to-door plant visits.",
    medicalTravel:
      "Government Krishnagiri Medical College Hospital serves the district; specialist referrals typically cross into Vellore CMC (110 km) or Bangalore (Manipal, Narayana). Hosur has Columbia Asia and Cloudnine for maternity care.",
    recommendedVehicles:
      "Sedan (Etios/Dzire) for 1-4 pax Hosur plant visits and Bangalore transfers; SUV (Innova/Crysta) for 5-7 pax weekend runs to Yelagiri, Hogenakkal or Bangalore; Tempo Traveller for corporate group offsites at Thally resorts.",
    travelTips: [
      "NH44 tolls between Chennai and Krishnagiri total roughly ₹450-500 one-way — factor into fare estimates.",
      "Hosur bypass is faster than city entry for anyone continuing to Bangalore.",
      "Peak mango-market season is May-June; Krishnagiri roadside stalls sell direct from orchards.",
      "Temperatures in Thally-Denkanikottai belt drop to 12-14°C in December — carry a light jacket for early-morning departures.",
    ],
    lastReviewed: today,
  },

  villupuram: {
    slug: "villupuram",
    name: "Villupuram",
    introduction:
      "Villupuram is the strategic road-rail junction where NH32 (the Chennai-Trichy artery) meets NH332 towards Pondicherry, making it the natural gateway to Auroville, Gingee Fort and the southern temple circuit.",
    geography:
      "Coastal plains district 160 km south of Chennai; Then Pennai river drains east. Flat terrain with the Gingee hills (Krishnagiri, Rajagiri, Chandrayandurg forts) as the only significant relief.",
    economy:
      "Sugarcane and paddy agriculture, cashew processing, cement (Ariyalur cluster spillover) and small-scale engineering; growing logistics presence due to the NH junction.",
    industries: ["Sugar mills (E.I.D. Parry Nellikuppam legacy)", "Cashew processing (Panruti belt spillover)", "Cement & building materials", "Handloom (Arni-Vandavasi border)"],
    tourism: ["Gingee Fort (ASI-protected triple hill fort)", "Sathanur Dam (via Thiruvannamalai)", "Melmalayanur Angalamman Temple", "Kaliyampoondi bird sanctuary"],
    famousFood: ["Villupuram idli-vada at bus-stand tiffin stalls", "Panruti cashew snacks", "Country-chicken kuzhambu", "Palm jaggery sweets"],
    famousTemples: ["Melmalayanur Angalaparameswari Temple", "Thiruvakkarai Vakrakaliamman", "Perumukkal Perumal", "Tindivanam Shiva-Vishnu twin temples"],
    airports: ["Puducherry Airport (PNY) — 40 km, limited flights", "Chennai International Airport (MAA) — 145 km, primary gateway"],
    railwayStations: ["Villupuram Junction (VM) — divisional HQ of Southern Railway", "Tindivanam (TMV)", "Vikravandi (VVN)"],
    nationalHighways: ["NH32 (Chennai-Trichy-Madurai)", "NH332 (Villupuram-Pondicherry)", "NH38 (Villupuram-Ulundurpet)"],
    busTerminals: ["Villupuram New Bus Terminus", "Tindivanam Bus Stand (Auroville/ECR feeder)"],
    nearbyDistricts: ["Kallakurichi", "Cuddalore", "Puducherry (UT)", "Tiruvannamalai", "Kanchipuram"],
    popularChennaiRoutes: [
      { label: "Chennai to Villupuram Taxi", slug: "chennai-to-villupuram-taxi" },
      { label: "Chennai to Tindivanam Taxi", slug: "chennai-to-tindivanam-taxi" },
      { label: "Chennai to Auroville Taxi", slug: "chennai-to-auroville-taxi" },
    ],
    localRentalAvailable: true,
    outstationNote:
      "Chennai-Villupuram is a 2.5-3 hour drive via NH32 through Tambaram, Chengalpattu and Tindivanam. Most Chennai bookings use Villupuram as a halt en route to Pondicherry, Auroville or Gingee — Sedan suits a 4-pax Gingee day trip; SUV suits combined Gingee-Tiruvannamalai overnight itineraries.",
    pilgrimageTravel:
      "Melmalayanur Angalamman (Amavasai processions), Thiruvakkarai and Tiruvennainallur are the district's principal darshan stops. Most pilgrim groups combine Villupuram temples with Thiruvannamalai Girivalam or Chidambaram Nataraja on 2-day circuits.",
    businessTravel:
      "Government offices at the Villupuram Collectorate, sugar-mill vendor calls and NH32 logistics contractors drive weekday corporate movement. Most business visitors drive down for the day from Chennai in a Sedan.",
    medicalTravel:
      "Government Villupuram Medical College Hospital handles district referrals; specialist cases route to Pondicherry JIPMER (45 km) or Chennai's Apollo/MIOT corridor. Mahatma Gandhi Medical College at Pillayarkuppam is the nearest tertiary private hospital.",
    recommendedVehicles:
      "Sedan (Etios/Dzire) for Gingee day trips and Villupuram-town transfers; SUV (Innova/Crysta) for Gingee-Tiruvannamalai-Auroville 2-day circuits; Tempo Traveller for pilgrimage groups combining Melmalayanur and Chidambaram.",
    travelTips: [
      "Gingee Fort involves 1,200+ granite steps to the Rajagiri citadel — allow 3 hours and start before 8 AM in summer.",
      "NH32 has heavy long-haul lorry traffic overnight; daytime departures are safer.",
      "Skip Tindivanam bypass congestion during the 8-10 AM Chennai-bound office wave.",
      "Melmalayanur Amavasai crowds require pre-dawn arrival — book night-out drivers with prior familiarity.",
    ],
    lastReviewed: today,
  },

  cuddalore: {
    slug: "cuddalore",
    name: "Cuddalore",
    introduction:
      "Cuddalore stretches along the East Coast Road south of Pondicherry, blending the Chidambaram Nataraja pilgrimage, SIPCOT chemical industries and the Pichavaram mangrove backwaters into a distinctive coastal district.",
    geography:
      "Coromandel coastal plain 200 km south of Chennai; Coleroon (Kollidam) forms the southern boundary. Flat, low-lying terrain with major backwaters at Pichavaram — India's second-largest mangrove forest.",
    economy:
      "Petrochemicals and specialty chemicals (SIPCOT Cuddalore), cashew processing at Panruti, marine fisheries at Cuddalore Old Town Port, paddy cultivation in the Coleroon delta.",
    industries: ["Petrochemicals & pharma (SIPCOT)", "Cashew processing (Panruti — India's largest raw cashew mandi)", "Marine fisheries", "Sugar (Nellikuppam)"],
    tourism: ["Pichavaram Mangrove Forest (boat rides)", "Silver Beach", "Devanampattinam Beach", "Parangipettai (Porto Novo) fort ruins", "Fort St. David remains"],
    famousFood: ["Panruti cashew halwa", "Nellikuppam palm-jaggery sweets", "Coastal Chettinad seafood at Devanampattinam", "Chidambaram-style ven pongal"],
    famousTemples: ["Chidambaram Nataraja Temple (Pancha Bhoota Sthalam — Akasha)", "Thillai Kali Amman, Chidambaram", "Vaitheeswaran Koil (Navagraha — Angaraka)", "Pataleeswarar Temple, Tiruvennainallur"],
    airports: ["Puducherry Airport (PNY) — 25 km from Cuddalore town, limited flights", "Chennai International Airport (MAA) — 195 km, primary gateway"],
    railwayStations: ["Cuddalore Port Junction (CUPJ)", "Chidambaram (CDM) — on Chennai-Trichy chord", "Vriddhachalam Junction (VRI)"],
    nationalHighways: ["NH32 (Chennai-Trichy)", "ECR / SH49 (Chennai-Pondicherry-Cuddalore-Nagapattinam coastal)", "NH532 (Cuddalore-Chittoor)"],
    busTerminals: ["Cuddalore New Bus Stand (Thirupathiripuliyur)", "Chidambaram Bus Stand", "Panruti Bus Stand"],
    nearbyDistricts: ["Puducherry (UT)", "Villupuram", "Kallakurichi", "Ariyalur", "Mayiladuthurai"],
    popularChennaiRoutes: [
      { label: "Chennai to Cuddalore Taxi", slug: "chennai-to-cuddalore-taxi" },
      { label: "Chennai to Chidambaram Taxi", slug: "chennai-to-chidambaram-taxi" },
      { label: "Chennai to Pondicherry Taxi", slug: "chennai-to-pondicherry-taxi" },
    ],
    localRentalAvailable: true,
    outstationNote:
      "Chennai-Cuddalore is a 4-4.5 hour drive: fastest is NH32 to Tindivanam then east via SH; scenic is full ECR via Pondicherry (add 30 minutes). Most bookings pair Chidambaram Nataraja darshan with Pichavaram boating — Sedan works for 1-4 pax pilgrims, Innova for families continuing to Vaitheeswaran Koil or Thanjavur.",
    pilgrimageTravel:
      "Chidambaram Nataraja is one of the Pancha Bhoota Sthalams (representing Akasha/space) and a marquee Shaiva pilgrimage — Aarudra Darisanam (Dec-Jan) draws lakhs of devotees. Vaitheeswaran Koil (Angaraka Navagraha parihara) is a standard add-on. Book overnight drivers for Aarudra and Margazhi peak traffic.",
    businessTravel:
      "SIPCOT Cuddalore (Tagros, Pioneer Miyagi, Loyal Superfabrics) and Panruti cashew traders drive weekday B2B travel. Chennai auditors, EHS consultants and pharma reps typically use a Sedan for day trips; multi-day plant audits favour SUV comfort.",
    medicalTravel:
      "Government Cuddalore Medical College Hospital serves district referrals; tertiary specialist care routes to Pondicherry JIPMER (35 km) or Chennai. IRT Perundurai Medical College (Erode) is the nearest state government tertiary alternative.",
    recommendedVehicles:
      "Sedan (Etios/Dzire) for Chidambaram day-trip pilgrimages; SUV (Innova/Crysta) for Chidambaram-Vaitheeswaran-Pichavaram 1-day circuits or 2-day Thanjavur extensions; Tempo Traveller for Navagraha temple-tour groups.",
    travelTips: [
      "Chidambaram temple darshan windows are 6-noon and 5-10 PM — plan around the midday closure.",
      "Pichavaram boat rides run 8 AM-5 PM; morning slots have calmer water and better bird sightings.",
      "ECR from Pondicherry to Cuddalore has narrow single-carriageway stretches — avoid overnight legs.",
      "Devanampattinam and Silver Beach have limited paid parking on weekends — arrive before 10 AM.",
    ],
    lastReviewed: today,
  },

  nagapattinam: {
    slug: "nagapattinam",
    name: "Nagapattinam",
    introduction:
      "Nagapattinam is Tamil Nadu's Cauvery-delta coastal district, home to the Velankanni Basilica (Our Lady of Good Health), the Nagore Dargah and the ancient Kaveripoompattinam port — a multi-faith pilgrimage magnet that draws visitors from across India.",
    geography:
      "Flat Cauvery delta coastline 320 km south of Chennai; extensive backwaters, distributary rivers (Vettar, Vennaru) and shrimp-farm belts. Cyclone-prone coast (Nov-Jan) — the 2004 tsunami hit this district hardest.",
    economy:
      "Agriculture (delta paddy — the 'rice bowl' belt), marine fisheries, salt pans and pilgrimage-linked hospitality; the ONGC Cauvery basin operations centre is at Karaikal (adjacent UT) with Nagapattinam service base support.",
    industries: ["Marine fisheries & aquaculture", "Rice milling & paddy trade", "Salt manufacturing", "Pilgrimage-hospitality (Velankanni)"],
    tourism: ["Velankanni Basilica shrine complex", "Nagore Hazrat Meeran Sahib Dargah", "Poompuhar (Kaveripoompattinam) ancient port museum", "Vedaranyam salt marsh & bird sanctuary", "Kodiakkarai (Point Calimere) wildlife sanctuary"],
    famousFood: ["Nagore-style malabar biryani", "Chettinad seafood at coastal dhabas", "Velankanni pilgrim-mess veg thalis", "Delta-paddy ponni rice preparations"],
    famousTemples: ["Kayarohanaswami Temple, Nagapattinam", "Soundararaja Perumal, Nagapattinam", "Sikkal Singaravelar Murugan", "Thirunallar Saniswaran (adjacent Karaikal — Navagraha)"],
    airports: ["Tiruchirappalli International Airport (TRZ) — 165 km, primary air gateway", "Chennai International Airport (MAA) — 325 km, alternate"],
    railwayStations: ["Nagapattinam Junction (NGT)", "Velankanni (VNK) — dedicated pilgrim terminus", "Nagore (NCR)"],
    nationalHighways: ["NH32 (Chennai-Trichy connects via Thanjavur)", "NH332 (Nagapattinam-Thanjavur-Trichy)", "ECR / SH extends south through Vedaranyam"],
    busTerminals: ["Nagapattinam New Bus Stand", "Velankanni Bus Stand (24x7 pilgrim services)", "Vedaranyam Bus Stand"],
    nearbyDistricts: ["Tiruvarur", "Mayiladuthurai", "Karaikal (UT of Puducherry)", "Thanjavur"],
    popularChennaiRoutes: [
      { label: "Chennai to Nagapattinam Taxi", slug: "chennai-to-nagapattinam-taxi" },
      { label: "Chennai to Karaikal Taxi", slug: "chennai-to-karaikal-taxi" },
      { label: "Chennai to Kumbakonam Taxi", slug: "chennai-to-kumbakonam-taxi" },
    ],
    localRentalAvailable: true,
    outstationNote:
      "Chennai-Nagapattinam is a 7-7.5 hour drive via NH32 through Villupuram, Ulundurpet and Thanjavur (then east). Most Chennai bookings are 2-day Velankanni pilgrimages combined with Thanjavur Brihadeeswarar and Kumbakonam Navagraha stops — an SUV is the practical minimum for the round trip.",
    pilgrimageTravel:
      "Velankanni's Feast of Our Lady (Aug 29-Sep 8) draws over 2 million pilgrims annually — book well in advance and expect road diversions. Nagore Dargah Kanduri festival (14-day Rabi-ul-Akhir) and Thirunallar Saniswaran (Sani Peyarchi) are the other major pulls. Multi-faith 3-day Cauvery-delta circuits are the norm.",
    businessTravel:
      "Business travel is limited — ONGC Karaikal service contractors, port and fisheries logistics, and cyclone-recovery / NDMA consultants. Most corporate visitors combine day work with a short Velankanni stop.",
    medicalTravel:
      "Government Nagapattinam Medical College Hospital and district GH cover routine care; specialty referrals travel to Thanjavur Medical College (85 km) or Trichy Kauvery Hospital. Karaikal has JIPMER Karaikal for tertiary support.",
    recommendedVehicles:
      "SUV (Innova/Crysta) is the default for Chennai-Velankanni family pilgrimages; Tempo Traveller (12-17 seat) is standard for church groups and Cauvery-delta parish tours; Sedan only for last-mile after train arrival at NGT.",
    travelTips: [
      "During the Sep feast, Velankanni parking closes 2 km from the basilica — pre-brief your driver on shuttle drop-off zones.",
      "Cauvery delta November-January is cyclone season — track IMD advisories before finalising travel.",
      "Combine Nagore Dargah and Velankanni in one morning — they are 12 km apart on the coast.",
      "Sea food is fresh but oil-heavy; ask for reduced-oil requests at pilgrim-mess kitchens.",
    ],
    lastReviewed: today,
  },

  thoothukudi: {
    slug: "thoothukudi",
    name: "Thoothukudi",
    introduction:
      "Thoothukudi (Tuticorin) is Tamil Nadu's deep-water port city on the Gulf of Mannar, combining V.O. Chidambaranar Port logistics, the Tiruchendur Murugan temple pilgrimage and the salt-pan and pearl-diving heritage of the Pearl Coast.",
    geography:
      "Southern Coromandel coast 590 km south-west of Chennai; hot semi-arid climate with extensive salt pans and pearl-oyster beds in the Gulf of Mannar Marine National Park.",
    economy:
      "Port logistics (VOC Port — one of India's 13 major ports), thermal power (NTPC-TNEB, Coastal Energen), copper smelting legacy (Sterlite), fisheries and pearl trade, edible-salt manufacturing (over 70% of Tamil Nadu's output).",
    industries: ["Port & marine logistics (VOC Port)", "Thermal power generation", "Salt manufacturing", "Marine fisheries & seafood export", "Chemical & petrochemical (SIPCOT)"],
    tourism: ["Tiruchendur Murugan Temple (2nd Arupadai Veedu)", "Manapadu beach & Holy Cross Church", "Kulasekharapatnam Mutharamman Dasara", "Hare Island & Van Tivu (Gulf of Mannar boat tours)", "Ettayapuram Bharathiyar Memorial"],
    famousFood: ["Tuticorin macaroon (French-heritage sweet)", "Parotta with Tuticorin fish curry", "Tirunelveli-style halwa (short drive)", "Nazareth-style seafood platters"],
    famousTemples: ["Tiruchendur Subramanya Swamy Temple (coastal Arupadai Veedu)", "Kulasekharapatnam Mutharamman", "Panchalankurichi (Kattabomman memorial)", "Manapadu Holy Cross shrine"],
    airports: ["Tuticorin Airport (TCR) — 20 km, direct flights to Chennai/Bengaluru", "Madurai Airport (IXM) — 145 km, alternate"],
    railwayStations: ["Tuticorin (TN)", "Tirunelveli Junction (TEN) — 55 km, major broad-gauge hub", "Kovilpatti (CVP)"],
    nationalHighways: ["NH38 (Madurai-Tuticorin)", "NH138 (Tuticorin-Palayamkottai)", "NH44 (Kanyakumari-Kashmir spine passes through Kovilpatti)"],
    busTerminals: ["Tuticorin New Bus Stand", "Kovilpatti Bus Stand", "Tiruchendur Temple Bus Stand"],
    nearbyDistricts: ["Tirunelveli", "Tenkasi", "Ramanathapuram", "Virudhunagar"],
    popularChennaiRoutes: [
      { label: "Chennai to Tuticorin Taxi", slug: "chennai-to-tuticorin-taxi" },
      { label: "Chennai to Tirunelveli Taxi", slug: "chennai-to-tirunelveli-taxi" },
      { label: "Chennai to Madurai Taxi", slug: "chennai-to-madurai-taxi" },
    ],
    localRentalAvailable: true,
    outstationNote:
      "Chennai-Tuticorin is a 10-11 hour drive (590 km) via NH32 and NH38 through Madurai — most Chennai visitors fly TCR or take the Pearl City / Nellai Express and hire local. When driving, budget 2 days with a Madurai overnight; SUV or Tempo Traveller is standard for group pilgrimages.",
    pilgrimageTravel:
      "Tiruchendur Subramanya Swamy is the second of Murugan's six Arupadai Veedu and the only coastal one — Skanda Sashti (Oct-Nov) and Vaikasi Visakham draw peak crowds. Standard south-TN Murugan circuits combine Tiruchendur with Palani, Swamimalai and Thiruparankundram.",
    businessTravel:
      "VOC Port operations, container-logistics agents, thermal-power contractors and SIPCOT chemical firms drive steady weekday travel. Corporate visitors typically fly TCR and hire a Sedan/SUV for the day; multi-day audits favour Madurai-based drivers with the region.",
    medicalTravel:
      "Government Tuticorin Medical College and District Government Hospital handle routine care; specialty referrals go to Tirunelveli Government Medical College (55 km) or Madurai Meenakshi Mission / Apollo. Kovilpatti has a growing private hospital cluster.",
    recommendedVehicles:
      "Sedan (Etios/Dzire) for TCR airport transfers and city meetings; SUV (Innova/Crysta) for Tiruchendur pilgrimage day trips and coastal tours; Tempo Traveller for Arupadai Veedu 5-6 day group pilgrimages.",
    travelTips: [
      "Tiruchendur temple opens at 5 AM — early darshan avoids the coastal midday heat.",
      "Coastal wind at Tiruchendur / Manapadu is strong year-round; secure loose items during beach visits.",
      "TCR flights are limited (mainly IndiGo Chennai/Bengaluru) — book direction-flexibly around Madurai.",
      "Salt-pan viewing is best late afternoon when the crystallisation ponds glow pink.",
    ],
    lastReviewed: today,
  },

  ramanathapuram: {
    slug: "ramanathapuram",
    name: "Ramanathapuram",
    introduction:
      "Ramanathapuram is the tail-end coastal district that carries pilgrims to Rameswaram — one of the Char Dham and a Jyotirlinga — across the Pamban rail-road bridge to Dhanushkodi, the abandoned town at India's south-eastern tip.",
    geography:
      "Dry coastal plain and Palk Bay coastline 555 km south of Chennai; Pamban island (Rameswaram) connects via the 2.3 km Pamban road bridge and the historic Pamban rail bridge. Semi-arid climate with thorn-scrub inland.",
    economy:
      "Pilgrimage-tourism (Rameswaram), marine fisheries and seaweed farming, chank (conch) trade, dry-land agriculture (chillies at Ramnad, coconut) and salt.",
    industries: ["Pilgrimage-hospitality (Rameswaram)", "Marine fisheries (Mandapam, Rameswaram)", "Chilli trade (Ramnad Mundu chilli — GI-tagged)", "Seaweed & salt"],
    tourism: ["Ramanathaswamy Temple, Rameswaram (12th Jyotirlinga)", "Dhanushkodi (ghost town + Ram Setu view)", "Pamban Bridge & new Vertical Lift Bridge", "APJ Abdul Kalam Memorial, Rameswaram", "Ramanathapuram Ramalinga Vilasam palace"],
    famousFood: ["Ramnad Mundu chilli-based fish curry", "Rameswaram fried seafood", "Kilakarai Muslim biryani", "Palm-jaggery neer & panagam"],
    famousTemples: ["Ramanathaswamy Temple, Rameswaram (Dwadasa Jyotirlinga + Char Dham)", "Devipattinam Navabashanam (Navagraha in the sea)", "Uthirakosamangai Mangalanathaswamy", "Erwadi dargah (Kilakarai)"],
    airports: ["Madurai Airport (IXM) — 170 km, primary gateway", "Tuticorin Airport (TCR) — 145 km, alternate"],
    railwayStations: ["Rameswaram (RMM)", "Ramanathapuram (RMD)", "Mandapam (MMM)", "Paramakkudi (PMK)"],
    nationalHighways: ["NH87 (Rameswaram-Madurai-Kochi)", "NH32 spurs via Manamadurai", "ECR / SH extends coastwise"],
    busTerminals: ["Rameswaram Bus Terminus", "Ramanathapuram New Bus Stand", "Paramakkudi Bus Stand"],
    nearbyDistricts: ["Sivaganga", "Pudukkottai", "Thoothukudi", "Virudhunagar"],
    popularChennaiRoutes: [
      { label: "Chennai to Rameswaram Taxi", slug: "chennai-to-rameswaram-taxi" },
      { label: "Chennai to Madurai Taxi", slug: "chennai-to-madurai-taxi" },
      { label: "Chennai to Sivagangai Taxi", slug: "chennai-to-sivagangai-taxi" },
    ],
    localRentalAvailable: true,
    outstationNote:
      "Chennai-Rameswaram has two one-way road options: 540 km / about 10 hours via Pudukkottai and Karaikudi (Sedan ₹9,500 / SUV ₹13,500), or 610 km / about 11 hours via Madurai (Sedan ₹10,500 / SUV ₹15,000). Both fares include all charges, including driver allowance, highway tolls, parking, permits and GST. Multi-day Madurai-Rameswaram-Dhanushkodi-return sightseeing packages are separately quoted.",
    pilgrimageTravel:
      "Ramanathaswamy is simultaneously a Char Dham site and one of the 12 Jyotirlingas — the 22 theerthams (sacred wells) inside the temple are core to the pilgrimage. Devotees traditionally bathe at Agni Theertham (sea) before darshan. Combine with Devipattinam Navagraha in-sea worship on Amavasai days.",
    businessTravel:
      "Business travel is thin — fisheries co-operatives, seaweed exporters, chilli-mandi traders at Ramnad and the naval-coastguard establishments at Mandapam. Corporate visits are usually 1-day drives from Madurai.",
    medicalTravel:
      "Government Ramanathapuram Medical College Hospital and Rameswaram GH handle routine care; tertiary referrals travel to Madurai (Meenakshi Mission, Apollo Speciality, Vadamalayan) 170 km away.",
    recommendedVehicles:
      "SUV (Innova/Crysta) is standard for 5-7 pax Rameswaram family pilgrimages; Tempo Traveller (12-17 seat) for extended family groups; Sedan viable only for train-arrival last-mile from RMM station.",
    travelTips: [
      "Ramanathaswamy temple opens 5 AM — the 22-theertham ritual takes 90 minutes and is best done before 8 AM.",
      "Dhanushkodi road (Pamban to land's end, 18 km) is single-lane through sand — hire vans/jeeps at Rameswaram, don't take sedans past the checkpoint.",
      "Pamban bridge crosswind advisories close vehicles occasionally during cyclone season; check IMD Nov-Jan.",
      "Carry cash — Dhanushkodi and Devipattinam have limited card/UPI acceptance.",
    ],
    lastReviewed: today,
  },

  virudhunagar: {
    slug: "virudhunagar",
    name: "Virudhunagar",
    introduction:
      "Virudhunagar is the industrial-mercantile heart of southern Tamil Nadu, best known for the Sivakasi fireworks, matchbox and offset-printing cluster, and the Srivilliputhur Andal temple that gives the state its official emblem.",
    geography:
      "Dry, hot rain-shadow plains 500 km south-west of Chennai; the Western Ghats' Srivilliputhur-Sathuragiri hills rise on the western edge and host the Meghamalai reserve forest.",
    economy:
      "Fireworks (~90% of India's output at Sivakasi), safety matches, offset & calendar printing (Sivakasi is India's largest printing cluster), edible-oil trade, cotton spinning.",
    industries: ["Fireworks manufacturing (Sivakasi)", "Safety matches", "Offset / packaging printing", "Cotton textiles & spinning", "Edible-oil trade (Aruppukottai)"],
    tourism: ["Srivilliputhur Andal Temple (state emblem gopuram)", "Sathuragiri Sundara Mahalingam (trek)", "Ayyanar Falls (Rajapalayam)", "Grizzled Giant Squirrel Sanctuary, Srivilliputhur", "Kariapatti heritage temples"],
    famousFood: ["Virudhunagar parotta + salna (regional icon)", "Srivilliputhur Palkova (GI-tagged milk sweet)", "Rajapalayam-style mutton chukka", "Sivakasi filter coffee"],
    famousTemples: ["Srivilliputhur Andal Temple (Divya Desam)", "Nava Tirupathi (nine Vishnu temples via nearby Tenkasi/Tirunelveli belt)", "Sathuragiri Sundara Mahalingam", "Vaidyanathaswamy, Srivilliputhur"],
    airports: ["Madurai Airport (IXM) — 75 km, primary gateway", "Tuticorin Airport (TCR) — 120 km, alternate"],
    railwayStations: ["Virudhunagar Junction (VPT)", "Sivakasi (SVKS)", "Rajapalayam (RJPM)", "Srivilliputhur (SVPR)"],
    nationalHighways: ["NH44 (Kanyakumari-Kashmir spine)", "NH38 (Madurai-Tuticorin)", "NH785 (Virudhunagar-Sankarankovil)"],
    busTerminals: ["Virudhunagar Bus Stand", "Sivakasi Bus Stand", "Rajapalayam Bus Stand"],
    nearbyDistricts: ["Madurai", "Ramanathapuram", "Tenkasi", "Thoothukudi", "Theni"],
    popularChennaiRoutes: [
      { label: "Chennai to Madurai Taxi", slug: "chennai-to-madurai-taxi" },
      { label: "Chennai to Tirunelveli Taxi", slug: "chennai-to-tirunelveli-taxi" },
      { label: "Chennai to Rameswaram Taxi", slug: "chennai-to-rameswaram-taxi" },
    ],
    localRentalAvailable: true,
    outstationNote:
      "Chennai-Virudhunagar is a 9-10 hour drive (500 km) via NH32 and NH44 through Madurai; most visitors fly Madurai and pick up a Sedan/SUV for the 75-minute Sivakasi transfer. B2B fireworks and printing buyers typically make 1-2 day trips built around Sivakasi factory audits.",
    pilgrimageTravel:
      "Srivilliputhur Andal Temple is a Divya Desam and the birthplace of Aandal — Aadi Pooram and Margazhi Neerattam festivals are the peak dates. Sathuragiri trek (Sundara Mahalingam) draws Shaiva pilgrims on Pournami nights and requires early-morning starts from Watrap.",
    businessTravel:
      "Sivakasi fireworks factories (over 1,000 licensed units), offset printers (calendars, textbooks, packaging) and cotton mills at Rajapalayam bring national B2B buyers year-round — peak season is Aug-Oct pre-Diwali. Corporate travellers fly IXM, use a Sedan for city meetings, or Tempo Traveller for buyer delegations.",
    medicalTravel:
      "Government Virudhunagar Medical College Hospital and Rajapalayam district facilities anchor local care; tertiary specialist care routes to Madurai Meenakshi Mission, Apollo Speciality and Vadamalayan hospitals (75-90 minutes away).",
    recommendedVehicles:
      "Sedan (Etios/Dzire) for 1-4 pax Sivakasi factory visits and IXM transfers; SUV (Innova/Crysta) for buyer delegations and 5-7 pax pilgrim families; Tempo Traveller for Andal-Nava Tirupathi group circuits.",
    travelTips: [
      "Sivakasi factory visits require prior appointments and photo-ID — no unannounced walk-ins.",
      "Diwali stock rush (Aug-Sep) doubles hotel rates in Sivakasi and Virudhunagar — book early.",
      "Sathuragiri trek is 6 km each way with steep gradients — start by 5 AM and carry water.",
      "Summer (April-June) surface temperatures exceed 42°C — insist on a well-serviced cab with reliable AC.",
    ],
    lastReviewed: today,
  },

  karur: {
    slug: "karur",
    name: "Karur",
    introduction:
      "Karur sits on the banks of the Amaravati and Kaveri rivers in the Kongu region, powering Tamil Nadu's home-textiles export economy — bed linens, kitchen textiles and towels from Karur reach retailers across Europe and North America.",
    geography:
      "Central Kongu plains 375 km south-west of Chennai on the Kaveri; flat cotton-growing tract with the Kadavur hills to the south. Hot dry summers, mild Nov-Feb.",
    economy:
      "Home-textiles export (bed linen, towels, kitchen fabrics — India's largest cluster), bus-body building (Karur is India's largest bus-body building hub), paper mills, transport & logistics.",
    industries: ["Home textiles & made-ups export", "Bus-body building (Karur = 'body-building capital')", "Paper & pulp", "Cotton spinning", "Handloom (Kaveri belt)"],
    tourism: ["Kadavur Reserve Forest (slender loris habitat)", "Mayanur Kaveri barrage", "Pasupathi Falls (via Kulithalai)", "Rockfort views along Kaveri", "Vengamedu Amman festivals"],
    famousFood: ["Karur biryani (Kongu style)", "Kaveri-belt fish curry", "Kongunadu kari virundhu", "Filter coffee at Court Road"],
    famousTemples: ["Pasupatheeswarar Temple, Karur", "Kaliyugavaradar Perumal, Karur", "Mahalakshmi Temple, Thiruverumbur (near Karur-Trichy border)", "Kulithalai Kadambavaneswarar"],
    airports: ["Tiruchirappalli International Airport (TRZ) — 80 km, primary gateway", "Coimbatore International Airport (CJB) — 130 km", "Madurai Airport (IXM) — 160 km"],
    railwayStations: ["Karur Junction (KRR)", "Kulithalai (KLT)", "Pugalur (PGR)"],
    nationalHighways: ["NH44 (Kanyakumari-Kashmir spine)", "NH38 (Karur-Trichy-Chennai via Tollway)", "NH81 (Karur-Coimbatore)"],
    busTerminals: ["Karur Central Bus Terminus", "Kulithalai Bus Stand"],
    nearbyDistricts: ["Tiruchirappalli", "Namakkal", "Erode", "Dindigul"],
    popularChennaiRoutes: [
      { label: "Chennai to Karur Taxi", slug: "chennai-to-karur-taxi" },
      { label: "Chennai to Trichy Taxi", slug: "chennai-to-trichy-taxi" },
      { label: "Chennai to Coimbatore Taxi", slug: "chennai-to-coimbatore-taxi" },
    ],
    localRentalAvailable: true,
    outstationNote:
      "Chennai-Karur is a 6-6.5 hour drive (375 km) via NH32/NH38 through Trichy on the six-lane tollway. Home-textile export buyers typically fly TRZ and drive 80 minutes to Karur — Sedan for single-buyer trips, Innova/Crysta for delegation visits combining factory + Trichy overnight.",
    pilgrimageTravel:
      "Local pilgrimage is modest — Pasupatheeswarar and Kaliyugavaradar are the town's twin anchor temples. Most Chennai groups treat Karur as a stopover on Kaveri-belt circuits combining Srirangam, Thiruvanaikaval and Namakkal Anjaneyar.",
    businessTravel:
      "Karur's home-textile export cluster (over 800 exporters, ~₹20,000 crore annual turnover) drives year-round B2B travel from European and US buyers; bus-body units serve national OEM contracts. Peak activity is Aug-Nov and Jan-Mar ahead of retail-season shipments.",
    medicalTravel:
      "Government Karur Medical College Hospital and Vijaya Hospital cover routine care; tertiary specialist referrals route to Trichy Kauvery/Apollo (80 km) or Coimbatore's KMCH/PSG cluster (130 km).",
    recommendedVehicles:
      "Sedan (Etios/Dzire) for 1-4 pax buyer visits and airport transfers; SUV (Innova/Crysta) for 5-7 pax buyer delegations and multi-factory tours; Tempo Traveller for large sourcing teams combining Karur-Erode-Tirupur textile circuits.",
    travelTips: [
      "Factory audits require prior appointment — Karur exporters cluster around Thennilai, Athur and Vengamedu roads.",
      "NH38 six-lane tollway from Chennai to Trichy is fastest — budget ~₹700 in tolls one way.",
      "Combine Karur with Erode (75 km) and Tirupur (150 km) for full home-textile sourcing circuits.",
      "Summer temperatures reach 40-42°C May-June — ensure the cab AC has been recently serviced.",
    ],
    lastReviewed: today,
  },

  tenkasi: {
    slug: "tenkasi",
    name: "Tenkasi",
    introduction:
      "Tenkasi — 'Kasi of the South' — sits at the foot of the Western Ghats, gateway to the Courtallam (Kutralam) waterfalls and home to the Kasi Viswanathar temple modelled on Varanasi's Vishwanath shrine.",
    geography:
      "Ghat-foothills district 620 km south-west of Chennai; the Chittar river drains east from the Western Ghats. Cool monsoon climate (June-Sep) driven by the western ghats' orographic rainfall — Courtallam's peak tourism season.",
    economy:
      "Ghat tourism (Courtallam is South India's premier waterfall destination), agriculture (paddy, banana, coconut), handloom cotton (Sengottai), and Sathankulam-belt small industry.",
    industries: ["Waterfall & wellness tourism (Courtallam)", "Handloom cotton (Sengottai)", "Banana & coconut trade", "Small-scale paper & jaggery"],
    tourism: ["Courtallam (Kutralam) waterfalls — Main, Five, Old, Tiger, Honey, Fruit falls", "Kasi Viswanathar Temple, Tenkasi", "Puliyarai / Ayyanar Falls trek", "Papanasam Agasthiyar Falls (border with Tirunelveli)", "Western Ghats trekking (Kadayam)"],
    famousFood: ["Tirunelveli-Sengottai halwa", "Nendran banana fry", "Kutralam pilgrim-mess sambar-rice", "Palm-jaggery panagam"],
    famousTemples: ["Kasi Viswanathar Temple, Tenkasi", "Ulaganatha Swamy, Sengottai", "Papanasam Agasthiyar Temple (waterfall shrine)", "Sankarankovil Sankaranarayana (adjacent)"],
    airports: ["Thoothukudi Airport (TCR) — 90 km, alternate", "Thiruvananthapuram International Airport (TRV, Kerala) — 90 km, often the cheapest inbound", "Madurai Airport (IXM) — 190 km"],
    railwayStations: ["Tenkasi Junction (TSI)", "Sengottai (SCT)", "Sankarankovil (SKV)"],
    nationalHighways: ["NH744 (Kollam-Tirumangalam via Sengottai — the Kerala gap)", "NH38 branch via Tirunelveli"],
    busTerminals: ["Tenkasi New Bus Stand", "Courtallam Bus Stand (monsoon peak)", "Sengottai Bus Stand"],
    nearbyDistricts: ["Tirunelveli", "Virudhunagar", "Thoothukudi", "Kollam (Kerala)"],
    popularChennaiRoutes: [
      { label: "Chennai to Tirunelveli Taxi", slug: "chennai-to-tirunelveli-taxi" },
      { label: "Chennai to Madurai Taxi", slug: "chennai-to-madurai-taxi" },
      { label: "Chennai to Kanyakumari Taxi", slug: "chennai-to-kanyakumari-taxi" },
    ],
    localRentalAvailable: true,
    outstationNote:
      "Chennai-Tenkasi is a 12-13 hour drive (620 km) — most Chennai visitors take the overnight Ananthapuri / Podhigai Express to Tenkasi and hire a local Sedan/Innova. Direct road bookings are rare and usually built as 4-day Kanyakumari-Kutralam circuits.",
    pilgrimageTravel:
      "Kasi Viswanathar Temple mirrors Varanasi's Vishwanath — Aadi and Karthigai are peak festival months. Combine with Sankarankovil Sankaranarayana (13 km) and the Nava Tirupathi Vishnu circuit for a full south-TN pilgrimage weekend.",
    businessTravel:
      "Business travel is minimal — handloom clusters at Sengottai and small paper/agri-processing units. Most weekday cab bookings are government-line administrative visits.",
    medicalTravel:
      "Government Tenkasi Medical College and Sengottai facilities handle routine care; specialty care routes to Tirunelveli Medical College (60 km) or Kerala's Kollam district hospitals (60 km via Aryankavu pass).",
    recommendedVehicles:
      "Sedan (Etios/Dzire) for 1-4 pax Courtallam families arriving by train; SUV (Innova/Crysta) for 5-7 pax multi-waterfall + temple circuits; Tempo Traveller for extended-family monsoon-season group trips.",
    travelTips: [
      "Courtallam peak season is late-June to mid-September when Western Ghats rainfall is strongest — book stays 3-4 weeks ahead.",
      "Waterfall bathing timings are 5:30 AM-6 PM at Main Falls; women's separate enclosures at Old Falls.",
      "Ghat roads via Sengottai to Punalur (Kerala) are narrow — avoid at night and during heavy monsoon.",
      "Combine Courtallam with Kanyakumari (170 km) for a rewarding Ghats-to-coast weekend.",
    ],
    lastReviewed: today,
  },

  tirupathur: {
    slug: "tirupathur",
    name: "Tirupathur",
    introduction:
      "Tirupathur is Tamil Nadu's leather-export gateway around the Ambur-Vaniyambadi cluster and the weekend hill-station gateway to Yelagiri — one of the most accessible ghat destinations from both Chennai and Bengaluru.",
    geography:
      "Palar-basin district 240 km west of Chennai between the Javadi and Yelagiri hills; NH48 (Chennai-Bengaluru old alignment) and NH44 (new golden quadrilateral) both traverse the district. Yelagiri hill-station sits at 1,410 m.",
    economy:
      "Leather goods and finished-leather export (Ambur-Vaniyambadi is India's largest tanning cluster after Kanpur), Ambur-style Muslim biryani hospitality, weekend hill-station tourism (Yelagiri), sericulture.",
    industries: ["Leather tanning & finished goods (Ambur-Vaniyambadi)", "Footwear export", "Sericulture (Vaniyambadi)", "Hospitality (Yelagiri)"],
    tourism: ["Yelagiri hill-station (Punganur lake, Nature Park, Swamimalai Hills trek)", "Jalagamparai Falls (Yelagiri)", "Amirthi Zoological Park (border of Vellore)", "Vainu Bappu Observatory (Kavalur — India's largest optical telescope)"],
    famousFood: ["Ambur Star biryani (heritage seeraga-samba dum biryani)", "Vaniyambadi mutton chukka", "Yelagiri hill-station ragi mudde", "Tirupathur bakery goods"],
    famousTemples: ["Vengaimman Kovil, Tirupathur", "Yelagiri Murugan Temple", "Ratnagireeswarar, Vaniyambadi", "Sri Adhikesava Perumal (nearby)"],
    airports: ["Kempegowda International Airport, Bengaluru (BLR) — 165 km, alternate", "Chennai International Airport (MAA) — 245 km, primary gateway"],
    railwayStations: ["Jolarpettai Junction (JTJ) — a major broad-gauge junction on Chennai-Bengaluru", "Vaniyambadi (VN)", "Ambur (AB)", "Tirupattur (TPT)"],
    nationalHighways: ["NH44 (Chennai-Bengaluru golden quadrilateral)", "NH48 (Chennai-Krishnagiri old alignment)", "NH77 spurs"],
    busTerminals: ["Tirupathur Bus Stand", "Vaniyambadi Bus Stand", "Ambur Bus Stand", "Yelagiri (Athanavur) Bus Stand"],
    nearbyDistricts: ["Vellore", "Krishnagiri", "Ranipet", "Salem"],
    popularChennaiRoutes: [
      { label: "Chennai to Yelagiri Taxi", slug: "chennai-to-yelagiri-taxi" },
      { label: "Chennai to Vellore Taxi", slug: "chennai-to-vellore-taxi" },
      { label: "Chennai to Bangalore Taxi", slug: "chennai-to-bangalore-taxi" },
    ],
    localRentalAvailable: true,
    outstationNote:
      "Chennai-Tirupathur is a 4-4.5 hour drive (240 km) via NH48/NH44 through Vellore. Yelagiri hairpin climb (14 bends) adds 45 minutes from the base at Ponneri. Weekend Yelagiri traffic peaks Sat morning and Sun evening — Innova/Crysta is the practical minimum for the ghat ascent with 5-7 pax luggage.",
    pilgrimageTravel:
      "Local pilgrimage focus is limited — Yelagiri Murugan and the Vengaimman temple are the main draws. Most Chennai visitors treat Tirupathur/Yelagiri as a weekend leisure trip rather than a darshan circuit.",
    businessTravel:
      "Ambur-Vaniyambadi tanneries and footwear exporters (Farida Group, Florind Shoes, KH Group) generate steady European buyer flow. Corporate visitors typically drive down from Chennai in a Sedan/SUV, or combine Bengaluru arrivals with a 2.5-hour drive from BLR.",
    medicalTravel:
      "Government Tirupathur Medical College Hospital and district GH handle routine care; tertiary specialist care routes to Vellore CMC (55 km) — one of India's premier multi-specialty hospitals — which is the primary reason patients from the district reach Vellore.",
    recommendedVehicles:
      "Sedan (Etios/Dzire) for 1-4 pax leather-buyer trips and Ambur-Vaniyambadi meetings; SUV (Innova/Crysta) for Yelagiri weekend families of 5-7 with luggage; Tempo Traveller for corporate offsites at Yelagiri resorts.",
    travelTips: [
      "Yelagiri hairpin bends can trigger motion sickness — take a mid-way stop at Ponneri view-point.",
      "December-January nights at Yelagiri drop to 10-12°C — carry warm layers.",
      "Ambur biryani halts on NH44 (Star, Rahmaniya) can add 30-45 minutes on weekends — plan lunch around 12:30 PM.",
      "Vainu Bappu Observatory visits require advance permission from IIA — plan a week ahead.",
    ],
    lastReviewed: today,
  },
};

export function getDistrictKnowledge(slug: string | undefined): DistrictKnowledge | undefined {
  if (!slug) return undefined;
  return districtKnowledge[slug.toLowerCase().trim()];
}

