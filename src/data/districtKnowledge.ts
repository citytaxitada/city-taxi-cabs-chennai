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
      "NH16 northbound has heavy lorry traffic past Gummidipoondi — book an experienced driver for the Tirupati corridor.",
    ],
    lastReviewed: today,
  },
};

export function getDistrictKnowledge(slug: string | undefined): DistrictKnowledge | undefined {
  if (!slug) return undefined;
  return districtKnowledge[slug.toLowerCase().trim()];
}
