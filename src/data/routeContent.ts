import { allRoutes } from "./allRoutes";
import { MADURAI_FARE_ANSWER, VELLORE_FARE_ANSWER } from "./ownerDirectionalFares";
import { RAMESWARAM_FARE_ANSWER, RAMESWARAM_TEXT } from "./rameswaramFacts";
import { SULLURUPETA_CENTRAL, SULLURUPETA_AIRPORT, SULLURUPETA_FARE_LIST, ORR_OPTION } from "./sullurupetaFacts";
// Per-destination unique content for /chennai-to-{slug}-taxi pages.
// Keyed by RouteInfo.id (e.g. 'chennai-madurai').
// Pondicherry, Tirupati and Bangalore have their own bespoke pages and are NOT in this map.
export interface RouteContent {
  highlights: string[];
  faqs: { question: string; answer: string }[];
  popularStops: string[];
  bestTimeToTravel: string;
  routeDescription: string;
  tollCharges: string;
  permitCharges?: string;
}

// Sullurupeta forward FAQs come from the canonical corridor source.
const sullurupetaForwardFaqs = (
  extra: { question: string; answer: string }[],
): { question: string; answer: string }[] => [
  {
    question: 'What is the cab fare from Chennai to Sullurupeta?',
    answer: `Chennai Central to Sullurupeta is ${SULLURUPETA_CENTRAL.distanceKm} km and approximately ${SULLURUPETA_CENTRAL.durationDisplay} via the City route/NH-16. One-way all-inclusive fares: ${SULLURUPETA_FARE_LIST}.`,
  },
  {
    question: 'What is the Chennai Airport to Sullurupeta distance and fare?',
    answer: `Chennai Airport to Sullurupeta is ${SULLURUPETA_AIRPORT.distanceKm} km and approximately ${SULLURUPETA_AIRPORT.durationDisplay} via the City route/NH-16, at the same all-inclusive fares: ${SULLURUPETA_FARE_LIST}. ${ORR_OPTION.description}`,
  },
  ...extra,
];

const baseFaqs = (
  to: string,
  distance: string,
  duration: string,
  sedan: string,
  suv: string,
  toll: string,
  extra: { question: string; answer: string }[],
): { question: string; answer: string }[] => ([
  {
    question: `What is the cab fare from Chennai to ${to}?`,
    answer: `Chennai to ${to} cab fare starts at ₹${sedan} for Sedan (Swift Dzire, Etios), ₹${suv} for SUV (Innova Crysta, Ertiga). Toll ${toll} and driver bata (₹500/day sedan, ₹600/day SUV) are extra. Final fare confirmed at booking — no hidden charges.`,
  },
  {
    question: `How long does Chennai to ${to} drive take?`,
    answer: `The ${distance} drive from Chennai to ${to} takes about ${duration} on a normal traffic day. Departure timing affects journey duration; pre-dawn starts shave 30–60 minutes off peak-hour drives.`,
  },
  {
    question: `Can I book a one-way drop taxi from Chennai to ${to}?`,
    answer: `Yes. Our one-way drop taxi service to ${to} charges only for the outbound leg — you do not pay return fare. Sedan, SUV and Tempo Traveller options are available with advance booking.`,
  },
  ...extra,
]);

