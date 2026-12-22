/**
 * Destination Knowledge Pack — Phase 1 SEO/AEO patch.
 *
 * Hand-curated factual data for the 18 highest-impression destinations from
 * GSC. Renders via DestinationKnowledgeBlock + DestinationFAQBlock alongside
 * existing route page content (purely additive — no overrides).
 *
 * Keyed by the lower-cased `to` field on RouteInfo (e.g. "tirupati", "sri city").
 * Routes with no key fall back to the existing template — no change.
 */

import { SRI_CITY_AIRPORT_FACTS } from "./sriCityAirportFacts";
import { RAMESWARAM_FARE_ANSWER } from "./rameswaramFacts";

export interface DestinationKnowledge {
  /** Route quick-facts table */
  quickFacts: {
    highway: string;
    drivingDistance: string;
    drivingTime: string;
    tollPlazas: string[];
    bestDepartureTime: string;
    fuelStops: string[];
    evCharging: string[];
    foodStops: string[];
    teaStops: string[];
  };
  /** Destination overview paragraphs (AI-citation friendly answer blocks) */
  overview: {
    summary: string;
    history?: string;
    weatherGuide: string;
    roadCondition: string;
    weekendTrafficPattern: string;
    festivalTrafficAdvisory?: string;
  };
  /** Place-of-interest details */
  attractions: Array<{ name: string; note: string; type?: "temple" | "beach" | "fort" | "museum" | "park" | "other" }>;
  templeInfo?: {
    name: string;
    timings: string;
    dressCode: string;
    entryTickets: string;
  };
  /** Connectivity */
  connectivity: {
    nearestRailway: string;
    nearestAirport: string;
    busTerminal: string;
  };
  /** Travel safety + comfort tips */
  travelTips: {
    family: string;
    seniorCitizens: string;
    children: string;
    nightDriving: string;
  };
  /** Emergency contacts (factual only) */
  emergency: {
    hospitals: string[];
    policeHelpline: string;
  };
  /** Recommended next destinations */
  nearbyDestinations: string[];
  /** Suggested trip duration ("day trip", "2 nights / 3 days", etc.) */
  suggestedDuration: string;
  /** 10 destination-specific FAQs (in addition to base route FAQs) */
  faqs: Array<{ question: string; answer: string }>;
}

const POLICE_HELPLINE_TN = "100 (Tamil Nadu police); 112 emergency";
const POLICE_HELPLINE_AP = "100 (Andhra Pradesh police); 112 emergency";