export const routeContentMap: Record<string, RouteContent> = {
  'chennai-mahabalipuram': {
    tollCharges: '₹50-100',
    bestTimeToTravel: 'October to March is best for sightseeing; avoid noon hours in summer. Sunrise visits to Shore Temple are stunning.',
    routeDescription: 'Travel from Chennai to Mahabalipuram (Mamallapuram) — a UNESCO World Heritage Site just 60 km south on the East Coast Road. Famous for 7th-century Pallava-era rock-cut monuments including the Shore Temple, Pancha Rathas, Arjuna\'s Penance and Krishna\'s Butter Ball. The scenic ECR drive takes roughly 1.5 hours and is perfect as a day trip with stops at Muttukadu boating, VGP Snow Kingdom and Crocodile Bank. Ideal for families, photography enthusiasts and international tourists.',
    highlights: ['Shore Temple, Pancha Rathas & UNESCO monuments', 'Scenic ECR coastal drive', 'Crocodile Bank & Muttukadu boating en route', 'Day-trip & overnight packages', 'English-speaking drivers for foreign tourists', 'Ideal for sunrise/sunset photography'],
    popularStops: ['Muttukadu Boat House', 'Dakshina Chitra Museum', 'Crocodile Bank', 'VGP Snow Kingdom', 'Tiger Cave', 'Five Rathas'],
    faqs: baseFaqs('Mahabalipuram', '60 km', '1.5 hours', '1,800', '2,800', '₹50-100', [
      { question: 'Is Mahabalipuram a good day trip from Chennai?', answer: 'Absolutely — 60 km via ECR makes it the most popular Chennai day trip. Leave by 7 AM, see Shore Temple at sunrise, lunch at a beach restaurant, return by evening. We offer 8-hour day-trip packages from ₹2,800 (sedan).' },
      { question: 'Can the cab wait while we explore the monuments?', answer: 'Yes. Our day-trip and round-trip packages include 8 hours of waiting time. The driver parks at the dedicated tourist parking near Shore Temple and rejoins you at the agreed pickup point.' },
    ]),
  },
  'chennai-madurai': {
    tollCharges: '₹600-800',
    bestTimeToTravel: 'October to March is ideal for temple visits. Chithirai festival (April-May) and Float festival (Jan-Feb) are spectacular but very crowded.',
    routeDescription: 'Book your Chennai to Madurai cab for a 460 km journey to the temple city of Tamil Nadu. Home to the iconic Meenakshi Amman Temple — one of India\'s most architecturally stunning Dravidian temples — Madurai is an unmissable pilgrimage and cultural destination. The 7.5-hour drive via NH38 (Trichy-Madurai highway) is comfortable with multiple food stops at A2B and Saravana Bhavan branches. We offer one-way drops, round trips, and 2-3 day Madurai-Rameswaram-Kanyakumari packages for international and NRI travelers.',
    highlights: ['Meenakshi Amman Temple drop-off assistance', 'Experienced overnight drivers', 'Multi-day Madurai-Rameswaram-Kanyakumari packages', 'A/C Innova Crysta for family comfort', 'GST invoice for corporate travel', 'Free flight tracking for Madurai airport drops'],
    popularStops: ['Trichy Rockfort', 'Srirangam Temple', 'Dindigul Lock', 'Samayapuram', 'Manapparai murukku stop', 'Kallanai Dam'],
    faqs: baseFaqs('Madurai', '460 km', '7.5 hours', '8,500', '12,000', '₹600-800', [
      { question: 'Can you arrange Madurai-Rameswaram-Kanyakumari combo trip?', answer: 'Yes. Our 3-day South Tamil Nadu temple circuit covers Madurai (Meenakshi), Rameswaram (Ramanathaswamy), Kanyakumari (Kumari Amman + sunrise/sunset point) with hotel arrangements. Packages from ₹18,500 (sedan) including all driver expenses.' },
      { question: 'Is overnight driver available for Madurai trip?', answer: 'Yes. Drivers experienced on long highway runs are assigned. The one-way fare includes driver allowance; for a round trip with a night halt in Madurai, the halt charges are confirmed in your quotation.' },
    ]),
  },
  'chennai-coimbatore': {
    tollCharges: '₹700-900',
    bestTimeToTravel: 'November to February for pleasant Coimbatore weather. Combine with Ooty/Coonoor in the same trip.',
    routeDescription: 'Travel from Chennai to Coimbatore — the Manchester of South India and gateway to the Nilgiris — with City Cabs Chennai. The 510 km journey via NH48 (Salem-Coimbatore highway) takes about 8 hours through scenic Tamil Nadu countryside. Coimbatore is a major industrial hub for textiles, engineering and IT, and the launchpad for trips to Ooty, Coonoor, Valparai and Pollachi. We offer corporate packages, airport transfers and combined Coimbatore-Ooty trips.',
    highlights: ['Direct service to Coimbatore Airport (CJB)', 'Combined Coimbatore-Ooty-Coonoor packages', 'Corporate travel discounts', 'Comfortable highway-spec vehicles', 'Punctual for early-morning factory shifts', 'Drop at any address in Coimbatore'],
    popularStops: ['Vellore', 'Krishnagiri', 'Salem', 'Erode silk weaving belt', 'Avinashi temple', 'Tirupur garment hub'],
    faqs: baseFaqs('Coimbatore', '510 km', '8 hours', '9,000', '13,000', '₹700-900', [
      { question: 'Do you offer Chennai to Coimbatore + Ooty combined cab?', answer: 'Yes. Most travelers extend the Coimbatore trip to Ooty (90 km / 2.5 hrs additional). We offer 3-day Coimbatore-Ooty-Coonoor packages from ₹16,500 (sedan) covering all transfers including the scenic Mettupalayam-Coonoor ghat road.' },
      { question: 'Can the cab drop directly at Coimbatore Airport?', answer: 'Yes. We provide doorstep drop at Coimbatore International Airport (CJB) Terminal entrance. Recommended departure from Chennai 10-11 hours before flight time to account for traffic.' },
    ]),
  },
  'chennai-thanjavur': {
    tollCharges: '₹500-700',
    bestTimeToTravel: 'October to March. The Brihadeeswarar Temple is best visited early morning to avoid sun and crowds.',
    routeDescription: 'Book your Chennai to Thanjavur cab to visit the Big Temple — Brihadeeswarar Temple — a UNESCO World Heritage masterpiece built by Raja Raja Chola I in 1010 CE. The 340 km drive via NH32 takes about 5.5 hours through the rice bowl of Tamil Nadu. Thanjavur is also the home of Thanjavur paintings, Saraswathi Mahal Library and Carnatic music. Perfect as a 2-day temple circuit with Kumbakonam and Trichy.',
    highlights: ['Brihadeeswarar (Big Temple) UNESCO drop', 'Combined Kumbakonam-Thanjavur-Trichy packages', 'Thanjavur painting workshop guidance', 'Comfortable for senior pilgrims', 'Multiple cuisine stops en route', 'Saraswathi Mahal Library tour assistance'],
    popularStops: ['Tindivanam', 'Villupuram', 'Trichy Rockfort', 'Srirangam', 'Kumbakonam temples', 'Darasuram Airavatesvara Temple'],
    faqs: baseFaqs('Thanjavur', '340 km', '5.5 hours', '6,000', '8,500', '₹500-700', [
      { question: 'Can you cover Kumbakonam temples too?', answer: 'Yes. We offer Thanjavur-Kumbakonam-Darasuram-Gangaikonda Cholapuram (the Great Living Chola Temples UNESCO trio) as a 2-day package from ₹11,500 (sedan).' },
      { question: 'Is the Big Temple parking accessible by cab?', answer: 'Yes. Our drivers drop you at the East Gopuram entrance and park at the dedicated tourist parking 200m away. Wheelchair access is available within the temple complex.' },
    ]),
  },
  'chennai-rameswaram': {
    tollCharges: 'Included in Sedan/SUV one-way fares',
    bestTimeToTravel: 'October to April. Avoid monsoon (October-December) for Pamban Bridge crossing. Early morning Agni Theertham bath is best.',
    routeDescription: `${RAMESWARAM_FARE_ANSWER} ${RAMESWARAM_TEXT.options} Travel from Chennai to Rameswaram — one of the four Char Dham pilgrimage sites — for the sacred Ramanathaswamy Temple darshan. Both routes cross the Pamban Bridge onto Rameswaram island. Multi-day sightseeing packages and Dhanushkodi side trips are separate bookings, not the one-way transfer.`,
    highlights: ['Ramanathaswamy Temple Char Dham pilgrimage', 'Pamban Bridge scenic crossing', 'Dhanushkodi side-trip arrangements', 'Experienced overnight drivers', 'Combined Madurai-Rameswaram packages', 'Senior-friendly comfortable vehicles'],
    popularStops: ['Trichy', 'Madurai Meenakshi Temple', 'Manamadurai', 'Pamban Bridge viewpoint', 'Dhanushkodi', 'Agni Theertham beach'],
    faqs: [
      { question: 'What is the cab fare from Chennai to Rameswaram?', answer: RAMESWARAM_FARE_ANSWER },
      { question: 'How long does Chennai to Rameswaram drive take?', answer: RAMESWARAM_TEXT.options },
      { question: 'Are tolls and driver allowance included?', answer: RAMESWARAM_FARE_ANSWER },
      { question: 'Which road routes do you use from Chennai to Rameswaram?', answer: RAMESWARAM_TEXT.options },
      { question: 'Is Dhanushkodi included in the Rameswaram trip?', answer: 'Yes — Dhanushkodi (the ghost town at land\'s end, 18 km from Rameswaram) is included in our 2-day and 3-day packages. The drive on the narrow road with sea on both sides is unforgettable. Best time: morning before noon.' },
      { question: 'How many days needed for Rameswaram trip from Chennai?', answer: 'Minimum 2 days, ideally 3. Day 1: Chennai-Madurai (overnight). Day 2: Madurai-Rameswaram with full temple darshan + Dhanushkodi. Day 3: Return to Chennai. We offer fixed-price packages from ₹22,500 (sedan).' },
    ],
  },
  'chennai-kodaikanal': {
    tollCharges: '₹600-800',
    bestTimeToTravel: 'April to June and September to October. Avoid heavy monsoon (July-August) due to landslide risk on ghat roads.',
    routeDescription: 'Escape to the cool hills of Kodaikanal — the Princess of Hill Stations — with our Chennai to Kodaikanal cab service. The 465 km journey takes about 8 hours including the scenic 60 km ghat road from Dindigul that climbs to 2,133m elevation. Kodaikanal Lake, Coaker\'s Walk, Bryant Park, Pillar Rocks and Berijam Lake are top attractions. Our drivers are experienced with mountain driving and we provide Innova Crysta strongly recommended for hill drives with families.',
    highlights: ['Experienced ghat-road drivers', 'Innova Crysta recommended for hills', 'Combined Kodaikanal-Munnar packages', 'Hotel/resort drop assistance', 'Berijam Lake permit guidance', 'Cool weather year-round destination'],
    popularStops: ['Trichy', 'Dindigul Lock', 'Batlagundu', 'Silver Cascade Falls', 'Coaker\'s Walk', 'Pillar Rocks viewpoint'],
    faqs: baseFaqs('Kodaikanal', '465 km', '8 hours', '8,500', '12,500', '₹600-800', [
      { question: 'Is Innova or Sedan better for Kodaikanal trip?', answer: 'Innova Crysta is strongly recommended for the 60 km ghat-road climb from Dindigul. Better ground clearance, more torque on hairpin bends and superior comfort for 4+ passengers. Sedans handle the route fine but with reduced comfort.' },
      { question: 'Can you book the Berijam Lake permit?', answer: 'Berijam Lake requires a forest department permit (₹150-250) issued same-day at Kodaikanal Forest Office (only 60 vehicles/day allowed). Our driver can assist with the morning permit collection if you stay overnight.' },
    ]),
  },
  'chennai-ooty': {
    tollCharges: '₹800-1000',
    bestTimeToTravel: 'April to June (summer escape) and September to November. Carry warm clothes year-round; nights drop to 5-10°C in winter.',
    routeDescription: 'Travel from Chennai to Ooty (Udhagamandalam) — Queen of the Nilgiris — via the scenic 560 km route through Salem, Coimbatore and Mettupalayam. The 9-hour journey includes the famous Mettupalayam-Coonoor-Ooty ghat road with 36 hairpin bends climbing to 2,240m. We strongly recommend Innova Crysta for this route. Ooty Botanical Garden, Doddabetta Peak, Pykara Falls, Avalanche Lake and the iconic Nilgiri Mountain Railway are must-sees. Combine with Coonoor and Mudumalai for a perfect 3-4 day hill holiday.',
    highlights: ['Specialist Nilgiri ghat-road drivers', 'Innova Crysta strongly recommended', 'Combined Ooty-Coonoor-Mudumalai packages', 'Nilgiri Mountain Railway booking guidance', 'Hotel drop in Ooty/Coonoor', 'Human support 05:00–22:00 IST; automated assistance overnight'],
    popularStops: ['Salem', 'Coimbatore', 'Mettupalayam (NMR train base)', 'Coonoor', 'Sim\'s Park', 'Doddabetta Peak'],
    faqs: baseFaqs('Ooty', '560 km', '9 hours', '10,000', '14,500', '₹800-1000', [
      { question: 'Should I take the toy train from Mettupalayam to Ooty?', answer: 'Highly recommended. The UNESCO-listed Nilgiri Mountain Railway runs Mettupalayam-Coonoor-Ooty in 5 hours. Book first-class tickets 90 days in advance via IRCTC. Our cab can drop you at Mettupalayam station and meet you in Ooty.' },
      { question: 'How many days minimum for Ooty trip?', answer: 'Minimum 3 days from Chennai (1 day each way + 1 full day in Ooty). Ideal is 4 days covering Ooty + Coonoor. We offer fixed packages from ₹24,500 (sedan) including all hill driving and waiting time.' },
    ]),
  },
  'chennai-kumbakonam': {
    tollCharges: '₹450-600',
    bestTimeToTravel: 'October to March. Mahamaham festival (every 12 years) attracts millions; check dates before booking.',
    routeDescription: 'Visit the temple town of Kumbakonam — known for its 188 temples, Kumbakonam coffee and the Mahamaham tank — with our Chennai to Kumbakonam cab service. The 290 km drive via NH32 takes 5 hours. Famous temples include Adi Kumbeswarar, Sarangapani, Ramaswamy and the nearby UNESCO Airavatesvara Temple at Darasuram. Perfect for a 2-day Navagraha temple circuit covering all 9 planet temples around Kumbakonam.',
    highlights: ['Navagraha 9-temple circuit packages', 'Adi Kumbeswarar Temple drop', 'Famous Kumbakonam degree coffee stops', 'Darasuram UNESCO temple add-on', 'Senior-friendly comfortable vehicles', 'Knowledgeable driver-guides on temple history'],
    popularStops: ['Tindivanam', 'Villupuram', 'Vridhachalam', 'Chidambaram Nataraja Temple', 'Mayiladuthurai', 'Darasuram Airavatesvara Temple'],
    faqs: baseFaqs('Kumbakonam', '290 km', '5 hours', '5,200', '7,500', '₹450-600', [
      { question: 'Can you cover all 9 Navagraha temples?', answer: 'Yes. Our 2-day Navagraha package covers Suryanar Kovil, Thingalur, Vaitheeswaran Koil, Thiruvenkadu, Alangudi, Kanjanur, Thirunallar, Keezhperumpallam and Thirunageswaram. From ₹9,500 (sedan) including all temple stops.' },
      { question: 'Is Darasuram UNESCO temple worth visiting?', answer: 'Absolutely. Airavatesvara Temple at Darasuram (4 km from Kumbakonam) is one of the three Great Living Chola Temples (UNESCO World Heritage). Stunning 12th-century Chola architecture, less crowded than the Big Temple. Our driver includes it in all Kumbakonam itineraries.' },
    ]),
  },
  'chennai-trichy': {
    tollCharges: '₹500-700',
    bestTimeToTravel: 'November to February. Visit Srirangam early morning for shorter darshan queues.',
    routeDescription: 'Book your Chennai to Trichy (Tiruchirappalli) cab for the 330 km journey to one of Tamil Nadu\'s major pilgrimage and educational hubs. Home to the iconic Rockfort Temple atop a 273-foot rock, the world\'s largest functional temple complex Sri Ranganathaswamy at Srirangam, and the historic St. Joseph\'s Cathedral. The 5.5-hour NH32 drive is smooth with multiple A2B and Saravana Bhavan stops. Trichy Airport (TRZ) is also a major access point for Sri Lanka-bound travelers.',
    highlights: ['Trichy Airport (TRZ) direct drops', 'Srirangam Temple darshan-friendly drivers', 'Rockfort Temple parking guidance', 'Combined Trichy-Thanjavur packages', 'Comfortable for elderly pilgrims', 'GST invoice for IIT-Trichy corporate trips'],
    popularStops: ['Tindivanam', 'Villupuram', 'Vriddhachalam', 'Perambalur', 'Samayapuram Mariamman Temple', 'Manapparai murukku stop'],
    faqs: baseFaqs('Trichy', '330 km', '5.5 hours', '5,800', '8,200', '₹500-700', [
      { question: 'Can you drop at Trichy International Airport?', answer: 'Yes. Direct drop at Trichy International Airport (TRZ) — the major hub for Sri Lanka, Singapore and Gulf flights. Recommended departure from Chennai 7-8 hours before international flights to allow for traffic and check-in.' },
      { question: 'Is Srirangam temple inside Trichy?', answer: 'Srirangam is on an island 8 km from Trichy city centre. The temple complex (155 acres, 7 concentric prakarams) is the world\'s largest functioning Hindu temple. Our driver includes it on all Trichy temple tours — allow 3-4 hours for full darshan.' },
    ]),
  },
  'chennai-mysore': {
    tollCharges: '₹700-900',
    permitCharges: '₹500 (Karnataka permit)',
    bestTimeToTravel: 'October-March is ideal. The 10-day Mysore Dasara festival (Sept-Oct) is spectacular but book 2 months ahead.',
    routeDescription: 'Travel from Chennai to Mysore — the City of Palaces — with our reliable interstate cab service. The 480 km drive via Bangalore (Chennai-Bangalore-Mysore) takes about 8 hours. Mysore is famous for Mysore Palace (illuminated nightly), Chamundi Hills, Brindavan Gardens, Krishna Raja Sagara Dam and the world-renowned Mysore silk and sandalwood. Perfect for a 3-day Bangalore-Mysore-Coorg package or as a side trip during Bangalore visits.',
    highlights: ['Mysore Palace illumination tour timing', 'Combined Bangalore-Mysore-Coorg packages', 'Karnataka interstate permit handled', 'Chamundi Hills and Brindavan Gardens', 'English-speaking interstate drivers', 'Mysore silk shopping route guidance'],
    popularStops: ['Vellore', 'Krishnagiri', 'Bangalore Electronic City', 'Bidadi', 'Channapatna toy town', 'Srirangapatna Tipu Sultan fort'],
    faqs: baseFaqs('Mysore', '480 km', '8 hours', '8,800', '12,500', '₹700-900', [
      { question: 'Is Karnataka interstate permit needed for Tamil Nadu cabs?', answer: 'Yes. Tamil Nadu cabs entering Karnataka require an interstate permit (₹500 one-time). This is included transparently in your fare quote — no surprise charges at the border.' },
      { question: 'Should we visit Mysore Palace at night?', answer: 'Yes — the Mysore Palace illumination on Sundays and public holidays (7-7:45 PM) with 97,000 light bulbs is spectacular. Our drivers know the best parking and viewing spots. Plan an overnight stay in Mysore for the full experience.' },
    ]),
  },
  'chennai-yelagiri': {
    tollCharges: '₹400-500',
    bestTimeToTravel: 'November to February for cool weather. Annual Summer Festival in May features adventure sports and cultural events.',
    routeDescription: 'Escape Chennai\'s heat with a Chennai to Yelagiri cab — a quaint hill station 230 km away in the Eastern Ghats. The 4-hour drive via NH48 (Vellore route) ends with a scenic 14-bend ghat road climbing to 1,110m. Yelagiri is perfect for a weekend getaway with paragliding, Punganur Lake boating, Swamimalai Hills trekking, Jalagamparai Falls and Velavan Temple. Less crowded and cheaper than Yercaud or Kodaikanal — ideal for short breaks.',
    highlights: ['Quick weekend hill-station getaway', 'Paragliding and adventure sports', 'Pet-friendly cab options on request', 'Resort drop with luggage assistance', 'Affordable alternative to Kodaikanal/Ooty', 'Suitable for sedan & SUV'],
    popularStops: ['Vellore Golden Temple', 'Vellore Fort', 'Jolarpettai junction', 'Punganur Lake', 'Nature Park', 'Jalagamparai Falls'],
    faqs: baseFaqs('Yelagiri', '230 km', '4 hours', '4,200', '6,000', '₹400-500', [
      { question: 'Is Yelagiri better than Yercaud for a weekend trip?', answer: 'Yelagiri (230 km, 4 hrs) is closer to Chennai than Yercaud (365 km, 6 hrs) and cheaper. Yercaud is bigger with more attractions. Yelagiri suits 1-2 night quick breaks; Yercaud suits 2-3 night relaxed holidays.' },
      { question: 'Can a sedan handle the Yelagiri ghat road?', answer: 'Yes. The 14-hairpin ghat road is well-maintained and sedans (Swift Dzire, Etios) handle it comfortably. For 5+ passengers or families with luggage, SUV (Innova) is more comfortable.' },
    ]),
  },
  'chennai-yercaud': {
    tollCharges: '₹500-700',
    bestTimeToTravel: 'October to June. Annual Summer Festival in May with flower show, dog show and boat races.',
    routeDescription: 'Travel from Chennai to Yercaud — the Jewel of the South — with our experienced ghat-driving cab service. The 365 km drive via Salem takes about 6 hours including the famous 20-hairpin Shevaroy Hills ghat climb to 1,515m. Yercaud features Yercaud Lake boating, Pagoda Point sunrise, Lady\'s Seat viewpoint, Bear\'s Cave, Killiyur Falls and coffee/spice plantations. A perfect mid-priced hill station between Yelagiri and Kodaikanal — less commercialised, great for nature lovers.',
    highlights: ['20-hairpin Shevaroy Hills ghat experience', 'Coffee plantation visits', 'Lake-side resort drops', 'Combined Yercaud-Hogenakkal Falls packages', 'Sunrise/sunset photography stops', 'Innova recommended for hill comfort'],
    popularStops: ['Vellore', 'Krishnagiri', 'Dharmapuri', 'Salem city stop', 'Hogenakkal Falls (side trip)', 'Pagoda Point viewpoint'],
    faqs: baseFaqs('Yercaud', '365 km', '6 hours', '6,500', '9,200', '₹500-700', [
      { question: 'Can you combine Yercaud with Hogenakkal Falls?', answer: 'Yes. Hogenakkal Falls (the Niagara of India) is 115 km from Yercaud — a perfect 2-day combination. Our package: Day 1 Chennai-Yercaud, Day 2 Yercaud-Hogenakkal-Chennai. From ₹13,500 (sedan).' },
      { question: 'Are coffee plantation tours included?', answer: 'Several Yercaud estates (Cottabetta, Karadiyur) offer plantation tours and coffee tasting. Our driver can drop you at participating estates and arrange same-day return. Tours are paid directly at the estate.' },
    ]),
  },
  'chennai-chidambaram': {
    tollCharges: '₹400-500',
    bestTimeToTravel: 'December (Margazhi music festival), February (Natyanjali dance festival) and October-January for pleasant weather.',
    routeDescription: 'Visit the sacred Chidambaram Nataraja Temple — one of the Pancha Bhoota Sthalams representing space (Akasha Lingam) — with our Chennai to Chidambaram cab. The 245 km drive via ECR takes 4.5 hours through scenic Cuddalore coastline. The temple, maintained by hereditary Dikshitar priests, is famous for the Chit Sabha (Hall of Consciousness) and the secret Chidambara Rahasyam. Perfect as a 1-day or 2-day trip combined with Pichavaram mangroves and Pondicherry.',
    highlights: ['Nataraja Temple Pancha Bhoota Sthalam darshan', 'Combined Chidambaram-Pichavaram packages', 'Pondicherry add-on day trips', 'Knowledgeable drivers on temple traditions', 'Strict-dress-code guidance', 'Margazhi music festival December tours'],
    popularStops: ['Mahabalipuram', 'Pondicherry French Quarter', 'Cuddalore', 'Pichavaram mangroves', 'Vaitheeswaran Koil', 'Sirkazhi temple'],
    faqs: baseFaqs('Chidambaram', '245 km', '4.5 hours', '4,400', '6,300', '₹400-500', [
      { question: 'What is the dress code for Chidambaram temple?', answer: 'Traditional attire is strictly enforced. Men: dhoti/veshti and shirt (no shorts, no T-shirts). Women: saree or salwar-kameez (no leggings, no jeans). Dhotis can be rented at the temple entrance for ₹50.' },
      { question: 'Can we visit Pichavaram mangroves the same day?', answer: 'Yes. Pichavaram is just 22 km from Chidambaram. Our 1-day package covers temple darshan in the morning and Pichavaram boat ride in the afternoon. Boat tickets paid directly at TTDC counter (₹150-1,500 depending on boat type).' },
    ]),
  },
  'chennai-thiruvannamalai': {
    tollCharges: '₹350-450',
    bestTimeToTravel: 'November to February. Karthigai Deepam (Nov-Dec) — when a giant lamp is lit atop Arunachala — is the most spiritually significant day.',
    routeDescription: 'Travel from Chennai to Thiruvannamalai — the home of Lord Arunachaleswarar and the sacred Arunachala Hill — for spiritual rejuvenation. The 200 km drive takes about 4 hours. Famous for the massive Arunachaleswarar Temple (one of the Pancha Bhoota Sthalams representing fire), Sri Ramana Maharshi Ashram, Seshadri Swamigal Ashram and the 14 km Girivalam (circumambulation) of Arunachala Hill on full moon nights. Perfect day-trip or overnight pilgrimage.',
    highlights: ['Arunachaleswarar Temple Agni Lingam darshan', 'Full moon Girivalam guidance', 'Sri Ramana Ashram drop', 'Karthigai Deepam festival packages', 'Drop near Hill base for trekkers', 'Senior-friendly vehicles for pilgrims'],
    popularStops: ['Kanchipuram silk weaving belt', 'Vandavasi', 'Polur', 'Seshadri Swamigal Ashram', 'Sri Ramana Ashram', 'Skandashramam cave'],
    faqs: baseFaqs('Thiruvannamalai', '200 km', '4 hours', '3,600', '5,200', '₹350-450', [
      { question: 'When is the next full moon Girivalam?', answer: 'Girivalam (14 km barefoot circumambulation of Arunachala Hill) happens every Pournami (full moon night). Lakhs of devotees participate. Our cab can drop you at the start point and pick you up after — typically 4-6 hours later.' },
      { question: 'Is Karthigai Deepam worth visiting?', answer: 'Karthigai Deepam (Nov-Dec full moon) is the most sacred day — a giant 3-tonne ghee lamp is lit atop Arunachala Hill at 6 PM and burns for 11 days. Heavy crowds (15+ lakh pilgrims). Book accommodation 2 months ahead.' },
    ]),
  },
  'chennai-cuddalore': {
    tollCharges: '₹250-350',
    bestTimeToTravel: 'November to February. Avoid October-December monsoon for beach activities.',
    routeDescription: 'Book your Chennai to Cuddalore cab for the 190 km coastal drive via ECR. Cuddalore is famous for Silver Beach (one of Asia\'s longest beaches at 57 km), the historic Fort St. David, agricultural belt producing cashew, sugarcane and groundnut, and proximity to Pondicherry and Pichavaram mangroves. The 3.5-hour scenic ECR drive is ideal for a relaxed weekend or as a stopover en route to Pondicherry/Chidambaram.',
    highlights: ['Scenic ECR coastal drive', 'Silver Beach drops', 'Fort St. David historical tours', 'Combined with Pondicherry day trip', 'Cashew shopping stops on ECR', 'Pichavaram mangrove side trips'],
    popularStops: ['Mahabalipuram Shore Temple', 'Pondicherry French Quarter', 'Auroville', 'Pichavaram mangroves', 'Fort St. David', 'Silver Beach sunset point'],
    faqs: baseFaqs('Cuddalore', '190 km', '3.5 hours', '3,400', '4,900', '₹250-350', [
      { question: 'Can we visit Pondicherry the same day?', answer: 'Yes. Cuddalore is only 22 km from Pondicherry. Our 1-day combo package covers Cuddalore + Pondicherry French Quarter + Auroville. Sedan from ₹4,200 (10-hour package).' },
      { question: 'Is Silver Beach safe for swimming?', answer: 'Silver Beach is beautiful for walking and photography but swimming is risky due to strong currents. Stick to ankle-deep wading. Lifeguards are present only during peak tourist season.' },
    ]),
  },
  'chennai-salem': {
    tollCharges: '₹500-700',
    bestTimeToTravel: 'October to February. Combine with Yercaud hill station for a 2-3 day trip.',
    routeDescription: 'Travel from Chennai to Salem — gateway to Yercaud hill station and a major steel and textile city — with our reliable cab service. The 340 km drive via NH48 takes 5.5 hours. Salem is known for Kanjamalai Hills, Kottai Mariamman Temple, Mookaneri Lake, mango orchards and the Salem Steel Plant. Most travelers extend the trip to Yercaud (32 km / 1 hr ghat road) for a hill escape. Also a major pilgrimage stop for Sankagiri Fort.',
    highlights: ['Gateway to Yercaud hill station', 'Salem Steel Plant corporate visits', 'Mango orchard season packages (May-July)', 'Combined Salem-Yercaud-Hogenakkal trips', 'Sankagiri Fort historical tours', 'Direct drop to any address'],
    popularStops: ['Vellore Golden Temple', 'Krishnagiri', 'Dharmapuri', 'Hogenakkal Falls (side trip)', 'Sankagiri Fort', 'Mookaneri Lake'],
    faqs: baseFaqs('Salem', '340 km', '5.5 hours', '6,000', '8,500', '₹500-700', [
      { question: 'How far is Yercaud from Salem?', answer: 'Yercaud is 32 km from Salem (1 hour drive on the famous 20-hairpin ghat road). Most Chennai travelers book Salem→Yercaud combo packages. We offer 2-day packages from ₹8,500 (sedan).' },
      { question: 'When is mango season in Salem?', answer: 'Salem is famous for Bangaloora and Sendhura mangoes (May-July). Tour packages including farm visits, fresh mango buying and pulp factory tours are available — contact us 2 weeks ahead during season.' },
    ]),
  },
  'chennai-hosur': {
    tollCharges: '₹100-200',
    permitCharges: '₹500 (Karnataka permit)',
    bestTimeToTravel: 'Year-round. Pleasant climate due to elevation (915m). Avoid weekday peak hours (8-10 AM / 6-9 PM) for Bangalore IT corridor traffic.',
    routeDescription: 'Book your Chennai to Hosur cab — a major industrial hub on the Tamil Nadu-Karnataka border, often called Little England for its pleasant climate. The 305 km drive (about 5.5 hours via NH48/NH44 through Vellore and Krishnagiri) makes it the closest major industrial city to Bangalore, just 40 km from Bengaluru. Home to Titan, TVS Motor, Ashok Leyland, and Caterpillar manufacturing units. Frequently used for corporate transfers, factory visits and as a layover for Bangalore-bound traffic. Karnataka permit included for any cross-border drops.',
    highlights: ['Quick corporate factory visits', 'Karnataka permit included', 'Punctual for early-shift factory drops', 'TVS, Titan, Ashok Leyland industrial belt', 'Overnight and early-morning departures available', 'Combined Hosur-Bangalore packages'],
    popularStops: ['Vellore', 'Krishnagiri', 'Hosur SIPCOT', 'Denkanikottai', 'Kelamangalam', 'Karnataka border check post'],
    faqs: baseFaqs('Hosur', '305 km', '5.5 hours', '5,200', '7,500', '₹100-200', [
      { question: 'Is Hosur in Tamil Nadu or Karnataka?', answer: 'Hosur is in Tamil Nadu (Krishnagiri district), but borders Karnataka and is just 40 km from Bangalore. Many residents commute daily to Bangalore IT companies. Tamil and Kannada are widely spoken.' },
      { question: 'Can we continue to Bangalore from Hosur in the same cab?', answer: 'Yes. We offer combined Chennai-Hosur-Bangalore packages with a single Karnataka permit. Useful for industrial visits in Hosur followed by client meetings in Bangalore.' },
    ]),
  },
  'chennai-nagapattinam': {
    tollCharges: '₹450-600',
    bestTimeToTravel: 'November to February. Velankanni Festival in September attracts millions of pilgrims.',
    routeDescription: 'Travel from Chennai to Nagapattinam — a coastal pilgrimage town — for the famous Velankanni Basilica (Our Lady of Good Health), one of India\'s most visited Christian pilgrimage sites. The 320 km drive via NH32 takes 5.5 hours. Nagapattinam also features Nagore Dargah (Sufi shrine), Kayarohanaswamy Temple and beautiful Nagore Beach. Perfect for multi-faith pilgrimage tours combining Velankanni + Nagore + Karaikal Ammaiyar Temple.',
    highlights: ['Velankanni Basilica drop & waiting', 'Nagore Dargah multi-faith tours', 'Combined Velankanni-Karaikal packages', 'Special Mass timing guidance', 'Comfortable for elderly pilgrims', 'Annual September festival packages'],
    popularStops: ['Tindivanam', 'Villupuram', 'Chidambaram', 'Sirkazhi', 'Kumbakonam', 'Tranquebar (Tharangambadi)'],
    faqs: baseFaqs('Nagapattinam', '320 km', '5.5 hours', '5,600', '8,000', '₹450-600', [
      { question: 'When is the Velankanni Annual Festival?', answer: 'The 11-day Annual Festival is held August 29 to September 8 every year, with the Flag Hoisting on August 29 and the main feast on September 8 (Nativity of Mary). Millions attend — book accommodation 6 months ahead.' },
      { question: 'Can we visit Nagore Dargah and Velankanni same day?', answer: 'Yes. Nagore Dargah (Sufi shrine of Hazrat Meeran Sahib) is just 18 km from Velankanni. Our day-trip package covers both shrines + Karaikal Ammaiyar temple. From ₹7,200 (sedan, 12-hour package).' },
    ]),
  },
  'chennai-kanyakumari': {
    tollCharges: '₹900-1100',
    bestTimeToTravel: 'October to March. Visit during Chithra Pournami (full moon in April) for the unique sunrise-moonrise simultaneously.',
    routeDescription: 'Travel from Chennai to Kanyakumari — the southernmost tip of India where three oceans meet (Bay of Bengal, Arabian Sea, Indian Ocean). The 700 km drive takes about 11 hours. Top attractions: Kumari Amman Temple, Vivekananda Rock Memorial, 133-foot Thiruvalluvar Statue, sunrise/sunset point, and the unique simultaneous sunrise-moonrise on full moon days. Best done as a 3-4 day Madurai-Rameswaram-Kanyakumari pilgrimage circuit.',
    highlights: ['Southernmost tip of India experience', 'Vivekananda Rock ferry guidance', 'Sunrise & sunset point timing', 'Combined Madurai-Rameswaram-Kanyakumari circuit', 'Padmanabhapuram Palace add-on', 'Trivandrum airport drops'],
    popularStops: ['Madurai Meenakshi', 'Rameswaram', 'Tirunelveli', 'Nagercoil', 'Padmanabhapuram Palace', 'Suchindram Temple'],
    faqs: baseFaqs('Kanyakumari', '700 km', '11 hours', '12,500', '18,000', '₹900-1100', [
      { question: 'How many days needed for Kanyakumari trip?', answer: 'Minimum 3 days, ideally 4. Best route: Day 1 Chennai-Madurai (overnight), Day 2 Madurai-Rameswaram, Day 3 Rameswaram-Kanyakumari, Day 4 return via Kovalam/Trivandrum if extending. Fixed packages from ₹28,500 (sedan).' },
      { question: 'Can we extend to Trivandrum/Kovalam?', answer: 'Yes. Trivandrum (Thiruvananthapuram) is 90 km from Kanyakumari, Kovalam beach is 110 km. Kerala interstate permit (₹500) is included. Popular 5-day Kanyakumari-Kovalam-Munnar extensions are available.' },
    ]),
  },
  'chennai-hyderabad': {
    tollCharges: '₹900-1100',
    permitCharges: '₹500 (Telangana permit)',
    bestTimeToTravel: 'October to February. Hyderabad summers (April-June) can hit 42°C; opt for early morning departure.',
    routeDescription: 'Travel from Chennai to Hyderabad — the City of Pearls and India\'s biotech and IT hub — with our reliable interstate cab service. The 630 km drive via NH16 takes about 10 hours through Andhra Pradesh and Telangana. Hyderabad is famous for Charminar, Golconda Fort, Ramoji Film City, Hussain Sagar Lake, Birla Mandir and the legendary Hyderabadi biryani at Paradise and Bawarchi. We offer corporate packages, airport transfers (RGIA Shamshabad) and combined Hyderabad-Tirupati pilgrimage trips.',
    highlights: ['Direct drop to RGIA Shamshabad Airport', 'Telangana interstate permit included', 'Combined Hyderabad-Tirupati packages', 'Corporate IT corridor (Hitec City) familiar', 'Ramoji Film City day trips', 'Hindi/English-speaking interstate drivers'],
    popularStops: ['Tirupati (side trip option)', 'Nellore', 'Ongole', 'Vijayawada', 'Suryapet', 'Outer Ring Road Hyderabad'],
    faqs: baseFaqs('Hyderabad', '630 km', '10 hours', '11,500', '16,500', '₹900-1100', [
      { question: 'Can we cover Tirupati en route to Hyderabad?', answer: 'Yes. Tirupati is a popular side trip. Our 3-day package: Day 1 Chennai-Tirupati-darshan, Day 2 Tirupati-Hyderabad (via Kadapa/Kurnool route), Day 3 Hyderabad sightseeing + return. From ₹26,500 (sedan).' },
      { question: 'Is overnight halt needed for driver?', answer: 'For 10-hour interstate drives we strongly recommend night halts. Driver halt charge ₹400/night + accommodation ₹500-800 is added. Two-driver option also available for non-stop journeys (additional ₹1,500).' },
    ]),
  },
  'chennai-vijayawada': {
    tollCharges: '₹600-800',
    permitCharges: '₹300 (AP permit)',
    bestTimeToTravel: 'October to February. Krishna Pushkaram (every 12 years) in River Krishna attracts millions; check upcoming dates.',
    routeDescription: 'Travel from Chennai to Vijayawada — the second-largest city in Andhra Pradesh and a major commercial hub on the banks of River Krishna. The 400 km drive via NH16 takes 6.5 hours. Famous for Kanaka Durga Temple atop Indrakeeladri hill, Prakasam Barrage, Bhavani Island and the Undavalli Caves. Vijayawada is the gateway to Amaravati (the new AP capital region) and a popular stop for Hyderabad and Vizag-bound travelers.',
    highlights: ['Kanaka Durga Temple darshan', 'AP interstate permit included', 'Combined Vijayawada-Amaravati packages', 'Prakasam Barrage scenic stops', 'Vijayawada Airport (VGA) drops', 'Telugu/English-speaking drivers'],
    popularStops: ['Nellore', 'Ongole', 'Chilakaluripet', 'Guntur', 'Amaravati capital region', 'Undavalli Caves'],
    faqs: baseFaqs('Vijayawada', '400 km', '6.5 hours', '7,200', '10,200', '₹600-800', [
      { question: 'Is Amaravati worth visiting from Vijayawada?', answer: 'Yes. Amaravati (the planned AP capital, 35 km from Vijayawada) features the ancient Amaravati Mahachaitya Buddhist stupa (2nd century BCE) — a major archaeological site. Add-on day trip from ₹2,500.' },
      { question: 'Can we drop at Vijayawada Airport?', answer: 'Yes — direct drop at Vijayawada International Airport (VGA), Gannavaram (20 km from city). Recommended departure 8-9 hours before flight time accounting for traffic.' },
    ]),
  },
  'chennai-auroville': {
    tollCharges: '₹150-200',
    bestTimeToTravel: 'October to March. Auroville Birthday (February 28) and meditation retreats are popular; book passes 2 weeks ahead.',
    routeDescription: 'Book your Chennai to Auroville cab for a spiritual journey to the universal township founded in 1968 by The Mother. The 160 km scenic ECR drive takes 3 hours. Auroville is famous for the golden Matrimandir meditation chamber (advance pass required), Visitor Centre, Solar Kitchen, and the surrounding eco-villages. Often combined with Pondicherry French Quarter (just 12 km away). Ideal for spiritual seekers, alternative living enthusiasts and international tourists.',
    highlights: ['Matrimandir pass acquisition guidance', 'Combined Auroville-Pondicherry trips', 'English-speaking drivers for foreign visitors', 'Eco-village and farm visits', 'Multi-day spiritual retreat support', 'Visitor Centre direct drop'],
    popularStops: ['Mahabalipuram', 'Pondicherry French Quarter', 'Sri Aurobindo Ashram', 'Matrimandir Visitor Centre', 'Solar Kitchen', 'Bharat Nivas'],
    faqs: baseFaqs('Auroville', '160 km', '3 hours', '3,200', '4,800', '₹150-200', [
      { question: 'Do I need a pass to enter Matrimandir?', answer: 'Yes. Free passes for Matrimandir viewpoint are issued at the Visitor Centre. For inner chamber meditation, advance booking required (1-day in advance for Indians, available in person). Closed Mondays and Tuesdays for inner chamber.' },
      { question: 'Should I stay in Auroville or Pondicherry?', answer: 'Pondicherry has more hotel options (luxury to budget). Auroville has guesthouses inside the township for genuine experience seekers (book via Auroville guest service, 2-3 months in advance). Both are 12 km apart.' },
    ]),
  },
  'chennai-sriperumbudur': {
    tollCharges: '₹50-100',
    bestTimeToTravel: 'Year-round. Avoid weekday peak hours for IT corridor traffic.',
    routeDescription: 'Book your Chennai to Sriperumbudur cab — a major industrial and pilgrimage town just 45 km from Chennai on NH48. Famous for the birthplace of Sri Ramanuja (the great Vaishnava philosopher), the Adi Kesava Perumal Temple, and the massive Sriperumbudur SIPCOT industrial estate hosting Hyundai, Nokia, Foxconn, Samsung, Dell and Saint-Gobain. Frequently used for corporate transfers, factory shift movements and pilgrim drops. The 1-hour drive makes it perfect for half-day visits.',
    highlights: ['SIPCOT industrial estate drops', 'Adi Kesava Perumal Temple darshan', 'Punctual for factory shift timings', 'Corporate travel on request', 'Sri Ramanuja birthplace tour', 'Combined Sriperumbudur-Kanchipuram trips'],
    popularStops: ['Poonamallee', 'Sriperumbudur SIPCOT phase 1-3', 'Adi Kesava Perumal Temple', 'Rajiv Gandhi Memorial', 'Kanchipuram (15 km away)', 'Singaperumal Koil'],
    faqs: baseFaqs('Sriperumbudur', '45 km', '1 hour', '1,500', '2,200', '₹50-100', [
      { question: 'Do you offer regular factory transfers?', answer: 'Regular Chennai–Sriperumbudur transfers to SIPCOT industrial addresses can be arranged on request. Share your shift schedule for a quote.' },
      { question: 'Can we visit Kanchipuram from Sriperumbudur?', answer: 'Yes. Kanchipuram (the Silk City) is only 30 km from Sriperumbudur. We offer combined Sriperumbudur-Kanchipuram-Sri Varadaraja Perumal Temple packages — perfect day trip from Chennai. From ₹3,200 (sedan).' },
    ]),
  },
  'chennai-tiruttani': {
    tollCharges: '₹150-200',
    bestTimeToTravel: 'Skanda Sashti (October-November) and Thai Poosam (January-February) are major festivals. Avoid full moon weekends for crowds.',
    routeDescription: 'Visit the sacred Tiruttani Murugan Temple — one of the six Arupadaiveedu (sacred abodes of Lord Murugan) — with our Chennai to Tiruttani cab. The 85 km drive takes about 2 hours. The temple atop a 700-foot hill is reached by 365 steps (one for each day of the year). Tiruttani is also a famous wedding town with auspicious mandapams. Perfect day trip combining Tiruttani Murugan + Tirupati visit (75 km further).',
    highlights: ['Tiruttani Murugan Arupadaiveedu darshan', 'Combined Tiruttani-Tirupati packages', 'Wedding mandapam drops', 'Senior-friendly with hill-top drop option', 'Day-trip and round-trip packages', 'Skanda Sashti festival arrangements'],
    popularStops: ['Avadi', 'Tiruvallur', 'Arakkonam', 'Tiruttani Murugan Temple base', 'Sri Kalahasti (en route to Tirupati)', 'Tirupati'],
    faqs: baseFaqs('Tiruttani', '85 km', '2 hours', '2,000', '3,000', '₹150-200', [
      { question: 'Can we combine Tiruttani with Tirupati?', answer: 'Yes — very popular. Tiruttani is on the Chennai-Tirupati route. Our combo package: Chennai → Tiruttani Murugan darshan → Sri Kalahasti → Tirupati Balaji darshan → Chennai (overnight or day-trip). From ₹6,500 (sedan).' },
      { question: 'How many steps to climb Tiruttani temple?', answer: '365 steps (symbolising the days of the year). For elderly/disabled pilgrims, a vehicle road also reaches the hilltop — our cab can drop you directly at the temple entrance, avoiding the climb entirely.' },
    ]),
  },
  // Phase 2 expansion routes
  'chennai-tindivanam': {
    tollCharges: '₹200-300',
    bestTimeToTravel: 'November to February. Stop point for Pondicherry-bound travelers.',
    routeDescription: 'Book your Chennai to Tindivanam cab — a key junction town on the Chennai-Trichy NH32 highway. The 130 km drive takes 2.5 hours. Tindivanam is the gateway to Gingee Fort (the Troy of the East), the Pondicherry road junction, and a popular pit stop for travelers heading to Trichy, Madurai or Pondicherry. Known for groundnut farms and Sankaracharya Mutt branch.',
    highlights: ['Convenient highway junction stop', 'Gateway to Gingee Fort', 'Pondicherry road junction', 'Comfortable for short trips', 'Groundnut farm visits', 'Affordable day trips'],
    popularStops: ['Chengalpattu', 'Madurantakam', 'Acharapakkam', 'Tindivanam town', 'Gingee Fort (35 km west)', 'Villupuram (30 km south)'],
    faqs: baseFaqs('Tindivanam', '130 km', '2.5 hours', '2,400', '3,500', '₹200-300', [
      { question: 'Is Gingee Fort accessible from Tindivanam?', answer: 'Yes. Gingee Fort (the 13th-century Troy of the East) is 35 km from Tindivanam. A combined Chennai-Tindivanam-Gingee day trip is offered from ₹4,200 (sedan, 10-hour package).' },
      { question: 'Can we extend to Pondicherry from Tindivanam?', answer: 'Absolutely — Pondicherry is just 60 km from Tindivanam. Many travelers do Chennai-Tindivanam-Pondicherry as a half-day trip with multiple stops. Contact us for custom routing.' },
    ]),
  },
  'chennai-villupuram': {
    tollCharges: '₹250-350',
    bestTimeToTravel: 'November to February. Used as transit for Pondicherry/Cuddalore/Chidambaram trips.',
    routeDescription: 'Travel from Chennai to Villupuram — a major district headquarters and railway junction in Tamil Nadu. The 160 km drive takes 3 hours. Villupuram is the gateway to Pondicherry (35 km), Gingee Fort (40 km) and Tiruvannamalai (60 km). The town features Arasalar river, Sri Akilandeshwari temple and is a popular stop for southern Tamil Nadu pilgrimages.',
    highlights: ['Major railway junction connectivity', 'Gateway to Tiruvannamalai/Pondicherry', 'Affordable district headquarters trip', 'Combined Pondicherry packages', 'Gingee Fort side trips', 'Multi-route flexibility'],
    popularStops: ['Tindivanam', 'Mailam Murugan Temple', 'Marakkanam salt pans', 'Villupuram town', 'Gingee Fort', 'Tiruvannamalai (60 km)'],
    faqs: baseFaqs('Villupuram', '160 km', '3 hours', '2,900', '4,200', '₹250-350', [
      { question: 'Is Villupuram a good base for Tiruvannamalai trip?', answer: 'Yes — Villupuram is 60 km from Tiruvannamalai. For full-moon Girivalam or Karthigai Deepam crowds, staying at Villupuram and day-tripping to Tiruvannamalai often works out cheaper than Tiruvannamalai accommodation.' },
      { question: 'Can the cab continue to Pondicherry?', answer: 'Yes. Pondicherry is 35 km from Villupuram (45 min). Our combined Chennai-Villupuram-Pondicherry package is popular. Contact for routing.' },
    ]),
  },
  'chennai-tirunelveli': {
    tollCharges: '₹900-1100',
    bestTimeToTravel: 'October to February. Combine with Kanyakumari (75 km further) or Courtallam waterfalls (60 km).',
    routeDescription: 'Travel from Chennai to Tirunelveli — the city famous for Tirunelveli Halwa, Nellaiappar Temple, and as gateway to Courtallam waterfalls. The 620 km drive takes about 10 hours. Tirunelveli is one of the oldest continuously inhabited cities in Tamil Nadu, located on the banks of the Thamirabarani river. Often combined with Kanyakumari (75 km), Tenkasi/Courtallam (60 km) and Tuticorin pearl city. Major Christian pilgrimage centre too with St. Xavier\'s Cathedral.',
    highlights: ['Famous Iruttu Kadai Halwa stops', 'Nellaiappar Temple darshan', 'Combined Tirunelveli-Courtallam-Kanyakumari', 'Tuticorin pearl city add-on', 'Senior-friendly for long drive', 'Tirunelveli airport (TCR) drops'],
    popularStops: ['Madurai', 'Aruppukottai', 'Virudhunagar', 'Sankarankoil', 'Tenkasi/Courtallam Falls', 'Tuticorin'],
    faqs: baseFaqs('Tirunelveli', '620 km', '10 hours', '11,500', '16,500', '₹900-1100', [
      { question: 'When is Courtallam waterfall season?', answer: 'June to September during the southwest monsoon when 9 different waterfalls flow at full strength (Main Falls, Five Falls, Tiger Falls, Old Falls, etc.). Tirunelveli to Courtallam is 60 km / 1.5 hr. We offer 2-day Courtallam packages.' },
      { question: 'Can we cover Kanyakumari from Tirunelveli?', answer: 'Yes — Kanyakumari is 75 km / 1.5 hours south. Combined Tirunelveli-Kanyakumari trip is highly popular. From ₹14,500 (sedan, 2-day package including Kanyakumari sunrise).' },
    ]),
  },
  'chennai-tuticorin': {
    tollCharges: '₹900-1100',
    bestTimeToTravel: 'November to March. Avoid October-November cyclone season for the coast.',
    routeDescription: 'Book your Chennai to Tuticorin (Thoothukudi) cab — the Pearl City and a major port town in southern Tamil Nadu. The 600 km drive takes about 9.5 hours. Tuticorin is known for the historic Pearl Fishery Coast, the V.O. Chidambaranar Port, salt pan industry, Tuticorin Macaroon biscuits, and beautiful churches. Gateway to Kayalpattinam, Tiruchendur Murugan Temple (one of the Arupadaiveedu) and Manapad beach. Tuticorin International Airport (TCR) is also accessible.',
    highlights: ['Tiruchendur Murugan Arupadaiveedu temple', 'Pearl industry visits', 'Tuticorin Port (VOC Port) corporate trips', 'Tuticorin Airport (TCR) drops', 'Kayalpattinam-Manapad beach trips', 'Combined Tuticorin-Tirunelveli packages'],
    popularStops: ['Madurai', 'Aruppukottai', 'Kovilpatti (kadalai mittai famous)', 'Tirunelveli', 'Tiruchendur Murugan Temple', 'Manapad beach'],
    faqs: baseFaqs('Tuticorin', '600 km', '9.5 hours', '11,000', '16,000', '₹900-1100', [
      { question: 'Can we visit Tiruchendur Murugan Temple?', answer: 'Yes — Tiruchendur (one of the six sacred Murugan abodes) is just 38 km / 45 min from Tuticorin. Beautiful seashore temple. Our combined Tuticorin-Tiruchendur day trip is highly recommended. From ₹13,500 (sedan, 2-day).' },
      { question: 'How is Manapad beach?', answer: 'Manapad (70 km from Tuticorin) is a hidden gem — a quiet, clean beach with the Holy Cross Church (1581 CE, where St. Francis Xavier preached). Less crowded than mainstream beaches. Great for sunrise photography.' },
    ]),
  },
  'chennai-karaikal': {
    tollCharges: '₹450-600',
    bestTimeToTravel: 'October to February. Karaikal Ammaiyar festival in March/April attracts large crowds.',
    routeDescription: 'Travel from Chennai to Karaikal — the other Puducherry Union Territory enclave on the Tamil Nadu coast. The 290 km drive via ECR takes about 5 hours. Karaikal is famous for the Karaikal Ammaiyar Temple, Karaikal Beach, French heritage streets without Pondicherry\'s tourist crowds, lower-priced liquor (UT excise rates), and the Karaikal Port. Often combined with Velankanni Basilica (just 35 km away) for multi-faith pilgrimage trips.',
    highlights: ['Karaikal Ammaiyar Temple devotion', 'Quiet French heritage alternative to Pondicherry', 'Combined Karaikal-Velankanni-Nagore packages', 'Lower UT-priced liquor outlets', 'Coastal scenic drive', 'Multi-faith pilgrimage circuits'],
    popularStops: ['Mahabalipuram', 'Pondicherry', 'Cuddalore', 'Chidambaram', 'Sirkazhi', 'Velankanni (35 km south)'],
    faqs: baseFaqs('Karaikal', '290 km', '5 hours', '5,200', '7,500', '₹450-600', [
      { question: 'How is Karaikal different from Pondicherry?', answer: 'Karaikal is the smaller, quieter UT enclave (160 km south of Pondicherry). Same lower excise duty on liquor, similar French heritage, but far fewer tourists. Perfect for travelers seeking the Pondicherry experience without crowds.' },
      { question: 'Can we visit Velankanni from Karaikal?', answer: 'Yes — Velankanni Basilica is just 35 km from Karaikal. Combined Karaikal-Velankanni-Nagore Dargah multi-faith pilgrimage circuit (Hindu-Christian-Muslim shrines in 50 km radius) is highly popular. From ₹7,500 (sedan, 2-day).' },
    ]),
  },
  'chennai-karur': {
    tollCharges: '₹600-800',
    bestTimeToTravel: 'October to February for textile factory visits. Avoid summer (April-June) for outdoor work.',
    routeDescription: 'Travel from Chennai to Karur — the Textile City of Tamil Nadu and a major handloom and home-furnishing export hub. The 380 km drive via NH38 takes 6.5 hours. Karur is famous for Pasupathiswarar Temple, Kalyana Pasupatheeswarar Temple, the Cauvery river, and worldwide-exported home textiles (bedsheets, curtains, towels). Many international textile buyers visit for sourcing trips. Also gateway to Kulithalai and the historic Chola territories.',
    highlights: ['Textile factory visit packages', 'International buyer transfer service', 'Pasupathiswarar Temple darshan', 'Karur Vysya Bank corporate trips', 'Cauvery river scenic stops', 'Combined Karur-Trichy day trips'],
    popularStops: ['Vellore', 'Ulundurpet', 'Salem', 'Namakkal', 'Karur Pasupathiswarar Temple', 'Kulithalai'],
    faqs: baseFaqs('Karur', '380 km', '6.5 hours', '6,800', '9,700', '₹600-800', [
      { question: 'Do you handle textile buyer factory tours?', answer: 'Yes. We have specific packages for international textile buyers visiting Karur factories — multi-day tours with English-speaking drivers, factory-to-hotel transfers, and translation arrangements on request. Contact us with your buyer schedule.' },
      { question: 'Can Karur be combined with Trichy?', answer: 'Yes — Trichy is 80 km from Karur (1.5 hr). Combined Chennai-Trichy-Karur packages are available for travelers covering both cities. From ₹13,500 (sedan, 2-day).' },
    ]),
  },
  'chennai-erode': {
    tollCharges: '₹600-800',
    bestTimeToTravel: 'November to February. Avoid Sankari mining belt during summer dust season.',
    routeDescription: 'Book your Chennai to Erode cab — a major textile processing hub and gateway to the Bhavanisagar Dam region. The 405 km drive via NH544 takes 6.5 hours. Erode is famous for Periyar Memorial House (E.V. Ramasamy), Bhavani Sangameswarar Temple at the confluence of three rivers, Sangagiri Fort, turmeric markets, and large-scale textile dyeing and printing units. Major commercial center for cotton handloom and garment exports.',
    highlights: ['Major textile dyeing & printing hub', 'Bhavani Sangameswarar Temple drop', 'Periyar Memorial historical tour', 'Combined Erode-Bhavanisagar packages', 'Turmeric mandi visits', 'Sangagiri Fort historical trips'],
    popularStops: ['Vellore', 'Salem', 'Sankari', 'Erode town', 'Bhavani Sangameswarar Temple', 'Sangagiri Fort'],
    faqs: baseFaqs('Erode', '405 km', '6.5 hours', '7,300', '10,300', '₹600-800', [
      { question: 'Is Bhavanisagar Dam worth visiting?', answer: 'Yes — Bhavanisagar (40 km from Erode) features the historic dam, scenic Bhavani river, and Lower Bhavani Project gardens. Perfect for picnics and photography. Combined Erode-Bhavanisagar day trip from ₹9,500 (sedan).' },
      { question: 'Can we extend to Coimbatore?', answer: 'Yes — Coimbatore is 100 km from Erode (2 hr). Many travelers combine Erode (textile) + Tirupur (garments) + Coimbatore (industry) as a 2-3 day business circuit.' },
    ]),
  },
  'chennai-namakkal': {
    tollCharges: '₹600-800',
    bestTimeToTravel: 'November to February. Hanuman Jayanti (April) and Deepavali (October-November) are major temple festivals.',
    routeDescription: 'Travel from Chennai to Namakkal — known for the iconic 18-foot monolithic Hanuman statue and the Namakkal Anjaneyar Temple. The 380 km drive via NH44 takes 6 hours. Namakkal is also famous for poultry industry (one of India\'s largest egg producers), Lakshmi Narasimha Swamy Temple atop Namakkal Rock Fort, and the Rasipuram silk weaving belt. The 18-foot Hanuman statue is one of the tallest in India.',
    highlights: ['18-ft Hanuman statue darshan', 'Namakkal Rock Fort temple climb', 'Poultry industry visits', 'Combined Namakkal-Yercaud trips', 'Affordable temple pilgrimage', 'Salem-Namakkal-Trichy circuits'],
    popularStops: ['Vellore', 'Salem', 'Sankagiri Fort', 'Namakkal town', 'Rasipuram silk belt', 'Tiruchengode (50 km)'],
    faqs: baseFaqs('Namakkal', '380 km', '6 hours', '6,800', '9,700', '₹600-800', [
      { question: 'Can we visit Tiruchengode Murugan temple?', answer: 'Yes — Arthanareeswarar Temple at Tiruchengode (50 km from Namakkal) atop a 1,260-step hill is highly significant. Combined Namakkal-Tiruchengode-Salem packages from ₹9,800 (sedan, 2-day).' },
      { question: 'How tall is the Namakkal Hanuman statue?', answer: 'The monolithic Hanuman statue at Namakkal Anjaneyar Temple stands 18 feet tall (carved from a single rock). It faces Lord Lakshmi Narasimha at the rock fort opposite — a unique geographical alignment found only here.' },
    ]),
  },
  'chennai-dindigul': {
    tollCharges: '₹600-800',
    bestTimeToTravel: 'November to February. Dindigul is also gateway to Kodaikanal (60 km) — combine for hill trip.',
    routeDescription: 'Book your Chennai to Dindigul cab — famous for the historic Dindigul Lock (lock-making industry started in 1800s), Dindigul Biryani, and as the gateway to Kodaikanal hill station. The 395 km drive takes 6.5 hours. Dindigul features the iconic Dindigul Rock Fort built by Madurai Nayaks, Begambur Big Mosque, and the famous Thalappakatti Biryani originating here. Major junction for Madurai, Theni, Kodaikanal and Karur.',
    highlights: ['Famous Dindigul Lock industry tour', 'Authentic Dindigul Thalappakatti Biryani stops', 'Dindigul Rock Fort climb', 'Gateway to Kodaikanal hill station', 'Combined Dindigul-Kodaikanal packages', 'Affordable for medium-distance trips'],
    popularStops: ['Trichy', 'Vedasandur', 'Begambur Mosque', 'Dindigul Rock Fort', 'Sirumalai Hills (40 km)', 'Kodaikanal (60 km up)'],
    faqs: baseFaqs('Dindigul', '395 km', '6.5 hours', '7,100', '10,100', '₹600-800', [
      { question: 'Is Dindigul good base for Kodaikanal?', answer: 'Yes — Kodaikanal is 60 km / 2 hours from Dindigul (the famous ghat road climb). Many travelers stay at Dindigul (cheaper hotels) and day-trip to Kodaikanal. Combined Chennai-Dindigul-Kodaikanal packages from ₹16,500 (sedan, 3-day).' },
      { question: 'Where to eat authentic Dindigul Biryani?', answer: 'The original Thalappakatti Biryani Hotel (since 1957) on Pallapatty Road, Dindigul. Our drivers know all famous biryani spots — they often plan the Dindigul lunch stop on Kodaikanal/Madurai routes.' },
    ]),
  },
  'chennai-pudukkottai': {
    tollCharges: '₹500-700',
    bestTimeToTravel: 'November to February. Avalanchi Amman Temple festival in February-March is major.',
    routeDescription: 'Travel from Chennai to Pudukkottai — a princely state town with rich heritage and the gateway to Sittannavasal cave paintings (one of India\'s most important Jain heritage sites). The 365 km drive takes 6 hours. Pudukkottai features Thirumayam Fort, Avudaiyarkoil Temple, the Pudukkottai Government Museum and Kudumiyanmalai Temple with ancient music inscriptions. Less touristy alternative to Trichy/Thanjavur with rich Chettinad architecture nearby.',
    highlights: ['Sittannavasal Jain cave paintings (UNESCO tentative)', 'Thirumayam Fort historical tour', 'Heritage Chettinad mansion stays', 'Less crowded than Trichy/Thanjavur', 'Avudaiyarkoil unique temple', 'Combined Pudukkottai-Karaikudi packages'],
    popularStops: ['Tindivanam', 'Trichy', 'Pudukkottai town', 'Thirumayam Fort', 'Sittannavasal caves', 'Karaikudi Chettinad belt'],
    faqs: baseFaqs('Pudukkottai', '365 km', '6 hours', '6,500', '9,300', '₹500-700', [
      { question: 'Why visit Sittannavasal caves?', answer: 'Sittannavasal (16 km from Pudukkottai) features 9th-century Pallava-era Jain rock-cut temples with extraordinary fresco paintings comparable to Ajanta. UNESCO tentative World Heritage site. A must for art and history enthusiasts. Less than 50 visitors a day — peaceful experience.' },
      { question: 'Can we extend to Chettinad mansions?', answer: 'Yes — Karaikudi (Chettinad heart) is 45 km from Pudukkottai. Famous for 100+ heritage mansions, Athangudi tiles, Chettinad cuisine. Our 2-day Pudukkottai-Chettinad heritage package from ₹12,500 (sedan).' },
    ]),
  },
  'chennai-sivagangai': {
    tollCharges: '₹700-900',
    bestTimeToTravel: 'November to February. Combine with Chettinad Karaikudi for heritage circuit.',
    routeDescription: 'Book your Chennai to Sivagangai cab — a heritage district headquarters with strong Chettinad cultural roots. The 430 km drive takes 7 hours. Sivagangai is famous for the Sivagangai Palace (royal residence of the Sethupathi rulers), Karpaga Vinayagar Temple at Pillayarpatti, and is the gateway to the Karaikudi Chettinad mansion belt and Athangudi handmade tiles. Less commercialised, perfect for heritage and culture seekers.',
    highlights: ['Sivagangai Palace heritage tour', 'Pillayarpatti Karpaga Vinayagar darshan', 'Chettinad mansion belt access', 'Athangudi tile workshops', 'Heritage hotel stays', 'Authentic Chettinad cuisine routes'],
    popularStops: ['Trichy', 'Pudukkottai', 'Karaikudi Chettinad mansions', 'Athangudi village', 'Pillayarpatti temple', 'Devakottai'],
    faqs: baseFaqs('Sivagangai', '430 km', '7 hours', '7,800', '11,200', '₹700-900', [
      { question: 'What makes Chettinad cuisine special?', answer: 'Chettinad cuisine (centred around Karaikudi-Sivagangai) uses freshly ground spices, sun-dried meats, and cooks in traditional clay pots. Famous dishes: Chettinad chicken, Kuzhi paniyaram, Kothu parotta, Idiyappam with mutton kuzhambu. Our drivers recommend the best traditional restaurants.' },
      { question: 'How many days for Chettinad heritage circuit?', answer: 'Minimum 2 days. Day 1: Chennai-Sivagangai with Karaikudi mansion tours. Day 2: Athangudi tile village, Devakottai, return to Chennai. Heritage hotel stay at a converted mansion is unforgettable. Packages from ₹14,500 (sedan).' },
    ]),
  },
  'chennai-theni': {
    tollCharges: '₹800-1000',
    bestTimeToTravel: 'October to February. Avoid heavy monsoon (October-November) for ghat road safety.',
    routeDescription: 'Travel from Chennai to Theni — gateway to the Western Ghats and the famous Suruli Falls. The 510 km drive takes 8 hours. Theni district features the picturesque Megamalai (High Wavy Mountains) hill station, Vaigai Dam, Suruli Falls, Kumbakkarai Falls, and tea/coffee plantations. Border district with Kerala — gateway to Munnar and Thekkady via Cumbum Pass. Less commercialised hill experience compared to Kodaikanal/Ooty.',
    highlights: ['Megamalai hill station access', 'Suruli & Kumbakkarai Falls', 'Vaigai Dam scenic stops', 'Gateway to Munnar/Thekkady (Kerala)', 'Tea & coffee plantation visits', 'Off-beat hill destination'],
    popularStops: ['Madurai Meenakshi', 'Dindigul', 'Andipatti', 'Theni town', 'Vaigai Dam', 'Suruli Falls'],
    faqs: baseFaqs('Theni', '510 km', '8 hours', '9,200', '13,200', '₹800-1000', [
      { question: 'Can we extend to Munnar from Theni?', answer: 'Yes — Munnar is 110 km / 3 hr via the scenic Cumbum-Bodi-Munnar route. Kerala interstate permit (₹500) included. Combined Chennai-Theni-Munnar 4-day package is highly popular. From ₹26,500 (sedan).' },
      { question: 'Is Megamalai better than Kodaikanal?', answer: 'Megamalai (60 km from Theni) is a quiet, undeveloped hill station with tea plantations and viewpoints — perfect for travelers seeking solitude. Kodaikanal is more commercial with full tourist infrastructure. Both are different experiences.' },
    ]),
  },
  'chennai-krishnagiri': {
    tollCharges: '₹400-500',
    bestTimeToTravel: 'October to March. Mango season (April-July) for the famous Krishnagiri mangoes.',
    routeDescription: 'Book your Chennai to Krishnagiri cab — a major mango-producing district and gateway to Hosur industrial belt and Bangalore. The 270 km drive via NH48 takes 4.5 hours. Krishnagiri is famous for the Krishnagiri Reservoir, Krishnagiri Fort (built by Tipu Sultan), the famous Krishnagiri mangoes (Senthura, Bangalora, Banganapalli), and the historic Rajaji Memorial. Major stop on the Chennai-Bangalore corridor with affordable fares.',
    highlights: ['Krishnagiri Reservoir Project visits', 'Krishnagiri Fort historical tour', 'Famous mango orchard tours (April-July)', 'Hosur SIPCOT industrial trips', 'Bangalore corridor stop', 'Affordable medium-distance trips'],
    popularStops: ['Vellore Golden Temple', 'Ranipet', 'Krishnagiri town', 'Krishnagiri Fort', 'Krishnagiri Reservoir', 'Hosur (35 km)'],
    faqs: baseFaqs('Krishnagiri', '270 km', '4.5 hours', '4,900', '7,000', '₹400-500', [
      { question: 'When is Krishnagiri mango season?', answer: 'Krishnagiri produces 80,000+ tonnes of mangoes annually — peak season May to July. Famous varieties: Senthura, Bangalora, Banganapalli, Neelum. Mango orchard tours with fresh fruit purchases (₹50-100/kg wholesale) are very popular.' },
      { question: 'Can we extend to Bangalore?', answer: 'Yes — Bangalore is 90 km from Krishnagiri (2 hr). Karnataka permit (₹500) added. Combined Chennai-Krishnagiri-Bangalore packages cater to industrial visitors and tourists.' },
    ]),
  },
  'chennai-dharmapuri': {
    tollCharges: '₹500-600',
    bestTimeToTravel: 'October to March. Hogenakkal Falls best in monsoon (July-September) for full flow.',
    routeDescription: 'Travel from Chennai to Dharmapuri — the gateway to Hogenakkal Falls (the Niagara of India). The 300 km drive takes 5 hours. Dharmapuri district features Hogenakkal Falls on the Cauvery river (just 50 km north of Dharmapuri town), Adhiyamankottai Fort, granite quarries, and the unique Theerthamalai Temple. Less explored district with stunning natural beauty and historical Adhiyaman Chera dynasty heritage.',
    highlights: ['Hogenakkal Falls (Niagara of India) trips', 'Adhiyamankottai historical fort', 'Coracle boat ride arrangements', 'Combined Hogenakkal-Yercaud packages', 'Off-beat destination', 'Affordable Cauvery riverside trips'],
    popularStops: ['Vellore', 'Krishnagiri', 'Dharmapuri town', 'Adhiyamankottai Fort', 'Theerthamalai Temple', 'Hogenakkal Falls (50 km north)'],
    faqs: baseFaqs('Dharmapuri', '300 km', '5 hours', '5,400', '7,800', '₹500-600', [
      { question: 'When is Hogenakkal Falls at its best?', answer: 'July to September (post southwest monsoon) when the Cauvery is in full flow. Coracle boat rides through the gorge cost ₹350/person. Avoid swimming due to strong currents. Many waterfall photographers prefer August.' },
      { question: 'Can we combine Hogenakkal with Yercaud?', answer: 'Yes — Yercaud is 115 km from Hogenakkal. Our 2-day combined package: Day 1 Chennai-Hogenakkal Falls + coracle ride, Day 2 Yercaud sightseeing + return. From ₹13,500 (sedan).' },
    ]),
  },
  'chennai-arakkonam': {
    tollCharges: '₹100-150',
    bestTimeToTravel: 'Year-round. Avoid weekday peak hours for railway junction traffic.',
    routeDescription: 'Book your Chennai to Arakkonam cab — a major railway junction and Indian Naval Air Station hub. The 70 km drive takes 1.5 hours. Arakkonam is famous for INS Rajali (one of Asia\'s largest naval air stations), the historic Arakkonam Junction railway station, Madhuranthakam Lake nearby, and as a major commercial centre for the Vellore-Tiruvallur region. Frequently used for naval personnel transfers and railway-bound travelers.',
    highlights: ['INS Rajali naval station transfers', 'Arakkonam Junction railway drops', 'Vellore-Tiruvallur region access', 'Affordable short-distance trip', 'Tiruttani-Arakkonam temple combos', 'Combined with Kanchipuram day trips'],
    popularStops: ['Avadi', 'Tiruvallur', 'Arakkonam Junction', 'INS Rajali base', 'Tiruttani (25 km)', 'Kanchipuram (35 km)'],
    faqs: baseFaqs('Arakkonam', '70 km', '1.5 hours', '1,800', '2,700', '₹100-150', [
      { question: 'Can we combine Arakkonam with Tiruttani Murugan temple?', answer: 'Yes — Tiruttani is just 25 km from Arakkonam. Combined Chennai-Arakkonam-Tiruttani Murugan-Tirupati packages are popular. Or as a quick half-day Tiruttani-Sri Kalahasti pilgrimage from Chennai. From ₹3,500.' },
      { question: 'Do you offer naval personnel transfers?', answer: 'Chennai-Arakkonam INS Rajali transfers can be requested for quotation.' },
    ]),
  },
  'chennai-vellore': {
    tollCharges: '₹180-240',
    bestTimeToTravel: 'Year-round. Early morning departures recommended for CMC Hospital appointments and Golden Temple darshan before 11 AM crowds.',
    routeDescription: 'Travel from Chennai to Vellore — 140 km west on NH48, roughly 2.5–3 hours via the Chennai-Bangalore expressway. Vellore is a major medical, educational and pilgrimage hub: home to CMC Hospital (one of India\'s top healthcare institutions), VIT University, the 16th-century Vellore Fort with Jalakandeswarar Temple, and the dazzling Sripuram Golden Temple (Sri Lakshmi Narayani) at Thirumalaikodi. Our service is heavily used by patients, attendants and devotees, with comfortable Innova/Etios fleets ideal for elderly travellers.',
    highlights: ['CMC Hospital patient & attendant transfers', 'Sripuram Golden Temple darshan trips', 'Vellore Fort & Jalakandeswarar Temple', 'VIT University parent visits', 'Medical-grade clean vehicles for senior citizens', 'Round-trip & multi-day waiting packages'],
    popularStops: ['Sriperumbudur', 'Kanchipuram (detour)', 'Walajapet toll plaza', 'Ranipet SIPCOT', 'Sripuram Golden Temple', 'Vellore Fort'],
    faqs: baseFaqs('Vellore', '140 km', '2.5-3 hours', '2,800', '4,200', '₹180-240', [
      { question: 'Do you offer CMC Hospital pickup and drop?', answer: 'Yes. Chennai-CMC Vellore is our most-booked medical route. We offer one-way drop (₹2,800 sedan, all charges included), same-day round-trip with 4-hour waiting (₹4,500), and multi-day patient packages with daily pickup-drop. Drivers know hospital entry gates and parking.' },
      { question: 'Can we visit Sripuram Golden Temple and return same day?', answer: 'Absolutely. The Golden Temple opens 8 AM–8 PM. Leave Chennai by 6 AM, reach by 9 AM, complete darshan by noon, lunch in Vellore, return by 6 PM. Day-trip package from ₹4,500 (sedan, 12 hours).' },
    ]),
  },
  'chennai-kanchipuram': {
    tollCharges: '₹80-130',
    bestTimeToTravel: 'October to March for comfortable temple-hopping. Tamil month of Aadi (Jul–Aug) is peak festival season at Kamakshi Amman Temple.',
    routeDescription: 'Book a Chennai to Kanchipuram cab — just 75 km via NH48 and the Chennai-Bangalore Highway, approximately 1.5–2 hours. Kanchipuram, the "City of a Thousand Temples", is one of the seven sacred Hindu pilgrimage cities (Sapta Puri) and a UNESCO-recognised heritage town. Visit Ekambareswarar (Shiva), Kamakshi Amman (Shakti), Varadaraja Perumal (Vishnu), and Kailasanathar Temples. The town is equally famous for handwoven Kanchipuram silk sarees — a perfect day-trip combining devotion and shopping.',
    highlights: ['Sapta Puri pilgrimage day trips', 'Ekambareswarar, Kamakshi & Varadaraja darshan', 'Authentic silk saree shopping at weaver co-ops', 'Kailasanathar 8th-century Pallava monuments', 'Combined Tirupati-Kanchipuram packages', 'Wedding-shopping logistics with luggage space'],
    popularStops: ['Sriperumbudur (Rajiv Gandhi Memorial)', 'Pillaipakkam', 'Kanchipuram silk weaver street', 'Ekambareswarar Temple', 'Kamakshi Amman Temple', 'Varadaraja Perumal Temple'],
    faqs: baseFaqs('Kanchipuram', '75 km', '1.5-2 hours', '1,800', '2,800', '₹80-130', [
      { question: 'Can we cover all main temples in one day?', answer: 'Yes. Our 10-hour Kanchipuram darshan package covers Ekambareswarar, Kamakshi Amman, Varadaraja Perumal, Kailasanathar and Kumarakottam. Leave Chennai 6 AM, finish all temples + silk shopping by 5 PM. From ₹3,200 (sedan).' },
      { question: 'Where do we buy genuine Kanchipuram silk?', answer: 'Our drivers take you to GST-registered weaver co-operatives like Sri Kumaran Silks, Nalli, and Kanchipuram Co-Op Silk Society — never to commission shops. SUV/Innova recommended for saree shopping with ample boot space.' },
    ]),
  },
  'chennai-gummidipoondi': {
    tollCharges: 'Included in the fixed one-way fare',
    bestTimeToTravel: 'Year-round. Early-morning (5–6 AM) and late-evening (10 PM–midnight) departures are the quietest on the NH-16 stretch.',
    routeDescription: 'Chennai to Gummidipoondi cab — 60 km north on NH16 (Chennai-Kolkata Highway), about 1.5 hours. Gummidipoondi is a Tiruvallur district industrial town and the location of the SIPCOT industrial area, with the Manallur side (also searched as Manellore) on the same corridor. Published one-way fares are fixed: sedan ₹1,800, SUV ₹2,800 and Tempo Traveller ₹7,500. The town is also a road gateway towards Pulicat Lake, Sri City and Tada further north.',
    highlights: ['Fixed one-way fare — sedan ₹1,800, SUV ₹2,800, Tempo Traveller ₹7,500', 'Drops anywhere in Gummidipoondi town and the SIPCOT industrial area', 'Manallur (Manellore) and GNT Road / NH-16 corridor pickups', 'Onward connections to Sri City, Tada and Sullurupeta', 'Chennai International Airport (MAA) transfers with flight timing', '24/7 pre-booked trips; phone 05:00–22:00 IST, online/WhatsApp enquiries anytime'],
    popularStops: ['Madhavaram', 'Redhills', 'Ponneri', 'Gummidipoondi SIPCOT', 'Kavaraipettai', 'Elavur'],
    faqs: [
      { question: 'What is the cab fare from Chennai to Gummidipoondi?', answer: 'Chennai to Gummidipoondi is a fixed one-way fare: ₹1,800 for a sedan (Swift Dzire, Etios), ₹2,800 for an SUV (Innova Crysta, Ertiga) and ₹7,500 for a Tempo Traveller. The same fares apply in the Gummidipoondi to Chennai direction.' },
      { question: 'How long does Chennai to Gummidipoondi drive take?', answer: 'The 60 km drive from Chennai to Gummidipoondi takes about 1.5 hours on a normal traffic day. Departure timing affects journey duration; pre-dawn starts shave 30–60 minutes off peak-hour drives.' },
      { question: 'Can I book a one-way drop taxi from Chennai to Gummidipoondi?', answer: 'Yes. Our one-way drop taxi service to Gummidipoondi charges only for the outbound leg — you do not pay return fare. Sedan, SUV and Tempo Traveller options are available with advance booking.' },
      { question: 'Can the cab wait during a meeting in Gummidipoondi?', answer: 'Yes. Waiting time and half-day or full-day local packages can be added when you book; the quote is confirmed for your specific trip before the cab is dispatched.' },
    ],
  },
  'chennai-sricity': {
    tollCharges: '₹150-200',
    bestTimeToTravel: 'Year-round. Most corporate transfers happen Monday-Friday; weekends are quieter and faster.',
    routeDescription: 'Travel from Chennai to Sri City — 90 km north on NH16, just across the Tamil Nadu-Andhra Pradesh border in Tirupati district. Approximately 1.75–2.25 hours. Sri City is a 7,500-acre integrated business city housing 200+ multinational companies including Kimberly-Clark, Daikin, LG Electronics, Isuzu, Kellogg\'s, PepsiCo, Panasonic, Havells, Thermax, Cadbury and Colgate-Palmolive. Our service handles executive airport transfers, factory visits, expat housing pickups, and corporate event transport with English-speaking drivers and premium Innova Crysta fleet.',
    highlights: ['Sri City SEZ factory transfers', 'Expat & executive premium transport', 'Chennai airport ↔ Sri City direct transfers', 'Combined Sricity-Sullurupeta-Sriharikota trips', 'English-speaking drivers for foreign visitors', 'GST invoices available on request'],
    popularStops: ['Madhavaram', 'Tada (TN-AP border)', 'Sri City Gate-1', 'Sri City SEZ', 'Sullurupeta (25 km)', 'Pulicat Lake'],
    faqs: baseFaqs('Sri City', '90 km', '1.75-2.25 hours', '3,000', '4,500', '₹150-200', [
      { question: 'Do you handle Chennai Airport to Sri City direct transfers?', answer: 'Yes. Direct Chennai Airport (MAA) to Sri City corporate transfers with flight-tracking, Innova Crysta and English-speaking drivers. Fixed price ₹3,000 (sedan) / ₹4,500 (SUV) / ₹5,500 (Innova Crysta), all-inclusive. 90 km, 2-hour journey via NH16. Perfect for visiting executives.' },
      { question: 'Can you provide AP state-permit vehicles?', answer: 'All our outstation vehicles carry valid Andhra Pradesh inter-state permits — no extra paperwork at Tada border. Permit charges are included in our quoted fare; no surprise tolls.' },
    ]),
    permitCharges: 'Included (AP inter-state permit)',
  },
  'chennai-sullurupeta': {
    tollCharges: 'Included in the all-inclusive fare',
    bestTimeToTravel: 'Plan around ISRO launch dates (announced 2-3 weeks ahead) for SHAR launch viewing. Otherwise year-round.',
    routeDescription: 'Chennai Central to Sullurupeta is 85 km and approximately 3 hours via the City route/NH-16. One-way all-inclusive fares are ₹3,200 for a Sedan, ₹4,500 for an Ertiga/Rumion SUV, ₹5,000 for an Innova and ₹6,000 for an Innova Crysta. Sullurupeta sits just inside Andhra Pradesh. Sullurupeta is the gateway town to Satish Dhawan Space Centre (SHAR) at Sriharikota — India\'s primary satellite launch facility. Also famous for the 14th-century Sri Chengalamma Parameswari Temple (a popular Friday-vow destination), Pulicat Lake bird sanctuary (flamingos Nov–Feb), and as the closest hub to ISRO launch viewing galleries. Heavy demand on launch days.',
    highlights: ['ISRO Sriharikota launch-viewing transfers', 'Sri Chengalamma Temple Friday darshan', 'Pulicat Lake flamingo bird-watching', 'Combined Sricity + Sullurupeta packages', 'AP state-permit vehicles included', 'Launch-day waiting + return packages'],
    popularStops: ['Tada border', 'Sri City', 'Sullurupeta town', 'Sri Chengalamma Temple', 'Pulicat Lake', 'SHAR Launch Viewing Gallery (registration required)'],
    faqs: sullurupetaForwardFaqs([
      { question: 'Can you arrange ISRO SHAR launch viewing trips?', answer: 'Yes — but launch gallery entry requires advance ISRO registration (free, via isro.gov.in). We handle the transport: Chennai pickup at 4 AM, reach Sullurupeta by 6 AM, drop at gallery, wait through launch, return by evening. Launch-day waiting packages are quoted at booking.' },
      { question: 'Is Sri Chengalamma Temple worth a Friday trip?', answer: 'Yes — it is among Andhra\'s most powerful Amman temples, especially for Friday vow-fulfilment. Combined Chennai-Sullurupeta-Chengalamma-Pulicat day trips from ₹4,200 (sedan, 12 hr). Avoid Pournami days due to heavy crowds.' },
    ]),
    permitCharges: 'Included (AP inter-state permit)',
  },
  'chennai-nellore': {
    tollCharges: '₹280-380',
    bestTimeToTravel: 'October to March for comfortable coastal travel. Avoid May–June heat. Penchalakona temple is best Nov–Feb.',
    routeDescription: 'Travel from Chennai to Nellore — 180 km north on NH16, approximately 3–3.5 hours. Nellore is a major coastal Andhra district headquarters known for paddy cultivation, aquaculture, the Pulicat Lake (south end), Mypadu Beach, Sri Ranganatha Swamy Temple at Nellore, and the famous Penchalakona Narasimha Swamy Temple (90 km west). Heavily booked for business travel, family functions, and as a transit hub for onward journeys to Tirupati, Vijayawada and Kadapa.',
    highlights: ['Coastal Andhra business transfers', 'Penchalakona Narasimha Swamy darshan', 'Mypadu Beach & Pulicat Lake day trips', 'Onward connections to Tirupati & Vijayawada', 'Family function & wedding transport', 'AP-permit Innova Crysta for long comfort'],
    popularStops: ['Sricity', 'Sullurupeta', 'Naidupeta', 'Gudur Junction', 'Nellore city', 'Mypadu Beach (20 km)'],
    faqs: baseFaqs('Nellore', '180 km', '3-3.5 hours', '3,800', '5,500', '₹280-380', [
      { question: 'Can we combine Nellore with Tirupati darshan?', answer: 'Yes — Tirupati is 130 km west of Nellore. Popular 2-day Chennai-Nellore-Tirupati-Chennai circuit covers business meetings + Balaji darshan. From ₹9,500 (sedan, 2 days incl. driver bata). Innova Crysta ₹13,500 for family groups.' },
      { question: 'Is Penchalakona temple a good day trip from Nellore?', answer: 'Yes. Penchalakona Lakshmi Narasimha Swamy is 90 km west of Nellore in the Eastern Ghats. Combined Chennai-Nellore-Penchalakona day trip needs 14 hours (leave 5 AM, return 9 PM). From ₹6,500 (sedan).' },
    ]),
    permitCharges: 'Included (AP inter-state permit)',
  },
  // June-2026 Phase 2 — Tada forward route (paired with /tada-to-chennai-taxi reverse)
  'chennai-tada': {
    tollCharges: 'Included',
    bestTimeToTravel: 'November to February is ideal for Tada Falls trekking. Pre-dawn departures (04:30–06:30) avoid Chennai exit traffic; expect 90-minute drives off-peak.',
    routeDescription: 'Book a Chennai to Tada taxi for an 85 km, 2-hour drive via NH-16. Tada is a fast-growing mandal headquarters in Tirupati district just across the TN-AP border, best known for the Tada Falls (Ubbalamadugu Falls) — a popular weekend trekking destination — and as the immediate neighbour of the Sri City SEZ. Our cabs offer door-to-door pickup from anywhere in Chennai including the airport (MAA), OMR, Anna Nagar, T-Nagar, Tambaram and Velachery, with drop at Tada town, the toll plaza, the trekking base or the Sri City entrance. Flat one-way fare: Sedan ₹3,000, SUV ₹5,200, Tempo Traveller ₹11,500 — inclusive of toll, AP-TN inter-state permit, driver bata and GST.',
    highlights: ['Tada Falls trekking day trips', 'Sri City SEZ corporate transfers', 'Chennai airport (MAA) to Tada direct', 'AP inter-state permit included', 'Weekend group packages with Tempo Traveller', 'Same flat fare from any Chennai pickup'],
    popularStops: ['Madhavaram', 'Ponneri', 'Gummidipoondi', 'Sri City SEZ', 'Tada toll plaza', 'Ubbalamadugu Falls (Tada Falls)'],
    faqs: [
      { question: 'What is the cab fare from Chennai to Tada?', answer: 'Chennai to Tada is a flat one-way fare: Sedan ₹3,000, SUV ₹5,200, Tempo Traveller ₹11,500 — inclusive of toll, AP-TN inter-state permit, driver bata and GST. No extra charges at the border.' },
      { question: 'How far is Tada from Chennai?', answer: 'Chennai to Tada is 85 km via NH-16, about 2 hours depending on traffic.' },
      { question: 'Can the cab wait while we trek to Tada Falls?', answer: 'Yes. Our day-trip package includes 6 hours of waiting at the trekking base. The full Ubbalamadugu Falls trek takes 3-4 hours; driver waits at parking and rejoins you at the agreed time. Day-trip from ₹4,800 (sedan).' },
      { question: 'Is AP inter-state permit included for Tada?', answer: 'Yes — Tada is in Andhra Pradesh, just across the TN border. AP inter-state permit is pre-arranged and included in the quoted fare. No additional border charges; e-permit clears in under 5 minutes.' },
      { question: 'Can we combine Tada with Sri City pickup?', answer: 'Yes. A multi-stop trip covering Tada Falls + Sri City SEZ + Chennai is included at no extra charge as long as all stops are along NH-16. Popular for visitor groups combining sightseeing with business calls.' },
    ],
    permitCharges: 'Included (AP inter-state permit)',
  },
};