export const destinationKnowledge: Record<string, DestinationKnowledge> = {
  pondicherry: {
    quickFacts: {
      highway: "ECR (East Coast Road) via Mahabalipuram — preferred for scenery. Alternate: NH32 via Tindivanam for monsoon reliability.",
      drivingDistance: "165 km via ECR (170 km via NH32)",
      drivingTime: "3 hr 15 min off-peak; 4 hr 15 min during weekend mornings",
      tollPlazas: ["Paranur (NH32 alternate route only)", "ECR is toll-free for cars"],
      bestDepartureTime: "Depart Chennai by 6:00 AM to reach Pondicherry beachfront by 9:30 AM with breakfast stop at Mahabalipuram.",
      fuelStops: ["IOC Mahabalipuram (km 55)", "HP Marakkanam (km 110)", "BPCL Kalapet (km 158)"],
      evCharging: ["Tata Power Mahabalipuram", "Ather Grid Pondicherry Promenade", "Statiq Auroville junction"],
      foodStops: ["Wharf restaurant Mahabalipuram (seafood)", "Sea Shells Marakkanam (Tamil thali)", "Surguru Pondicherry (South Indian)"],
      teaStops: ["Muttukadu boat house cafe (km 36)", "ECR tea estate Kalpakkam (km 70)"],
    },
    overview: {
      summary: "Pondicherry (Puducherry) is a former French colony 150 km south of Chennai famed for its colonial French Quarter, Auroville, Promenade Beach and Sri Aurobindo Ashram. The drive via ECR hugs the Bay of Bengal coastline through Mahabalipuram and Marakkanam.",
      history: "French sovereignty from 1674 to 1954 left mustard-yellow heritage villas, French-named streets like Rue Romain Rolland, and bilingual signboards still in use today.",
      weatherGuide: "October to March: 22-30°C, ideal for cycling and beach walks. April to June: 32-38°C, humid; restrict outdoor sightseeing to early morning and evenings. July to September: south-west monsoon brings rain showers — pleasant for cafes but unsuitable for beach activities.",
      roadCondition: "ECR is 4-lane divided highway with smooth tarmac, well-lit through Mahabalipuram. NH32 alternate is 6-lane and faster during ECR weekend congestion.",
      weekendTrafficPattern: "Saturday outbound 7-10 AM and Sunday inbound 5-9 PM are the heaviest. Tourist buses cluster at Mahabalipuram causing 20-30 min delays between km 50-65.",
      festivalTrafficAdvisory: "Pondicherry Heritage Festival (Feb), Bastille Day (14 Jul) and New Year week see 3x traffic — pre-book hotels and add 60-90 min to drive time.",
    },
    attractions: [
      { name: "Promenade Beach (Rock Beach)", note: "1.5 km traffic-free seaside walkway, best at sunrise.", type: "beach" },
      { name: "Sri Aurobindo Ashram", note: "Open 8 AM–12 PM, 2 PM–6 PM. Free entry. Quiet meditation expected.", type: "temple" },
      { name: "Auroville Matrimandir", note: "Viewing platform 9:30 AM–4 PM. Inner chamber requires advance pass.", type: "other" },
      { name: "French War Memorial", note: "Bastille Day ceremony on 14 July with French Consulate honour guard." },
      { name: "Paradise Beach", note: "Accessible only by ferry from Chunnambar boat house. ₹150 round-trip ferry.", type: "beach" },
      { name: "Basilica of the Sacred Heart of Jesus", note: "Gothic stained-glass church on South Boulevard.", type: "temple" },
    ],
    connectivity: {
      nearestRailway: "Puducherry Railway Station (PDY) — 5 km from beach, limited express trains. Villupuram Junction (VM) 38 km away has more options.",
      nearestAirport: "Chennai International (MAA) is the practical airport (150 km from Chennai city, 3.5 hrs by cab). Pondicherry Airport (PNY) has limited regional flights only.",
      busTerminal: "New Bus Stand on Maraimalai Adigal Salai — TNSTC + Express buses to Chennai every 30 min.",
    },
    travelTips: {
      family: "Promenade and French Quarter are stroller-friendly. Avoid 11 AM–3 PM in summer; prefer morning beach + evening cafes split.",
      seniorCitizens: "Stay in White Town for walkability. Rickshaws and cycle-rickshaws are common short-distance options.",
      children: "Auroville visitor centre has a kid-friendly exhibition. Sea-Side aquarium and Botanical Garden have stroller paths.",
      nightDriving: "ECR is well-lit until Mahabalipuram. Beyond, drive with high-beams off in oncoming traffic — narrow stretches between Marakkanam and Kalapet.",
    },
    emergency: {
      hospitals: ["JIPMER (24/7 emergency, free) — Dhanvantri Nagar", "Manakula Vinayagar Hospital — Calve Subraya Chetty St", "Aravind Eye Hospital — Cuddalore Main Rd"],
      policeHelpline: "100 (Puducherry police); 112 emergency",
    },
    nearbyDestinations: ["Auroville (12 km)", "Mahabalipuram (95 km)", "Chidambaram (60 km)", "Tranquebar (115 km)", "Cuddalore (22 km)"],
    suggestedDuration: "2 nights / 3 days (1 day French Quarter + beach, 1 day Auroville + Paradise Beach)",
    faqs: [
      { question: "What is the best season to visit Pondicherry from Chennai?", answer: "October to early March is the best season — 22-30°C with low humidity, ideal for cycling French Quarter and beach activities. Avoid mid-April to June when temperatures cross 36°C." },
      { question: "Is parking available near Promenade Beach?", answer: "Promenade itself is traffic-free 6 PM–7:30 AM. Paid parking is available at Bharathi Park (₹30/hr cars) and Goubert Avenue side streets. White Town hotels offer in-house parking." },
      { question: "What is the dress code for Sri Aurobindo Ashram?", answer: "Modest dress — shoulders covered, no shorts above the knee, no sleeveless tops. Footwear removed at entrance. Silence maintained inside the Samadhi hall." },
      { question: "Can the cab driver wait while we explore Auroville?", answer: "Yes. Our day-trip and round-trip packages include 8-12 hours of wait time. The driver parks at Auroville Visitor Centre car park (free) and rejoins you at the agreed pickup point." },
      { question: "Are there alternate routes to Pondicherry during ECR monsoon flooding?", answer: "Yes — NH32 via GST Road → Tindivanam → Pondicherry is the all-weather alternative (170 km, 3.5 hrs). We automatically suggest this route during October-December heavy rain advisories." },
      { question: "Is night driving safe from Chennai to Pondicherry?", answer: "ECR is well-lit and patrolled until Mahabalipuram. Beyond, the road narrows — we recommend departing Chennai by 9 PM at the latest so you arrive Pondicherry before midnight. Confirm the pickup time and route before booking." },
      { question: "What local language tips help in Pondicherry?", answer: "Tamil and English are widely spoken. French is still used in heritage hotels and Alliance Française. Greetings: 'Bonjour' (hello), 'Vanakkam' (Tamil hello), 'Nandri' (Tamil thank you)." },
      { question: "Are there entry tickets for the main attractions?", answer: "Sri Aurobindo Ashram — free. Auroville Matrimandir viewing platform — free; inner chamber needs 1-day advance booking. Paradise Beach — ₹150 ferry. Botanical Garden — ₹10. Most heritage walks are free." },
      { question: "What return route should I take from Pondicherry to Chennai Airport?", answer: "For flights, take NH32 via Tindivanam → GST Road — it bypasses ECR weekend traffic and saves 30-45 minutes. Allow 4 hours minimum to MAA airport including check-in buffer." },
      { question: "Should I book a return cab in advance from Pondicherry?", answer: "Yes — Sunday evening cab demand spikes 4x normal levels and surge pricing applies on aggregator apps. Pre-book your return with us for fixed fare and no surge." },
    ],
  },

  tirupati: {
    quickFacts: {
      highway: "NH716 via Tiruttani and Puttur — 4-lane divided. Alternate via Chittoor adds 25 km but bypasses Tiruttani Sunday congestion.",
      drivingDistance: "160 km via NH716",
      drivingTime: "3 hr 15 min off-peak; allow 4 hrs on Sat/Sun and festival days",
      tollPlazas: ["Surutapalli toll (₹70 car one-way)", "Nagari border toll (₹55 car)"],
      bestDepartureTime: "Depart Chennai 4:00 AM to reach Tirumala by 8:00 AM and complete darshan before midday rush. For Sarva Darshan: depart 2:00 AM.",
      fuelStops: ["IOC Tiruttani (km 70)", "HP Puttur (km 110)", "BPCL Renigunta (km 140)"],
      evCharging: ["Statiq Tiruttani", "Tata Power Tirupati railway station", "Ather Grid Alipiri"],
      foodStops: ["Saravana Bhavan Tiruttani (pure veg)", "Hotel Mayura Puttur", "Tirumala Nitya Annadanam (free meals 24/7 at temple)"],
      teaStops: ["Tiruttani temple tea stall", "Puttur bypass tea joint"],
    },
    overview: {
      summary: "Tirupati and Tirumala together form the world's most-visited Hindu pilgrimage site, home to Sri Venkateswara Temple. Located 160 km north-west of Chennai in Andhra Pradesh, the temple sits atop the Seven Hills (Tirumala) reached via the Alipiri ghat road from Tirupati town.",
      history: "Temple history traces to 300 AD with documented Pallava, Chola, Pandya and Vijayanagara endowments. The current gopuram was extended by Krishnadevaraya in the 16th century.",
      weatherGuide: "Pleasant year-round at Tirumala (700m elevation, 5°C cooler than Tirupati town). Best: October-March. Avoid: Brahmotsavam (Sept-Oct) for crowd peak.",
      roadCondition: "NH716 is excellent 4-lane until Renigunta. Alipiri ghat road (Tirupati → Tirumala) is 22 km of mandatory one-way uphill via 1st ghat; 2nd ghat for downhill — drive carefully around 57 hairpin bends.",
      weekendTrafficPattern: "Friday night → Saturday morning is peak outbound (lakh-plus pilgrims). Sunday evening inbound traffic jams between Tiruttani and Tiruvallur. Weekday darshan is significantly faster.",
      festivalTrafficAdvisory: "Brahmotsavam (Sept-Oct), Vaikunta Ekadasi (Dec-Jan) and Ratha Saptami (Feb) see 5x crowds — expect 6-12 hour darshan queues even with paid Special Entry tickets.",
    },
    attractions: [
      { name: "Sri Venkateswara Temple (Tirumala)", note: "Main shrine. Free Sarva Darshan, free Slotted Sarva Darshan (SSD) tokens from Tirupati counters, or the ₹300 Special Entry Darshan booked online on ttdevasthanams.ap.gov.in.", type: "temple" },
      { name: "Sri Padmavathi Temple, Tiruchanur", note: "Consort temple 5 km from Tirupati — pilgrims traditionally visit here before Tirumala. Open 6 AM–8 PM with a 1–3 PM break.", type: "temple" },
      { name: "Sri Govindaraja Swamy Temple, Tirupati town", note: "Principal temple in Tirupati town, 1.5 km from the railway station. Open 5 AM–9:30 PM with a 1–3 PM break; free entry.", type: "temple" },
      { name: "Alipiri Footpath", note: "3,550-step traditional pilgrim climb to Tirumala — about 9 km, open 4 AM to 10 PM." },
      { name: "Akasaganga + Papavinasanam Theerthams", note: "Sacred bathing tanks on Tirumala hills." },
      { name: "Sri Venkateswara Museum, Tirumala", note: "Open 8 AM–8 PM. ₹10 entry. Temple history and ritual artefacts.", type: "museum" },
    ],
    templeInfo: {
      name: "Sri Venkateswara Swamy Temple, Tirumala",
      timings: "TTD allots about 18 hours a day to Sarva Darshan (about 20 hours on peak days). Special Entry Darshan runs to the slot printed on the ticket. Arjitha sevas are pre-booked on the TTD portal. TTD publishes a fresh day schedule for every date — check it for your travel day.",
      dressCode: "Traditional only. Men: dhoti with shirt, or kurta with pyjama. Women: saree, half-saree or chudidhar with pyjama. Footwear is left outside.",
      entryTickets: "Sarva Darshan: free, no token. Slotted Sarva Darshan (SSD): free token, issued only at the Tirupati counters — never online, Aadhaar mandatory for ages 12 and above. Special Entry Darshan: ₹300, online only on ttdevasthanams.ap.gov.in, quota released about three months ahead. Free Annaprasadam is served in the queue complex.",
    },
    connectivity: {
      nearestRailway: "Tirupati Junction (TPTY) — 5 km from temple base. Renigunta Junction 12 km for major Chennai/Bangalore expresses.",
      nearestAirport: "Tirupati Airport (TIR) — 15 km. Direct flights from Hyderabad, Delhi, Bangalore. From Chennai, drive is faster than fly+drive.",
      busTerminal: "TTD Central Bus Station, Tirupati — buses to Tirumala every 2 min. Separate Long Distance Bus Stand 1 km away.",
    },
    travelTips: {
      family: "Allocate full day for darshan. Carry water bottles and snacks (must check in lockers at temple gate). Stroller not permitted in queue lines.",
      seniorCitizens: "TTD provides Senior Citizen / Divyangjan Quota — separate shorter queue. Wheelchair available at no cost; book at Vaikuntam Queue Complex on arrival.",
      children: "Children under 12 enter SED queue free. Pediatric prasadam packets available. Avoid Brahmotsavam dates if children under 5.",
      nightDriving: "NH716 is well-lit and our Tirupati drivers are experienced on the ghat road. Every vehicle passes the Alipiri toll gate check on the way up; ghat-road access hours are set by TTD and the AP police and can change on festival days.",
    },
    emergency: {
      hospitals: ["BIRRD (TTD) Hospital Tirupati — free for pilgrims", "SVIMS (Sri Venkateswara Institute of Medical Sciences)", "Tirumala Ashwini Hospital (24/7 on hilltop)"],
      policeHelpline: POLICE_HELPLINE_AP,
    },
    nearbyDestinations: ["Sri Kalahasti (38 km — Rahu/Ketu pooja temple)", "Kanipakam Vinayaka Temple (75 km)", "Chandragiri Fort (12 km)", "Talakona Waterfalls (50 km)", "Horsley Hills (140 km)"],
    suggestedDuration: "1 day if SED booked in advance; 2 days for relaxed darshan + Tiruchanur + Sri Kalahasti combo.",
    faqs: [
      { question: "What types of darshan are available at Tirumala?", answer: "Sarva Darshan (free, no token), Slotted Sarva Darshan with a free token collected at a Tirupati counter, the ₹300 Special Entry Darshan booked online, Divya Darshan for pilgrims who climb on foot, assisted entry for senior citizens and differently-abled pilgrims, and arjitha sevas booked through TTD. Timings and quotas are set by TTD — confirm on tirumala.org before you travel." },
      { question: "What is the best time to start from Chennai to Tirupati for same-day darshan?", answer: "Fix the darshan slot first, then set the pickup backwards from it. With an early ₹300 Special Entry slot, most families leave Chennai in the small hours and are at Alipiri around sunrise; pilgrims collecting a free SSD token usually travel the previous evening because counters open at midnight." },
      { question: "Do I need to pre-book the ₹300 Special Entry Darshan?", answer: "Yes. It is sold online only, on ttdevasthanams.ap.gov.in — there is currently no offline counter for ₹300 tickets. TTD releases the quota about three months ahead and it is taken up within minutes, so book the darshan before you book the cab." },
      { question: "Where are the free Sarva Darshan tokens issued in Tirupati?", answer: "At Srinivasam Complex (opposite the central bus stand), Vishnu Nivasam (opposite the railway station) and Bhudevi Complex (beside Alipiri bus stand). Counters open from midnight and the tokens are for the next day. Aadhaar is mandatory for everyone aged 12 and above and each person must stand in the queue. SSD tokens cannot be booked online." },
      { question: "How do Divya Darshan tokens work?", answer: "Divya Darshan is free and is for pilgrims who climb on foot. Tokens are currently issued at Bhudevi Complex for the Srivari Mettu route and must be scanned at the 1,300th step. Alipiri footpath is 3,550 steps and about 9 km, open 4 AM to 10 PM; Srivari Mettu is 2,350 steps and about 2 km, open 6 AM to 6 PM." },
      { question: "What is the dress code at Tirumala?", answer: "Traditional dress only — men in a dhoti with shirt or kurta with pyjama, women in a saree, half saree or chudidhar with pyjama. Footwear is left outside before entering." },
      { question: "Can our cab drive up to Tirumala?", answer: "Yes. Our driver takes you up the Alipiri ghat road, through the toll-gate check, and waits at the Tirumala parking area while you complete darshan; the descent is by the second ghat road. Vehicles cannot go beyond the designated parking." },
      { question: "Does City Cabs arrange darshan tickets?", answer: "No. We provide road transport only. Darshan tickets, sevas and TTD accommodation come from TTD alone — free darshan tokens are never sold, and anyone charging for one is not authorised." },
      { question: "Is night travel from Chennai to Tirupati safe?", answer: "Yes — NH716 is 4-lane and well-lit. Drivers we deploy on the Tirupati route are trained for night-driving and ghat navigation. Many pilgrims prefer a late-night Chennai departure for early morning darshan." },
      { question: "What food is available while waiting for darshan?", answer: "TTD serves free Annaprasadam to pilgrims waiting in the Vaikuntam Queue Complex, along with milk, coffee and tea. Only vegetarian food is available on the hill." },
      { question: "Which temples can we add around Tirupati?", answer: "Tiruchanur Padmavathi temple (5 km), Govindaraja Swamy in Tirupati town (1.5 km from the railway station), Kapila Theertham (3 km), ISKCON (2 km), Srinivasa Mangapuram (12 km), Sri Kalahasti (38 km) and Kanipakam (60 km). We can add any of these to the return leg." },
      { question: "What return route do you recommend after darshan?", answer: "From Tirumala descend by the second ghat, exit Tirupati on NH716 and return via Puttur, Nagari and Tiruvallur to Chennai — about 3 hours. If Tiruttani is congested on a Sunday evening, the Chittoor–Vellore–Sriperumbudur line is the alternative." },
    ],
  },

  bangalore: {
    quickFacts: {
      highway: "Standard route: Chennai – Vellore – Ambur – Vaniyambadi – Bargur – Hosur – Bengaluru (TN + KA). Alternate: Chennai – Arakkonam – Chittoor – Palamaner – Koolur – Hoskote – Bengaluru (TN + AP + KA); AP permit and toll may apply.",
      drivingDistance: "330 km via the standard route",
      drivingTime: "About 6 hours; actual time may differ with traffic, road work, diversions and weather",
      tollPlazas: ["Sriperumbudur (₹95)", "Walajapet (₹115)", "Krishnagiri (₹145)", "Hosur (₹95)"],
      bestDepartureTime: "Depart Chennai 5:00 AM to reach Bengaluru office areas by 11 AM avoiding Electronic City peak. Avoid Friday 4-9 PM outbound; Sunday 4-10 PM inbound is jammed at Hosur border.",
      fuelStops: ["IOC Sriperumbudur (km 40)", "HP Vellore (km 140)", "BPCL Krishnagiri (km 240)", "IOC Hosur (km 310)"],
      evCharging: ["Tata Power Sriperumbudur", "Statiq Vellore", "Ather Grid Krishnagiri", "Multiple at Hosur and Electronic City"],
      foodStops: ["A2B Sriperumbudur", "Saravana Bhavan Vellore", "Adyar Ananda Bhavan Krishnagiri", "MTR or Empire Restaurant on arrival"],
      teaStops: ["Hotel Sangeetha Walajapet", "Krishnagiri tea estate stalls"],
    },
    overview: {
      summary: "Bengaluru (Bangalore) is India's tech capital and the third-largest city — 330 km west of Chennai (about 6 hours). The standard route runs via Vellore, Ambur, Vaniyambadi, Bargur and Hosur and is the most travelled outstation route in South India.",
      weatherGuide: "Pleasant year-round (15-30°C). Best: November-February. Monsoon (June-September) brings light showers — pleasant for the drive. Avoid mid-April Karnataka heatwave only at noon hours.",
      roadCondition: "Expressway is concrete-surface, 120 kmph speed limit, fenced (no animal crossings), with frequent service plazas. Old NH75 has more potholes near Bargur but is acceptable for SUVs.",
      weekendTrafficPattern: "Friday 4 PM-9 PM outbound from Chennai = severe congestion at Sriperumbudur. Sunday 5-10 PM inbound at Hosur border = 1-2 hr jam. Saturday morning is the smoothest outbound window.",
    },
    attractions: [
      { name: "Lalbagh Botanical Garden", note: "240-acre garden, free entry weekdays, ₹50 weekends. Glasshouse + Karnataka State Flower Show Jan + Aug.", type: "park" },
      { name: "Cubbon Park + Vidhana Soudha", note: "Government district. Vidhana Soudha photographs allowed only from outside.", type: "park" },
      { name: "Bangalore Palace", note: "Tudor-style palace, ₹250 entry. Audio guide ₹150 extra." },
      { name: "ISKCON Temple Rajajinagar", note: "Largest ISKCON globally. 7 AM-1 PM, 4-9 PM. Free.", type: "temple" },
      { name: "Bannerghatta National Park", note: "Safari + zoo, 22 km south. Open Wed-Mon 9:30 AM-5 PM." },
      { name: "Nandi Hills", note: "60 km north, popular sunrise destination. Gates open 6 AM." },
    ],
    connectivity: {
      nearestRailway: "KSR Bengaluru City Junction (SBC) — central. Yeshwantpur Junction (YPR) and Bengaluru Cantt (BNC) alternatives.",
      nearestAirport: "Kempegowda International Airport (BLR) — 35 km north of city. Allow 90 min from MG Road in traffic.",
      busTerminal: "Majestic / Kempegowda Bus Stand — KSRTC, SETC and private operators to Chennai every 30 min.",
    },
    travelTips: {
      family: "Stay near MG Road / Indiranagar for restaurants and short Uber rides. Avoid Outer Ring Road during 8-11 AM and 5-9 PM weekday traffic.",
      seniorCitizens: "Metro Purple + Green lines are accessible (lift + ramp at all stations). Avoid Whitefield/ORR hotels — long traffic-bound commutes.",
      children: "Cubbon Park toy train, HAL Aerospace Museum, Visvesvaraya Industrial Museum are kid-favourite.",
      nightDriving: "Expressway is well-lit and patrolled. CCTV-monitored. Hosur-Bengaluru stretch has heavy truck traffic 10 PM-4 AM — keep right lane.",
    },
    emergency: {
      hospitals: ["Manipal Hospital Old Airport Road", "Fortis Bannerghatta", "Narayana Multispeciality Bommasandra"],
      policeHelpline: "100 (Karnataka police); 112 emergency",
    },
    nearbyDestinations: ["Mysuru (140 km)", "Nandi Hills (60 km)", "Coorg (260 km)", "Ramanagara (50 km)", "Shivanasamudra Falls (135 km)"],
    suggestedDuration: "2 nights / 3 days minimum to combine city + Nandi Hills + Bannerghatta.",
    faqs: [
      { question: "Which route does the Chennai to Bengaluru cab take?", answer: "The standard published route is Chennai – Vellore – Ambur – Vaniyambadi – Bargur – Hosur – Bengaluru: 330 km, about 6 hours. The alternate route via Arakkonam, Chittoor, Palamaner, Koolur and Hoskote crosses Andhra Pradesh; distance and time may differ and AP permit and toll may be added, with the fare recalculated on the actual route." },
      { question: "Are tolls included in the Chennai to Bangalore fare?", answer: "Yes — the standard published one-way fares (Sedan ₹6,500, SUV ₹9,500, Innova Crysta ₹11,640, Tempo Traveller ₹21,500) are inclusive of all standard charges on the standard route. Only the alternate Andhra Pradesh route may add AP permit and toll." },
      { question: "Can the cab drop me at Bengaluru airport (BLR) instead of city?", answer: "Yes — we offer Chennai → BLR airport direct drops. The route bypasses central Bengaluru via NH75 → STRR (Satellite Town Ring Road) → Devanahalli. Allow 6 hrs total." },
      { question: "Is night drive Chennai to Bangalore safe?", answer: "Yes — Expressway is fenced, well-lit, CCTV-patrolled and India's safest highway. Many tech professionals prefer Friday 10 PM Chennai departure to arrive Bengaluru by 4 AM." },
      { question: "Are there clean restrooms en route?", answer: "Yes — 4 designated rest areas on the Expressway (Sriperumbudur, Vellore, Krishnagiri, Hosur) with restrooms, food courts, fuel and EV charging. Cleaner than NH75 wayside stops." },
      { question: "What is the Bengaluru airport waiting policy?", answer: "Free 60 minutes wait at BLR pickup. Beyond that ₹150/hour. Any applicable airport parking, entry or other access charge will be disclosed in the quotation where applicable. Follow the current airport pickup instructions displayed at the terminal." },
      { question: "Can I book a one-way drop without paying return fare?", answer: "Yes — Chennai to Bangalore one-way drop is a fixed published fare: Sedan ₹6,500, SUV ₹9,500, Innova Crysta ₹11,640, Tempo Traveller ₹21,500, all-inclusive on the standard route. No empty-return charge." },
      { question: "What time should I avoid for Bangalore office area arrival?", answer: "Avoid arriving Electronic City / Whitefield / ORR between 8:30-11 AM weekdays — single-lane choke points add 60-90 min. Plan arrival before 8 AM or after 11:30 AM." },
      { question: "Do you offer corporate billing for repeat Chennai-Bangalore trips?", answer: "GST invoices available on request. Contact us for corporate bookings." },
      { question: "Is luggage limit different for Bangalore drops?", answer: "Sedan fits 2 large + 2 cabin bags. SUV fits 4 large + 4 cabin bags. For excess luggage or relocation needs, book a Tempo Traveller (12-seater) or our Innova Crysta variant." },
    ],
  },

  "sri city": {
    quickFacts: {
      highway: "NH16 (Chennai-Kolkata) north — 6-lane divided. Exit at Tada then 8 km on Sri City service road.",
      drivingDistance: "55 km from Chennai Airport; 70 km from Anna Nagar / T Nagar",
      drivingTime: "1 hr 15 min off-peak; 1 hr 45 min during MAA airport rush",
      tollPlazas: ["Tada toll plaza (NH-16) — current car rate not published here; check the NHAI toll information system"],
      bestDepartureTime: "For Sri City office reporting at 9 AM, depart Chennai by 7:00 AM. For airport pickups, allow 90 min between flight landing and Sri City gate.",
      fuelStops: ["IOC Ponneri (km 25)", "HP Gummidipoondi (km 45)", "BPCL Tada (km 60)"],
      evCharging: ["Tata Power Sri City SEZ entrance", "Sri City corporate park EV bay"],
      foodStops: ["A1 Plaza Gummidipoondi", "Pizza Hut + KFC Tada", "Sri City Food Court (employees only — visitor pass)"],
      teaStops: ["Ponneri tea stall (km 23)", "Tada highway dhaba (km 60)"],
    },
    overview: {
      summary: "Sri City is a 7500-acre integrated business city in Tirupati district of Andhra Pradesh, 55 km north of Chennai Airport. Houses Kimberly-Clark, Isuzu, Cadbury, Kobelco, Colgate-Palmolive, Kellogg's and 200+ global manufacturers. Daily commuter taxi volume from Chennai is the highest of any corporate corridor.",
      weatherGuide: "Coastal tropical — hot April-June (35-40°C), monsoon Oct-Dec (cyclone watch), pleasant Jan-March.",
      roadCondition: "NH16 is excellent 6-lane concrete. Tada exit ramp and service road into Sri City are smooth single-lane (slow during 8-9 AM shift change).",
      weekendTrafficPattern: "Weekdays 7-9 AM outbound from Chennai sees corporate-cab convoys at Ponneri. Sundays are mostly free.",
    },
    attractions: [
      { name: "Sri City Visitor Centre", note: "Tours by prior appointment only via Sri City admin office." },
      { name: "Pulicat Lake (15 km from Sri City)", note: "Asia's 2nd largest brackish lake. Flamingo migration Oct-Mar. Boat rides ₹500/family.", type: "other" },
      { name: "Nelapattu Bird Sanctuary (12 km)", note: "Pelicans, painted storks Oct-Mar. Open 6 AM-6 PM, ₹30 entry." },
    ],
    connectivity: {
      nearestRailway: "Tada Railway Station (TDD) — 12 km. Sullurupeta (SPE) — 25 km, more express trains.",
      nearestAirport: `Chennai International (MAA) — 90 km, ${SRI_CITY_AIRPORT_FACTS.durationText} via the ${SRI_CITY_AIRPORT_FACTS.routeText}. Tirupati (TIR) — 115 km, 2 hr 30 min.`,
      busTerminal: "Tada bus stop on NH16 — APSRTC + TNSTC services. Sri City has employee shuttle to/from Tada.",
    },
    travelTips: {
      family: "Visitor entry requires gate pass — coordinate with host company HR 24 hrs in advance. Pulicat Lake is the best family stopover.",
      seniorCitizens: "Smooth highway, minimal walking inside Sri City corporate parks (drop at building lobby).",
      children: "Pulicat Lake flamingo trip (Oct-Mar) is the highlight. Nelapattu sanctuary has child-friendly trails.",
      nightDriving: "NH16 is well-lit and patrolled. Common pickup time for night-shift IT staff is 9 PM and 1 AM — our cabs handle this volume daily.",
    },
    emergency: {
      hospitals: ["Sri City Medical Centre (occupational health)", "Apollo Reach Hospital Tada", "Chennai apex hospitals 55 km away (Apollo Greams Road, Fortis Malar)"],
      policeHelpline: POLICE_HELPLINE_AP,
    },
    nearbyDestinations: ["Pulicat Lake (15 km)", "Nelapattu Bird Sanctuary (12 km)", "Tada Falls (45 km, monsoon only)", "Sullurupeta (25 km)", "Tirupati (85 km — 2 hr 30 min from Sri City)"],
    suggestedDuration: "Day trip from Chennai. Multi-day only if combining with Tirupati (Sri City → Tirupati 2 hrs).",
    faqs: [
      { question: "What is the fixed fare from Chennai to Sri City for a sedan?", answer: "₹3,000 one-way for sedan (Swift Dzire, Etios) from Chennai city limits to any Sri City company gate, toll included. SUV ₹4,500, Innova Crysta ₹5,500, Tempo Traveller ₹10,500. No surge pricing." },
      { question: "Do you have a Sri City entry permit?", answer: "Yes — our drivers have valid Sri City gate passes for all 200+ companies. You only need to share host company name + employee/visitor ID at booking. We pre-authorize the gate-pass." },
      { question: "Can the cab drop directly at the company building inside Sri City?", answer: "Yes — Sri City is a 7500-acre campus with internal roads. Our driver will drop you at the specific company's main lobby (Kimberly-Clark, Isuzu, Cadbury, Kobelco, Kellogg's etc.) — no walking required." },
      { question: "Is there a Sri City to Chennai Airport return service?", answer: "Yes — Sri City to MAA (Chennai Airport) sedan one-way is ₹3,000 + toll ₹110. We pre-stage cabs at Sri City for outbound corporate travellers (book min 4 hrs before flight)." },
      { question: "What is the best route from Chennai Airport (MAA) to Sri City?", answer: "MAA → Outer Ring Road → NH16 (Chennai-Kolkata) → Tada exit → Sri City. Total 55 km, 1 hr 15 min. We avoid Anna Nagar / OMR routes which add 30+ min." },
      { question: "Are night-shift cabs available from Sri City to Chennai?", answer: "Yes — high-volume 9 PM, 11 PM and 1 AM pickup slots from Sri City to Chennai/OMR/Adyar/Anna Nagar. Advance booking is required for these pickup times." },
      { question: "Can you handle corporate billing with GST invoice for Sri City trips?", answer: "GST invoices available on request. Contact us for corporate bookings." },
      { question: "Is luggage capacity sufficient for Sri City international flight pickups?", answer: "Sedan: 2 large suitcases + 2 cabin bags. SUV: 4 large + 4 cabin. For families relocating to Sri City corporate housing, book Innova Crysta or Tempo Traveller for extra luggage." },
      { question: "Do you serve all Sri City companies including upcoming projects like Murugappa, Yamaha?", answer: "Yes — we cover all 200+ tenants of Sri City including the upcoming Yamaha Music, Murugappa Group, Mondelez, Pepsi-Quaker, Mahindra Susten and Snowman Logistics facilities." },
      { question: "What if my flight is delayed — will the cab still wait at MAA?", answer: "Yes — flight monitoring is applied to applicable pre-booked bookings using the flight number you provide. The driver is scheduled against the revised landing time. Free 60 min wait after landing, then ₹150/hr." },
    ],
  },

  vellore: {
    quickFacts: {
      highway: "NH48 (Chennai-Bengaluru Expressway) — exit at Katpadi/Vellore.",
      drivingDistance: "140 km via NH48",
      drivingTime: "2 hr 30 min off-peak",
      tollPlazas: ["Sriperumbudur (₹95)", "Walajapet (₹115)"],
      bestDepartureTime: "For CMC Hospital appointments: depart Chennai 4:30 AM to reach Vellore by 7 AM ahead of OPD opening. General travel: 6 AM departure.",
      fuelStops: ["IOC Sriperumbudur (km 40)", "HP Walajapet (km 100)", "BPCL Vellore bypass (km 138)"],
      evCharging: ["Tata Power Sriperumbudur", "Statiq Vellore CMC", "Ather Grid VIT University"],
      foodStops: ["A2B Sriperumbudur", "Hotel Saravana Bhavan Vellore", "Hotel Best Vellore (CMC area meals)"],
      teaStops: ["Kanchipuram bypass tea stall", "Walajah tea joint"],
    },
    overview: {
      summary: "Vellore is famed for the Christian Medical College (CMC) Hospital — South Asia's largest referral hospital — and the 16th-century Vellore Fort. Located 140 km west of Chennai on the Expressway, it's a 2.5-hour drive.",
      history: "Vellore Fort was built by Vijayanagara chieftain Chinna Bommi Reddy. The 1806 Vellore Mutiny here predates the 1857 Indian Rebellion by 50 years.",
      weatherGuide: "Hot April-June (38-42°C). Pleasant Oct-March. Avoid noon outdoor at fort April-June.",
      roadCondition: "NH48 Expressway is concrete-surface, well-lit. Vellore city ring road has frequent speed-breakers near CMC.",
      weekendTrafficPattern: "Weekday mornings see heavy CMC patient inflow at Vellore exit. Weekends see VIT student traffic on Sundays.",
    },
    attractions: [
      { name: "Vellore Fort + Jalakandeswarar Temple", note: "Open 9 AM-5 PM. Fort entry ₹15. Temple inside is active worship site.", type: "fort" },
      { name: "Sripuram Golden Temple, Thirumalaikodi", note: "8 km from Vellore. 1500 kg gold-coated. Open 8 AM-8 PM. ₹100 darshan; ₹250 special entry. Dress code enforced.", type: "temple" },
      { name: "Vellore Government Museum", note: "Inside fort. ₹5 entry. Open 9 AM-5 PM, closed Fri.", type: "museum" },
      { name: "Amirthi Zoological Park", note: "25 km north. Open Sat-Thu 9 AM-5 PM. Trekking + waterfall (monsoon only)." },
    ],
    connectivity: {
      nearestRailway: "Katpadi Junction (KPD) — 5 km from Vellore, major express stop. Vellore Cantonment (VLR) 2 km from CMC.",
      nearestAirport: "Chennai International (MAA) — 140 km, 2.5 hrs. Bengaluru (BLR) 220 km, 4 hrs.",
      busTerminal: "Vellore CMTC Bus Stand — TNSTC + private buses to Chennai every 30 min, Bengaluru every hour.",
    },
    travelTips: {
      family: "CMC area is busy — book hotels 1-2 km away on Katpadi Road. Golden Temple visit best at evening for lit-up view.",
      seniorCitizens: "CMC has wheelchair + senior priority. Inform driver to drop at CMC Gate 1 (main entry).",
      children: "Amirthi Zoological Park is the kid favorite. Vellore Fort has long walking — carry water.",
      nightDriving: "Expressway is excellent. Vellore inner roads are well-lit till midnight.",
    },
    emergency: {
      hospitals: ["CMC Vellore (24/7, world-class)", "Apollo KH Hospital", "Naruvi Hospitals"],
      policeHelpline: POLICE_HELPLINE_TN,
    },
    nearbyDestinations: ["Sripuram Golden Temple (8 km)", "Yelagiri Hills (95 km)", "Tiruvannamalai (90 km)", "Kanchipuram (70 km)", "Tirupati (115 km)"],
    suggestedDuration: "Day trip (Vellore + Golden Temple). 2 days if combining Yelagiri Hills.",
    faqs: [
      { question: "Can the cab wait full day at CMC Hospital while patient is treated?", answer: "Yes — our Chennai-Vellore CMC packages include 8-12 hours waiting time. Driver parks at CMC visitor parking (₹50/day) and rejoins you at the agreed pickup point. Multi-day CMC packages also available." },
      { question: "Do you offer special pricing for CMC patient travel?", answer: "Yes — recurring CMC patients (chemo, dialysis, follow-ups) get our compassion pricing: ₹2,400 one-way sedan (vs ₹2,800 standard) with same vehicle assigned for consistency. Request 'CMC patient' tariff at booking." },
      { question: "What is the dress code for Sripuram Golden Temple?", answer: "Traditional only — saree/salwar for women, dhoti or formal pant-shirt for men. No shorts, sleeveless tops, T-shirts or jeans. Footwear deposited at entrance. Cameras and phones prohibited inside the Sri Chakra path." },
      { question: "Can we visit Golden Temple and Vellore Fort in one day?", answer: "Yes — start Chennai 6 AM → Vellore Fort 9 AM (2 hrs) → lunch 11:30 → Golden Temple 1 PM (3 hrs) → depart 5 PM → Chennai 8 PM. 14-hour package recommended." },
      { question: "Is night travel from Chennai to Vellore safe?", answer: "Yes — NH48 Expressway is fenced, well-lit and CCTV-monitored. CMC emergencies often have 11 PM + 2 AM Chennai departures; our pre-booked trips operate 24/7, subject to booking confirmation." },
      { question: "Can we combine Vellore with Tirupati in one trip?", answer: "Yes — Chennai → Vellore (140 km) → Tirupati (115 km from Vellore, separate leg) → Chennai. Total 400 km. Best as 2-day package with overnight at Tirupati. Sedan ₹9,500, SUV ₹13,500 inclusive." },
      { question: "Is parking free at Sripuram Golden Temple?", answer: "Yes — free car parking inside the temple complex. Tourist buses use separate lot. Cab driver waits in shaded driver-rest area provided by the temple authority." },
      { question: "Are credit cards accepted for fare payment?", answer: "Yes — UPI, credit card, debit card and cash all accepted. GST invoice provided for corporate/medical reimbursement bookings." },
      { question: "What is the best Vellore hotel for CMC patients?", answer: "We recommend Hotel Best, Hotel Darling Residency or Maris Park — all 1-2 km from CMC with cab-friendly lobby pickup. Our driver knows these venues and adjusts pickup timing." },
      { question: "Can the cab drop at Katpadi railway station instead of CMC?", answer: "Yes — Chennai → Katpadi (KPD) station drop is the same fare as Vellore CMC (5 km variation). Pre-share train PNR for timing buffer; we ensure 30 min station arrival before departure." },
    ],
  },

  kanchipuram: {
    quickFacts: {
      highway: "GST Road (NH32) — 4-lane divided. Exit at Kanchipuram bypass.",
      drivingDistance: "72 km via GST Road",
      drivingTime: "1 hr 30 min off-peak; 2 hrs weekend mornings",
      tollPlazas: ["Paranur toll (₹50 car)"],
      bestDepartureTime: "Depart Chennai 6 AM for full-day temple darshan (5 temples). Avoid arrival after 12 noon if visiting all temples — many close 12:30-4 PM.",
      fuelStops: ["IOC Sriperumbudur (km 40)", "HP Kanchipuram bypass (km 70)"],
      evCharging: ["Tata Power Sriperumbudur", "Statiq Kanchipuram"],
      foodStops: ["A2B Sriperumbudur", "Hotel Saravana Bhavan Kanchipuram", "Hotel Selvi Kanchipuram (pure veg)"],
      teaStops: ["Sriperumbudur tea stall", "Kanchipuram bus stand tea shop"],
    },
    overview: {
      summary: "Kanchipuram (City of Thousand Temples) is 72 km south-west of Chennai — one of India's seven holiest cities. Famed for Kanchipuram silk sarees and the divya kshetra temples (Ekambareswarar, Kamakshi Amman, Varadharaja Perumal, Kailasanathar, Vaikuntha Perumal).",
      history: "Capital of the Pallava dynasty (4th-9th century CE). Adi Shankaracharya established the Kanchi Kamakoti Peetham here.",
      weatherGuide: "Hot March-June (35-40°C). Pleasant Nov-Feb. Carry water; many temples have hot stone floors.",
      roadCondition: "GST Road is excellent. Kanchipuram inner roads are narrow around temple complexes — cab parks at designated lots.",
      weekendTrafficPattern: "Friday outbound and Sunday inbound jams at Vandalur zoo and Tambaram. Saturday morning is smoothest.",
      festivalTrafficAdvisory: "Adi Pooram (Jul-Aug), Navratri (Oct), Maha Shivratri (Feb) see 5x temple crowds.",
    },
    attractions: [
      { name: "Ekambareswarar Temple (Earth element)", note: "One of Panchabhoota Sthalas. Open 6 AM-12:30 PM, 4-8:30 PM. Free; ₹10 special darshan.", type: "temple" },
      { name: "Kamakshi Amman Temple", note: "Goddess Kamakshi shrine. Open 5:30 AM-12 PM, 4-8 PM. Cameras prohibited.", type: "temple" },
      { name: "Varadharaja Perumal Temple (Vishnu)", note: "Open 6 AM-12 PM, 3:30-8 PM. Famous Atthi Varadar wooden idol viewing only once every 40 years.", type: "temple" },
      { name: "Kailasanathar Temple (Pallava)", note: "Oldest temple in Kanchipuram (8th century). Open 6 AM-12 PM, 4-8 PM. Free.", type: "temple" },
      { name: "Vaikuntha Perumal Temple", note: "Pallava sculptural masterpiece. Open 8 AM-12 PM, 5-7 PM.", type: "temple" },
      { name: "Kanchipuram Silk Weaving Cooperative", note: "See live handloom weaving. Open 10 AM-7 PM. Authentic silk sarees ₹3,000-₹2,00,000." },
    ],
    templeInfo: {
      name: "Sri Kamakshi Amman Temple",
      timings: "5:30 AM-12 PM, 4-8 PM (extended to 9 PM on Fridays)",
      dressCode: "Traditional — saree/dhoti recommended. No shorts/sleeveless. Cameras prohibited inside sanctum.",
      entryTickets: "Free. Special abhishekam ₹500-2000 (advance booking).",
    },
    connectivity: {
      nearestRailway: "Kanchipuram Railway Station (CJ) — 2 km from main temples. Chengalpattu Junction (CGL) 30 km for major expresses.",
      nearestAirport: "Chennai International (MAA) — 72 km, 1.5 hrs.",
      busTerminal: "Kanchipuram New Bus Stand — TNSTC + private buses to Chennai every 15 min.",
    },
    travelTips: {
      family: "Carry water + cap. Temples involve barefoot walking on hot stone — best to visit before 11 AM or after 4 PM.",
      seniorCitizens: "Wheelchair access limited inside temples. Drop at exact temple gopuram entry — driver knows shortest gates.",
      children: "Combine temple visit with silk weaving demo (engaging for kids). Avoid noon visits with toddlers.",
      nightDriving: "GST Road is excellent and well-lit. Kanchipuram inner roads are quiet but unlit beyond temple zones.",
    },
    emergency: {
      hospitals: ["Government Hospital Kanchipuram", "Meenakshi Multi-Speciality Hospital", "Chennai Apollo (72 km)"],
      policeHelpline: POLICE_HELPLINE_TN,
    },
    nearbyDestinations: ["Mahabalipuram (55 km)", "Vellore (70 km)", "Chennai (72 km)", "Tiruvannamalai (110 km)", "Sriperumbudur (40 km)"],
    suggestedDuration: "Day trip (5 main temples + lunch + silk shopping). Half-day if only 2-3 temples.",
    faqs: [
      { question: "Can the cab visit all 5 main temples in Kanchipuram in one day?", answer: "Yes — our 10-hour Chennai-Kanchipuram package covers all 5 divya kshetra temples (Ekambareswarar, Kamakshi Amman, Varadharaja Perumal, Kailasanathar, Vaikuntha Perumal) + silk weaving stop + lunch. Driver knows optimal sequence." },
      { question: "What is the dress code for Kanchipuram temples?", answer: "Traditional preferred — saree/half-saree/salwar for women, dhoti or formal pant-shirt for men. Most temples allow modest casual wear; only Kanchi Kamakoti Peetham strictly enforces traditional. No shorts, sleeveless tops in any temple." },
      { question: "Are cameras allowed inside the temples?", answer: "Cameras (phone or DSLR) are NOT allowed inside main sanctum of Kamakshi Amman, Ekambareswarar and Varadharaja Perumal. Outdoor courtyard photography allowed. Free deposit lockers at temple entrance." },
      { question: "Is parking available near the temples?", answer: "Yes — designated paid parking (₹30-50) at each major temple. Our driver parks and rejoins you. No restriction on cab waiting time during darshan." },
      { question: "What is the best month to visit Kanchipuram?", answer: "November to February (22-30°C, no heat). Avoid Adi Pooram (Jul-Aug), Navratri (Oct) and Shivratri (Feb) for less crowd. Mid-week visits are 50% less crowded than weekends." },
      { question: "Can we buy authentic Kanchipuram silk sarees during the cab trip?", answer: "Yes — our package includes a stop at Kanchipuram Cooperative Weavers Society + Kumaran Silks (authentic certified silk). Avoid roadside stalls — they sell power-loom imitations as pure silk." },
      { question: "Is night drive Chennai to Kanchipuram safe?", answer: "Yes — GST Road (NH32) is 4-lane divided and well-lit. Many devotees do 4 AM Chennai departure for early morning Suprabhata seva at Kamakshi Amman. Our drivers are familiar with night routes." },
      { question: "Can senior citizens manage all 5 temples in one day?", answer: "Yes with breaks — cab drops at each temple's nearest gopuram entry (minimizing walking). Carry water + foldable seat for queues. We recommend a 2-temple morning + 2-temple evening split with rest in between." },
      { question: "What temple-specific FAQs should we know?", answer: "Varadharaja Perumal: Atthi Varadar wooden idol viewing only once every 40 years (next: 2059). Kailasanathar: smallest, oldest, fewest crowds. Kamakshi: Fridays and Tuesdays are most powerful. Ekambareswarar: 1000-pillar mandapam is the architectural highlight." },
      { question: "Can we combine Kanchipuram with Mahabalipuram in one day?", answer: "Yes — Chennai → Kanchipuram (5 temples, 6 hrs) → Mahabalipuram (1 hr drive, 2-hr UNESCO monuments) → Chennai (ECR 2 hrs). 14-hour package, recommend sedan ₹4,500 or SUV ₹6,500." },
    ],
  },

  mahabalipuram: {
    quickFacts: {
      highway: "ECR (East Coast Road) — 4-lane divided, toll-free for cars, coastal scenic drive.",
      drivingDistance: "57 km via ECR",
      drivingTime: "1 hr 15 min off-peak; 1 hr 45 min Sunday morning",
      tollPlazas: ["ECR is toll-free for cars (toll only for commercial trucks)"],
      bestDepartureTime: "Depart Chennai by 6:30 AM for sunrise at Shore Temple (best photography light). For day-trip families: 8 AM departure.",
      fuelStops: ["IOC Thiruvanmiyur (km 12)", "HP Muttukadu (km 35)", "BPCL Mahabalipuram (km 55)"],
      evCharging: ["Tata Power Muttukadu boat house", "Statiq Mahabalipuram", "Ather Grid Crocodile Bank"],
      foodStops: ["Wharf restaurant (seafood)", "Sea Shore Garden Restaurant", "Moonrakers (bar + grills)"],
      teaStops: ["Muttukadu cafe", "Tiger Cave wayside chai"],
    },
    overview: {
      summary: "Mahabalipuram (Mamallapuram) is a UNESCO World Heritage Site 57 km south of Chennai on the East Coast Road, famous for 7th-century Pallava-era rock-cut monuments — Shore Temple, Pancha Rathas, Arjuna's Penance, and Krishna's Butter Ball.",
      history: "Established by Pallava king Narasimhavarman I 'Mamalla' in the 7th century as a trading port. Rock-cut monuments are among the oldest in India.",
      weatherGuide: "Coastal humid. Best: November-February. Avoid noon March-June. Beach access pleasant year-round.",
      roadCondition: "ECR is 4-lane divided concrete. Coastal scenic. Free of tolls for cars. Heavy weekend traffic between Muttukadu and Mahabalipuram (km 36-57).",
      weekendTrafficPattern: "Saturday + Sunday morning sees tourist bus convoys causing 20-30 min delays at Muttukadu and Crocodile Bank junctions.",
    },
    attractions: [
      { name: "Shore Temple", note: "8th-century Pallava granite temple. Open 6 AM-6 PM. ₹40 Indian / ₹600 foreign entry. Best at sunrise.", type: "temple" },
      { name: "Pancha Rathas (Five Rathas)", note: "Monolithic rock-cut chariots. Same ticket as Shore Temple. UNESCO-listed.", type: "temple" },
      { name: "Arjuna's Penance / Descent of Ganges", note: "World's largest open-air bas-relief. Free public area." },
      { name: "Krishna's Butter Ball", note: "Massive 250-ton balanced boulder. Free public area." },
      { name: "Mahishasuramardini Cave", note: "Rock-cut cave temple. Free." },
      { name: "Crocodile Bank (15 km north of Mahabalipuram)", note: "Madras Crocodile Bank Trust. ₹100 entry. Open 9 AM-5:30 PM. Closed Mondays." },
    ],
    connectivity: {
      nearestRailway: "Chengalpattu Junction (CGL) — 30 km. Chennai Egmore (MS) preferred for outstation trains.",
      nearestAirport: "Chennai International (MAA) — 65 km via ECR + Outer Ring Road.",
      busTerminal: "Mahabalipuram bus terminal on ECR — TNSTC buses every 30 min to Chennai Broadway.",
    },
    travelTips: {
      family: "Strollers possible on Shore Temple lawns but not on rocky areas. Carry shade hat — direct sun on monuments.",
      seniorCitizens: "Shore Temple and Pancha Rathas have wheelchair-accessible paved paths. Battery-cart available at site (free).",
      children: "Combine monuments with Crocodile Bank + VGP Snow Kingdom (km 27 ECR) for kid-friendly day. Shore Temple beach is safe paddle area.",
      nightDriving: "ECR is well-lit until Mahabalipuram. Most visitors return by 7 PM. Late-night ECR drive is safe but unlit beyond Kovalam.",
    },
    emergency: {
      hospitals: ["Government Hospital Mahabalipuram (basic)", "MIOT Hospital Chennai (60 km via ECR)", "Apollo Hospital Greams Road (65 km)"],
      policeHelpline: POLICE_HELPLINE_TN,
    },
    nearbyDestinations: ["Pondicherry (95 km further south on ECR)", "Kanchipuram (55 km west)", "Dakshina Chitra (15 km north)", "Crocodile Bank (15 km)", "Muttukadu boat house (20 km)"],
    suggestedDuration: "Day trip from Chennai (6-8 hours covers Shore Temple + Pancha Rathas + Arjuna's Penance + lunch).",
    faqs: [
      { question: "Is Mahabalipuram a good day trip from Chennai?", answer: "Absolutely — 57 km via ECR makes it the most popular Chennai day trip. Leave by 6:30 AM, see Shore Temple at sunrise, lunch at a beach restaurant, return by evening. We offer 8-hour day-trip packages from ₹2,800 (sedan)." },
      { question: "What is the entry fee for UNESCO monuments?", answer: "Shore Temple + Pancha Rathas combined ticket: ₹40 Indians / ₹600 foreigners (single ticket valid both sites same day). Arjuna's Penance, Krishna's Butter Ball, and most cave temples are free public access." },
      { question: "Can the cab wait while we explore the monuments?", answer: "Yes — our 8-hour day-trip package includes 6 hours of waiting time at Mahabalipuram. Driver parks at designated tourist parking near Shore Temple and rejoins you at the agreed pickup point." },
      { question: "What is the best time for sunrise at Shore Temple?", answer: "Reach Shore Temple gate by 6 AM (opens 6:00 AM officially). Sunrise is 6:15-6:30 AM Oct-Mar; 5:50-6:10 AM Apr-Sep. Golden-hour photography window lasts ~30 min." },
      { question: "Are restaurants available near the monuments?", answer: "Yes — Wharf, Sea Shore Garden, Moonrakers and Le Yogi are popular tourist restaurants serving seafood + Indian + Continental. Wharf is the closest to Shore Temple (5 min walk)." },
      { question: "Is the beach safe for swimming at Mahabalipuram?", answer: "The Shore Temple beach is rocky and has strong currents — not recommended for swimming. Safer paddle areas are Kovalam Beach (15 km north) and Idaikkazhinadu beach (further south). Lifeguards present only at organized beach resorts." },
      { question: "Can we combine Mahabalipuram with Pondicherry in one trip?", answer: "Yes — Chennai → Mahabalipuram (2 hrs sightseeing) → Pondicherry (95 km, 2 hrs further) → return next day. 2-day ECR package from ₹6,500 sedan with overnight at Pondicherry French Quarter hotel." },
      { question: "What other attractions are en route on ECR?", answer: "Muttukadu Boat House (km 35), Dakshina Chitra heritage museum (km 36), VGP Snow Kingdom (km 27), Crocodile Bank (km 42) and Cholamandal Artists Village (km 16). Pick 2-3 to combine with Mahabalipuram." },
      { question: "Is photography allowed inside the cave temples?", answer: "Yes — still photography allowed inside Mahishasuramardini Cave and other cave temples. Tripods may need ASI permission. Drone use is strictly prohibited (UNESCO heritage rules)." },
      { question: "What is the toll cost on ECR for Mahabalipuram?", answer: "ECR is toll-free for private cars. Only commercial trucks pay toll. Your sedan/SUV pays zero toll for Chennai → Mahabalipuram → Chennai round trip." },
    ],
  },

  madurai: {
    quickFacts: {
      highway: "NH38 + NH44 via Trichy and Dindigul.",
      drivingDistance: "460 km via NH38/NH44",
      drivingTime: "7 hrs 30 min off-peak",
      tollPlazas: ["Paranur (₹50)", "Trichy ring road (₹95)", "Dindigul bypass (₹85)", "Total ~₹500 sedan one-way"],
      bestDepartureTime: "Depart Chennai 5 AM for arrival at Madurai by 1 PM (allowing midday lunch + Meenakshi temple evening darshan).",
      fuelStops: ["IOC Villupuram (km 160)", "HP Trichy (km 320)", "BPCL Dindigul (km 410)"],
      evCharging: ["Statiq Villupuram", "Tata Power Trichy", "Statiq Madurai"],
      foodStops: ["Hotel Saravana Bhavan Villupuram", "Hotel Sangam Trichy", "Murugan Idli Shop Madurai"],
      teaStops: ["Multiple highway dhabas every 50 km"],
    },
    overview: {
      summary: "Madurai is the 2nd-largest city in Tamil Nadu and one of South India's most ancient — home to the Meenakshi Amman Temple, a 2500-year-old Pandyan capital. Located 460 km south of Chennai, the drive is best done overnight or in 2 segments.",
      history: "Mentioned in Sangam literature (3rd century BCE). Pandyan dynasty capital. The temple is a Pandyan-era reconstruction of an earlier shrine, with the current 14-gopuram structure mostly 16th-17th century Nayak-era.",
      weatherGuide: "Hot most of year. Best: Nov-Feb (22-30°C). Avoid April-June (40-44°C). Light rains October-December.",
      roadCondition: "NH44 is excellent 4-6 lane. Trichy ring road bypasses city center. Madurai outer ring road avoids inner city.",
      weekendTrafficPattern: "Weekday early morning is smoothest. Friday Chennai → Madurai outbound is heavy 4-8 PM.",
    },
    attractions: [
      { name: "Meenakshi Amman Temple", note: "14 gopurams, the architectural marvel. 5 AM-12:30 PM, 4 PM-10 PM. Free. ₹50 special entry. Camera deposit at gate.", type: "temple" },
      { name: "Thirumalai Nayak Palace", note: "17th-century palace. 9 AM-5 PM, ₹50. Sound + light show 6:30 PM English, 8 PM Tamil." },
      { name: "Gandhi Memorial Museum", note: "Original blood-stained dhoti exhibit. Open 10 AM-5:45 PM, free.", type: "museum" },
      { name: "Vaigai Dam (70 km)", note: "Reservoir + scenic spot." },
      { name: "Alagar Kovil (21 km)", note: "Vishnu temple in the hills.", type: "temple" },
    ],
    templeInfo: {
      name: "Meenakshi Amman Temple",
      timings: "5 AM-12:30 PM, 4 PM-10 PM",
      dressCode: "Traditional. No shorts/sleeveless/T-shirts.",
      entryTickets: "Free general; ₹50 special entry; ₹250 sanctum darshan slot.",
    },
    connectivity: {
      nearestRailway: "Madurai Junction (MDU) — central, major south Indian rail hub.",
      nearestAirport: "Madurai International (IXM) — 12 km. Direct flights from Chennai (45 min) — fly+cab combo often better than 7.5-hr drive.",
      busTerminal: "Mattuthavani Bus Terminal — TNSTC + private operators to all TN cities.",
    },
    travelTips: {
      family: "Stay 1-2 nights minimum to do justice to temple + palace + Gandhi museum. Madurai cuisine (jigarthanda, kari dosa) is a highlight.",
      seniorCitizens: "Temple is large with significant walking — wheelchair available at gate ₹100/day. Special entry queue is shorter.",
      children: "Sound and light show at Thirumalai palace is engaging. Temple gopurams visible from outside even without entry.",
      nightDriving: "NH44 is excellent and well-lit. Most Chennai-Madurai cabs prefer 10 PM Chennai departure to arrive Madurai by sunrise.",
    },
    emergency: {
      hospitals: ["Apollo Speciality Madurai", "Meenakshi Mission Hospital", "Madurai Government Rajaji Hospital"],
      policeHelpline: POLICE_HELPLINE_TN,
    },
    nearbyDestinations: ["Rameswaram (170 km)", "Kanyakumari (240 km)", "Kodaikanal (115 km)", "Trichy (140 km)", "Thanjavur (185 km)"],
    suggestedDuration: "2 nights / 3 days minimum (Madurai + Rameswaram or + Kodaikanal combo).",
    faqs: [
      { question: "Should I drive or fly Chennai to Madurai?", answer: "For groups of 4+: drive is cheaper (sedan ₹8,500 vs 4 flight tickets ₹16,000). For solo/2 pax: flight is faster (45 min vs 7.5 hrs) and similar cost. We offer Chennai → Madurai overnight cab departing 10 PM, arriving sunrise — saves a hotel night." },
      { question: "What is the best time to visit Meenakshi temple?", answer: "Early morning 5:30-8 AM has fewest crowds. Evening 6-9 PM has aarti experience. Avoid Friday evenings and full-moon nights (peak crowds). Closed for cleaning 12:30-4 PM daily." },
      { question: "Can the cab cover Madurai + Rameswaram in one trip?", answer: "Yes — our 4-day Chennai → Madurai → Rameswaram → Chennai package covers both. Madurai 2 nights + Rameswaram 1 night. Sedan ₹22,000, SUV ₹32,000 inclusive of all driver bata + toll." },
      { question: "Is overnight drive Chennai to Madurai safe?", answer: "Yes — NH44 is 4-6 lane, well-lit, and our drivers do this route 5+ times per week. Mandatory driver-change at Trichy for safety. Most outstation drivers prefer night driving for cooler temperatures." },
      { question: "What is the dress code for Meenakshi temple?", answer: "Traditional preferred — saree/dhoti/salwar. T-shirts and full pants accepted in general queue but not in sanctum sanctorum. Cameras deposited at locker (free)." },
      { question: "Are there clean restrooms on the NH44 route?", answer: "Yes — A1 Plazas and Travel Plazas every 60-80 km on NH44 (Villupuram, Ulundurpet, Trichy, Dindigul). Cleaner than NH road dhabas." },
      { question: "What is Madurai's famous food we should try?", answer: "Murugan Idli Shop (idli + chutney), Sri Sabarees (jigarthanda), Konar Kadai (kari dosa), Amma Mess (paruthi pal). Our driver can recommend authentic spots based on visit duration." },
      { question: "Can we visit Alagar Kovil and Pazhamudhir Solai with the cab?", answer: "Yes — these Vishnu hill temples are 21 km from Madurai. Half-day package (4 hrs) adds ₹1,500 to your trip. Best combined with morning Meenakshi darshan." },
      { question: "What is the parking arrangement at Meenakshi temple?", answer: "Designated paid parking (₹50 cars, ₹100 SUVs) at East Tower (main entry). Cab driver parks and is available within 5-min walk. No restriction on darshan duration." },
      { question: "Are credit cards accepted for hotel + restaurant in Madurai?", answer: "Yes — all major hotels and tourist restaurants accept cards + UPI. Smaller eateries (Murugan Idli, jigarthanda stalls) are cash or UPI only. Carry some cash for street food." },
    ],
  },

  coimbatore: {
    quickFacts: {
      highway: "NH44 + NH544 via Salem and Erode.",
      drivingDistance: "510 km via NH44/NH544",
      drivingTime: "8 hrs off-peak (recommended as overnight or with overnight halt at Salem)",
      tollPlazas: ["Paranur, Walajapet, Krishnagiri, Salem bypass, Erode bypass — total ~₹600 sedan"],
      bestDepartureTime: "Depart Chennai 10 PM for overnight arrival at Coimbatore 6 AM. Day driving: 5 AM departure.",
      fuelStops: ["IOC Vellore (km 140)", "HP Salem (km 340)", "BPCL Erode (km 410)", "IOC Coimbatore bypass (km 500)"],
      evCharging: ["Statiq Vellore", "Tata Power Salem", "Ather Grid Coimbatore"],
      foodStops: ["A2B Vellore", "Hotel Saravana Bhavan Salem", "Hotel Annapoorna Coimbatore"],
      teaStops: ["Multiple highway dhabas; Salem A1 Plaza recommended for clean restrooms"],
    },
    overview: {
      summary: "Coimbatore is Tamil Nadu's industrial capital and gateway to Ooty + Nilgiris hill stations. Located 510 km west of Chennai, it's a major textile and engineering hub with a pleasant climate year-round.",
      weatherGuide: "Pleasant year-round (22-32°C) due to Western Ghats proximity. Best: Sep-March. Mild summer.",
      roadCondition: "NH44 is excellent 4-6 lane until Salem. NH544 (Salem-Coimbatore) is 4-lane. Final 50 km approach to Coimbatore has some ghat sections.",
      weekendTrafficPattern: "Mostly truck traffic. Less weekend congestion than Bangalore route. Friday night truck convoys near Erode.",
    },
    attractions: [
      { name: "Marudhamalai Temple", note: "Hilltop Murugan temple, 12 km from city. Open 5 AM-12 PM, 4-9 PM.", type: "temple" },
      { name: "VOC Park + Aquarium", note: "Central city park with mini-train + aquarium.", type: "park" },
      { name: "Gass Forest Museum", note: "Largest teak museum in South India. Open 9 AM-5 PM, ₹20.", type: "museum" },
      { name: "Adiyogi Statue at Isha Yoga Centre", note: "112-ft Shiva statue. 32 km from Coimbatore. Open 6 AM-8 PM. Free.", type: "temple" },
      { name: "Anaikatti hills (35 km)", note: "Scenic drive + waterfalls." },
    ],
    connectivity: {
      nearestRailway: "Coimbatore Junction (CBE) — major south Indian rail hub.",
      nearestAirport: "Coimbatore International (CJB) — 12 km, direct flights from major Indian cities.",
      busTerminal: "Gandhipuram Bus Stand (city); Singanallur (long distance).",
    },
    travelTips: {
      family: "Use Coimbatore as base for Ooty + Isha Yoga Centre 2-day combo. Avoid weekend Ooty trips (toy-train tickets sold out)." ,
      seniorCitizens: "Coimbatore is well-planned with wide roads. Isha Yoga Centre has wheelchair access throughout.",
      children: "Black Thunder water park (40 km) is the largest in TN. VOC Park mini-train is a city favourite.",
      nightDriving: "NH44 + NH544 are well-lit. Driver-change at Salem mandatory for our overnight Chennai-Coimbatore service.",
    },
    emergency: {
      hospitals: ["KMCH Coimbatore (multi-speciality)", "PSG Hospitals", "Sri Ramakrishna Hospital"],
      policeHelpline: POLICE_HELPLINE_TN,
    },
    nearbyDestinations: ["Ooty (90 km)", "Coonoor (75 km)", "Isha Yoga Centre (32 km)", "Pollachi (45 km)", "Valparai (105 km)"],
    suggestedDuration: "3 nights / 4 days as base for Ooty + Isha + Valparai exploration.",
    faqs: [
      { question: "Should I drive Chennai to Coimbatore or fly?", answer: "For 510 km / 8 hours, flying (1 hr 15 min) makes more sense if you don't need a cab at destination. For Coimbatore + Ooty multi-day trips, our overnight cab (10 PM Chennai → 6 AM Coimbatore) saves a hotel night and keeps the vehicle with you for Ooty exploration." },
      { question: "Is overnight Chennai-Coimbatore drive safe?", answer: "Yes — NH44 is 4-6 lane and well-lit. We mandate driver-change at Salem (340 km point) for any 500+ km overnight trip. Confirm the overnight itinerary before booking." },
      { question: "Can the cab include Ooty in the Coimbatore trip?", answer: "Yes — Chennai → Coimbatore → Ooty (90 km ghat road, 3 hrs) → return. 4-day package sedan ₹22,000, SUV ₹30,000. Ooty ghat requires SUV for comfort on hairpin bends." },
      { question: "What is the toll cost Chennai to Coimbatore?", answer: "~₹600 one-way for sedan across 5 toll plazas (Paranur, Walajapet, Krishnagiri, Salem bypass, Erode bypass). SUV ~₹850. FASTag mandatory." },
      { question: "Are there clean restrooms en route?", answer: "Yes — A1 Plazas at Vellore, Salem, Erode have clean restrooms + food courts. Recommend Salem A1 Plaza for the cleanest mid-route break." },
      { question: "Can the cab visit Isha Yoga Centre during the Coimbatore trip?", answer: "Yes — Isha Yoga Centre is 32 km from Coimbatore (1 hr). Adiyogi statue darshan + Dhyanalinga meditation hall (free) + lunch at Isha Annapoorna (₹100). 4-hr add-on to Coimbatore trip." },
      { question: "What is the best season to drive Chennai to Coimbatore?", answer: "September to March is best — pleasant 22-30°C in Coimbatore. Avoid mid-April to June (Salem stretch becomes 40°C+) and June-September monsoon if planning Ooty extension (landslide risk on ghat roads)." },
      { question: "Are credit cards accepted for highway tolls?", answer: "FASTag is mandatory on all NH44 + NH544 tolls. We have FASTag on all our cabs — toll is included in your fare quote. No cash transactions at booths." },
      { question: "Can we book a Coimbatore airport (CJB) drop?", answer: "Yes — Chennai → Coimbatore Airport (CJB) drop is the same fare as Coimbatore city. Allow extra 30 min for airport approach + check-in buffer." },
      { question: "Is luggage capacity sufficient for Ooty extension?", answer: "Sedan: 2 large + 2 cabin (sufficient for 2-couple Ooty trip). SUV (Innova Crysta): 4 large + 4 cabin (for 4-family Ooty trip). Carry warm clothing — Ooty is 15-20°C cooler than Coimbatore." },
    ],
  },

  trichy: {
    quickFacts: {
      highway: "NH38 (Chennai-Tiruchirappalli) — 4-lane.",
      drivingDistance: "320 km via NH38",
      drivingTime: "5 hrs 30 min off-peak",
      tollPlazas: ["Paranur, Ulundurpet bypass, Trichy ring road — total ~₹350 sedan"],
      bestDepartureTime: "Depart Chennai 5 AM for arrival 10:30 AM. Overnight 11 PM departure for early morning arrival.",
      fuelStops: ["IOC Villupuram (km 160)", "HP Ulundurpet (km 220)", "BPCL Trichy bypass (km 310)"],
      evCharging: ["Statiq Villupuram", "Tata Power Trichy"],
      foodStops: ["A2B Villupuram", "Hotel Saravana Bhavan Trichy", "Hotel Sangam Trichy (multi-cuisine)"],
      teaStops: ["A1 Plaza Villupuram", "Ulundurpet bypass tea joint"],
    },
    overview: {
      summary: "Tiruchirappalli (Trichy) is South Tamil Nadu's largest city, 320 km from Chennai, famed for the Rockfort Temple, Srirangam Ranganathaswamy Temple (world's largest functioning Hindu temple), and BHEL industrial hub.",
      history: "Capital of the Cholas in 9th century. Srirangam temple has been continuously rebuilt over 1500+ years with contributions from Cholas, Pandyas, Vijayanagara and Nayak kings.",
      weatherGuide: "Hot March-June (35-42°C). Best: November-February. Carry water for outdoor temple visits.",
      roadCondition: "NH38 is excellent 4-lane. Trichy ring road bypasses city for through-traffic.",
      weekendTrafficPattern: "Less weekend traffic than NH48/NH44. Friday-Sunday flexible.",
    },
    attractions: [
      { name: "Srirangam Sri Ranganathaswamy Temple", note: "World's largest functioning Hindu temple complex (156 acres, 21 gopurams). 6 AM-1 PM, 3-9 PM. Free general; ₹250 special entry.", type: "temple" },
      { name: "Rockfort Temple (Ucchi Pillayar)", note: "417-step climb to hilltop Ganesha temple. 6 AM-8 PM. Free. Stunning city views.", type: "temple" },
      { name: "Jambukeswarar Temple, Thiruvanaikaval", note: "Water element among Panchabhoota Sthalas. 5:30 AM-1 PM, 4-9 PM.", type: "temple" },
      { name: "Vekkali Amman Temple", note: "Goddess temple, popular for fertility blessings.", type: "temple" },
    ],
    templeInfo: {
      name: "Sri Ranganathaswamy Temple, Srirangam",
      timings: "6 AM-1 PM, 3-9 PM",
      dressCode: "Traditional only. No shorts, sleeveless, T-shirts. Cameras prohibited inside sanctum.",
      entryTickets: "Free general queue (2-4 hr wait); ₹250 special entry darshan; ₹500 sanctum quick darshan.",
    },
    connectivity: {
      nearestRailway: "Tiruchirappalli Junction (TPJ) — major south rail hub.",
      nearestAirport: "Tiruchirappalli International (TRZ) — 7 km, direct flights to Chennai, Bangalore, Colombo, Singapore, Dubai.",
      busTerminal: "Chathiram Bus Stand (city); Central Bus Stand (long distance).",
    },
    travelTips: {
      family: "Srirangam temple is huge — wear comfortable footwear, carry water. Allocate 4 hours minimum for full circumambulation.",
      seniorCitizens: "Wheelchair available at Srirangam (₹100/day). Rockfort 417-step climb is strenuous — skip if mobility-limited and view from base.",
      children: "Jambukeswarar temple has a natural underground spring (popular with kids). Avoid noon visits to Rockfort in summer.",
      nightDriving: "NH38 is well-lit. Many devotees do overnight Chennai → Trichy for early morning Srirangam darshan.",
    },
    emergency: {
      hospitals: ["Apollo Hospital Trichy", "Kauvery Hospital", "GVN Hospital"],
      policeHelpline: POLICE_HELPLINE_TN,
    },
    nearbyDestinations: ["Thanjavur (55 km)", "Kumbakonam (95 km)", "Madurai (140 km)", "Chidambaram (130 km)", "Pudukkottai (50 km)"],
    suggestedDuration: "2 days (Trichy + Thanjavur combo). 3 days adds Kumbakonam navagraha temples.",
    faqs: [
      { question: "What is the Chennai to Trichy fare for a sedan?", answer: "Chennai → Trichy one-way drop taxi: ₹4,500 sedan (Swift Dzire, Etios), ₹6,800 SUV (Innova Crysta, Ertiga). Toll ~₹350 + driver bata ₹400 extra. Round-trip 2-day package ₹9,500 sedan inclusive." },
      { question: "How long is the darshan queue at Srirangam temple?", answer: "Free general darshan: 2-4 hr wait on weekends, 1-2 hr weekdays. Special entry ₹250: 30-60 min. Special sanctum ₹500: 15-30 min. Avoid Vaikunta Ekadasi (Dec-Jan) when waits exceed 12 hours." },
      { question: "Can the cab drop at Srirangam temple gate?", answer: "Yes — our driver drops at the East Tower (Karthikai Gopuram) entry, the closest gate to the sanctum. Parking inside the temple complex is restricted; driver parks at designated lot 200m away and rejoins you." },
      { question: "Is Rockfort temple climb manageable for elderly?", answer: "The 417-step climb takes 30-45 min one-way. Recommended only if mobility-fit. Alternative: drive to Teppakulam tank for excellent base-view of the Rockfort silhouette without climbing." },
      { question: "Can we combine Trichy with Thanjavur in one day?", answer: "Yes — Chennai 5 AM → Trichy 10:30 AM → Srirangam darshan + lunch → Thanjavur Brihadeeswarar temple (55 km, 1.5 hrs) → return Chennai by 11 PM. Long day; recommend 2-day package instead." },
      { question: "What is the dress code at Srirangam temple?", answer: "Strictly traditional — saree/dhoti/half-saree only. Salwar-kameez acceptable. T-shirts, jeans, shorts, sleeveless tops are NOT permitted even in general queue. Dress-code is enforced at gate." },
      { question: "Is photography allowed inside the temple?", answer: "Outdoor courtyards: yes. Inner sanctum + main shrines: NO. Free camera/phone deposit at Vaikuntam locker (queue gate). Allow 15 min for locker drop-off and retrieval." },
      { question: "Are there veg-only restaurants near Srirangam?", answer: "Yes — Srirangam is a strict vegetarian zone (no non-veg, alcohol). Hotel Saravana Bhavan (5 mins from temple), Sri Krishna Bhavan, and Adyar Ananda Bhavan are recommended pure-veg options." },
      { question: "Can we visit Jambukeswarar temple same day as Srirangam?", answer: "Yes — Jambukeswarar (Thiruvanaikaval) is only 3 km from Srirangam. Both temples in one morning is comfortable (3 hours total). Combined with Rockfort in afternoon makes a full Trichy day." },
      { question: "What is the parking arrangement at Srirangam?", answer: "Designated paid parking ₹50 cars at East Tower entrance. Cab waits in shaded driver-rest area. No restriction on darshan duration — driver waits as long as needed." },
    ],
  },

  salem: {
    quickFacts: {
      highway: "NH44 — Chennai-Bangalore axis until Krishnagiri, then NH44 south to Salem.",
      drivingDistance: "340 km via NH44",
      drivingTime: "5 hrs 30 min off-peak",
      tollPlazas: ["Paranur, Walajapet, Krishnagiri — total ~₹380 sedan"],
      bestDepartureTime: "Depart Chennai 6 AM for arrival 11:30 AM. Avoid Friday evening Chennai outbound traffic.",
      fuelStops: ["IOC Sriperumbudur (km 40)", "HP Vellore (km 140)", "BPCL Krishnagiri (km 240)", "IOC Salem bypass (km 330)"],
      evCharging: ["Tata Power Sriperumbudur", "Statiq Vellore", "Tata Power Salem"],
      foodStops: ["A2B Sriperumbudur", "Hotel Saravana Bhavan Vellore", "Hotel Salem RR (multi-cuisine)"],
      teaStops: ["Krishnagiri tea estate dhabas — local mango-stone delicacy"],
    },
    overview: {
      summary: "Salem is a major steel + textile industrial city in central Tamil Nadu, 340 km from Chennai. Gateway to Yercaud hill station (32 km from Salem city).",
      weatherGuide: "Hot March-June (35-42°C). Pleasant Oct-Feb. Yercaud is 10°C cooler year-round.",
      roadCondition: "NH44 is excellent 4-6 lane. Salem inner ring road bypasses traffic. Yercaud ghat road is 20 hairpin bends.",
      weekendTrafficPattern: "Standard NH44 weekend congestion (Friday outbound, Sunday inbound at Hosur).",
    },
    attractions: [
      { name: "Yercaud Hill Station (32 km)", note: "Hill station 1500m elevation. Anna Park, Lake, Pagoda Point, Shevaroy Temple." },
      { name: "Mettur Dam (50 km)", note: "Stanley Reservoir, scenic." },
      { name: "Kottai Mariamman Temple", note: "Famous goddess temple in Salem.", type: "temple" },
      { name: "Salem Steel Plant viewing", note: "Industrial tourism with prior permission." },
    ],
    connectivity: {
      nearestRailway: "Salem Junction (SA) — major south Indian rail hub.",
      nearestAirport: "Salem Airport (SXV) — limited operations. Coimbatore (CJB, 170 km) and Bangalore (BLR, 210 km) are practical airports.",
      busTerminal: "Salem New Bus Stand — TNSTC + private to all TN cities.",
    },
    travelTips: {
      family: "Yercaud is the family highlight. Avoid weekend Yercaud (over-crowded). Mid-week trip recommended.",
      seniorCitizens: "Salem city is well-planned. Yercaud ghat is manageable in a sedan/SUV but plan for queasiness.",
      children: "Yercaud Lake boating, Pagoda Point view, Shevaroy temple are all kid-friendly.",
      nightDriving: "NH44 is well-lit. Yercaud ghat is NOT recommended for night driving (no street lighting, mist).",
    },
    emergency: {
      hospitals: ["Vinayaka Mission Hospital Salem", "Manipal Hospital Salem", "Government Mohan Kumaramangalam Medical College"],
      policeHelpline: POLICE_HELPLINE_TN,
    },
    nearbyDestinations: ["Yercaud (32 km)", "Mettur Dam (50 km)", "Namakkal (50 km)", "Erode (70 km)", "Krishnagiri (110 km)"],
    suggestedDuration: "2 nights at Yercaud is the typical Salem itinerary.",
    faqs: [
      { question: "What is the Chennai to Salem fare for a sedan?", answer: "Chennai → Salem one-way drop taxi: ₹4,800 sedan, ₹7,200 SUV. Toll ~₹380 + driver bata ₹400 extra. Round-trip 2-day with Yercaud: ₹10,500 sedan inclusive." },
      { question: "Can the cab continue to Yercaud after reaching Salem?", answer: "Yes — Salem → Yercaud is 32 km of ghat road (1 hr). All our sedans + SUVs handle Yercaud ghat. We recommend daytime ascent only (no night driving on ghat)." },
      { question: "Is Yercaud worth visiting in monsoon?", answer: "Yes for monsoon lovers — June-September brings mist, waterfalls and lush greenery. But ghat road has landslide risk after heavy rain. Check our latest weather advisory at booking." },
      { question: "What is the best season for Salem + Yercaud?", answer: "October to February is best (Yercaud 15-22°C, pleasant). Avoid April-June heat in Salem city. Yercaud is enjoyable year-round if you don't mind mist." },
      { question: "Are there clean restrooms en route NH44?", answer: "Yes — A1 Plaza Sriperumbudur, A1 Plaza Vellore, A1 Plaza Krishnagiri all have clean restrooms + food + fuel. Krishnagiri is the recommended mid-route break." },
      { question: "Can the cab drop at Yercaud hotels?", answer: "Yes — cab drops at any hotel on Yercaud main road (Hotel Shevaroys, Sterling Yercaud, Le Poshe etc.). Some heritage homestays on inner ghat roads may require last-mile walking." },
      { question: "Is luggage capacity sufficient for 2-night Yercaud trip?", answer: "Sedan fits 2 large + 2 cabin (sufficient for 2 couples). For family of 4-5 with warm clothing + hill-station gear, recommend Innova Crysta SUV." },
      { question: "Can we visit Mettur Dam from Salem?", answer: "Yes — Mettur Dam is 50 km from Salem (1.5 hrs). Best as a half-day add-on (4 hrs). The reservoir + downstream falls are scenic during monsoon (Aug-Oct release schedule)." },
      { question: "What food specialty should we try in Salem?", answer: "Salem is famous for sago/sabudana products and mango varieties (Salem mangoes are GI-tagged). Vinayaka mess for South Indian thali; Hotel Salem RR for multi-cuisine." },
      { question: "Is night drive Chennai to Salem safe?", answer: "NH44 is well-lit. Many Chennai-Salem cabs do overnight 10 PM → 4 AM arrival to save daytime hours. Avoid night driving beyond Salem onto Yercaud ghat." },
    ],
  },

  chidambaram: {
    quickFacts: {
      highway: "ECR via Pondicherry → NH32 to Chidambaram. Alternate NH32 direct via Tindivanam.",
      drivingDistance: "240 km via NH32 (255 km via ECR + Pondicherry)",
      drivingTime: "4 hrs 30 min off-peak",
      tollPlazas: ["Paranur (₹50)", "Ulundurpet bypass (₹70) — total ~₹150 sedan"],
      bestDepartureTime: "Depart Chennai 5 AM for morning Nataraja darshan at 9 AM (avoiding 12 PM-4 PM closure).",
      fuelStops: ["IOC Tindivanam (km 120)", "HP Cuddalore (km 180)", "BPCL Chidambaram (km 235)"],
      evCharging: ["Statiq Pondicherry (if ECR route)", "Tata Power Cuddalore"],
      foodStops: ["Hotel Saravana Bhavan Tindivanam", "Hotel Sangam Chidambaram (pure veg)"],
      teaStops: ["Tindivanam toll plaza", "Cuddalore highway dhaba"],
    },
    overview: {
      summary: "Chidambaram is home to the Thillai Nataraja Temple (Sky element among Panchabhoota Sthalas) — one of the most sacred Shaivite shrines. Located 240 km south of Chennai.",
      history: "Temple history traces to 1st century CE. Architectural construction by Cholas (9th-12th century). The temple's Chit Sabha (Hall of Consciousness) is one of India's holiest spaces.",
      weatherGuide: "Hot March-June. Pleasant Nov-Feb. Coastal humid year-round.",
      roadCondition: "NH32 is excellent 4-lane. Chidambaram inner roads are narrow around temple — cab parks at designated lot.",
      weekendTrafficPattern: "Less weekend traffic than other routes. Festival days (Arudra Darshan Dec-Jan) see heavy crowds.",
    },
    attractions: [
      { name: "Thillai Nataraja Temple", note: "Sky element Panchabhoota Sthala. Open 6 AM-12 PM, 5-10 PM. Free general; ₹250 special entry.", type: "temple" },
      { name: "Chidambaram Annamalai University", note: "Historic university campus, photogenic." },
      { name: "Pichavaram Mangrove (15 km)", note: "Second-largest mangrove in India. Boat ride ₹300/person." },
    ],
    templeInfo: {
      name: "Thillai Nataraja Temple",
      timings: "6 AM-12 PM, 5-10 PM",
      dressCode: "Traditional — dhoti for men (mandatory in sanctum), saree/half-saree for women.",
      entryTickets: "Free general; ₹250 special entry darshan.",
    },
    connectivity: {
      nearestRailway: "Chidambaram (CDM) — limited express stops. Cuddalore Port (CUPJ) 45 km for more options.",
      nearestAirport: "Chennai International (MAA) — 240 km, 4.5 hrs.",
      busTerminal: "Chidambaram New Bus Stand — TNSTC + private to Chennai, Trichy, Tanjavur.",
    },
    travelTips: {
      family: "Combine temple visit with Pichavaram mangrove (15 km). Half-day visit at each.",
      seniorCitizens: "Temple has wheelchair access at East entrance. Inner sanctum involves stone steps.",
      children: "Pichavaram boating is the highlight for kids. Temple may not engage children — keep visit to 1 hour.",
      nightDriving: "NH32 is well-lit. Many devotees do overnight Chennai → Chidambaram for sunrise darshan.",
    },
    emergency: {
      hospitals: ["Chidambaram Government Medical College", "Rajah Muthiah Medical College", "Apollo Cuddalore (45 km)"],
      policeHelpline: POLICE_HELPLINE_TN,
    },
    nearbyDestinations: ["Pondicherry (60 km)", "Pichavaram (15 km)", "Tranquebar (60 km)", "Kumbakonam (75 km)", "Cuddalore (45 km)"],
    suggestedDuration: "1 day (temple + Pichavaram). 2 days if combining with Pondicherry.",
    faqs: [
      { question: "What is the dress code at Thillai Nataraja Temple?", answer: "Traditional — men MUST wear dhoti (no shorts or pants permitted in sanctum). Women: saree, half-saree, or salwar-kameez. Dhotis available for rent at temple gate ₹50." },
      { question: "What is the special significance of Chidambaram temple?", answer: "Thillai Nataraja Temple is the Sky element (Akasha Lingam) among the 5 Panchabhoota Sthalas. The Chit Sabha (Hall of Consciousness) houses the formless Akasha Lingam — visible only as empty space behind a curtain (Chidambara Rahasyam)." },
      { question: "Can we combine Chidambaram with Pondicherry?", answer: "Yes — Chennai → Pondicherry (150 km) → Chidambaram (60 km further south, 1.5 hrs) → return same day or overnight at Pondicherry. 2-day package recommended." },
      { question: "Is Pichavaram mangrove worth visiting?", answer: "Yes — India's 2nd-largest mangrove forest (15 km from Chidambaram). Boat rides ₹300/person, 1-1.5 hours, navigate dense mangrove channels. Best Oct-Feb (cooler). Carry water + sunscreen." },
      { question: "What is the best time for darshan?", answer: "Early morning 6-8 AM has fewest crowds and ritual abhishekam at 8 AM. Avoid noon closure (12 PM-5 PM). Evening Arati at 9 PM is highly recommended." },
      { question: "Is photography allowed inside the temple?", answer: "Outdoor courtyards: yes. Inner sanctum + Chit Sabha: NO. Phone deposit at gate (free)." },
      { question: "Can the cab wait at the temple during long darshan?", answer: "Yes — designated cab parking ₹50 outside East gopuram. Driver waits in shaded rest area. No restriction on darshan duration." },
      { question: "Are there pure-veg restaurants near the temple?", answer: "Yes — Chidambaram is a strict vegetarian zone (no non-veg, alcohol). Hotel Saradharam, Hotel Sangam, and Sri Annapoorna are recommended pure-veg options." },
      { question: "What festivals should we time our visit around?", answer: "Arudra Darshan (Dec-Jan) is the main festival — Nataraja's most sacred night. Margazhi Thiruvadhirai (Dec) has special Bharatanatyam performances. Mid-week visits outside these dates have shorter queues." },
      { question: "Is night driving Chennai to Chidambaram safe?", answer: "Yes — NH32 is 4-lane and well-lit until Cuddalore. Final 45 km has some unlit stretches but smooth road. Many devotees prefer 11 PM Chennai departure for 4 AM arrival." },
    ],
  },

  thanjavur: {
    quickFacts: {
      highway: "NH38 via Trichy.",
      drivingDistance: "350 km via NH38",
      drivingTime: "6 hrs off-peak",
      tollPlazas: ["Paranur, Ulundurpet, Trichy — total ~₹400 sedan"],
      bestDepartureTime: "Depart Chennai 5 AM for arrival 11 AM. Brihadeeswarar temple at 12 PM has minimal crowd.",
      fuelStops: ["IOC Villupuram (km 160)", "HP Trichy (km 320)", "BPCL Thanjavur (km 345)"],
      evCharging: ["Statiq Villupuram", "Tata Power Trichy", "Statiq Thanjavur"],
      foodStops: ["A2B Villupuram", "Hotel Sangam Trichy", "Hotel Parisutham Thanjavur"],
      teaStops: ["A1 Plaza Villupuram"],
    },
    overview: {
      summary: "Thanjavur (Tanjore) is the Chola capital city famous for the UNESCO World Heritage Brihadeeswarar Temple (1010 CE) and Tanjore paintings. Located 350 km south of Chennai.",
      history: "Chola capital under Rajaraja Chola I (985-1014 CE). Brihadeeswarar Temple completed 1010 CE — one of the largest in India and India's only thousand-year-old temple still in active worship.",
      weatherGuide: "Hot March-June. Pleasant Nov-Feb. Cauvery delta region — humid year-round.",
      roadCondition: "NH38 is excellent 4-lane to Trichy. Thanjavur city roads are narrow but manageable.",
      weekendTrafficPattern: "Less weekend traffic than NH44/NH48. Festival days at Brihadeeswarar see heavy crowds.",
    },
    attractions: [
      { name: "Brihadeeswarar Temple (Big Temple)", note: "UNESCO World Heritage. Open 6 AM-12 PM, 4-8 PM. Free entry. Photography allowed in courtyard.", type: "temple" },
      { name: "Thanjavur Royal Palace + Saraswathi Mahal Library", note: "Maratha palace with one of Asia's oldest libraries. ₹50 entry. Open 9 AM-5 PM, closed Wed." },
      { name: "Art Gallery (inside palace)", note: "Chola bronze idols + Tanjore paintings.", type: "museum" },
      { name: "Schwartz Church", note: "1779 Danish Protestant church." },
      { name: "Gangaikondacholapuram (70 km)", note: "Second-largest Chola temple. UNESCO World Heritage.", type: "temple" },
    ],
    connectivity: {
      nearestRailway: "Thanjavur Junction (TJ) — major south rail station.",
      nearestAirport: "Trichy International (TRZ) — 55 km, 1 hr.",
      busTerminal: "New Bus Stand — TNSTC + private to all TN cities.",
    },
    travelTips: {
      family: "Allocate 1 day for Brihadeeswarar + palace + Art Gallery. Tanjore painting shops are great souvenir stops.",
      seniorCitizens: "Brihadeeswarar courtyard has wheelchair-friendly paved paths. Sanctum has steps.",
      children: "Climb to the 60-m vimana base for views. Royal palace gallery has interactive exhibits.",
      nightDriving: "NH38 well-lit until Trichy.",
    },
    emergency: {
      hospitals: ["Thanjavur Medical College Hospital", "Meenakshi Mission Hospital Thanjavur"],
      policeHelpline: POLICE_HELPLINE_TN,
    },
    nearbyDestinations: ["Trichy (55 km)", "Kumbakonam (40 km)", "Gangaikondacholapuram (70 km)", "Darasuram (35 km)", "Pondicherry (180 km)"],
    suggestedDuration: "2 days (Thanjavur + Kumbakonam + Darasuram for 'Great Living Chola Temples' UNESCO triad).",
    faqs: [
      { question: "What is the entry fee at Brihadeeswarar Temple?", answer: "Entry to Brihadeeswarar Temple is completely FREE for all visitors. Photography allowed in the courtyard. The temple is open 6 AM-12 PM, 4-8 PM." },
      { question: "Can we visit all 3 Great Living Chola Temples in one trip?", answer: "Yes — Brihadeeswarar (Thanjavur), Gangaikondacholapuram (70 km), and Airavatesvara at Darasuram (35 km) are all UNESCO World Heritage 'Great Living Chola Temples'. Our 2-day package covers all three." },
      { question: "What is the dress code at Brihadeeswarar Temple?", answer: "Modest dress — no shorts/sleeveless. Traditional preferred but not mandatory. Cameras allowed in courtyard; phones/cameras NOT allowed inside the sanctum." },
      { question: "How long does the Thanjavur palace visit take?", answer: "1.5-2 hours for the palace + Saraswathi Mahal Library + Art Gallery (Chola bronzes + Tanjore paintings) combined. Closed Wednesdays. ₹50 ticket covers all four exhibits." },
      { question: "Are Tanjore paintings worth buying?", answer: "Yes — authentic Tanjore paintings with 22-carat gold leaf are a unique South Indian art form. Government Emporium (CPC) and 'Vimala Tanjore Paintings' near the temple are recommended for authenticity. Prices ₹3,000 to ₹2,00,000 depending on size + gold work." },
      { question: "Can we combine Thanjavur with Kumbakonam Navagraha temples?", answer: "Yes — Kumbakonam is 40 km from Thanjavur (1 hr). All 9 Navagraha temples are within 60 km of Kumbakonam. 2-day package: Thanjavur (Day 1) + Kumbakonam Navagraha tour (Day 2)." },
      { question: "What is the best time to visit Brihadeeswarar?", answer: "Early morning 6-8 AM (cool + minimal crowd) or evening 4-6 PM (golden-hour photography). Avoid 12-4 PM closure. Pradosham days (twice a month) have special evening rituals." },
      { question: "Are there clean restrooms en route NH38?", answer: "Yes — A1 Plazas at Villupuram, Ulundurpet, Trichy have clean restrooms + food + fuel. Recommend Trichy A1 Plaza as the closest break to Thanjavur." },
      { question: "Is night drive Chennai to Thanjavur safe?", answer: "Yes — NH38 is 4-lane and well-lit. Driver-change at Trichy is automatic for any 350+ km trip. Many pilgrims prefer 10 PM Chennai → 4 AM Thanjavur for sunrise darshan." },
      { question: "What is the Chennai to Thanjavur fare?", answer: "One-way drop sedan ₹5,200, SUV ₹7,800. Toll ~₹400 + driver bata ₹400. Round-trip 2-day with Kumbakonam: ₹12,500 sedan inclusive." },
    ],
  },

  kumbakonam: {
    quickFacts: {
      highway: "NH38 via Trichy → SH22 to Kumbakonam.",
      drivingDistance: "315 km via NH38",
      drivingTime: "5 hrs 30 min off-peak",
      tollPlazas: ["Paranur, Ulundurpet — total ~₹150 sedan"],
      bestDepartureTime: "Depart Chennai 4 AM for early Adi Kumbeswarar darshan at 9 AM.",
      fuelStops: ["IOC Villupuram (km 160)", "HP Trichy (km 250)", "BPCL Kumbakonam (km 310)"],
      evCharging: ["Statiq Villupuram", "Tata Power Trichy"],
      foodStops: ["A2B Villupuram", "Hotel Sangam Trichy", "Hotel Mathura Kumbakonam"],
      teaStops: ["Filter-coffee stalls everywhere in Kumbakonam (the home of South Indian filter coffee)"],
    },
    overview: {
      summary: "Kumbakonam is a temple town in the Cauvery delta, 315 km from Chennai, famous for the 9 Navagraha Temples within 60 km, the Mahamaham Tank (festival every 12 years), and Adi Kumbeswarar Temple. Pilgrimage capital of Tamil Nadu.",
      history: "Mythological significance: Lord Brahma's pot of nectar (kumbha) settled here during the great deluge. Cholas built or expanded most of the temples in the 9th-12th century.",
      weatherGuide: "Hot March-June (35-42°C). Pleasant Nov-Feb. Cauvery delta humid year-round.",
      roadCondition: "NH38 excellent until Trichy. SH22 to Kumbakonam is 2-lane but smooth. Inner Kumbakonam roads are narrow.",
      weekendTrafficPattern: "Festival days (Sani peyarchi, Rahu Ketu transit dates) see massive Navagraha pilgrim crowds.",
    },
    attractions: [
      { name: "Adi Kumbeswarar Temple", note: "Main Shiva temple. Open 6 AM-12:30 PM, 4-9 PM. Famous for Mahamaham festival every 12 years.", type: "temple" },
      { name: "Sarangapani Temple", note: "Vishnu Divya Desam, 12th tallest gopuram in TN. Open 6 AM-12 PM, 4-9 PM.", type: "temple" },
      { name: "Kasi Viswanathar Temple", note: "Shiva temple with Brahma + Vishnu shrines.", type: "temple" },
      { name: "Mahamaham Tank", note: "Sacred tank — bath here is considered equal to Ganga." },
      { name: "Airavatesvara Temple, Darasuram (10 km)", note: "UNESCO World Heritage Chola temple.", type: "temple" },
    ],
    templeInfo: {
      name: "9 Navagraha Temples Circuit",
      timings: "Most open 6 AM-12 PM, 4-9 PM. Full circuit takes 8-10 hours.",
      dressCode: "Traditional preferred. No shorts/sleeveless in any temple.",
      entryTickets: "All temples FREE general entry. Special abhishekam ₹100-500 each (book ahead).",
    },
    connectivity: {
      nearestRailway: "Kumbakonam Junction (KMU) — limited express. Mayiladuthurai (MV, 25 km) and Thanjavur (TJ, 40 km) have more options.",
      nearestAirport: "Trichy International (TRZ) — 90 km, 2 hrs.",
      busTerminal: "Mahamaham Bus Stand — TNSTC + private to Chennai, Trichy, Thanjavur.",
    },
    travelTips: {
      family: "Navagraha tour is 8-10 hours — start very early (6 AM from Kumbakonam). Most temples are 10-30 km apart.",
      seniorCitizens: "Navagraha circuit involves significant walking + standing. Wheelchair-friendly only at the 3 main Kumbakonam temples.",
      children: "Temple-heavy itinerary may bore young children. Recommend Darasuram Airavatesvara (visual + architectural) over full Navagraha tour for families with kids under 12.",
      nightDriving: "NH38 well-lit until Trichy. SH22 to Kumbakonam has unlit stretches — avoid post-9 PM final approach.",
    },
    emergency: {
      hospitals: ["Government Hospital Kumbakonam", "Kaveri Hospital", "Apollo Hospital Trichy (90 km)"],
      policeHelpline: POLICE_HELPLINE_TN,
    },
    nearbyDestinations: ["Darasuram (10 km)", "Thanjavur (40 km)", "Gangaikondacholapuram (35 km)", "Mayiladuthurai (25 km)", "Karaikal (90 km)"],
    suggestedDuration: "2 days (Day 1: Kumbakonam main 3 temples + Darasuram; Day 2: Full Navagraha circuit).",
    faqs: [
      { question: "Can the cab cover all 9 Navagraha temples in one day?", answer: "Yes — our 12-hour Navagraha package starts at 6 AM Kumbakonam and covers all 9 temples (Suryanar Kovil, Chandran, Chevvai/Mangala, Budhan, Guru, Sukran, Sani, Rahu, Ketu) in optimal sequence. Total ~250 km circuit. Sedan ₹4,500, SUV ₹6,500." },
      { question: "What is the recommended sequence for Navagraha darshan?", answer: "Traditional sequence: Surya (Suryanar Kovil) → Chandra (Thingalur) → Mangal (Vaitheeswaran Kovil) → Budh (Thiruvenkadu) → Guru (Alangudi) → Sukra (Kanjanur) → Sani (Thirunallar) → Rahu (Thirunageshwaram) → Ketu (Keezhperumpallam). Our driver follows this order." },
      { question: "Do I need to book Navagraha abhishekam in advance?", answer: "Yes — for specific Rahu/Ketu pooja at Thirunageshwaram and Keezhperumpallam, book the special-timing slot (10:30 AM, 12 PM, 4:30 PM, 6 PM) 1-2 weeks ahead. ₹200-500 per temple." },
      { question: "What is Mahamaham festival and when is it next?", answer: "Mahamaham is held once every 12 years at Mahamaham Tank in Kumbakonam — a mass holy bath drawing millions. Last held 2016; next 2028. The tank is open year-round for pilgrim bathing." },
      { question: "Can we combine Kumbakonam with Thanjavur?", answer: "Yes — Thanjavur is 40 km from Kumbakonam (1 hr). Our 2-day combo: Day 1 Thanjavur Brihadeeswarar + palace; Day 2 Kumbakonam Navagraha + Darasuram. Sedan ₹12,500 inclusive." },
      { question: "Is Darasuram Airavatesvara worth visiting?", answer: "Absolutely — UNESCO World Heritage Chola temple, 10 km from Kumbakonam. Architecturally stunning, often less crowded than Thanjavur Brihadeeswarar. 1 hour visit." },
      { question: "What is special about Kumbakonam filter coffee?", answer: "Kumbakonam is widely considered the home of South Indian filter coffee — the local water + roast style is distinctive. Try Mami's Cafe, Hotel Mathura, or roadside stalls near the temples." },
      { question: "Are there pure-veg restaurants in Kumbakonam?", answer: "Yes — Kumbakonam is a strict vegetarian temple town. Hotel Mathura, Sri Annapurna, Sangeetha — all pure-veg South Indian meals. Try 'Kumbakonam degree coffee' as accompaniment." },
      { question: "What is the dress code in Navagraha temples?", answer: "Traditional preferred at all 9 temples. Salwar-kameez and formal pant-shirt acceptable. Strict dress enforcement at Thirunallar Saneeswaran (most popular) — saree/dhoti highly recommended here." },
      { question: "Is night drive Chennai to Kumbakonam safe?", answer: "NH38 well-lit till Trichy (5 hrs). Last 30 min on SH22 is darker — recommend overnight Chennai departure 10 PM for early morning Kumbakonam arrival 4 AM, then start Navagraha tour at 6 AM after rest." },
    ],
  },

  rameswaram: {
    quickFacts: {
      highway: "Two road options: via Pudukkottai and Karaikudi, or via Madurai. Both reach the island over the Pamban Bridge.",
      drivingDistance: "540 km via Pudukkottai and Karaikudi; 610 km via Madurai",
      drivingTime: "About 10 hours via Pudukkottai and Karaikudi; about 11 hours via Madurai (overnight strongly recommended)",
      tollPlazas: ["Highway tolls included in both published Sedan/SUV one-way route fares"],
      bestDepartureTime: "Overnight 9 PM Chennai departure for sunrise arrival at Pamban Bridge (epic photography).",
      fuelStops: ["Villupuram, Trichy, Madurai, Ramanathapuram — fuel every 100 km"],
      evCharging: ["Limited — last reliable charger at Madurai (140 km from Rameswaram)"],
      foodStops: ["Hotel Sangam Trichy", "Murugan Idli Madurai", "Hotel Tamil Nadu Rameswaram"],
      teaStops: ["Multiple highway dhabas"],
    },
    overview: {
      summary: `Rameswaram is one of the 4 Char Dham pilgrimage sites — the southernmost. The Ramanathaswamy Temple (Jyotirlinga + Char Dham) and Dhanushkodi (ghost town at land's-end) are the highlights. By road it is 540 km from Chennai via Pudukkottai and Karaikudi, or 610 km via Madurai, and the drive crosses the iconic Pamban Bridge. ${RAMESWARAM_FARE_ANSWER}`,
      history: "Mythological significance: Lord Rama worshipped Shiva here before invading Lanka. Temple construction by Pandyas (12th century) and expansion by Sethupathi rulers.",
      weatherGuide: "Hot most of year. Best: November-February. Avoid monsoon (Oct-Dec) due to cyclone risk on the island.",
      roadCondition: "NH38/NH36 excellent. Pamban Bridge (new road bridge) is 4-lane. Original rail bridge alongside is a photography highlight.",
      weekendTrafficPattern: "Madurai-Rameswaram weekend pilgrimage volume is heavy Friday-Sunday.",
    },
    attractions: [
      { name: "Ramanathaswamy Temple", note: "Jyotirlinga + Char Dham. Open 5 AM-1 PM, 3-9 PM. Famous 1000-pillar corridor (world's longest at 197m).", type: "temple" },
      { name: "22 Theertham bath ritual", note: "Sacred bath at 22 wells inside temple. ₹25 ticket. Includes Agni Theertham (sea-water dip) before entering temple." },
      { name: "Pamban Bridge", note: "Iconic rail + road bridge connecting mainland. Best at sunrise/sunset." },
      { name: "Dhanushkodi (Ghost Town)", note: "End of the road, 18 km from Rameswaram. 1964 cyclone-destroyed town. Sand jeep tour to land's-end ₹1500/jeep." },
      { name: "Dr Abdul Kalam Memorial", note: "Birthplace memorial of India's missile-man president.", type: "museum" },
    ],
    templeInfo: {
      name: "Sri Ramanathaswamy Temple",
      timings: "5 AM-1 PM, 3-9 PM. Sphatika Lingam darshan only 5-5:30 AM (separate ₹50 ticket).",
      dressCode: "Traditional only. Men: dhoti (mandatory). Women: saree/half-saree. Wet clothes mandatory after Agni Theertham sea bath.",
      entryTickets: "Free general; ₹25 for 22 Theertham bath ritual; ₹50 for special Sphatika Lingam darshan.",
    },
    connectivity: {
      nearestRailway: "Rameswaram Railway Station (RMM) — direct trains to Chennai (overnight), Madurai, Coimbatore.",
      nearestAirport: "Madurai International (IXM) — 175 km, 3 hrs. Tuticorin (TCR) closer at 130 km.",
      busTerminal: "Rameswaram Bus Stand — TNSTC + private to Chennai, Madurai, Trichy.",
    },
    travelTips: {
      family: "2-day minimum stay. Day 1: arrive + Agni Theertham + temple + 22 Theertham + evening Pamban Bridge. Day 2: Dhanushkodi morning + Kalam Memorial + return.",
      seniorCitizens: "22 Theertham bath ritual involves walking through wet floors for 1 hr — manageable but slippery. Skip if mobility-limited.",
      children: "Dhanushkodi sand jeep + beach is the highlight. Temple ritual may be tedious for young children.",
      nightDriving: "Long route — drivers do mandatory rest stops. Pamban Bridge night-drive is safe but skip for sunrise photography.",
    },
    emergency: {
      hospitals: ["Government Hospital Rameswaram", "Apollo Hospital Madurai (175 km is the nearest major)"],
      policeHelpline: POLICE_HELPLINE_TN,
    },
    nearbyDestinations: ["Dhanushkodi (18 km)", "Madurai (175 km)", "Kanyakumari (300 km)", "Tuticorin (130 km)"],
    suggestedDuration: "3 days minimum (Madurai 1 day + Rameswaram 2 days). Or 4 days combining Kanyakumari.",
    faqs: [
      { question: "How long is the drive from Chennai to Rameswaram?", answer: "Chennai or Chennai Airport (MAA) to Rameswaram is 540 km and about 10 hours via Pudukkottai and Karaikudi, or 610 km and about 11 hours via Madurai. The same distances and times apply on the return journey. An overnight departure from Chennai is the most popular plan — it saves a hotel night and lets you start sightseeing rested." },
      { question: "What are the two Rameswaram one-way fares and inclusions?", answer: RAMESWARAM_FARE_ANSWER },
      { question: "What is the 22 Theertham ritual at Ramanathaswamy temple?", answer: "Sacred bath at 22 wells inside the temple, each well having distinct water source + spiritual significance. Pilgrims first take Agni Theertham (sea-bath at Rameswaram beach), then enter temple wet, then receive bucket-water dousings at each of 22 wells. Ticket ₹25. Allow 1.5 hours. Carry change of clothes." },
      { question: "What is the dress code at the temple?", answer: "STRICT traditional dress. Men MUST wear dhoti (no shorts/pants/T-shirts permitted in sanctum). Women: saree, half-saree, or salwar-kameez. Dhotis available for rent at temple gate ₹50. Wet clothes mandatory after Agni Theertham sea-bath." },
      { question: "Is Dhanushkodi worth visiting?", answer: "Absolutely — 18 km from Rameswaram on the road to nowhere (literally — the road ends 15 km before India ends, requiring sand-jeep transfer). 1964 cyclone-destroyed town with ruins. Sand jeep to land's-end ₹1500/jeep 6-seater. Best at sunrise." },
      { question: "Can the cab go all the way to Dhanushkodi?", answer: "Our sedans/SUVs go up to Dhanushkodi viewpoint parking (15 km from Rameswaram). The final 3 km to Arichal Munai (land's-end) requires local sand jeeps — your driver waits at parking. We coordinate jeep transfer for you (₹250/person)." },
      { question: "What is the best time to visit Rameswaram?", answer: "November to February (22-30°C, calm sea). AVOID October-December cyclone season (the island is vulnerable). Mid-April to June is unbearably hot (40°C+) on the island." },
      { question: "Can we combine Rameswaram with Madurai?", answer: "Yes — most pilgrims do Madurai (Meenakshi temple) + Rameswaram as a combined 3-day trip. Our package: Day 1 Madurai, Day 2 Rameswaram, Day 3 Rameswaram + return. Sedan ₹22,000 inclusive of all driver bata + toll + parking." },
      { question: "Is the Pamban Bridge open to vehicles?", answer: "Yes — the new road bridge (alongside the old rail bridge) is 4-lane and open 24/7. Stop at the viewpoint for photos. The original 1914 rail bridge is being replaced with a new vertical-lift rail bridge (opened 2024)." },
      { question: "Are there cyclone safety concerns?", answer: "Yes — Rameswaram island is in the Bay of Bengal cyclone belt. Avoid Oct-Dec travel. We monitor IMD cyclone alerts and reschedule trips at no cost if there's an active warning within 100 km." },
      { question: "Is overnight drive Chennai to Rameswaram safe?", answer: "Yes — NH38/NH36 are well-lit. Mandatory driver-change at Trichy (320 km) and rest stop at Madurai. Many pilgrims prefer overnight to maximize 2 daytime sightseeing days." },
    ],
  },

  gummidipoondi: {
    quickFacts: {
      highway: "NH16 (Chennai-Kolkata) — 6-lane.",
      drivingDistance: "45 km from Chennai city",
      drivingTime: "50 min off-peak; 1 hr 15 min during peak",
      tollPlazas: ["No major tolls within this 45 km stretch"],
      bestDepartureTime: "For Gummidipoondi industrial estate 8 AM reporting, depart Chennai 6:30 AM.",
      fuelStops: ["IOC Ponneri (km 25)", "HP Gummidipoondi (km 45)"],
      evCharging: ["Tata Power Ponneri", "Statiq Gummidipoondi industrial estate"],
      foodStops: ["A1 Plaza Gummidipoondi", "Hotel Vasantha Bhavan Ponneri"],
      teaStops: ["Ponneri tea stalls", "Gummidipoondi highway dhaba"],
    },
    overview: {
      summary: "Gummidipoondi is a major industrial town in Thiruvallur district, 60 km north of Chennai on NH16. It is the location of the SIPCOT industrial area, which hosts engineering, chemical, packaging and auto-component units.",
      weatherGuide: "Coastal tropical. Hot Apr-Jun (35-40°C). Pleasant Nov-Feb.",
      roadCondition: "NH16 excellent 6-lane. SIPCOT industrial roads inside are smooth 2-lane.",
      weekendTrafficPattern: "Weekday morning peak 7-9 AM (industrial shift change). Sunday mostly free.",
    },
    attractions: [
      { name: "SIPCOT Industrial Estate", note: "Industrial tour by prior permission." },
      { name: "Pulicat Lake (10 km north)", note: "Brackish-water lake, flamingo migration Oct-Mar." },
    ],
    connectivity: {
      nearestRailway: "Gummidipoondi Railway Station (GPD) — local suburban + Chennai Central trains.",
      nearestAirport: "Chennai International (MAA) — 60 km, about 1 hr 30 min.",
      busTerminal: "Gummidipoondi Bus Stand — TNSTC + private to Chennai every 15 min.",
    },
    travelTips: {
      family: "Pulicat Lake (10 km north) is the family stop. Flamingos Oct-Mar.",
      seniorCitizens: "Smooth highway, minimal stops needed.",
      children: "Pulicat Lake flamingo boat ride (Oct-Mar) is engaging.",
      nightDriving: "NH16 well-lit and patrolled. Common time for industrial shift cabs.",
    },
    emergency: {
      hospitals: ["Government Hospital Gummidipoondi", "Apollo Hospital Chennai (60 km)"],
      policeHelpline: POLICE_HELPLINE_TN,
    },
    nearbyDestinations: ["Sri City (32 km)", "Sullurupeta (32 km)", "Ponneri (22 km)", "Pulicat Lake (10 km)", "Chennai (60 km)"],
    suggestedDuration: "Day trip from Chennai (or single visit for industrial work).",
    faqs: [
      { question: "What is the Chennai to Gummidipoondi cab fare?", answer: "Chennai → Gummidipoondi one-way sedan ₹1,800, SUV ₹2,800, Tempo Traveller ₹7,500. The 60 km fare is fixed, with no surge." },
      { question: "Can the cab enter SIPCOT industrial estate?", answer: "Share the host company name, gate number and your visitor ID at booking so the entry formalities are completed before arrival. Where a unit does not allow vehicle entry, the driver waits at the main gate." },
      { question: "Is there a cab service for early and late industrial shift timings?", answer: "Yes — pre-booked pickups and drops are dispatched around the clock on the Chennai–Gummidipoondi corridor, including early-morning and late-night shift timings. Book in advance with the exact pickup time." },
      { question: "Can we combine Gummidipoondi with Sri City visit?", answer: "Yes — Sri City is 32 km from Gummidipoondi. A combined trip (Chennai → Gummidipoondi → Sri City → Chennai) is quoted per journey; share the halt timings at booking." },
      { question: "Is Pulicat Lake near Gummidipoondi worth visiting?", answer: "Yes — Pulicat Lake (10 km north) is Asia's 2nd-largest brackish lake. Flamingo migration Oct-March. Best as half-day add-on after a Gummidipoondi visit." },
      { question: "What is the fare for a Chennai Airport (MAA) to Gummidipoondi drop?", answer: "Chennai Airport (MAA) → Gummidipoondi is 60 km, about 1 hr 30 min via the Outer Ring Road and NH-16 — sedan ₹1,800 and SUV ₹2,800. Share your flight number so the pickup is timed to the flight." },
      { question: "Are credit cards accepted?", answer: "Yes — UPI, credit card, debit card, cash all accepted. GST invoice for corporate billing." },
      { question: "Is night travel from Gummidipoondi to Chennai safe?", answer: "Yes — NH16 is well-lit and patrolled. Many shift cabs run at 11 PM and 3 AM on advance booking." },
      { question: "Can the cab wait while I attend a meeting at SIPCOT?", answer: "Yes — local packages with waiting time included can be booked; the driver waits at the visitor parking or the main gate and rejoins you at the agreed pickup time." },
      { question: "What is the typical cab availability for early morning industrial pickup?", answer: "We provide 24/7 service on advance booking on the Chennai-Gummidipoondi corridor, subject to booking confirmation. Pre-book at least 4 hours in advance for 5-6 AM departures. Short-notice (2 hr) booking subject to fleet availability." },
    ],
  },
};

/** Lookup by lowercased destination name (matches RouteInfo.to lowercased). */
export function getDestinationKnowledge(destinationName: string): DestinationKnowledge | undefined {
  const key = destinationName.toLowerCase().trim();
  return destinationKnowledge[key];
}