/**
 * Route-registry authority: the generic "What is the cab fare from Chennai to
 * X?" answer must quote the same sedan / SUV "from" fare the route page renders
 * from allRoutes.ts. Pinned / custom FAQ answers (no "cab fare starts at"
 * template) are left untouched.
 */
for (const [id, content] of Object.entries(routeContentMap)) {
  const r = allRoutes.find((x) => x.id === id);
  if (!r) continue;
  const inr = (n: number) => n.toLocaleString("en-IN");
  content.faqs = content.faqs.map((f) =>
    f.question === `What is the cab fare from Chennai to ${r.to}?` &&
    f.answer.startsWith(`Chennai to ${r.to} cab fare starts at ₹`)
      ? { ...f, answer: f.answer.replace(/starts at ₹[\d,]+ for Sedan/, `starts at ₹${inr(r.sedanFare.min)} for Sedan`).replace(/, ₹[\d,]+ for SUV/, `, ₹${inr(r.suvFare.min)} for SUV`) }
      : f,
  );
}

// Owner-confirmed 2026-12-22: the Madurai one-way fare includes driver allowance;
// highway tolls are extra. Same figures the booking quote uses.
{
  const madurai = routeContentMap['chennai-madurai'];
  if (madurai) madurai.faqs = madurai.faqs.map((f) =>
    f.question === 'What is the cab fare from Chennai to Madurai?' ? { ...f, answer: MADURAI_FARE_ANSWER } : f);
}

// Owner-confirmed 2026-12-27: Chennai → Vellore Sedan one-way is all-inclusive.
{
  const vellore = routeContentMap['chennai-vellore'];
  if (vellore) vellore.faqs = vellore.faqs.map((f) =>
    f.question === 'What is the cab fare from Chennai to Vellore?' ? { ...f, answer: VELLORE_FARE_ANSWER } : f);
}
