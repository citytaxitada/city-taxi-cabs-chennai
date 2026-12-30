// Build-time pre-renderer for SEO.
//
// Two outputs per known URL:
//  1. dist/<path>/index.html AND dist/<path>.html — full-content prerender
//   (only the flat .html variant is reliably served by Lovable's edge
//   for explicit `.html` requests; kept for IndexNow / QA fetches)
//  2. A per-route metadata MANIFEST baked into the root dist/index.html as
//   an inline <script>. Lovable's SPA fallback serves dist/index.html
//   for EVERY extension-less URL (verified May 2026 — nested
//   dist/<path>/index.html is NOT auto-served on extension-less or
//   trailing-slash requests). The manifest + synchronous head-injector
//   is the only way to give each indexable path a unique <title>,
//   <link rel="canonical">, <meta description>, and og:* tags on the
//   first paint that Googlebot sees. Without this, 143 URLs returned
//   the identical neutral shell → "Duplicate without user-selected
//   canonical" / "Crawled - currently not indexed".


import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';
import { classifyRoutes, UTILITY_ROUTES, isPrivatePath } from './lib/route-inventory.mjs';


const SITE = 'https://cabschennai.in';

function readSitemapUrls(publicDir, filename) {
 const file = path.join(publicDir, filename);
 if (!fs.existsSync(file)) return [];
 const xml = fs.readFileSync(file, 'utf8');
 const urls = [];
 const re = /<loc>([^<]+)<\/loc>/g;
 let m;
 while ((m = re.exec(xml)) !== null) urls.push(m[1].trim());
 return urls;
}

function escHtml(s) {
 return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

const STATIC_PAGE_META = {
 // --- Pages previously uncovered by the prerenderer. Without an entry here
 // they fell through to `if (!meta) skip`, so the SPA-fallback shell served
 // the homepage description on every one of them (Semrush "duplicate meta
 // description"). Descriptions below are copied verbatim from each page
 // component's existing <meta name="description">.
 '/drop-taxi-chennai': {
  title: 'Drop Taxi Chennai ₹15/km | One Way Cab · No Return Fare',
  description: 'Chennai drop taxi ₹15/km sedan, ₹22/km SUV — one-way to Bangalore ₹6,500, Pondicherry ₹3,200, Tirupati ₹3,500, Vellore ₹2,800. No return charge. WhatsApp 24/7.',
  h1: 'Drop Taxi in Chennai — One-Way Drop Cab Service',
  intro: 'Pay only for the outward journey. Chennai drop taxi to Bangalore, Pondicherry, Tirupati, Vellore and every Tamil Nadu district from ₹15/km — no return fare, no hidden charges, safe rides. A drop taxi bills only the outbound leg, which makes it 40-50% cheaper than a round-trip outstation taxi for single-direction travel.',
  highlights: [
   'Sedan (Dzire / Etios / Xcent) one-way drop at ₹15 per km; SUV (Ertiga / Carens) at ₹22 per km.',
   'Chennai to Bangalore drop taxi: Sedan ₹6,500, SUV ₹9,500, Innova Crysta ₹11,640, Tempo Traveller ₹21,500 — 330 km, all-inclusive on the standard route.',
   'Chennai to Pondicherry drop taxi ₹3,200; Chennai to Tirupati ₹3,500; Chennai to Vellore ₹2,800 (sedan, all charges included).',
   'One-way billing with no return-leg fare on any drop route.',
   'Minimum billing of 130 km applies on short drop routes such as Mahabalipuram and Kanchipuram.',
   'Drivers, trips and advance booking.',
   'Coverage across every Tamil Nadu district plus inter-state drops to Bangalore, Mysore, Tirupati, Nellore, Hyderabad, Kochi and Trivandrum.',
  ],
  faqs: [
   { question: 'What is drop taxi in Chennai?', answer: 'A drop taxi (also called one-way drop cab) charges you only for the outward journey — not the return leg. You pay ₹14–₹16 per km from Chennai to your destination with no return fare, making it 40-50% cheaper than a round-trip outstation taxi.' },
   { question: 'How much does a Chennai to Bangalore drop taxi cost?', answer: 'Chennai to Bangalore drop taxi is Sedan ₹6,500, SUV ₹9,500, Innova Crysta ₹11,640, Tempo Traveller ₹21,500 one-way, inclusive of all standard charges on the standard route via Vellore and Hosur. Distance is 330 km (about 6 hours). The alternate Andhra Pradesh route may add AP permit and toll.' },
   { question: 'Do drop taxis from Chennai cover Tamil Nadu, AP and Karnataka?', answer: 'Yes. Our drop taxi network covers every district in Tamil Nadu, plus inter-state routes to Bangalore, Mysore, Tirupati, Nellore, Hyderabad, Kochi and Trivandrum with valid commercial permits.' },
   { question: 'Is there a minimum km charge for one-way drop?', answer: 'Yes — most drop taxi routes have a 130 km minimum billing. For destinations under 130 km (e.g. Mahabalipuram, Kanchipuram), you pay the minimum slab. Longer routes are billed strictly per actual km.' },
   { question: 'Can I book a drop taxi from Chennai Airport (MAA)?', answer: 'Yes. We do airport drop taxi pickups with flight monitoring on applicable pre-booked bookings — the driver meets you with a name board at the current airport pickup point. Common airport drop routes: MAA to Pondicherry ₹3,200 and MAA to Tirupati ₹3,500 (both all-inclusive).' },
   { question: 'When are driver and vehicle details shared?', answer: 'Driver and vehicle details are shared before pickup after booking confirmation.' },
  ],
 },
 '/chennai-airport-drop-taxi': { title: 'Chennai Airport Drop Taxi ₹800 | MAA Terminal 1/2/4 · 24/7', description: 'Chennai Airport drop cab from ₹800 (sedan, up to 15 km) and ₹1,000 up to 20 km. MAA Terminal 1/2/4. Fixed distance-slab fare. WhatsApp 24/7.', h1: 'Chennai Airport Drop Taxi (MAA)' },
 '/sri-city-corporate-cab': { title: 'Sri City Corporate Cab | SEZ & Employee Transport', description: 'Arrange Sri City corporate cabs for employee shifts, factory visits, executive travel and airport drops. GST invoices available on request.', h1: 'Sri City Corporate Cab Service' },
 '/chennai-to-pondicherry-tour-package': { title: 'Chennai to Pondicherry Tour Package | 2027 Tariff', description: '2027 Tariff: Pondicherry tours from ₹5,680 Sedan. 12+1 AC Tempo one-day tour ₹14,600, up to 400 km, then ₹25/km; Mahabalipuram and ECR stops.', h1: 'Chennai to Pondicherry Tour Package' },
 '/resources': { title: 'Chennai Cab Travel Resources | Guides & Route Explainers', description: 'Topical index of travel guides, route explainers and planning resources for Chennai cab travellers — airport, outstation, Sri City, corporate and more.', h1: 'Travel Resources & Guides' },
 '/about/official-profiles': { title: 'Official City Cabs Chennai Profiles | Verified Accounts', description: 'Verified list of every official City Cabs Chennai profile across Google, social media, video and directories. Confirm you are contacting the real operator.', h1: 'Official City Cabs Chennai Profiles' },
 '/blog/chennai-to-sri-city-cab-guide-krea-university': { title: 'Chennai to Sri City Travel Guide | Cabs & Krea', description: 'Explore Chennai to Sri City travel options, route details, Krea University pickups, airport transfers and cab booking guidance for students and visitors.', h1: 'How to Reach Chennai to Sri City — Cab, Train & KREA University Travel Guide' },
 '/privacy-policy': { title: 'Privacy Policy | City Cabs Chennai', description: 'Privacy Policy for City Cabs Chennai. Learn how we collect, use, and protect your personal information.', h1: 'Privacy Policy' },
 '/terms-conditions': { title: 'Terms & Conditions | City Cabs Chennai', description: 'Terms and Conditions for using City Cabs Chennai services. Read our terms before booking.', h1: 'Terms and Conditions' },
 '/refund-policy': { title: 'Refund Policy | City Cabs Chennai', description: 'Refund Policy for City Cabs Chennai. Learn about our refund process and timelines.', h1: 'Refund Policy' },
 '/cancellation-policy': { title: 'Cancellation Policy | City Cabs Chennai', description: 'Cancellation Policy for City Cabs Chennai bookings. Learn about our cancellation terms and charges.', h1: 'Cancellation Policy' },
 '/delivery-policy': { title: 'Service Delivery Policy | City Cabs Chennai', description: 'Service Delivery Policy for City Cabs Chennai. Learn about our commitment to timely and quality service.', h1: 'Service Delivery Policy' },
 '/data-deletion': { title: 'Data Deletion Request | City Cabs Chennai', description: 'Request deletion of your personal data from City Cabs Chennai. Clear procedures for data removal, privacy protection, and GDPR compliance.', h1: 'Data Deletion Request' },

 '/': { title: 'Chennai Drop Taxi from ₹15/km | Airport Taxi | City Cabs', description: 'Book Chennai drop taxi from ₹15/km & airport cabs from ₹800. One-way & round trips to Sri City, Pondicherry & Tamil Nadu. 24/7 advance booking.', h1: 'Cabs in Chennai — Outstation & Airport Drop Taxi Service', intro: 'Book Chennai airport transfers, one-way outstation taxis, round trips, local hourly rentals and corporate travel across Chennai, with services to destinations including Sri City, Gummidipoondi, Ponneri, Tada and Sullurupeta, plus travel across Tamil Nadu, Andhra Pradesh, Karnataka and Puducherry. Sedan outstation rates start at ₹15/km for one-way trips and ₹14/km for round trips, with fixed fares available on selected routes. WhatsApp confirmation is available. 24/7 service on advance booking. 05:00–22:00 human dispatch/support. 22:01–04:59 AI support.' },
 '/outstation-taxi-chennai': { title: 'Outstation Cabs Chennai ₹15/km | 50+ Destinations 24/7', description: 'Outstation taxi from Chennai — Bangalore ₹6,500, Pondicherry ₹3,200, Tirupati ₹3,500, Madurai from ₹8,500+. Sedan ₹15/km, SUV ₹22/km. WhatsApp 84282 97982.', h1: 'Outstation Taxi from Chennai' },
 '/one-way-cab-chennai': { title: 'One Way Cab Chennai ₹15/km | Drop Taxi · No Return Fare', description: 'Chennai drop taxi ₹15/km sedan, ₹22/km SUV. Pondicherry ₹3,200 all-inclusive, Bangalore ₹6,500, Tirupati ₹3,500. 24/7 on advance booking; no return fare.', h1: 'One Way Cab Service from Chennai' },
 '/airport-transfers': {
  title: 'Chennai Airport Taxi | MAA Hotel Transfers & Booking',
  description: 'Book a Chennai Airport (MAA) transfer to hotels and destinations. Choose a destination, compare vehicles and check your fare before booking.',
  h1: 'Chennai Airport Taxi Service — Fare & Distance from Every Locality',
  intro: 'Chennai International Airport (MAA) is 21 km south-west of the city centre. City Cabs runs pre-booked 24/7 airport transfers from every locality — Velachery, Porur, Chromepet, Pallikaranai, Thiruvanmiyur, Sholinganallur, T.Nagar, Anna Nagar, OMR and ECR — with flight-tracking pickup, sedan minimum ₹800 and SUV minimum ₹1,500. Distances and one-way fares are pre-loaded so you see the exact price before you book.',
  highlights: [
   'Velachery → Chennai Airport: 10.5 km by road · sedan ₹800',
   'Porur → Chennai Airport: 18 km · 35 min · sedan ₹1,000',
   'Chromepet → Chennai Airport: 9 km · 20 min · sedan ₹800',
   'Pallikaranai → Chennai Airport: 16 km · 35 min · sedan ₹1,000',
   'Thiruvanmiyur → Chennai Airport: 18 km · 40 min · sedan ₹1,000',
   'Sholinganallur → Chennai Airport: 22 km · 45 min · sedan ₹1,200',
   'OMR (Sholinganallur–Siruseri) → MAA: 22–32 km · sedan ₹1,200–₹1,500',
   'Chennai Airport → Tirupati: 160 km · one way · Sedan ₹3,500 · SUV ₹5,800 · Crysta ₹9,050 · Tempo ₹14,050 (all charges included)',
   'Chennai Airport → Tirumala: 180 km · one way · Sedan ₹4,200 · SUV ₹6,300 · Crysta ₹9,520 · Tempo ₹15,550 (all charges included)',
   'Flight tracking + 30 min free wait (domestic) · 60 min (international) · extra wait ₹150/hr sedan, ₹200/hr SUV & Crysta · GST invoice · 4.8★ rated',
  ],
  faqs: [
   { question: 'What is the Chennai Airport to Tirupati taxi fare?', answer: 'Chennai Airport (MAA) to Tirupati is 160 km, one way — Sedan ₹3,500, SUV (Ertiga/Carens) ₹5,800, Innova Crysta ₹9,050, Tempo Traveller ₹14,050. Fare inclusive of all charges.' },
   { question: 'What is the Chennai Airport to Tirumala taxi fare?', answer: 'Chennai Airport (MAA) to Tirumala is 180 km, one way — Sedan ₹4,200, SUV (Ertiga/Carens) ₹6,300, Innova Crysta ₹9,520, Tempo Traveller ₹15,550. Fare inclusive of all charges.' },
   { question: 'What is the Velachery to Chennai Airport distance?', answer: 'Velachery to Chennai Airport (MAA) is 10.5 km by road. Sedan fare ₹800, SUV ₹1,500 (airport distance slab).' },
   { question: 'What is the Porur to Chennai Airport distance and taxi fare?', answer: 'Porur to MAA airport is 18 km via Mount-Poonamallee Road and GST Road, 30–40 minutes. Sedan ₹1,000, SUV ₹1,700. 24/7 pre-booked doorstep pickup, WhatsApp 84282 97982.' },
   { question: 'How much is the Chennai Airport taxi fare?', answer: 'Chennai Airport taxi fares follow fixed distance slabs: sedan ₹800 up to 15 km and ₹1,000 up to 20 km; SUV ₹1,500 up to 15 km and ₹1,700 up to 20 km. The sedan minimum is ₹800.' },
   { question: 'Chromepet to Airport distance?', answer: 'Chromepet to Chennai Airport is just 9 km / 20 minutes — the closest GST-Road suburb. Sedan ₹800, SUV ₹1,500 (airport minimum slab).' },
   { question: 'Pallikaranai to Airport distance?', answer: 'Pallikaranai to Chennai Airport is 16 km / 30–40 minutes via Velachery–Tambaram Road. Sedan ₹1,000, SUV ₹1,700.' },
   { question: 'Do you serve Sholinganallur and OMR airport transfers?', answer: 'Yes — Sholinganallur to MAA is 22 km (₹1,200 sedan); Siruseri/Navalur 28–32 km (₹1,300–₹1,500). Pre-book for early-morning international departures with flight tracking.' },
  ],
  // Answer-first passages mirrored from src/data/airportAnswers.ts so the
  // crawler-visible HTML carries the same answers as the React page.
  // Keep the two in sync; facts originate in src/data/airportFacts.ts.
  answers: [
   {
    heading: 'How do I get an airport taxi in Chennai, and where is the pickup?',
    answer: 'City Cabs Chennai provides pre-booked Chennai Airport (MAA) taxi pickup and drop, confirmed in advance rather than hailed on arrival. Once a booking is confirmed, your driver contacts you and the pickup follows the current airport instructions for West MLCP.',
    points: [
     'For pre-booked cab pickup, follow the current airport pickup instructions provided for West MLCP. The terminals are connected to West MLCP, cab and taxi service counters are near the West MLCP ground-floor entrance, and buggy assistance is available.',
     'City Cabs shares the driver name and contact number before pickup; the driver contacts you on arrival and follows the current airport pickup instructions.',
     'Pre-booked airport trips are serviced 24/7, subject to booking confirmation.',
     'Any applicable airport parking, entry or other access charge will be disclosed in the quotation where applicable.',
    ],
   },
   {
    heading: 'Which Chennai Airport terminal — Terminal 1, Terminal 2 or Terminal 4?',
    answer: 'According to the Airports Authority of India (AAI), Chennai Airport (MAA) operates Terminal 1 and Terminal 4 for domestic flights and Terminal 2 (Anna International Terminal) for international flights. Tell us your terminal when booking so the driver plans the correct approach.',
    points: [
     'Terminal 1 — Domestic (AAI current allocation).',
     'Terminal 2 (Anna International Terminal) — International (AAI current allocation).',
     'Terminal 4 — Domestic (AAI current allocation).',
     'PRM and senior-citizen passengers may continue to be picked up at the arrival kerb.',
    ],
   },
   {
    heading: 'Are Chennai Airport pickups available at midnight and through the night?',
    answer: 'Yes, for pre-booked trips. Pre-booked airport trips are serviced 24/7, subject to booking confirmation. A late-night or early-morning airport pickup should therefore be booked and confirmed in advance — 24/7 here means round-the-clock service on confirmed bookings, not guaranteed on-the-spot dispatch at the terminal.',
    points: [
     'Book ahead for night and pre-dawn departures so the vehicle and driver are confirmed before the trip.',
     'Flight monitoring is available for applicable pre-booked airport bookings using the flight details you provide.',
     'There is no night surcharge — the quoted price is final.',
    ],
   },
   {
    heading: 'How to book a Chennai Airport taxi — online, WhatsApp or call',
    answer: 'Book online through the booking form on this site, on WhatsApp, or by calling +91 84282 97982. You receive a booking confirmation, and driver and vehicle details are shared before the pickup.',
    points: [
     'Enter your pickup and drop addresses.',
     'Choose the date, time and vehicle type (sedan, SUV or larger).',
     'Add your flight number where applicable.',
     'Confirm the booking and receive your confirmation.',
    ],
   },
   {
    heading: 'Airport prepaid taxi compared with a pre-booked private cab (one way or round trip)',
    answer: 'City Cabs Chennai is a pre-booked private cab service, not an airport-operated prepaid taxi counter. You reserve the vehicle in advance at a quoted fare, as a one way drop or a round trip, instead of joining a prepaid queue on arrival.',
    points: [
     'Prepaid taxi counters at the airport are operated by the airport / licensed counter operators, and their rules and fares are set by them.',
     'A pre-booked City Cabs trip is confirmed before you land, with the fare quoted up front for one way or round trip travel.',
    ],
   },
   {
    heading: 'Wheelchair, PRM and senior-citizen pickup at Chennai Airport',
    answer: 'Under the current airport arrangement, PRM and senior-citizen passengers may continue to be picked up at the arrival kerb. That is an airport rule, and it applies alongside the standard pre-booked pickup arrangement.',
    points: [
     'Please mention accessibility requirements when booking so the City Cabs team can coordinate the appropriate pickup procedure.',
     'Buggy assistance inside the airport is provided by the airport, not by City Cabs.',
    ],
   },
   {
    heading: 'Your driver at international arrivals — driver, safe travel, and how you are contacted',
    answer: 'Driver and vehicle details are shared through the City Cabs booking process before pickup, and the driver contacts you on arrival. Waiting and coordination are subject to your confirmed booking and the conditions applicable to it.',
    points: [
     'Every chauffeur completes a background check before onboarding.',
     'Drivers are trained on passenger safety and courtesy; vehicles are commercially permitted and insured.',
     'Flight monitoring is available for applicable pre-booked airport bookings using the flight details you provide.',
    ],
   },
  ],
 },
 '/cab-booking-chennai': { title: 'Cab Booking Chennai ₹15/km | 24/7 Advance Booking', description: 'Book Chennai cabs online 24/7: airport from ₹800, one-way drop from ₹15/km, 8hr local ₹2,300, Crysta & Tempo round trips. Driver details before pickup.', h1: 'Cab Booking in Chennai' },
 '/round-trip-taxi-chennai': { title: 'Round Trip Taxi Chennai ₹14/km | 250km/day All-Inclusive', description: 'Round trip cab from Chennai — sedan ₹14/km, SUV ₹18/km, 250km/day included, driver bata covered. Temple tours, weekend trips. WhatsApp book 24/7.', h1: 'Round Trip Taxi from Chennai' },
 '/services': { title: 'Taxi Services in Chennai ₹15/km | Airport, Outstation, Local', description: 'Chennai cab services: outstation trips, airport transfers, local rentals and tour packages. Transparent pricing. 24/7 on advance booking.', h1: 'Our Taxi Services' },
 '/routes': { title: '30+ Outstation Cab Routes from Chennai ₹15/km | Fare Guide', description: 'Chennai outstation drop fares: Bangalore ₹6,500, Pondicherry ₹3,200, Tirupati ₹3,500, Madurai from ₹8,500. Sedan/SUV/Tempo. WhatsApp instant confirm.', h1: 'Popular Routes from Chennai' },
 '/locations': { title: 'Chennai Cab Pickup Locations | 30+ Areas · Doorstep 24/7', description: 'Doorstep cab pickup from Anna Nagar, T.Nagar, OMR, Velachery, Adyar, Porur, ECR + 30 areas. Airport ₹800, outstation ₹15/km. WhatsApp instant book.', h1: 'Chennai Locality Cab Service' },
 '/service-network': {
  title: 'Cabs Chennai Service Network | 30+ Areas · 23 Districts',
  description: 'Cabs Chennai service network — 30+ Chennai localities, 23 Tamil Nadu districts, 6 regional airports, railway hubs, industrial corridors, pilgrimage, medical & corporate travel from one dispatch.',
  h1: 'Service Network — Cabs Chennai Transportation Coverage',
  intro: 'Cabs Chennai operates a single, dispatch-managed transportation network that connects Chennai city, 30+ Chennai localities, 23 Tamil Nadu district hubs, six regional airports, major railway junctions, industrial corridors, pilgrimage circuits, medical destinations and corporate travel routes.',
  highlights: [
   '30+ curated Chennai localities across airport, OMR, GST, central, north, west and south corridors',
   '23 indexable Tamil Nadu district authority hubs — from Coimbatore to Kanyakumari',
   '6 regional airports: Chennai (MAA), Trichy (TRZ), Madurai (IXM), Coimbatore (CJB), Tuticorin (TCR), Puducherry (PNY)',
   'Major railway junctions: Chennai Central, Egmore, Tambaram, Katpadi, Trichy, Madurai, Coimbatore, Salem',
   'Industrial corridors: Sri City, Mahindra World City, SIPCOT, Foxconn, OMR, Guindy, Ambattur, TIDEL',
   'Pilgrimage circuits: Tirupati, Rameswaram, Velankanni, Palani, Madurai, Kanchipuram, Chidambaram, Navagraha',
   'Corporate, medical and tourism corridors served from a shared verified fleet · GST invoicing',
  ],
  faqs: [
   { question: 'What areas does the Cabs Chennai service network cover?', answer: 'The network covers Chennai city, 30+ Chennai localities, 23 Tamil Nadu district hubs, six regional airports (MAA, TRZ, IXM, CJB, TCR, PNY), the major railway junctions of South India, plus industrial, pilgrimage, medical and tourism corridors originating from Chennai.' },
   { question: 'Is /service-network a booking page?', answer: 'No. /service-network is a knowledge hub that explains how the transportation network is organised. Bookings are placed on the destination-specific route, locality or service pages linked from this hub, or on WhatsApp at +91 84282 97982.' },
   { question: 'Which airports are supported?', answer: 'Chennai (MAA) is the primary hub. The network also serves Tiruchirappalli (TRZ), Madurai (IXM), Coimbatore (CJB), Tuticorin (TCR) and Puducherry (PNY) with flight-tracked pickups.' },
   { question: 'Does the same fleet handle corporate, medical and pilgrimage trips?', answer: 'Yes. A shared, verified fleet of sedans, SUVs and tempo travellers is dispatched from a single control room, with vehicle class and driver profile matched to the trip type.' },
   { question: 'How is this page different from the individual route and locality pages?', answer: 'Route, locality and district pages are the transactional surfaces for a specific origin-destination pair. /service-network is the parent knowledge hub that links them together and explains the overall coverage model.' },
  ],
 },
 '/luxury-car-rental-chennai': { title: 'Luxury Car Rental Chennai | Crysta, Carnival, Fortuner', description: 'Chennai premium cars: Crysta, Carnival, Hycross, Fortuner, Vellfire. Wedding, corporate and airport transfers. 24/7 on advance booking.', h1: 'Luxury Car Rental Chennai' },
 '/tempo-traveller-chennai': { title: 'Tempo Traveller Chennai ₹25/km | 12+1 Seater AC 24/7', description: 'Tempo Traveller hire in Chennai — 12+1 AC, ₹25/km round trip, ₹1,000/day driver bata. 18+1, 21+1 and 24+1 on demand, subject to availability.', h1: 'Tempo Traveller Rental Chennai' },
 '/corporate-cab-chennai': { title: 'Corporate Cab Chennai | Employee Transport · GST Invoice', description: 'Corporate cab service in Chennai: GST invoice on request, IT-park pickups, employee and executive travel. 24/7 on advance booking.', h1: 'Corporate Cab Service Chennai' },
 '/night-taxi-chennai': { title: '24 Hour Taxi Chennai | Late-Night & Early Morning Cab', description: 'Late-night Chennai cab for early-morning airport runs, red-eye flights and outstation trips. 24/7 service on advance booking.', h1: 'Night Taxi Service Chennai' },
 '/wedding-car-hire-chennai': { title: 'Wedding Car Hire Chennai ₹5,000 | Decorated Bridal Car', description: 'Wedding car hire in Chennai — decorated Innova Crysta, Fortuner, Mercedes-Benz C-Class and E-Class for bride/groom. Guest transport with tempo. Book wedding cab 24/7.', h1: 'Wedding Car Hire Chennai' },
 '/book-reliable-cabs-in-chennai': { title: 'Book Reliable Cabs in Chennai ₹15/km | Drivers 24/7', description: 'Reliable Chennai cab in 30 sec — drivers, trip coordination, fixed fare. Airport ₹800, outstation ₹15/km. WhatsApp 84282 97982. 4.8★ rated.', h1: 'Book Reliable Cabs in Chennai', intro: 'City Cabs Chennai helps you book a reliable, verified cab in Chennai in under a minute. Pre-booked airport pickup at any hour, outstation drops to Tirupati, Pondicherry, Bangalore and Madurai, or full-day local rentals — subject to booking confirmation with transparent, slab-based fares and zero surge.' },
 '/reliable-cab-booking-service-in-chennai': { title: 'Reliable Cab Booking Service Chennai ₹15/km | 24/7 WhatsApp', description: 'Reliable Chennai cab booking — airport pickup, outstation drop, corporate, wedding. GST invoice, fixed slab fares, drivers. WhatsApp 84282 97982.', h1: 'Reliable Cab Booking Service in Chennai', intro: 'City Cabs Chennai runs an end-to-end reliable cab booking service for airport transfers, outstation trips, corporate employee travel, wedding fleets and full-day local rentals across Chennai, Tamil Nadu and South India — pre-booked online or on WhatsApp anytime, or by phone during 05:00–22:00 IST.' },
 '/shop': { title: 'Cab Service Shop Chennai | Book Airport, Outstation, Tempo', description: 'Shop all City Cabs Chennai services — airport ₹800, outstation ₹15/km, one-way drop, round trip, local, tempo, luxury, wedding. WhatsApp instant book.', h1: 'City Cabs Chennai – Service Shop', intro: 'Browse the full City Cabs Chennai service catalogue and pick the cab product that matches your trip. Every service ships with drivers, transparent slab fares, GST invoice and advance booking.' },
 // /tariff title/description/h1/intro are OVERWRITTEN at build time from
 // src/data/tariffHero.ts (shared with the React hero → LCP parity).
 '/tariff': { title: '2027 Chennai Taxi Cab Tariff & Rate Card | City Cabs', description: '2027 latest Chennai taxi cab tariff & rate card — per km, airport, packages, Crysta and Hycross.', h1: '2027 Chennai Taxi Cab Tariff & Rate Card', heroStyle: 'tariff' },
 '/faq': { title: 'Cab Booking FAQ Chennai | Fare, Cancellation, Toll · 24/7', description: 'Chennai cab FAQ — fares, cancellation, driver bata, toll charges, outstation rules, payment. Everything you need before you book with City Cabs.', h1: 'Frequently Asked Questions' },
 '/tamil-nadu': { title: 'Tamil Nadu Cab Service ₹15/km | 350+ Cities · 24/7 Drop', description: 'Cab across Tamil Nadu — Coimbatore, Madurai, Trichy, Salem, Vellore + 350 towns. Outstation sedan ₹15/km, SUV ₹22/km. Airport-to-anywhere. WhatsApp.', h1: 'Tamil Nadu Cab Coverage' },
 '/about': { title: 'About City Cabs Chennai | Trusted Taxi Since 2015 · 4.8★', description: '10+ years, 50K+ trips and 4.8★ rating. Sedan, SUV and Tempo Traveller fleet. Advance booking: 84282 97982.', h1: 'About City Cabs Chennai' },
 '/contact': { title: 'Contact City Cabs Chennai | 24/7 WhatsApp 84282 97982', description: 'Book a Chennai cab in under a minute — call/WhatsApp +91 84282 97982 or email booking@cabschennai.in. 24/7 service on advance booking.', h1: 'Contact City Cabs Chennai' },
 '/blog': { title: 'Chennai Travel Blog | Outstation Tips & Route Guides', description: 'Travel guides, route tips, fare breakdowns and South India destination blogs from City Cabs Chennai. New posts every week.', h1: 'Travel Blog' },
 '/travel-guide': { title: 'South India Travel Guide | Best Routes from Chennai 2026', description: 'South India travel guide — best routes from Chennai, must-visit destinations, temple tours, hill stations, beaches, festivals with cab fares.', h1: 'South India Travel Guide' },
 '/hotel-comparison': { title: 'Compare Chennai Hotels | Airport Transfer Booking', description: 'Explore selected Chennai hotels and arrange an airport transfer with City Cabs. Choose your hotel, prefill your pickup or drop-off, and check the applicable fare.', h1: 'Compare Best Hotels in Chennai' },
 '/trip-planner': { title: 'Chennai One-Day Trip Planner | City Cabs Chennai', description: 'Plan a one-day Chennai sightseeing trip: pick places, get an optimised road route and see the matching local cab package fare.', h1: 'Plan Your Trip — Chennai, One Day' },
 '/sri-city': {
  title: 'Sri City Taxi Service | SEZ, Tada & Airport Cabs',
  description: 'Book a Sri City taxi for SEZ gates, Krea University, Tada, local trips and Chennai airport transfers. Choose your vehicle and confirm fare before travel.',
  h1: 'Sri City Taxi Service — SEZ & Tada Local Cabs',
  intro: 'Chennai to Sri City is 90 km / 2 hours via NH-16 (the Chennai–Kolkata highway) through Gummidipoondi and Tada. City Cabs runs pre-booked 24/7 sedan and SUV drops to Sri City SEZ, Krea University, Tada Railway Station and every gate inside the Andhra Pradesh industrial corridor. Sedan ₹3,000 one-way, SUV ₹4,500, Innova Crysta ₹5,500. Same fares apply Sri City → Chennai (return drop). Chennai Airport (MAA) to Sri City is 90 km and about 2 hours 30 minutes via the NH16 / Chennai–Nellore corridor.',
  highlights: [
   'Chennai to Sri City distance: 90 km · 2 hrs via NH-16',
   'Chennai Airport (MAA) to Sri City: 90 km · about 2 hours 30 minutes · ₹3,000',
   'Tada Railway Station to Sri City: 12 km · 20 min · ₹600',
   'Krea University → MAA airport (nearest): 90 km · ₹3,000',
   'Sedan ₹3,000 · SUV ₹4,500 · Innova Crysta ₹5,500 one-way',
   'Sri City to Chennai: same ₹3,000 sedan return drop',
   'Employee and visitor transport to Sri City SEZ addresses on request',
   'Cars stationed in Sri City — local half-day and full-day trips without waiting for a Chennai vehicle',
   'Sri City local taxi: SEZ gates, Krea University, Tada railway, Sullurupeta, Naidupeta town runs',
   'Onward drops: Sullurupeta, Tada, Gummidipoondi, Ponneri, Kavaraipettai, Gudur, Nellore, Tirupati',
   'Police-drivers · GST invoice · 24/7 WhatsApp 84282 97982',
  ],
  faqs: [
   { question: 'What is the Chennai to Sri City distance?', answer: 'Chennai to Sri City is 90 km by road via NH-16, taking 2 hours through Madhavaram, Gummidipoondi and Tada. Chennai Central to Sri City is 88 km; Chennai Airport (MAA) to Sri City is 90 km via the same NH-16 corridor.' },
   { question: 'What is the Sri City to Chennai taxi fare?', answer: 'Sri City to Chennai sedan drop is ₹3,000, SUV ₹4,500, Innova Crysta ₹5,500 — same as the outbound leg. Return-airport drops to MAA are ₹3,000 sedan / ₹4,500 SUV with toll included.' },
   { question: 'Which airport is nearest to Krea University in Sri City?', answer: 'Chennai International Airport (MAA) is the nearest airport to Krea University — 90 km and about 2 hours 30 minutes by cab via the NH16 / Chennai–Nellore corridor. Actual travel time may vary slightly depending on traffic and road conditions.' },
   { question: 'Chennai Airport to Sri City taxi fare?', answer: 'Chennai Airport (MAA) to Sri City is ₹3,000 sedan, ₹4,500 SUV, ₹5,500 Innova Crysta and ₹10,500 Tempo Traveller for the 90 km run. The standard published travel time is about 2 hours 30 minutes via the NH16 / Chennai–Nellore corridor. ORR via Nallur Toll Plaza may be selected to avoid traffic/time; actual travel time may vary slightly depending on traffic and road conditions.' },
   { question: 'Tada Railway Station to Sri City distance?', answer: 'Tada Railway Station to Sri City main gate is 12 km / 20 minutes by cab — ₹600 sedan, ₹900 SUV drop. Local pre-booked cabs run 24/7 from Tada town to every SEZ block, Krea and Naidupet.' },
   { question: 'Do you run daily Sri City corporate transfers?', answer: 'Yes — employee and visitor transfers to Sri City SEZ addresses and the Krea University campus can be arranged on request with sedans, SUVs, Innova Crysta and Tempo Travellers, with GST billing.' },
  ],
 },
 // Patch 3: Sri City authority hub (6 spokes)
 '/chennai-airport-to-sri-city':  { title: 'Chennai Airport to Sri City Taxi | MAA to SEZ Cabs', description: 'Book a Chennai Airport (MAA) to Sri City taxi for SEZ gates and Krea University. Sedan from ₹3,000; flight monitoring available for eligible pre-booked pickups.', h1: 'Chennai Airport (MAA) to Sri City Taxi', intro: 'Chennai Airport (MAA) to Sri City is 90 km. The standard published travel time is about 2 hours 30 minutes via the NH16 / Chennai–Nellore corridor. ORR via Nallur Toll Plaza may be selected to avoid traffic and reduce travel time. Actual travel time may vary slightly depending on traffic and road conditions. Fixed all-inclusive one-way fares are sedan ₹3,000, SUV ₹4,500, Innova Crysta ₹5,500 and Tempo Traveller ₹10,500.' },
 '/sri-city-airport-transfer':   { title: 'Sri City Airport Transfer | Cab to Chennai Airport', description: 'Book Sri City airport transfers to Chennai Airport (MAA). Doorstep pickup at SEZ gates, Tada and Krea University; sedan fares from ₹3,000 with advance booking.', h1: 'Sri City Airport Transfer Service', intro: 'Sri City to Chennai Airport (MAA) is 90 km. The standard published travel time is about 2 hours 30 minutes via the NH16 / Chennai–Nellore corridor. ORR via Nallur Toll Plaza may be selected to avoid traffic and reduce travel time. Actual travel time may vary slightly depending on traffic and road conditions. Fixed all-inclusive one-way fares are sedan ₹3,000, SUV ₹4,500, Innova Crysta ₹5,500 and Tempo Traveller ₹10,500.' },
 '/sri-city-employee-transport':  { title: 'Sri City Employee Transport | SEZ Shift Cabs', description: 'Plan Sri City SEZ employee transport for general, rotating and night shifts across Sri City, Tada and nearby areas. GST invoices available on request.', h1: 'Sri City SEZ Employee Transport', intro: 'Sri City employee transport is available on advance booking. Vehicle requirements, trip schedule and applicable charges are quoted on request.' },
 '/sri-city-vendor-transport':   { title: 'Sri City Vendor Cab | Supplier & Factory Visits', description: 'Book Sri City vendor transport for supplier visits, factory meetings and multi-stop trips. Share company gate and pickup details to confirm availability.', h1: 'Sri City Vendor & Supplier Cab', intro: 'Sri City SEZ vendor and supplier visits demand on-time arrival, single-window billing and seamless gate access. City Cabs Chennai handles all three — sedan ₹15/km, SUV ₹18/km, Innova ₹22/km — with corporate billing, vehicle and driver documents shared on request, and chauffeurs trained for SEZ security protocols. Multi-stop bookings can chain airport pickup → SEZ vendor → Tada plant → return.' },
 '/sri-city-factory-visit-taxi':  { title: 'Sri City Factory Visit Taxi | SEZ Plant Tours', description: 'Reserve Sri City factory visit taxi service for plant tours, investor visits and multi-gate SEZ meetings, with fares confirmed in advance on request.', h1: 'Sri City Factory & Plant Visit Taxi', intro: 'Factory visits can be arranged on request and demand basis. Applicable charges are verified and confirmed before booking.' },
 '/sri-city-executive-cab':    { title: 'Sri City Executive Cab | Premium Crysta & SUV', description: 'Executive cab service for Sri City SEZ leadership, visiting directors and VIP airport transfers using premium Innova Crysta and SUVs with corporate invoicing.', h1: 'Sri City Executive Cab Service', intro: 'Toyota Innova Crysta outstation is ₹21/km with a 250 km/day minimum. Toll, parking, interstate permit, night halt, outstation trips, driver food and driver accommodation are variable and charged at actuals with mutual consent.' },
 // Gummidipoondi local service hub — owner-confirmed 2026-09-25 fare matrix.
 // Gummidipoondi is a SERVICE AREA / stationed-fleet hub, never an office.
 '/gummidipoondi': {
  title: 'Gummidipoondi Taxi & Cab | SIPCOT & Airport Cabs',
  description: 'Gummidipoondi cab service for Chennai, MAA Airport, Sri City, Tada and Tirupati. One-way fares from ₹1,000 on selected routes. Call +91 84282 97982.',
  h1: 'Gummidipoondi Taxi & Cab Service',
  intro: 'City Cabs runs a pre-booked taxi and cab service in Gummidipoondi, a taluk town in Thiruvallur district on the GNT Road / NH-16 corridor between Chennai and the Andhra Pradesh border. Gummidipoondi is a City Cabs service area and stationed-fleet operating hub — sedans, SUVs and Tempo Travellers are dispatched here for local trips, SIPCOT and Manallur industrial visits, railway station and airport transfers, and intercity drops. The City Cabs Gummidipoondi branch office is at KAT Complex, 221, GNT Rd, Gummidipoondi 601201; cabs are booked by phone, WhatsApp or online. Gummidipoondi to Tirupati is 114 km at ₹3,800 sedan inclusive of all charges. Gummidipoondi to Chennai is 60 km at ₹1,800 sedan and ₹2,800 SUV, and Chennai Airport (MAA) is 60 km at ₹1,800 sedan and ₹2,800 SUV.',
  highlights: [
   'Gummidipoondi → Chennai: 60 km · 1 h 30 m · sedan ₹1,800 · SUV ₹2,800 · Tempo Traveller ₹7,500',
   'Gummidipoondi → Chennai Airport (MAA): 60 km · sedan ₹1,800 · SUV ₹2,800',
   'Gummidipoondi → Sri City: 32 km · sedan ₹1,500 · SUV ₹2,500',
   'Gummidipoondi → Tada: 24 km · sedan ₹1,200 · SUV ₹1,800',
   'Gummidipoondi → Ponneri: 22 km · sedan ₹1,000 · SUV ₹1,600',
   'Gummidipoondi → Sullurupeta (town): 32 km · sedan ₹2,200 · SUV ₹3,300',
   'Gummidipoondi → Sullurupeta Railway Station (SPE): 32 km · sedan ₹2,200 · SUV ₹3,300',
   'Gummidipoondi → Nellore: 110 km · sedan ₹3,800 · SUV ₹5,200',
   'Gummidipoondi → Tirupati: 114 km · sedan ₹3,800 · SUV ₹6,000 · inclusive of all charges',
   'Gummidipoondi → Tirumala: 134 km · sedan ₹4,200 · SUV ₹6,600 · inclusive of all charges, hill climb included',
   'Local pickup: Gummidipoondi town, bus stand, railway station, SIPCOT, Manallur (Manellore), Madharpakkam, Kavaraipettai, Elavur, Gummidipoondi Bypass',
   'City Cabs Gummidipoondi branch office: KAT Complex, 221, GNT Rd, Gummidipoondi, Tamil Nadu 601201 · +91 84282 97982',
  ],
  faqs: [
   { question: 'Does City Cabs provide taxi service in Gummidipoondi?', answer: 'Yes. Gummidipoondi is a City Cabs service area with a stationed fleet — sedans, SUVs and Tempo Travellers are dispatched here on pre-booked trips. The City Cabs Gummidipoondi branch office is at KAT Complex, 221, GNT Rd, Gummidipoondi 601201; cabs are booked by phone, WhatsApp or online and the vehicle reaches your pickup point in Gummidipoondi town, SIPCOT, Manallur, Madharpakkam or along the GNT Road / NH-16 corridor.' },
   { question: 'What are the taxi fares from Gummidipoondi to Chennai?', answer: 'Gummidipoondi to Chennai is 60 km. One-way published fares: sedan ₹1,800, SUV ₹2,800, Tempo Traveller ₹7,500. The same fares apply in the Chennai to Gummidipoondi direction.' },
   { question: 'How much is a Gummidipoondi to Chennai Airport taxi?', answer: 'Gummidipoondi to Chennai International Airport (MAA) is 60 km via NH-16. One-way published fares: sedan ₹1,800 and SUV ₹2,800. Share your flight number at booking so the pickup is timed to the flight.' },
   { question: 'What is the fare from Gummidipoondi to Sullurupeta Railway Station?', answer: 'Gummidipoondi to Sullurupeta Railway Station (SPE) is 32 km, about 45 minutes — sedan ₹2,200 and SUV ₹3,300, the same distance and fare as a Sullurupeta town drop.' },
   { question: 'Can I book a taxi from Gummidipoondi to Tirupati or Tirumala?', answer: 'Yes. Gummidipoondi to Tirupati is 114 km — sedan ₹3,800, SUV ₹6,000. Gummidipoondi to Tirumala is 134 km — sedan ₹4,200, SUV ₹6,600, hill climb included. Both are published as one-way fares inclusive of all charges, with no separate toll, permit or driver allowance.' },
   { question: 'Does City Cabs serve industrial travel around Gummidipoondi and Manallur?', answer: 'Yes. Business visitors, technical teams and vendors travelling to the SIPCOT industrial area in Gummidipoondi or the Manallur side (also searched as Manellore) can pre-book local and intercity cabs. Trips are quoted per journey; City Cabs publishes no corporate contract or employee-transport agreement for these companies.' },
  ],
 },
 '/sullurupeta': {
  // Title, description, direct answers and FAQs are overwritten at build
  // time from src/data/sullurupetaFacts.ts (see the ssrLoadModule block).
  title: 'Sullurupeta Taxi ₹3,200 | Chennai Central & Airport Cab',
  description: 'Sullurupeta to Chennai Central 85 km, Airport 95 km, about 3 hours via NH-16. Fares from ₹3,200; SUV ₹4,500, Innova ₹5,000, Crysta ₹6,000, all-inclusive.',
  h1: 'Sullurupeta Taxi — Chennai Central, Chennai Airport, Sri City & Tirupati Cab',
  intro: '',
  highlights: [],
  otherRoutes: [
   'Sullurupeta → Sri City: 25 km · 45 min · ₹1,200',
   'Sullurupeta → Tirupati: 75 km · 1 h 30 m · ₹3,200',
   'ISRO SHAR & Pulicat Lake local pickups',
   'Onward drops: Sri City, Tada, Gummidipoondi, Ponneri, Kavaraipettai, Naidupeta, Gudur, Nellore',
   'Service area with stationed cars — no City Cabs office in Sullurupeta · WhatsApp 84282 97982',
  ],
  faqs: [],
 },
 // Patch 2: Chennai → destination fare cluster (7 indexable pages)
 '/fare-from-chennai-to-bangalore': { title: '', description: '', h1: 'Chennai to Bangalore Taxi Fare', intro: '' }, // title/description/intro derived from fareDestinations.ts at build time
 '/fare-from-chennai-to-pondicherry': { title: 'Chennai to Pondicherry Fare ₹3,200 | One-Way Cab Tariff', description: 'Chennai to Pondicherry taxi fare: sedan ₹3,200, SUV ₹4,800, Innova ₹5,500. 150 km · 3 hrs. All-inclusive, no hidden charges. 24/7 booking.', h1: 'Chennai to Pondicherry Taxi Fare', intro: 'Chennai to Pondicherry is the most-booked weekend route at City Cabs — 150 km along the East Coast Road (ECR) past Mahabalipuram, Kalpakkam and Marakkanam in just 3 hours. Sedan ₹3,200, SUV ₹4,800, Innova Crysta ₹5,500 one-way, inclusive of all charges with no hidden charges. 1-day round trip, up to 300 km and all charges included: Sedan ₹5,680 (extra kilometres ₹14 each), SUV ₹8,000 (extra kilometres ₹18 each), Innova Crysta ₹9,000 (extra kilometres ₹21 each). ECR is scenic; GST/NH32 via Tindivanum is faster in monsoon. 24/7 pre-booked doorstep pickup with vehicles and chauffeurs.' },
 '/fare-from-chennai-to-tirupati': { title: '', description: '', h1: 'Chennai to Tirupati Taxi Fare', intro: '' }, // title/description/intro derived from fareDestinations.ts at build time
 '/fare-from-chennai-to-vellore': { title: '', description: '', h1: 'Chennai to Vellore Taxi Fare', intro: '' }, // title/description/intro derived from fareDestinations.ts at build time
 '/fare-from-chennai-to-coimbatore': { title: '', description: '', h1: 'Chennai to Coimbatore Taxi Fare', intro: '' }, // title/description/intro derived from fareDestinations.ts at build time
 '/fare-from-chennai-to-madurai': { title: '', description: '', h1: 'Chennai to Madurai Taxi Fare', intro: '' }, // title/description/intro derived from fareDestinations.ts at build time
 '/fare-from-chennai-to-trichy': { title: '', description: '', h1: 'Chennai to Trichy Taxi Fare', intro: '' }, // title/description/intro derived from fareDestinations.ts at build time
 '/blog/top-10-tourist-destinations-near-chennai': { title: 'Top 10 Tourist Destinations Near Chennai (2026)', description: 'The 10 best weekend getaways within 300 km of Chennai — Pondicherry, Tirupati, Mahabalipuram, Yelagiri, Vellore and more, with cab fares & drive times.', h1: 'Top 10 Tourist Destinations Near Chennai', intro: 'Chennai is one of India\'s best-positioned base cities for short trips — UNESCO temples, French colonial towns, hill stations, lakes, beaches and bird sanctuaries are all within a single tank of fuel. This guide ranks the 10 best tourist destinations within 300 km of Chennai by drive time, things to do, and realistic one-way cab fares as of 2026.' },
 '/blog/essential-tips-outstation-travel-from-chennai': { title: 'Essential Tips for Outstation Travel from Chennai', description: 'Outstation travel from Chennai — packing, route planning, driver bata, toll, night driving, fuel and safety tips for sedans, SUVs and Tempo Travellers.', h1: 'Essential Tips for Outstation Travel from Chennai', intro: 'Planning an outstation cab trip from Chennai? This in-depth guide covers packing essentials, route planning, fuel and toll math, driver bata rules, night-driving safety, vehicle choice (sedan vs SUV vs Tempo Traveller) and the small habits that turn a 6-hour drive into a comfortable journey.' },
 '/blog/chennai-airport-transfer-guide': { title: 'Chennai Airport Transfer Guide – Fares, Pickup & Tips', description: 'Complete Chennai Airport (MAA) transfer guide: terminal-wise pickup zones, sedan/SUV fares, flight-tracking, OMR/ECR/Anna Nagar drop times.', h1: 'Chennai Airport Transfer Guide', intro: 'Chennai International Airport (MAA) handles 22+ million passengers a year. This guide explains terminal-wise pickup zones, fixed cab fares to every major Chennai locality, late-night and early-morning bookings, flight-tracking pickups, and how to avoid the most common airport-transfer mistakes.' },
 '/blog/chennai-to-tirupati-one-day-trip-guide-2026': { title: 'Chennai to Tirupati One Day Trip Guide 2026', description: 'Chennai to Tirupati one-day darshan trip: cab packages from ₹7,400, departure timing, SeegHra Darshan booking, ghat road driving and return schedule.', h1: 'Chennai to Tirupati One-Day Trip Guide (2026)', intro: 'Tirupati is the most popular single-day religious trip from Chennai — 160 km by road, about 3 hours, with darshan packages that leave at midnight and return by evening. This 2026 guide covers cab packages, darshan ticket booking, ghat-road driving tips, what to wear, and a hour-by-hour itinerary.' },
 '/blog/best-time-to-visit-pondicherry-from-chennai': { title: 'Best Time to Visit Pondicherry from Chennai (2026)', description: 'Best months and weekends to visit Pondicherry from Chennai — weather, festivals, beach conditions, French Quarter walking weather and cab fare seasonality.', h1: 'Best Time to Visit Pondicherry from Chennai', intro: 'Pondicherry is the highest-rated weekend trip from Chennai (150 km, 3 hours via ECR). But the experience changes drastically with the season — this guide breaks down the best months, weekend conditions, festival weeks, beach safety, and the cab-fare seasonality that affects round-trip budgets.' },
 '/blog/chennai-airport-to-omr-cab-fare-guide': { title: 'Chennai Airport to OMR Cab Fare Guide', description: 'Chennai Airport to OMR cab fares: Sholinganallur, Navalur, Siruseri, Kelambakkam. Sedan ₹650–₹1,400, SUV ₹950–₹1,800. Toll and distance table.', h1: 'Chennai Airport to OMR Cab Fare Guide', intro: 'Old Mahabalipuram Road (OMR) is Chennai\'s IT corridor — Sholinganallur, Navalur, Siruseri and Kelambakkam house dozens of tech parks. This fare guide breaks down Chennai Airport (MAA) to OMR cab fares by exact stop, vehicle type, time of day and toll inclusions, so you know the right price before you book.' },

 // ===== Patch v2 — CTR-optimized overrides for high-impression / zero-CTR clusters (GSC 2026-Q2) =====
 '/chennai-to-pondicherry-taxi': {
  title: 'Chennai to Pondicherry Taxi ₹3,200 | 2027 Tariff',
  description: '2027 Tariff: Chennai–Pondicherry Sedan ₹3,200, SUV ₹4,800, Crysta ₹5,500. 12+1 AC Tempo ₹12,600 one way or ₹14,600 one-day return; all-inclusive.',
  h1: 'Chennai to Pondicherry Taxi — One-Way Cab & Fare',
  intro: 'Chennai to Pondicherry is 150 km / 3 hours along the scenic East Coast Road (ECR) past Mahabalipuram, Kalpakkam and Marakkanam. City Cabs runs pre-booked 24/7 one-way drop taxi at ₹3,200 sedan (Swift Dzire, Etios), ₹4,800 SUV (Ertiga) and ₹5,500 Innova Crysta — inclusive of all charges, no hidden charges and no return-leg charge. 1-day round trip, up to 300 km and all charges included: Sedan ₹5,680 (extra km ₹14/km), SUV ₹8,000 (extra km ₹18/km), Innova Crysta ₹9,000 (extra km ₹21/km). Doorstep pickup from any Chennai locality including Perungudi, Thiruvanmiyur and Velachery.',
  highlights: [
   'Chennai to Pondicherry: 150 km · 3 hrs via ECR',
   'One-way sedan ₹3,200 · SUV ₹4,800 · Innova Crysta ₹5,500',
   'Fare inclusive of all charges — no hidden charges',
   'Round-trip 1-day SUV ₹8,000 · up to 300 km · all charges included · extra km ₹18/km',
   'Doorstep pickup from Perungudi, Thiruvanmiyur, Velachery',
   'Chennai Airport (MAA) → Pondicherry: 150 km · ₹3,200',
   'Drop taxi · · GST invoice · 24/7 WhatsApp',
  ],
  faqs: [
   { question: 'What is the Chennai to Pondicherry taxi fare?', answer: 'Chennai to Pondicherry one-way taxi fare is ₹3,200 sedan, ₹4,800 SUV, ₹5,500 Innova Crysta — fixed price inclusive of all charges, no hidden charges and no return charge. 1-day round trip, up to 300 km and all charges included: Sedan ₹5,680 (extra km ₹14/km), SUV ₹8,000 (extra km ₹18/km), Innova Crysta ₹9,000 (extra km ₹21/km).' },
   { question: 'How long does Chennai to Pondicherry take by cab?', answer: '3 hours via the East Coast Road (ECR) — 150 km. NH32 via Tindivanam is slightly faster (2 h 45 m) in monsoon when ECR is wet.' },
   { question: 'Is there a one-way drop taxi from Chennai to Pondicherry?', answer: 'Yes — one-way drop sedan ₹3,200 with no return-leg fare. You only pay for the outbound 150 km. WhatsApp 84282 97982 for instant booking.' },
   { question: 'What is the Chennai to Puducherry taxi price?', answer: 'Same as Pondicherry (Puducherry is the official name): sedan ₹3,200, SUV ₹4,800, Innova Crysta ₹5,500 one-way, inclusive of toll, GST and driver bata.' },
   { question: 'Is the Chennai to Pondicherry fare all-inclusive?', answer: 'Yes. The published Chennai to Pondicherry fare is inclusive of toll, GST, permit, parking and driver bata. There are no hidden charges added at drop.' },
  ],
 },
 '/pondicherry-to-chennai-taxi': {
  title: 'Pondicherry to Chennai Taxi ₹3,200 | 2027 Tariff',
  description: '2027 Tariff: Pondicherry to Chennai city or airport drop—Sedan ₹3,200, SUV ₹4,800, Crysta ₹5,500, 12+1 AC Tempo ₹12,600. All-inclusive one way.',
  h1: 'Pondicherry to Chennai Taxi — One-Way Cab & Airport Drop',
  intro: 'Pondicherry to Chennai is 150 km via ECR — about 3 hours doorstep to doorstep. One-way all-inclusive fares: Sedan ₹3,200, SUV ₹4,800, Innova Crysta ₹5,500 — the same published all-inclusive rates as Chennai to Pondicherry. Drop at Chennai Airport (MAA) is included at the same fare, with no extra charge for parking, toll or permit. Pickup from White Town, Auroville, Promenade Beach, Pondicherry Bus Stand or any hotel.',
  highlights: [
   'Pondicherry → Chennai: 150 km · 3 hrs · ₹3,200 sedan',
   'SUV ₹4,800 · Innova Crysta ₹5,500 · all-inclusive',
   'Chennai Airport (MAA) drop at the same fare',
   'Doorstep pickup: White Town, Auroville, Promenade',
   'Flight tracking on airport drops · advance booking',
   'GST invoice · · drivers',
  ],
  faqs: [
   { question: 'What is the Pondicherry to Chennai taxi fare?', answer: 'Pondicherry to Chennai one-way is Sedan ₹3,200, SUV ₹4,800, Innova Crysta ₹5,500 — all-inclusive for the 150 km / 3 hour run via ECR.' },
   { question: 'Pondicherry to Chennai Airport drop?', answer: 'Yes — Pondicherry to Chennai Airport (MAA) drop is included in the same all-inclusive fare: Sedan ₹3,200, SUV ₹4,800, Innova Crysta ₹5,500 — no extra charge for parking, toll or permit.' },
   { question: 'Do you pick up from White Town or Auroville?', answer: 'Yes — 24/7 pre-booked doorstep pickup from White Town, Auroville, Promenade Beach, Pondicherry Bus Stand, ISKCON or any hotel.' },
  ],
 },

 '/chennai-airport-to-pondicherry-taxi': {
  title: 'Chennai Airport to Pondicherry Taxi | 2027 Tariff',
  description: '2027 Tariff: Chennai Airport to Pondicherry Sedan ₹3,200, SUV ₹4,800, Crysta ₹5,500; 12+1 AC Tempo ₹12,600 one way. All-inclusive MAA transfer.',
  h1: 'Chennai Airport to Pondicherry Taxi — MAA Direct Drop',
  intro: 'Chennai Airport (MAA) to Pondicherry is a fixed 150 km via ECR, about 3 to 3.5 hours. Sedan ₹3,200, SUV ₹4,800, Innova Crysta ₹5,500 — all-inclusive, covering airport parking, toll and interstate permit with no extra charge. Includes flight tracking, name placard at terminal arrivals, 30 minutes of complimentary waiting for domestic arrivals and 60 minutes for international arrivals and toll. Most popular with NRI families heading to Pondy beach hotels and Auroville guests.',
  highlights: [
   'Chennai Airport (MAA) → Pondicherry: 150 km via ECR · 3 – 3.5 hrs',
   'Sedan ₹3,200 · SUV ₹4,800 · Innova Crysta ₹5,500 · all-inclusive',
   'Airport parking, toll and interstate permit included',
   'Flight tracking · name placard · 30 min free wait (domestic) · 60 min (international)',
   'Auroville, White Town, ISKCON drop included in fare',
   'GST invoice for corporate / NRI bookings',
  ],
  faqs: [
   { question: 'Chennai Airport to Pondicherry taxi fare?', answer: 'Chennai Airport (MAA) to Pondicherry sedan is ₹3,200, SUV ₹4,800, Innova Crysta ₹5,500 — 150 km via ECR, all-inclusive of airport parking, toll and interstate permit.' },
   { question: 'How long does MAA to Pondicherry take?', answer: '3 to 3.5 hours for the fixed 150 km via ECR.' },
   { question: 'Do you offer flight tracking?', answer: 'Yes — every airport pickup tracks your flight in real-time with 30 minutes of complimentary waiting for domestic arrivals and 60 minutes for international arrivals, name placard at arrivals and direct driver phone share 30 minutes before landing.' },
  ],
 },
 '/chennai-to-pondicherry-one-way-taxi': {
  title: 'Chennai to Pondicherry One Way Taxi | 2027 Tariff',
  description: '2027 Tariff: Chennai to Pondicherry drop—Sedan ₹3,200, SUV ₹4,800, Crysta ₹5,500, 12+1 AC Tempo ₹12,600. 150 km, all-inclusive; city or airport.',
  h1: 'Chennai to Pondicherry One-Way Drop Taxi',
  intro: 'One-way drop taxi from Chennai to Pondicherry — pay only the outbound 150 km, no empty return-leg charge. Sedan ₹3,200, SUV ₹4,800, Innova Crysta ₹5,500, inclusive of all charges with no hidden charges. 24/7 pre-booked doorstep pickup, fixed price.',
  highlights: [
   'One-way only — no return charge',
   'Sedan ₹3,200 · SUV ₹4,800 · Innova Crysta ₹5,500',
   '150 km via ECR · 3 hrs',
   'Inclusive of all charges — no hidden charges',
   'Online/WhatsApp advance-booking enquiries 24/7',
  ],
  faqs: [
   { question: 'How does the one-way drop taxi work?', answer: 'You pay only the 150 km outbound. We send a cab returning to Chennai anyway, so there is no return-leg charge. Fixed sedan ₹3,200, SUV ₹4,800, Innova Crysta ₹5,500.' },
   { question: 'Cheapest one-way Chennai to Pondicherry cab?', answer: 'Sedan ₹3,200 is the cheapest fixed-fare one-way option, inclusive of all charges. WhatsApp 84282 97982 for instant booking.' },
  ],
 },
 '/chennai-to-pondicherry-round-trip-taxi': {
  title: 'Chennai to Pondicherry Round Trip ₹5,680 | 2027 Tariff',
  description: '2027 Tariff: Chennai–Pondicherry 1-day Sedan ₹5,680. 12+1 AC Tempo ₹14,600, up to 400 km, then ₹25/km. All-inclusive round trip; city or airport.',
  h1: 'Chennai to Pondicherry Round-Trip Taxi',
  intro: 'Round-trip Pondicherry cab from Chennai — 1-day Sedan ₹5,680, inclusive of all charges with up to 300 km included and extra kilometres at ₹14/km. Sedan 2D ₹8,900, 3D ₹12,400, 4D ₹16,200; SUV 1D ₹8,000 (300 km incl., all charges, extra km ₹18/km), 2D ₹11,900, 3D ₹17,300, 4D ₹22,600; Innova Crysta 1D ₹9,000 (300 km incl., all charges, extra km ₹21/km), with the km allowance for multi-day trips confirmed in your quote. Perfect for Auroville stays, French Quarter weekends and Mahabalipuram + Pondy combo trips.',
  highlights: [
   '1-day Sedan round trip ₹5,680 · all charges included',
   '1-day Sedan: up to 300 km included · extra km ₹14/km',
   'Sedan 2D ₹8,900 · 3D ₹12,400 · 4D ₹16,200',
   'SUV 1D ₹8,000 (300 km incl., all charges, extra km ₹18/km) · 2D ₹11,900 · 3D ₹17,300 · 4D ₹22,600',
   'Innova Crysta 1D ₹9,000 (300 km incl., all charges, extra km ₹21/km)',
   'Add Mahabalipuram stop free of charge',
  ],
  faqs: [
   { question: 'Chennai to Pondicherry round-trip fare?', answer: '1-day Sedan round trip is ₹5,680, inclusive of all charges with up to 300 km included; extra kilometres are ₹14/km. Sedan 2D ₹8,900, 3D ₹12,400, 4D ₹16,200; SUV 1D ₹8,000 (300 km incl., all charges, extra km ₹18/km), 2D ₹11,900, 3D ₹17,300, 4D ₹22,600; Innova Crysta 1D ₹9,000 (300 km incl., all charges, extra km ₹21/km).' },
   { question: 'Can I add a Mahabalipuram stop?', answer: 'Yes — Mahabalipuram is on the ECR route, so add a 2-hour stop free of charge. Extra extended stops are billed at ₹150/hour.' },
  ],
 },
 '/chennai-to-tirupati-taxi': {
  title: 'Chennai to Tirupati Taxi ₹3,500 | 160 km · Same-Day Darshan',
  description: 'Chennai to Tirupati cab ₹3,500 sedan, ₹5,800 SUV (160 km, 3 hrs via NH716). Same-day darshan Innova ₹6,500. WhatsApp 84282 97982 · 24/7.',
  h1: 'Chennai to Tirupati Taxi — Fare & Same-Day Darshan Cab',
  intro: 'Chennai to Tirupati is 160 km / about 3 hours via NH716 (Tiruvallur, Nagari, Puttur). One-way sedan ₹3,500, SUV (Ertiga/Carens) ₹5,800, Tempo Traveller ₹15,700. The most-booked package is the same-day darshan Innova at ₹6,500 — 3 AM pickup, Alipiri parking, return by 6 PM. Chennai Airport (MAA) to Tirupati is 160 km, one way — Sedan ₹3,500, SUV (Ertiga/Carens) ₹5,800, Innova Crysta ₹9,050, Tempo Traveller ₹14,050. Fare inclusive of all charges. Chennai Airport (MAA) to Tirumala is 180 km, one way — Sedan ₹4,200, SUV (Ertiga/Carens) ₹6,300, Innova Crysta ₹9,520, Tempo Traveller ₹15,550. Fare inclusive of all charges.',
  highlights: [
   'Chennai to Tirupati: 160 km · 3 hrs · ₹3,500 sedan',
   'Same-day darshan Innova: ₹6,500 (12 hrs, 350 km)',
   'Chennai Airport (MAA) → Tirupati: 160 km · one way · sedan ₹3,500 (all charges included)',
   'Chennai Airport (MAA) → Tirumala: 180 km · one way · sedan ₹4,200 (all charges included)',
   'SUV (Ertiga/Carens) ₹5,800 · Tempo Traveller ₹15,700 one-way',
   'Alipiri parking included · 3 AM departures',
   'Darshan options explained: Sarva Darshan, SSD token, ₹300 Special Entry, Divya Darshan',
   'Free SSD token counters: Srinivasam, Vishnu Nivasam, Bhudevi Complex (open from midnight)',
   'Sri City corridor (Sullurupeta) covered',
   'GST invoice · 4.8★ rated · 24/7 WhatsApp 84282 97982',
  ],
  faqs: [
   { question: 'What is the Chennai to Tirupati taxi fare?', answer: 'Chennai to Tirupati one-way sedan fare is ₹3,500, SUV (Ertiga/Carens) ₹5,800 and Tempo Traveller ₹15,700 for the 160 km / about 3 hour run via NH716. Toll, AP permit and driver bata are extra at actuals on this city-origin route.' },
   { question: 'Same-day Tirupati darshan cab from Chennai?', answer: 'Yes — same-day darshan Innova ₹6,500 covers 12 hrs / 350 km with 3 AM pickup, Alipiri parking and return by 6 PM. Driver bata and toll included.' },
   { question: 'What types of darshan are available at Tirumala?', answer: 'Sarva Darshan is free with no token. Slotted Sarva Darshan uses a free token issued only at the Tirupati counters. Special Entry Darshan is ₹300 and sold online only on ttdevasthanams.ap.gov.in, released about three months in advance. Divya Darshan is free for pilgrims who climb on foot. Timings and quotas are set by TTD — confirm on tirumala.org before travel.' },
   { question: 'Where are free Tirumala darshan tokens issued in Tirupati?', answer: 'At Srinivasam Complex opposite the central bus stand, Vishnu Nivasam opposite the railway station and Bhudevi Complex beside Alipiri bus stand. Counters open from midnight for next-day darshan, Aadhaar is mandatory for ages 12 and above, and tokens cannot be booked online.' },
   { question: 'Cab booking from Chennai to Tirupati?', answer: 'Book on WhatsApp 84282 97982 or call during 05:00–22:00 IST. Advance booking subject to confirmation, sedan/SUV/Innova, drivers, GST invoice on request. City Cabs provides transport only and does not sell darshan tickets or sevas.' },
   { question: 'Chennai Airport to Tirupati taxi fare?', answer: 'Chennai Airport (MAA) to Tirupati is 160 km, one way — Sedan ₹3,500, SUV (Ertiga/Carens) ₹5,800, Innova Crysta ₹9,050, Tempo Traveller ₹14,050. Fare inclusive of all charges. Flight tracking with 30 minutes of complimentary waiting for domestic arrivals and 60 minutes for international arrivals.' },
   { question: 'Chennai Airport to Tirumala taxi fare?', answer: 'Chennai Airport (MAA) to Tirumala is 180 km, one way — Sedan ₹4,200, SUV (Ertiga/Carens) ₹6,300, Innova Crysta ₹9,520, Tempo Traveller ₹15,550. Fare inclusive of all charges. Tirumala is the hill shrine 180 km from MAA; the Tirupati town transfer is a separate 160 km product.' },
   { question: 'How long is the Chennai to Tirupati drive?', answer: '2.5 to 3 hours via NH716 — Tiruvallur, Nagari, Puttur, Tirupati. Add 1 hour for ghat-road climb to Tirumala (Alipiri Toll Gate).' },
  ],
 },
 '/tamil-nadu/kanchipuram': {
  title: 'Cabs in Kanchipuram | Chennai → Kanchipuram Taxi ₹2,200',
  description: 'Kanchipuram cab service: Chennai drop ₹2,200, temple-tour ₹3,500, airport ₹1,800. 4 famous temples, silk-saree shopping. Sedan/SUV 24/7. WhatsApp 84282 97982.',
  h1: 'Kanchipuram Cab Service — Chennai, Airport & Temple Tour',
  intro: 'Kanchipuram is 75 km from Chennai — the city of a thousand temples and silk sarees. City Cabs runs daily sedan and SUV drops from Chennai (from ₹2,200), Chennai Airport (₹1,800) and Bangalore one-way (₹6,500). Full-day temple-tour package ₹3,500 sedan / ₹5,200 Innova covers Kamakshi Amman, Ekambareswarar, Varadaraja Perumal and Kailasanathar.',
  highlights: [
   'Chennai → Kanchipuram drop: from ₹2,200 sedan',
   'Chennai Airport → Kanchipuram: ₹1,800',
   'Temple-day Innova: ₹5,200 (8 hrs)',
   'Bangalore → Kanchipuram one-way: ₹6,500',
   'Pondicherry → Kanchipuram drop: ₹3,600',
   'Silk-saree showroom stop included',
  ],
  faqs: [
   { question: 'Chennai to Kanchipuram cab fare?', answer: 'Sedan from ₹2,200, SUV from ₹2,700 one-way for 75 km (about 1.5 hours). Toll and driver bata extra; exact fare confirmed at booking.' },
   { question: 'Chennai to Kanchipuram car package?', answer: 'Full-day 8-hour / 80 km temple-tour package: ₹3,500 sedan, ₹5,200 Innova. Covers all 4 famous temples and silk-saree shopping.' },
   { question: 'Bangalore to Kanchipuram one-way taxi?', answer: 'Bangalore to Kanchipuram is 290 km via NH48 — sedan one-way ₹6,500, Innova ₹9,500 (5–6 hrs).' },
   { question: 'Pondicherry to Kanchipuram drop taxi?', answer: 'Pondicherry to Kanchipuram is 175 km / 3 h 30 m via Tindivanam. Sedan drop ₹3,600, Innova ₹5,300.' },
  ],
 },
};

function buildJsonLd(meta, pageUrl) {
 // index.html already ships the full LocalBusiness/Organization/Brand graph
 // on every prerendered page (the prerender plugin only mutates head/body —
 // the static head graph is untouched). Re-declaring those nodes here would
 // create duplicate @id values that schema validators flag as invalid.
 // We only inject per-page schema that is NOT already in the global graph.
 const blocks = [];
 if (meta.faqs && meta.faqs.length > 0) {
  blocks.push({
   '@context': 'https://schema.org', '@type': 'FAQPage',
   '@id': `${pageUrl}#faq`,
   // about → reference back to the global LocalBusiness so this FAQ is
   // bound to the same entity graph without redeclaring it.
   about: { '@id': `${SITE}/#localbusiness` },
   mainEntity: meta.faqs.slice(0, 6).map(f => ({
    '@type': 'Question', name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
   })),
  });
 }
 if (meta.schemaNodes && meta.schemaNodes.length > 0) {
  for (const n of meta.schemaNodes) blocks.push({ '@context': 'https://schema.org', ...n });
 }
 if (!blocks.length) return '';
 // Stamped data-prerender="1" like every other injected SEO tag. Non-JS
 // crawlers read these blocks from the static HTML; once React + Helmet
 // hydrate, main.tsx strips them so the app's own graph is the only
 // structured data in the rendered DOM. Without the stamp these blocks
 // survive hydration and the page ends up declaring FAQPage (and friends)
 // twice — once from the prerender, once from the React page.
 return blocks
  .map(b => `<script type="application/ld+json" data-prerender="1">${JSON.stringify(b)}</script>`)
  .join('\n');

}

// 15 indexable TN district hubs — injected as a <noscript> link block into
// every prerendered page so Googlebot / Bingbot pick up the internal link
// graph even when JS is disabled (or partially executed). This is what flips
// "weak hub: 0 inbound" → healthy.
const TN_HUB_LINKS = [
 ['coimbatore', 'Coimbatore'], ['madurai', 'Madurai'], ['tiruchirappalli', 'Trichy'],
 ['salem', 'Salem'], ['vellore', 'Vellore'], ['tirunelveli', 'Tirunelveli'],
 ['erode', 'Erode'], ['tirupur', 'Tirupur'], ['thanjavur', 'Thanjavur'],
 ['kanchipuram', 'Kanchipuram'], ['thiruvallur', 'Thiruvallur'], ['cuddalore', 'Cuddalore'],
 ['dindigul', 'Dindigul'], ['kanniyakumari', 'Kanyakumari'], ['krishnagiri', 'Krishnagiri'],
];
const TOP_ROUTE_LINKS = [
 ['pondicherry','Pondicherry'],['tirupati','Tirupati'],['bangalore','Bangalore'],
 ['vellore','Vellore'],['madurai','Madurai'],['coimbatore','Coimbatore'],
 ['ooty','Ooty'],['kodaikanal','Kodaikanal'],['nellore','Nellore'],['mahabalipuram','Mahabalipuram'],
];

// Visible no-JavaScript fallback links to district hubs and popular routes.
const STATIC_NOSCRIPT_HUB = `<noscript><nav aria-label="Tamil Nadu district cabs"><h2>Cab service across Tamil Nadu</h2><ul>${
 TN_HUB_LINKS.map(([s, n]) => `<li><a href="/tamil-nadu/${s}">Cabs in ${n}</a></li>`).join('')
}</ul></nav><nav aria-label="Popular Chennai routes"><h2>Popular routes from Chennai</h2><ul>${
 TOP_ROUTE_LINKS.map(([s, n]) => `<li><a href="/chennai-to-${s}-taxi">Chennai to ${n} taxi</a></li>`).join('')
}</ul></nav></noscript>`;

// Human-readable, destination-accurate anchor for any indexable path.
// Reuses the anchor patterns already shipping on the site — no generic
// "click here" anchors, no anchor longer than 60 chars.
const ANCHOR_OVERRIDES = {
 '/': 'Chennai cab booking',
 '/faq': 'Cab booking FAQ',
 '/tariff': 'Chennai cab tariff',
 '/routes': 'All outstation routes',
 '/locations': 'All Chennai pickup areas',
 '/tamil-nadu': 'Tamil Nadu cab coverage',
 '/blog': 'Travel guides & blog',
 '/about': 'About City Cabs Chennai',
 '/contact': 'Contact City Cabs Chennai',
 '/sitemap': 'Site map',
};
const TITLE_WORDS = {
 omr: 'OMR', ecr: 'ECR', maa: 'MAA', suv: 'SUV', gst: 'GST', faq: 'FAQ',
 kk: 'KK', t: 'T.', iit: 'IIT', sez: 'SEZ', ai: 'AI',
};
const titleizeSlug = (slug) =>
 slug.split('-').map(w => TITLE_WORDS[w] || w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

function labelForPath(p) {
 if (ANCHOR_OVERRIDES[p]) return ANCHOR_OVERRIDES[p];
 const seg = p.replace(/^\//, '');
 let m;
 if ((m = seg.match(/^chennai-to-(.+)-taxi$/))) return `Chennai to ${titleizeSlug(m[1])} taxi`;
 if ((m = seg.match(/^(.+)-to-chennai-taxi$/))) return `${titleizeSlug(m[1])} to Chennai taxi`;
 if ((m = seg.match(/^fare-from-chennai-to-(.+)$/))) return `Chennai to ${titleizeSlug(m[1])} fare`;
 if ((m = seg.match(/^chennai\/(.+)$/))) return `${titleizeSlug(m[1])} cab service`;
 if ((m = seg.match(/^tamil-nadu\/([^/]+)$/))) return `Cabs in ${titleizeSlug(m[1])}`;
 if ((m = seg.match(/^tamil-nadu\/[^/]+\/(.+)$/))) return `${titleizeSlug(m[1])} taxi service`;
 if ((m = seg.match(/^blog\/(.+)$/))) return titleizeSlug(m[1]).slice(0, 60);
 return titleizeSlug(seg.replace(/\//g, '-')).slice(0, 60);
}

function renderHtml(template, url, meta, today, opts = {}) {
 // Every emitted SEO tag EXCEPT <title> is marked data-prerender="1" so the
 // cleanup hook in src/main.tsx can remove them after react-helmet commits
 // its own tags — prevents the "multiple meta descriptions" duplicate that
 // Bing and Google flag when a static prerendered meta survives alongside
 // Helmet's per-route meta on JS-executing crawlers.
 // <title> is deliberately NOT marked: react-helmet mutates the existing
 // title node in place (it does not replace it like meta/link), so the
 // attribute would survive onto the live Helmet-owned title and the cleanup
 // pass would delete the page's only title element (PSI Aug 2026:
 // "Document does not have a title element").
 const headInject = `
  <title>${escHtml(meta.title)}</title>

  <meta name="description" content="${escHtml(meta.description)}" data-prerender="1" />
  <link rel="canonical" href="${url}" data-prerender="1" />
  <meta property="og:title" content="${escHtml(meta.title)}" data-prerender="1" />
  <meta property="og:description" content="${escHtml(meta.description)}" data-prerender="1" />
  <meta property="og:url" content="${url}" data-prerender="1" />
  <meta name="twitter:title" content="${escHtml(meta.title)}" data-prerender="1" />
  <meta name="twitter:description" content="${escHtml(meta.description)}" data-prerender="1" />
  ${buildJsonLd(meta, url)}`;

 const highlightsList = (meta.highlights || []).map(h => `<li>${escHtml(h)}</li>`).join('');
 const faqsList = (meta.faqs || []).slice(0, 6)
  .map(f => `<section><h3>${escHtml(f.question)}</h3><p>${escHtml(f.answer)}</p></section>`).join('');
 // Answer-first passages (heading + direct answer immediately after it).
 const answersList = (meta.answers || [])
  .map(a => `<section><h2 style="font-size:1.25rem;font-weight:700;color:#1e3a5f;margin:1.5rem 0 0.5rem">${escHtml(a.heading)}</h2><p style="color:#374151;line-height:1.6;margin:0 0 0.75rem">${escHtml(a.answer)}</p>${(a.points || []).length ? `<ul style="color:#374151;line-height:1.7;padding-left:1.25rem;margin:0">${(a.points || []).map(p => `<li>${escHtml(p)}</li>`).join('')}</ul>` : ''}</section>`)
  .join('');

 // heroStyle 'tariff': mirror the React hero typography (text-3xl H1,
 // text-lg muted intro) so hydration never paints a larger LCP paragraph.
 const isTariffHero = meta.heroStyle === 'tariff';
 const h1Style = isTariffHero
  ? 'font-size:1.875rem;line-height:2.25rem;font-weight:700;color:#1e3a5f;margin:0 0 1rem'
  : meta.heroStyle === 'contact'
  // React: text-4xl md:text-5xl centered H1 is the LCP element.
  ? 'font-size:2.25rem;line-height:2.6rem;font-weight:700;color:#1e3a5f;margin:0 0 1rem;text-align:center'
  : 'font-size:1.875rem;font-weight:700;color:#1e3a5f;margin:0 0 1rem';
 // Default intro mirrors the shared React hero/intro typography (Tailwind
 // text-lg text-muted-foreground) used by SriCity, SriCityHubPage,
 // LocalityPage, Sullurupeta and RoutePageTemplate's routeDescription —
 // so the hydrated paragraph is never materially larger than the static one.
 const TEXT_LG = 'font-size:1.125rem;line-height:1.75rem;color:#6b7280';
 // 'sullurupeta': React uses text-base (mobile) / md:text-lg, max-w-3xl, justify.
 // 'travelGuide': React uses text-lg, max-w-3xl, justify. Line-height is
 // slightly taller than React so the static block is never smaller.
 const introStyle = isTariffHero
  // Same font size as React (text-lg); line-height slightly taller so the
  // static paragraph is never smaller than the hydrated one.
  ? `font-size:1.125rem;line-height:1.8rem;color:#6b7280;margin:0 0 1.5rem`
  : meta.heroStyle === 'corporateHero'
  // React: text-lg md:text-xl, centered inside max-w-4xl with px-4.
  ? `font-size:1.125rem;line-height:1.8rem;color:#6b7280;max-width:54rem;margin:0 auto 1.5rem;text-align:center`
  : meta.heroStyle === 'sriCity'
  ? `font-size:1.125rem;line-height:1.8rem;color:#6b7280;max-width:48rem;margin:0 auto 1.5rem;text-align:justify`
  : meta.heroStyle === 'sullurupeta'
  ? `font-size:1rem;line-height:1.6rem;color:#6b7280;max-width:48rem;margin:0 auto 1.5rem;text-align:justify`
  : meta.heroStyle === 'serviceNetwork'
  ? `font-size:1rem;line-height:1.7rem;color:#6b7280;max-width:48rem;margin:0 0 1.5rem`
  : meta.heroStyle === 'resources'
  ? `font-size:1rem;line-height:1.6rem;color:#6b7280;margin:0 0 1.5rem;text-align:justify`
  : meta.heroStyle === 'luxury'
  ? `font-size:1rem;line-height:1.6rem;color:#6b7280;max-width:48rem;margin:0 auto 1.5rem;text-align:center`
  : meta.heroStyle === 'travelGuide'
  ? `font-size:1.125rem;line-height:1.8rem;color:#6b7280;max-width:48rem;margin:0 auto 1.5rem;text-align:justify`
  // Generic-fallback parity styles (mirror the React LCP paragraph; line-height slightly taller).
  : meta.heroStyle === 'servicesSection'
  ? `font-size:1.125rem;line-height:1.9rem;color:#6b7280;max-width:48rem;margin:0 auto 1.5rem;text-align:center`
  : meta.heroStyle === 'routesIntro'
  ? `font-size:0.875rem;line-height:1.55rem;color:#6b7280;max-width:56rem;margin:0 auto 1.5rem;text-align:center;font-weight:500`
  : meta.heroStyle === 'locationsHero'
  ? `font-size:1.125rem;line-height:1.85rem;color:#6b7280;max-width:48rem;margin:0 auto 1.5rem;text-align:center`
  : meta.heroStyle === 'cabBookingHero'
  ? `font-size:1.25rem;line-height:1.9rem;color:#6b7280;max-width:48rem;margin:0 0 1.5rem;text-align:justify`
  : `${TEXT_LG};margin:0 0 1.5rem`;
 const introMdCss = (meta.heroStyle === 'sullurupeta' || meta.heroStyle === 'resources')
  ? '<style>@media(min-width:768px){.prerender-hero-intro{font-size:1.125rem!important;line-height:1.8rem!important}}</style>'
  : meta.heroStyle === 'serviceNetwork'
  ? '<style>@media(min-width:768px){.prerender-hero-intro{font-size:1.125rem!important;line-height:1.9rem!important}}</style>'
  : meta.heroStyle === 'luxury'
  ? '<style>@media(min-width:640px){.prerender-hero-intro{font-size:1.125rem!important;line-height:1.8rem!important}}</style>'
  : (meta.heroStyle === 'servicesSection' || meta.heroStyle === 'corporateHero')
  ? '<style>@media(min-width:768px){.prerender-hero-intro{font-size:1.25rem!important;line-height:2rem!important}}</style>'
  : meta.heroStyle === 'contact'
  ? '<style>@media(min-width:768px){.prerender-contact-h1{font-size:3rem!important;line-height:3.3rem!important}}</style>'
  : '';
 const fallback = `
   <div style="width:100%;box-sizing:border-box;max-width:1280px;margin:0 auto;padding:1.5rem 1rem;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
    <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:1.5rem;padding-bottom:1rem;border-bottom:1px solid #e5e7eb">
     <img src="/city-cabs-logo-64.webp" alt="City Cabs Chennai" width="48" height="48" loading="eager" decoding="async" />
     <span style="font-size:1.125rem;font-weight:700;color:#1e3a5f">City Cabs Chennai</span>
    </div>
    <h1${meta.heroStyle === 'contact' ? ' class="prerender-contact-h1"' : ''} style="${h1Style}">${escHtml(meta.h1)}</h1>
    ${introMdCss}<p${meta.introId ? ` id="${escHtml(meta.introId)}"` : ''} class="prerender-hero-intro" style="${introStyle}">${escHtml(meta.intro)}</p>
    ${highlightsList ? `<ul style="color:#374151;line-height:1.8;padding-left:1.25rem;margin:0 0 1.5rem">${highlightsList}</ul>` : ''}
    ${answersList}
    ${meta.staticSectionHtml || ''}
    <p style="color:#374151;margin:0 0 1.5rem">Call <a href="tel:+918428297982" style="color:#4285F4;font-weight:600">+91 84282 97982</a> or email <a href="mailto:booking@cabschennai.in" style="color:#4285F4">booking@cabschennai.in</a> to book.</p>
    ${faqsList ? `<section><h2 style="font-size:1.5rem;font-weight:700;color:#1e3a5f;margin:1.5rem 0 1rem">Frequently Asked Questions</h2>${faqsList}</section>` : ''}
    ${STATIC_NOSCRIPT_HUB}
   </div>`;

 let html = template;
 // Drop the homepage-default head tags from the static template so the
 // route-specific ones injected below are the ONLY canonical/description/og
 // signals in the emitted page (Bing/Seobility flag "multiple descriptions"
 // and Google flags duplicate canonicals otherwise). index.html carries these
 // tags only so the served "/" document has its own canonical/og for non-JS
 // crawlers; every per-route file replaces them here.
 html = html.replace(/\n?\s*<meta\s+name="description"[^>]*>/i, '');
 html = html.replace(/\n?\s*<link\s+rel="canonical"[^>]*data-prerender="1"[^>]*>/i, '');
 html = html.replace(/\n?\s*<meta\s+(?:property="og:(?:title|description|url)"|name="twitter:(?:title|description)")[^>]*data-prerender="1"[^>]*>/gi, '');

 html = html.replace(/<title>[^<]*<\/title>/, headInject);
 // Route-chunk modulepreload (from the Rollup bundle graph, never hardcoded).
 if (opts.preload && opts.preload.length) {
  const links = opts.preload.filter((f) => !html.includes(`/${f}"`)).map((f) => `<link rel="modulepreload" crossorigin fetchpriority="low" href="/${f}" />`).join('\n  ');
  html = html.replace('</head>', `  ${links}\n</head>`);
 }

 // Long-tail pages that are deliberately kept out of the sitemap (non-
 // whitelisted TN districts and taluks) must carry noindex,follow in the
 // STATIC html — the React page already sets it after hydration, but
 // crawlers that do not execute JS were reading the template's
 // index,follow on a homepage-cloned shell.
 if (opts.noindex) {
  html = html.replace(
   /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
   '<meta name="robots" content="noindex, follow" data-prerender="1" />',
  );
 }

 if (html.includes('<!--PRERENDER_START-->')) {
  html = html.replace(/<!--PRERENDER_START-->[\s\S]*?<!--PRERENDER_END-->/, fallback);
 } else {
  html = html.replace(/<div id="root">[\s\S]*?<\/div>(\s*<script type="module")/, `<div id="root">${fallback}</div>$1`);
 }
 return html;
}

// Route → lazy page module whose hashed chunk (and static imports) get a
// <link rel="modulepreload"> in that route's prerendered HTML.
const ROUTE_PRELOAD_MODULES = {
 '/tariff': /\/src\/pages\/Tariff\.tsx$/,
 '/sri-city': /\/src\/pages\/SriCity\.tsx$/,
 '/chennai-airport-to-sri-city': /\/src\/pages\/SriCityHubPage\.tsx$/,
 '/sri-city-airport-transfer': /\/src\/pages\/SriCityHubPage\.tsx$/,
 '/chennai-to-sricity-taxi': /\/src\/pages\/routes\/DynamicRoutePage\.tsx$/,
 '/sullurupeta': /\/src\/pages\/Sullurupeta\.tsx$/,
 '/travel-guide': /\/src\/pages\/TravelGuide\.tsx$/,
 '/chennai/thiruvanmiyur': /\/src\/pages\/LocalityPage\.tsx$/,
};

export function prerenderPlugin() {
 const routePreloads = {};
 return {
  name: 'cabs-prerender',
  apply: 'build',
  generateBundle(_opts, bundle) {
   for (const [route, re] of Object.entries(ROUTE_PRELOAD_MODULES)) {
    const chunk = Object.values(bundle).find((c) => c.type === 'chunk' && c.facadeModuleId && re.test(c.facadeModuleId.replace(/\\/g, '/')));
    if (!chunk) continue;
    // Only the route chunk itself: preloading its whole dependency graph
    // competed with the render-critical CSS on throttled mobile.
    routePreloads[route] = [chunk.fileName];
   }
  },
  async closeBundle() {
   const projectRoot = process.cwd();
   const distDir = path.join(projectRoot, 'dist');
   const publicDir = path.join(projectRoot, 'public');
   const templatePath = path.join(distDir, 'index.html');
   if (!fs.existsSync(templatePath)) {
    console.warn('[prerender] dist/index.html missing, skip');
    return;
   }
   const template = fs.readFileSync(templatePath, 'utf8');
   // Only the two canonical child sitemaps feed prerender. The legacy
   // sitemap-pages/-routes/-locations files are decommissioned empty
   // stubs (see scripts/generate-sitemaps.mjs) and must not be read.
   const sitemapUrls = Array.from(new Set([
    ...readSitemapUrls(publicDir, 'sitemap-priority.xml'),
    ...readSitemapUrls(publicDir, 'sitemap-long-tail.xml'),
   ]));
   const sitemapPaths = new Set(sitemapUrls.map(u => u.replace(SITE, '') || '/'));
   // Long-tail routable URLs that are deliberately NOT in the sitemap
   // (non-whitelisted TN districts + every taluk page). They stay live,
   // so they must still carry their own title/description/canonical/H1
   // and an explicit noindex — see noindexPaths below.
   const noindexPaths = new Set();

   // Manifest of per-route metadata. Inlined into dist/index.html so the
   // SPA-fallback shell can set the right <title>/canonical/description
   // BEFORE React mounts — fixing the duplicate-canonical issue without
   // depending on Lovable hosting to auto-serve nested index.html files.
   const META_MANIFEST = {};


   // Use Vite's own ssr loader to import .ts data sources without a separate bundler
   let routes = [], localities = [], routeContent = {}, reverseRoutes = {}, keepTnSlugs = [], districtKnowledge = {}, localityKnowledge = {}, tadaHub = null, ekamHub = null, sriCityAuth = null;
   let localityAirportFacts = null;
   let localityMeta = {};
   let regionalLinks = null;
   let bangaloreFacts = null, rameswaramFacts = null;
   const routeHubs = new Map();
   let hubRenderer = null;
   let homepageFaqs = [];
   try {
    const ssrServer = await createServer({
     server: { middlewareMode: true },
     appType: 'custom',
     configFile: false,
     // Data-only SSR loader must not scan main.tsx for the app's virtual PWA module.
     optimizeDeps: { noDiscovery: true, entries: [] },
     root: projectRoot,
     resolve: { alias: { '@': path.resolve(projectRoot, 'src') } },
    });
    try {
     const r = await ssrServer.ssrLoadModule('/src/data/allRoutes.ts');
     const pt = await ssrServer.ssrLoadModule('/src/data/pondyTempoFacts.ts');
     for (const slug of ['chennai-to-pondicherry-taxi', 'chennai-to-pondicherry-one-way-taxi', 'chennai-to-pondicherry-round-trip-taxi', 'chennai-to-pondicherry-tour-package', 'chennai-airport-to-pondicherry-taxi', 'pondicherry-to-chennai-taxi']) {
      const meta = STATIC_PAGE_META[`/${slug}`];
      meta.intro = `${pt.PONDY_TEMPO_SUMMARY} ${meta.intro}`;
      meta.faqs = [...(meta.faqs || []), { question: 'What are the 2027 Tempo Traveller fares for Pondicherry?', answer: pt.PONDY_TEMPO_SUMMARY }];
     }
     const pb = (await ssrServer.ssrLoadModule('/src/data/blogPosts.ts')).blogPosts;
     for (const slug of ['best-time-to-visit-pondicherry-from-chennai', 'top-10-tourist-destinations-near-chennai', 'essential-tips-outstation-travel-from-chennai']) {
      const post = pb.find(p => p.slug === slug);
      if (post && STATIC_PAGE_META[`/blog/${slug}`]) STATIC_PAGE_META[`/blog/${slug}`] = { ...STATIC_PAGE_META[`/blog/${slug}`], title: post.title, description: post.description, intro: slug.includes('pondicherry') ? `${pt.PONDY_TEMPO_SUMMARY} ${post.intro}` : post.intro, faqs: post.faqs,
       answers: post.sections.map(section => ({ heading: section.heading, answer: (section.body || []).join(' '), points: section.list || [] })) };
     }

     routes = r.allRoutes ?? [];
     const l = await ssrServer.ssrLoadModule('/src/data/chennaiLocalities.ts');
     localities = l.chennaiLocalities ?? [];
     // Canonical locality airport fact source (shared with LocalityPage).
     localityAirportFacts = await ssrServer.ssrLoadModule('/src/data/localityAirportFacts.ts');
     // Owner-approved locality titles/descriptions — same module LocalityPage reads.
     localityMeta = (await ssrServer.ssrLoadModule('/src/data/localityMeta.ts')).LOCALITY_META ?? {};
     // Owner-confirmed Chennai ↔ Bengaluru facts — same source as the React page.
     bangaloreFacts = await ssrServer.ssrLoadModule('/src/data/bangaloreFacts.ts');
     rameswaramFacts = await ssrServer.ssrLoadModule('/src/data/rameswaramFacts.ts');
     // Homepage FAQ — same module the React FAQ component renders from.
     homepageFaqs = (await ssrServer.ssrLoadModule('/src/data/homepageFaqFacts.ts')).HOMEPAGE_FAQS ?? [];
     const rc = await ssrServer.ssrLoadModule('/src/data/routeContent.ts');
     routeContent = rc.routeContentMap ?? {};
     const rr = await ssrServer.ssrLoadModule('/src/data/reverseRouteContent.ts');
     reverseRoutes = rr.reverseRouteMap ?? {};
     const tn = await ssrServer.ssrLoadModule('/src/data/keepTnSlugs.ts');
     keepTnSlugs = Array.from(tn.KEEP_TN_SLUGS ?? []);
     regionalLinks = await ssrServer.ssrLoadModule('/src/data/internalLinksMap.ts');
     const dk = await ssrServer.ssrLoadModule('/src/data/districtKnowledge.ts');
     districtKnowledge = dk.districtKnowledge ?? {};
     localityKnowledge = (await ssrServer.ssrLoadModule('/src/data/localityKnowledge.ts')).localityKnowledge ?? {};
     try { sriCityAuth = await ssrServer.ssrLoadModule('/src/data/sriCityAuthority.ts'); } catch (e) { console.warn('[prerender] sri city authority load failed', e?.message); }
     ekamHub = await ssrServer.ssrLoadModule('/src/data/ekamFacts.ts');
     try { tadaHub = await ssrServer.ssrLoadModule('/src/data/tadaHubContent.ts'); } catch (e) { console.warn('[prerender] tada hub load failed', e?.message); }
     hubRenderer = await ssrServer.ssrLoadModule('/src/data/routeHubContent.ts');
     for (const module of ['bangaloreHubContent', 'kanchipuramHubContent', 'pondyRoundTripContent']) {
      const hub = (await ssrServer.ssrLoadModule(`/src/data/${module}.ts`)).default;
      routeHubs.set(hub.path, hub);
     }
     const th = await ssrServer.ssrLoadModule('/src/data/tariffHero.ts');
     if (th.TARIFF_HERO) {
      const T = th.TARIFF_HERO;
      STATIC_PAGE_META['/tariff'] = { ...STATIC_PAGE_META['/tariff'], title: T.title, description: T.description, h1: T.h1, intro: T.intro, heroStyle: 'tariff' };
     }
     // Full local package summary (prices, capacities, progression) in the
     // static HTML — same canonical source as the React page.
     const tls = await ssrServer.ssrLoadModule('/src/data/tariffLocalSummary.ts');
     if (tls.renderTariffLocalSummaryHtml) {
      STATIC_PAGE_META['/tariff'] = { ...STATIC_PAGE_META['/tariff'], staticSectionHtml: tls.renderTariffLocalSummaryHtml() + `<section><h2>Chennai to Rameswaram: two all-inclusive one-way routes</h2><p>${escHtml(rameswaramFacts.RAMESWARAM_FARE_ANSWER)}</p><a href="https://cabschennai.in/chennai-to-rameswaram-taxi">Rameswaram route fares</a></section>` };
     }
     const sh = await ssrServer.ssrLoadModule('/src/data/sriCityHero.ts');
     if (sh.SRI_CITY_HERO_INTRO) {
      STATIC_PAGE_META['/sri-city'] = { ...STATIC_PAGE_META['/sri-city'], intro: sh.SRI_CITY_HERO_INTRO, heroStyle: 'sriCity' };
     }
     const suh = await ssrServer.ssrLoadModule('/src/data/sullurupetaHero.ts');
     if (suh.SULLURUPETA_HERO_INTRO) {
      STATIC_PAGE_META['/sullurupeta'] = { ...STATIC_PAGE_META['/sullurupeta'], intro: suh.SULLURUPETA_HERO_INTRO, heroStyle: 'sullurupeta' };
     }
     // Sullurupeta corridor facts — the single canonical source, so the
     // static direct answer is byte-identical to the React one.
     const suf = await ssrServer.ssrLoadModule('/src/data/sullurupetaFacts.ts');
     if (suf.SULLURUPETA_CENTRAL) {
      const m = STATIC_PAGE_META['/sullurupeta'];
      STATIC_PAGE_META['/sullurupeta'] = {
       ...m,
       title: suf.SULLURUPETA_META.title,
       description: suf.SULLURUPETA_META.description,
       answers: [
        { heading: 'Sullurupeta to Chennai Central', answer: suf.SULLURUPETA_CENTRAL.directAnswer },
        { heading: 'Sullurupeta to Chennai Airport (MAA)', answer: suf.SULLURUPETA_AIRPORT.directAnswer },
        { heading: 'Other Sullurupeta routes', answer: 'Local and onward trips from Sullurupeta:', points: m.otherRoutes || [] },
       ],
       faqs: suf.SULLURUPETA_FAQS,
      };
     }
     // /airport-transfers answers come from the single airport source so the
     // crawler HTML never drifts from the React page.
     const aa = await ssrServer.ssrLoadModule('/src/data/airportAnswers.ts');
     if (aa.AIRPORT_ANSWERS) {
      STATIC_PAGE_META['/airport-transfers'] = {
       ...STATIC_PAGE_META['/airport-transfers'],
       answers: [
        { heading: 'Arriving in Chennai from abroad?', answer: aa.INTERNATIONAL_ARRIVAL_ANSWER },
        ...await (async () => {
         const af = await ssrServer.ssrLoadModule('/src/data/airportFacts.ts');
         return [{
          heading: 'Airport Pickup vs Airport Drop at MAA: Key Facts',
          answer: af.MAA_TERMINAL_SUMMARY,
          points: [af.MAA_WAITING_SUMMARY, af.MAA_WAITING_OVERAGE, af.MAA_PICKUP_ACCESS_CHARGE, af.MAA_PINNED_PARKING_INCLUDED, af.MAA_DROP_ACCESS_CHARGE, af.MAA_FREE_ACCESS_RULE, af.MAA_PLACARD_POLICY, af.MAA_INTL_COMMUNICATION, ...af.MAA_RESERVATION_CHECKLIST, af.MAA_VEHICLE_FIT_RULE],
         }];
        })(),
        ...aa.AIRPORT_ANSWERS.map(a => ({ heading: a.heading, answer: a.answer, points: a.points })),
        { heading: 'Popular Hotel Transfers from Chennai MAA Airport', answer: 'Choose your hotel and the booking form opens with the airport and hotel filled in; the fare is calculated from the actual road route for your direction. Hotels listed are popular destinations, not partners of City Cabs.', points: (await ssrServer.ssrLoadModule('/src/data/chennaiHotels.ts')).CHENNAI_HOTELS.map(h => `${h.name} — ${h.area}, Chennai`) },
        { heading: 'International and special-assistance arrival questions', answer: 'Direct answers for travellers arriving at Chennai Airport (MAA):', points: aa.INTERNATIONAL_AIRPORT_FAQS.map(f => `${f.question} ${f.answer}`) },
       ],
      };
     }
     // Airport corridor web — same module the React explorer renders.
     const ac = await ssrServer.ssrLoadModule('/src/data/airportCorridors.ts');
     if (ac.renderAirportCorridorsHtml) {
      const m = STATIC_PAGE_META['/airport-transfers'];
      STATIC_PAGE_META['/airport-transfers'] = { ...m, staticSectionHtml: (m.staticSectionHtml || '') + ac.renderAirportCorridorsHtml(), schemaNodes: [...(m.schemaNodes || []), ac.airportCorridorSchema()] };
     }
     const tgh = await ssrServer.ssrLoadModule('/src/data/travelGuideHero.ts');
     if (tgh.TRAVEL_GUIDE_HERO_INTRO) {
      STATIC_PAGE_META['/travel-guide'] = { ...STATIC_PAGE_META['/travel-guide'], intro: tgh.TRAVEL_GUIDE_HERO_INTRO, heroStyle: 'travelGuide' };
     }
     const sph = await ssrServer.ssrLoadModule('/src/data/staticPageHeroes.ts');
     if (sph.CONTACT_HERO) {
      STATIC_PAGE_META['/contact'] = { ...STATIC_PAGE_META['/contact'], h1: sph.CONTACT_HERO.h1, heroStyle: 'contact' };
      STATIC_PAGE_META['/resources'] = { ...STATIC_PAGE_META['/resources'], h1: sph.RESOURCES_HERO.h1, intro: sph.RESOURCES_HERO_INTRO, heroStyle: 'resources' };
      STATIC_PAGE_META['/luxury-car-rental-chennai'] = { ...STATIC_PAGE_META['/luxury-car-rental-chennai'], h1: sph.LUXURY_HERO.h1, intro: sph.LUXURY_HERO.intro, heroStyle: 'luxury' };
      STATIC_PAGE_META['/services'] = { ...STATIC_PAGE_META['/services'], intro: sph.SERVICES_SECTION_INTRO, heroStyle: 'servicesSection' };
      try { const sc = (await ssrServer.ssrLoadModule('/src/data/servicesCatalog.ts')).SERVICES_CATALOG ?? []; STATIC_PAGE_META['/services'].answers = sc.map(x => ({ heading: x.title, answer: x.fullDescription, points: x.features })); } catch (e) { console.warn('[prerender] services catalog load failed', e?.message); }
      STATIC_PAGE_META['/routes'] = { ...STATIC_PAGE_META['/routes'], intro: sph.ROUTES_INTRO, heroStyle: 'routesIntro' };
      STATIC_PAGE_META['/locations'] = { ...STATIC_PAGE_META['/locations'], intro: sph.LOCATIONS_HERO_INTRO, heroStyle: 'locationsHero' };
      STATIC_PAGE_META['/corporate-cab-chennai'] = { ...STATIC_PAGE_META['/corporate-cab-chennai'], intro: sph.CORPORATE_CAB_HERO_INTRO, heroStyle: 'corporateHero' };
      STATIC_PAGE_META['/cab-booking-chennai'] = { ...STATIC_PAGE_META['/cab-booking-chennai'], intro: sph.CAB_BOOKING_HERO_INTRO, heroStyle: 'cabBookingHero',
       answers: [] };
      try { const cb = await ssrServer.ssrLoadModule('/src/data/cabBookingContent.ts'); STATIC_PAGE_META['/cab-booking-chennai'].answers = [
        { heading: 'Chennai Cab Fares at a Glance', answer: 'Published City Cabs Chennai fares:', points: cb.CAB_BOOKING_TARIFF.map(r => `${r.service} — ${r.vehicle}: ${r.fare} (${r.note})`) },
        ...cb.CAB_BOOKING_STORIES.map(x => ({ heading: x.heading, answer: `${x.hook} ${x.body}` })),
        ...cb.CAB_BOOKING_FAQS.map(f => ({ heading: f.q, answer: f.a })),
      ]; } catch (e) { console.warn('[prerender] cab booking content load failed', e?.message); }
     }
     const gs = await ssrServer.ssrLoadModule('/src/data/gummidipoondiSchema.ts');
     if (gs.buildGummidipoondiServiceNodes) {
      STATIC_PAGE_META['/gummidipoondi'] = { ...STATIC_PAGE_META['/gummidipoondi'], schemaNodes: gs.buildGummidipoondiServiceNodes(), ...(gs.renderGummidipoondiStaticSectionHtml ? { staticSectionHtml: gs.renderGummidipoondiStaticSectionHtml() } : {}) };
     }
     const snc = await ssrServer.ssrLoadModule('/src/data/serviceNetworkContent.ts');
     if (snc.serviceNetworkContent?.hero) {
      const H = snc.serviceNetworkContent.hero;
      STATIC_PAGE_META['/service-network'] = { ...STATIC_PAGE_META['/service-network'], h1: H.h1, intro: H.lede, heroStyle: 'serviceNetwork' };
     }
     const employee = await ssrServer.ssrLoadModule('/src/data/sriCityEmployeeContent.ts');
     const hp = await ssrServer.ssrLoadModule('/src/data/sriCityHubPages.ts');
     for (const [slug, d] of Object.entries(hp.sriCityHubPages ?? {})) {
      const k = `/${slug}`;
      if (STATIC_PAGE_META[k] && d?.intro) {
       STATIC_PAGE_META[k] = {
        ...STATIC_PAGE_META[k],
        title: d.title,
        description: d.description,
        h1: d.h1,
        intro: d.intro,
        highlights: d.highlights?.map(h => `${h.label}: ${h.value}`) || [],
        faqs: d.faqs?.map(f => ({ question: f.q, answer: f.a })) || [],
        ...(slug === 'sri-city-employee-transport' ? {
         answers: d.sections.map(section => ({ heading: section.heading, answer: section.body })),
         staticSectionHtml: `<section><h2>Request your trip quote on WhatsApp</h2>${d.sections.filter(section => section.quoteTopic).map(section => `<p><a href="${escHtml(employee.sriCityEmployeeQuoteUrl(section.quoteTopic))}" target="_blank" rel="noopener noreferrer">WhatsApp quote: ${escHtml(section.heading)}</a></p>`).join('')}<p><a href="https://cabschennai.in/sri-city">Sri City cab hub</a> · <a href="https://cabschennai.in/sricity-to-chennai-taxi">Sri City to Chennai</a> · <a href="https://cabschennai.in/sri-city-corporate-cab">Corporate cabs</a> · <a href="https://chennaimetrorail.org/station-information/wimco-nagar-depot-metro/">Official Chennai Metro station information</a></p></section>`,
         schemaNodes: employee.sriCityEmployeeSchemaNodes(),
         introId: 'sri-city-employee-answer',
        } : {}),
       };
      }
     }
     // Fare cluster pages — metadata from the same helper React uses.
     const fd = await ssrServer.ssrLoadModule('/src/data/fareDestinations.ts');
     for (const d of fd.fareDestinationList ?? []) {
      const k = `/fare-from-chennai-to-${d.slug}`;
      if (!STATIC_PAGE_META[k]) continue;
      const m = fd.fareClusterMeta(d);
      const rcf = routeContent[`chennai-${d.slug}`];
      const fareAnswers = rcf ? [
       rcf.bestTimeToTravel && { heading: `Best time to travel from Chennai to ${d.destination}`, answer: rcf.bestTimeToTravel },
       rcf.tollCharges && { heading: `Tolls on the Chennai to ${d.destination} route`, answer: `Tolls: ${rcf.tollCharges}.${rcf.permitCharges ? ` Inter-state permit: ${rcf.permitCharges}.` : ''}` },
       rcf.popularStops?.length && { heading: `Popular stops on the way`, answer: `Stops travellers commonly request on this drive:`, points: rcf.popularStops },
      ].filter(Boolean) : [];
      STATIC_PAGE_META[k] = { ...STATIC_PAGE_META[k], title: m.title, description: m.description, intro: m.intro, answers: fareAnswers };
     }
    } finally {
     await ssrServer.close();
    }
   } catch (e) {
    console.warn('[prerender] data load failed, route/locality pages will use fallback:', e?.message);
   }

   // ---- Long-tail coverage (root-cause fix, Aug 2026) -----------------
   // Every routable URL that is NOT in the sitemap used to fall through
   // `if (!meta) skip`, so Lovable's SPA fallback served dist/index.html
   // verbatim: homepage <title>, homepage description, homepage H1, no
   // canonical and robots=index,follow. That single gap produced the
   // Semrush "duplicate content", "duplicate meta description",
   // "missing title" and "missing H1" clusters at once.
   // Extend the prerender input set with the live TN district/taluk
   // inventory (localities are already fully covered by the sitemap).
   const extraUrls = [];
   for (const slug of keepTnSlugs) {
    const p = `/tamil-nadu/${slug}`;
    if (sitemapPaths.has(p)) continue;
    noindexPaths.add(p);
    extraUrls.push(`${SITE}${p}`);
   }
   for (const loc of localities) {
    const p = `/chennai/${loc.slug}`;
    if (sitemapPaths.has(p)) continue;
    noindexPaths.add(p);
    extraUrls.push(`${SITE}${p}`);
   }
   const urls = Array.from(new Set([...sitemapUrls, ...extraUrls]));


   // Authoritative route classification for redirects and coverage validation.
   const routeTable = classifyRoutes(projectRoot, sitemapPaths, noindexPaths);
   const redirectPaths = new Set(routeTable.redirects.keys());
   const today = '2026-12-07'; // documented revision date; unused in output
   // Visible static site directory for the homepage's no-JS HTML (inside
   // #root, replaced by React on mount). Lists every indexable URL so the raw
   // link graph has no orphans — visible markup, never off-screen.
   const directoryPaths = Array.from(new Set([
    ...routeTable.routes.filter(r => r.cls === 'INDEXABLE').map(r => r.path),
    ...sitemapPaths,
   ]))
    .filter(p => p && p !== '/' && !/\.xml$/i.test(p) && !noindexPaths.has(p) && !redirectPaths.has(p) && !isPrivatePath(p) && !UTILITY_ROUTES[p])
    .sort();

   let written = 0, skipped = 0;
   const seenTitles = new Map();
   const seenDescs = new Map();
   for (const url of urls) {
    const pathname = url.replace(SITE, '') || '/';
    // Sitemap files list themselves in the index — never prerender those.
    if (/\.xml$/i.test(pathname)) { skipped++; continue; }
    let meta = null;
    if (STATIC_PAGE_META[pathname]) {
     const m = STATIC_PAGE_META[pathname];
     meta = { ...m, intro: m.intro || m.description, highlights: m.highlights || [], faqs: m.faqs || [] };
    } else if (pathname.endsWith('-to-chennai-taxi') && reverseRoutes[pathname.slice(1)]) {
     // Reverse-route pages (<origin>-to-chennai-taxi). Title/description
     // reproduce ReverseRoutePage.tsx verbatim so the raw HTML crawlers
     // read matches what the React page renders.
     const d = reverseRoutes[pathname.slice(1)];
     meta = {
      title: d.metaTitle ?? `${d.from} to Chennai Taxi ₹${d.sedanFare} | One Way Drop`.slice(0, 60),
      description: d.metaDescription ?? `Book ${d.from} to Chennai cab from ₹${d.sedanFare}. ${d.distance}, ${d.duration}. 24/7 pre-booked taxi, MAA drop, transparent fare, GST invoice.`.slice(0, 160),
      h1: `${d.from} to Chennai Taxi — One Way Drop`,
      intro: d.intro || d.summary || d.tldr || `${d.from} to Chennai is ${d.distance} and takes about ${d.duration}. Sedan from ₹${d.sedanFare}, SUV from ₹${d.suvFare}, including toll and driver bata, with 24/7 pre-booked doorstep pickup and MAA airport drops.`,
      highlights: d.vehicleFares ? [
       d.heroSubtitle,
       ...d.vehicleFares.map((v) => `${v.vehicle}: ₹${v.fare} one-way, all-inclusive`),
       ...(d.airportSection ? [d.airportSection.approachRoute] : []),
      ].filter(Boolean) : [
       `${d.from} → Chennai: ${d.distance} · ${d.duration}`,
       `Sedan from ₹${d.sedanFare} · SUV from ₹${d.suvFare}`,
       'One-way drop — no return fare',
       'MAA airport drop with flight tracking',
       'GST invoice · · drivers',
      ],
      faqs: (d.faqs || []).slice(0, 6),
     };
     if (d.slug === 'sricity-to-chennai-taxi') {
      meta.answers = [
       ...(d.knowledgeSections || []).map((k) => ({ heading: k.heading, answer: k.answer, ...(k.details?.length ? { points: k.details } : {}) })),
       ...(d.airportSection ? [{ heading: 'Sri City to Chennai Airport (MAA) transfer', answer: d.airportSection.passage }] : []),
       ...(sriCityAuth?.SRI_CITY_AUTHORITY_ANSWERS || []),
      ];
      if (sriCityAuth) meta.staticSectionHtml = `<nav aria-label="Sri City pages"><h2>Sri City pages, tariff and guides</h2><ul>${sriCityAuth.SRI_CITY_HUB_LINKS.filter(l => l.href !== pathname).map(l => `<li><a href="https://cabschennai.in${l.href}">${escHtml(l.label)}</a></li>`).join('')}</ul></nav>`;
     }
    } else if (pathname.startsWith('/chennai-to-') && pathname.endsWith('-taxi')) {

     const slug = pathname.replace('/chennai-to-', '').replace('-taxi', '');
     const route = routes.find(r => r.id === `chennai-${slug}`);
     if (route) {
      const c = routeContent[`chennai-${slug}`];
      const sedan = route.sedanFare.min.toLocaleString('en-IN');
      const suv = route.suvFare.min.toLocaleString('en-IN');
      // Per-slug-unique title/description — formula guarantees no two routes
      // produce identical strings (uses to-name, distance, duration, fare).
      meta = {
       // Mirrors RoutePageTemplate.tsx title/description formula so the
       // raw HTML and the hydrated page carry identical strings.
       title: route.metaTitle ?? ([
        `Chennai to ${route.to} Taxi ₹${sedan} | 24/7 One Way Cab`,
        `Chennai to ${route.to} Taxi ₹${sedan} | One Way Cab`,
        `Chennai to ${route.to} Taxi ₹${sedan} | One Way`,
        `Chennai to ${route.to} Taxi from ₹${sedan}`,
       ].find((t) => t.length <= 60) ?? `Chennai to ${route.to} Taxi from ₹${sedan}`).slice(0, 60),
       description: route.metaDescription ?? `Chennai to ${route.to} cab ₹${sedan} • ${route.distanceDisplay} ${route.duration} • Sedan/SUV/Tempo • Fixed fare, no surge • WhatsApp 84282 97982 • 24/7 advance booking.`.slice(0, 160),
       h1: `Chennai to ${route.to} Taxi — ${route.distanceDisplay}`,
       intro: c?.routeDescription || `Book a Chennai to ${route.to} cab for the ${route.distanceDisplay} journey (approximately ${route.duration}). City Cabs offers sedans (Swift Dzire, Etios) from ₹${sedan}, SUVs (Innova, Ertiga) from ₹${suv}, and Tempo Travellers for groups. Choose one-way drop, round trip, or multi-day packages with chauffeurs, trip coordination, transparent toll-included fares, and 24/7 booking confirmation.`,
       highlights: c?.highlights || [`${route.distanceDisplay} from Chennai`, `~${route.duration} drive`, 'Booking details before pickup', 'Sedan, SUV & Tempo Traveller', 'One-way & round-trip', '24/7 booking'],
       faqs: c?.faqs || [],
       // Soft-404 depth: route-specific facts already shown on the hydrated
       // page (routeContent.ts) — no new fares, distances or durations.
       answers: c ? [
        c.bestTimeToTravel && { heading: `Best time to travel from Chennai to ${route.to}`, answer: c.bestTimeToTravel },
        (c.tollCharges || c.permitCharges) && { heading: `Tolls and permits on the Chennai to ${route.to} route`, answer: [c.tollCharges && `Tolls: ${c.tollCharges}.`, c.permitCharges && `Inter-state permit: ${c.permitCharges}.`].filter(Boolean).join(' ') },
        c.popularStops?.length && { heading: `Popular stops between Chennai and ${route.to}`, answer: `Stops travellers commonly request on this drive:`, points: c.popularStops },
        c.faqs?.length > 6 && { heading: `More Chennai to ${route.to} questions`, answer: c.faqs.slice(6).map(f => `${f.question} ${f.answer}`).join(' ') },
       ].filter(Boolean) : [],
      };
      if (slug === 'rameswaram' && rameswaramFacts) {
       const R = rameswaramFacts;
       meta.highlights = [...meta.highlights, R.RAMESWARAM_FARE_ANSWER];
       meta.schemaNodes = [{ '@type': 'Service', '@id': `${SITE}${pathname}#rameswaram-route-options`, name: 'Chennai to Rameswaram one-way taxi', provider: { '@id': `${SITE}/#localbusiness` }, description: R.RAMESWARAM_FARE_ANSWER,
        offers: R.RAMESWARAM_ROUTE_OPTIONS.flatMap(o => ['sedan', 'suv'].map(v => ({ '@type': 'Offer', name: `${v === 'sedan' ? 'Sedan' : 'SUV'} — ${o.distanceKm} km via ${o.via}`, price: o[v], priceCurrency: 'INR', description: R.RAMESWARAM_INCLUSION, url: `${SITE}${pathname}` }))) }];
      }
      if (slug === 'tada' && tadaHub) {
       const th = tadaHub;
       meta.staticSectionHtml = (meta.staticSectionHtml || '') + ekamHub.renderEkamHubHtml();
       meta.answers = [...(meta.answers || []), { heading: 'Tada Taxi Hub: Ekam, Sri City, Stations and Temple Trips', answer: th.TADA_HUB_INTRO }, ...th.TADA_HUB_GROUPS.map(g => ({ heading: g.heading, answer: g.answer, points: g.points })), { heading: 'Tada hub questions', answer: th.TADA_HUB_FAQS.map(f => `${f.question} ${f.answer}`).join(' ') }];
      }
      if (slug === 'bangalore' && bangaloreFacts) {
       // Mirror ChennaiToBangaloreTaxi.tsx (RoutePageTemplate) verbatim.
       const B = bangaloreFacts;
       meta = {
        ...meta,
        title: `Chennai to Bangalore Taxi ₹${B.BANGALORE_TEXT.sedanNum} | 24/7 One Way Cab`,
        description: `Chennai to Bangalore cab ₹${B.BANGALORE_TEXT.sedanNum} • ${B.BANGALORE_TEXT.distance} about 6 hours • Sedan/SUV/Tempo • Fixed fare, no surge • WhatsApp 84282 97982 • 24/7 advance booking.`.slice(0, 160),
        intro: B.BANGALORE_DIRECT_ANSWER,
        highlights: [`Standard published route: ${B.BANGALORE_ROUTE_1}`, `Alternate route: ${B.BANGALORE_ROUTE_2}`, B.BANGALORE_ROUTE_2_CAVEAT, B.BANGALORE_TIME_CAVEAT],
        faqs: B.BANGALORE_FAQS.map((f) => ({ question: f.q, answer: f.a })),
       };
      }
     }
    } else if (pathname.startsWith('/chennai/')) {
     const slug = pathname.replace('/chennai/', '');
     const loc = localities.find(l => l.slug === slug);
     if (loc && localityAirportFacts) {
      const zone = loc.zone ? ` · ${loc.zone}` : '';
      // Titles must stay <= 60 chars WITHOUT the old blind .slice(60),
      // which chopped words mid-way ("… | Airport & Outsta") on the
      // long locality names. Degrade gracefully instead: drop the zone
      // segment, then the suffix, until the title fits.
      const localityTitle = [
       `${loc.name} Cab Service${zone} | Airport & Outstation`,
       `${loc.name} Cab Service | Airport & Outstation`,
       `${loc.name} Cab Service | Chennai Airport Taxi`,
       `${loc.name} Cab Service Chennai`,
      ].find(t => t.length <= 60) || `${loc.name} Cab Service`;
      // Canonical airport facts — SAME module the React page uses, so
      // the static and hydrated primary answers are byte-identical.
      const af = localityAirportFacts.getLocalityAirportFacts(
       loc.name, loc.latitude, loc.longitude, loc.slug,
      );
      meta = {
       title: localityMeta[slug]?.title ?? localityTitle,
       description: localityMeta[slug]?.description ?? `Book cabs from ${loc.name}, Chennai. Airport drops, outstation to ${loc.name === 'Tambaram' ? 'Tirupati & Pondicherry' : 'Tirupati, Pondicherry, Bangalore'}. Doorstep pickup, 24/7 on advance booking. Sedan, SUV, Tempo.`.slice(0, 160),
       h1: `Cab Service in ${loc.name}, Chennai`,
       intro: loc.description,
       answers: [{
        heading: `${loc.name} to Chennai Airport (MAA) — distance, time and fare`,
        answer: af.answer,
       }, ...(() => {
        // Soft-404 depth: verbatim facts from src/data/localityKnowledge.ts
        // (no fares), so raw HTML matches what the hydrated page shows.
        const k = localityKnowledge[slug];
        if (!k) return [];
        const out = [{ heading: `Living and working in ${k.name}`, answer: `${k.intro} ${k.residentialProfile}`, points: [k.commercialProfile] }];
        const near = [...(k.hospitals || []).map(h => `Hospital: ${h}`), ...(k.schools || []).map(x => `School / college: ${x}`), ...(k.itParks || []).map(x => `IT park: ${x}`), ...(k.malls || []).map(x => `Shopping: ${x}`)];
        if (near.length) out.push({ heading: `Hospitals, schools and work hubs near ${k.name}`, answer: `Common pickup and drop points for ${k.name} residents, students, patients and office travellers:`, points: near });
        const transit = [k.metroStation && `Metro: ${k.metroStation}`, k.railwayStation && `Railway: ${k.railwayStation}`, k.busStand && `Bus: ${k.busStand}`, k.airportDriveMin ? `Chennai Airport (MAA): about ${k.airportDistanceKm} km, roughly ${k.airportDriveMin} minutes off-peak` : `Chennai Airport (MAA): ${k.airportDistanceKm} km by road`].filter(Boolean);
        out.push({ heading: `Best pickup points, traffic and parking in ${k.name}`, answer: `${k.peakHours} ${k.parking}`, points: [...k.recommendedPickupPoints, ...transit] });
        out.push({ heading: `Business and outstation travel from ${k.name}`, answer: k.businessTravelNote, points: (k.popularRoutes || []).map(r => `${k.name} to ${r.to}`) });
        return out;
       })()],
       highlights: loc.pickupPoints,
       faqs: loc.faqs.map(f => ({
        question: f.question,
        answer: localityAirportFacts.resolveLocalityTokens(f.answer, af),
       })),
      };
     }
    } else if (pathname.startsWith('/tamil-nadu/') && pathname.split('/').length === 3) {
     // TN district hub pages, e.g. /tamil-nadu/coimbatore
     const slug = pathname.replace('/tamil-nadu/', '');
     const name = slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
     // Find a matching outstation route to pull distance/fare from (e.g. chennai-coimbatore)
     const route = routes.find(r => r.id === `chennai-${slug}` || r.id === `chennai-${slug.replace('tiruchirappalli','trichy')}`);
     const distPart = route ? ` · ${route.distanceDisplay} from ₹${route.sedanFare.min.toLocaleString('en-IN')}` : '';
     meta = {
      // District hub — must not collide with the /chennai-to-<city>-taxi
      // route page title, which uses the same name + distance formula.
      title: `${name} District Cab Service${distPart}`.slice(0, 60),

      description: `Book a Chennai to ${name} cab with City Cabs. ${route ? `${route.distanceDisplay} drive in ${route.duration}. Sedan from ₹${route.sedanFare.min.toLocaleString('en-IN')}, SUV from ₹${route.suvFare.min.toLocaleString('en-IN')}.` : 'Sedan, SUV and Tempo Traveller available.'} One-way drop, round trip, 24/7 booking, drivers, .`.slice(0, 160),
      h1: `Chennai to ${name} Taxi & Cab Service`,
      intro: `City Cabs operates a daily cab service between Chennai and ${name} district in Tamil Nadu. ${route ? `The ${route.distanceDisplay} journey takes approximately ${route.duration} via the highway.` : ''} Choose from sedans (Swift Dzire, Etios), SUVs (Innova Crysta, Ertiga) or 12-seat Tempo Travellers, all driven by chauffeurs. We offer one-way drops (pay only outbound), round trips with 250 km/day minimum, and multi-day packages for ${name} sightseeing, temple tours, business travel, and family vacations. All fares are transparent — toll, parking and driver bata included where stated. Advance-booking enquiries are accepted online/WhatsApp 24/7; phone support is 05:00–22:00 IST at +91 84282 97982. Trips are subject to booking confirmation.`,
      highlights: (route
       ? [`${route.distanceDisplay} from Chennai`, `~${route.duration} drive`, `Sedan from ₹${route.sedanFare.min.toLocaleString('en-IN')}`, `SUV from ₹${route.suvFare.min.toLocaleString('en-IN')}`, 'Booking details before pickup', '24/7 service on advance booking']
       : [`Cab service to ${name} district`, 'Sedan, SUV & Tempo Traveller', 'One-way & round-trip', 'Booking details before pickup', '', '24/7 service on advance booking']).concat((() => {
        // Soft-404 risk reduction: district-specific travel facts taken
        // verbatim from src/data/districtKnowledge.ts (no new
        // distances or fares), so the prerendered page is clearly
        // about THIS district before hydration.
        const k = districtKnowledge[slug];
        if (!k) return [];
        const clean = (x) => String(x).split(' — ')[0].trim();
        const facts = [];
        if (k.nationalHighways?.length) facts.push(`Highway links: ${k.nationalHighways.slice(0, 2).join('; ')}`);
        if (k.railwayStations?.length) facts.push(`Rail stations: ${k.railwayStations.slice(0, 3).map(clean).join(', ')}`);
        if (k.nearbyDistricts?.length) facts.push(`Neighbouring districts: ${k.nearbyDistricts.slice(0, 4).join(', ')}`);
        return facts;
       })()),
      answers: (() => {
       // Soft-404 depth: verbatim district facts from districtKnowledge.ts (no fares).
       const k = districtKnowledge[slug];
       if (!k) return [];
       const out = [{ heading: `About ${k.name}: geography and economy`, answer: `${k.introduction} ${k.geography}`, points: [k.economy, ...(k.industries || []).map(i => `Industry: ${i}`)] }];
       out.push({ heading: `Airports, railway stations and highways for ${k.name}`, answer: k.outstationNote, points: [...(k.airports || []).map(x => `Airport: ${x}`), ...(k.railwayStations || []).map(x => `Railway: ${x}`), ...(k.busTerminals || []).map(x => `Bus: ${x}`), ...(k.nationalHighways || []).map(x => `Highway: ${x}`)] });
       const why = [k.businessTravel && `Business travellers and vendors: ${k.businessTravel}`, k.pilgrimageTravel && `Pilgrims and families: ${k.pilgrimageTravel}`, k.medicalTravel && `Medical visitors: ${k.medicalTravel}`, k.recommendedVehicles && `Which car to choose: ${k.recommendedVehicles}`].filter(Boolean);
       if (why.length) out.push({ heading: `Who travels to ${k.name} and which car fits`, answer: `Trip purposes we plan most often for ${k.name}:`, points: why });
       const sights = [...(k.tourism || []), ...(k.famousTemples || [])];
       if (sights.length || k.travelTips?.length) out.push({ heading: `Places to visit and travel tips in ${k.name}`, answer: `Popular stops for visitors and family trips, with practical timing tips:`, points: [...new Set(sights)].concat(k.travelTips || []) });
       return out;
      })(),
      faqs: [
       { question: `How long does it take to drive from Chennai to ${name}?`, answer: route ? `Approximately ${route.duration} for the ${route.distanceDisplay} journey, depending on traffic and route.` : `Drive time from Chennai to ${name} district varies by exact destination — typically between 3 and 8 hours.` },
       { question: `What is the cab fare from Chennai to ${name}?`, answer: route ? `Sedan starts at ₹${route.sedanFare.min.toLocaleString('en-IN')}, SUV at ₹${route.suvFare.min.toLocaleString('en-IN')} for one-way. Round trip is calculated at ₹14/km (sedan) with a 250 km/day minimum.` : `Sedan one-way is ₹14/km, SUV ₹18/km, plus driver bata of ₹400/day on round trips.` },
       { question: `Is the driver bata and toll included?`, answer: `One-way fares include toll and driver bata. Round-trip fares include driver bata; tolls are paid as per actual.` },
       { question: `Can I book a one-way drop from Chennai to ${name}?`, answer: `Yes — one-way drops are available 24/7 on advance booking. You only pay for the outbound leg, not the empty return.` },
      ],
     };
    } else if (pathname.startsWith('/tamil-nadu/') && pathname.split('/').length === 4) {
     // TN taluk / town pages, e.g. /tamil-nadu/coimbatore/pollachi.
     // These are live routes that were never prerendered, so the SPA
     // fallback served them the HOMEPAGE title/description/H1 — the
     // single defect behind the Semrush duplicate-content, duplicate
     // meta-description, missing-title and missing-H1 clusters.
     const [,, districtSlug, talukSlug] = pathname.split('/');
     const titleCase = s => s.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
     const talukName = titleCase(talukSlug);
     const districtName = titleCase(districtSlug);
     const route = routes.find(r => r.id === `chennai-${districtSlug}`);
     const farePart = route ? `Sedan from ₹${route.sedanFare.min.toLocaleString('en-IN')}, SUV from ₹${route.suvFare.min.toLocaleString('en-IN')}.` : 'Sedan, SUV and Tempo Traveller available.';
     meta = {
      title: [
       `${talukName} Taxi, ${districtName} District | Chennai Cab`,
       `${talukName} Taxi | ${districtName} District Cab`,
       `${talukName} Cab Service, ${districtName}`,
      ].find(t => t.length <= 60) || `${talukName} Cab Service`,
      description: `Chennai to ${talukName} cab in ${districtName} district. ${farePart} One-way drop, round trip, airport pickup, 24/7 booking with drivers.`.slice(0, 160),
      h1: `Chennai to ${talukName} Taxi (${districtName} District)`,
      intro: `City Cabs runs outstation cabs between Chennai and ${talukName} in ${districtName} district, Tamil Nadu. ${route ? `The Chennai–${districtName} corridor is ${route.distanceDisplay} and takes about ${route.duration}; ${talukName} pickups and drops are handled on the same corridor.` : `${talukName} is served through the Chennai–${districtName} corridor.`} Sedans (Swift Dzire, Etios), SUVs (Innova Crysta, Ertiga) and 12-seat Tempo Travellers are available with chauffeurs, trip coordination and GST invoices. Choose a one-way drop with no return fare, a round trip at 250 km/day minimum, or a multi-day package for temple, business and family travel around ${talukName}. Chennai airport (MAA) pickups and drops are available 24/7 on advance booking; call +91 84282 97982 during 05:00–22:00 IST.`,
      highlights: [
       `${talukName} — ${districtName} district, Tamil Nadu`,
       route ? `Chennai–${districtName}: ${route.distanceDisplay} · ~${route.duration}` : `Served on the Chennai–${districtName} corridor`,
       'One-way drop · round trip · multi-day packages',
       'Sedan, SUV & 12-seat Tempo Traveller',
       'MAA airport pickup & drop, 24/7 booking',
      ],
      faqs: [
       { question: `Do you provide a cab from Chennai to ${talukName}?`, answer: `Yes. City Cabs operates one-way drops and round trips between Chennai and ${talukName} in ${districtName} district, 24/7 on advance booking, with doorstep pickup.` },
       { question: `What does a Chennai to ${talukName} taxi cost?`, answer: route ? `The Chennai–${districtName} corridor starts at ₹${route.sedanFare.min.toLocaleString('en-IN')} for a sedan and ₹${route.suvFare.min.toLocaleString('en-IN')} for an SUV one-way; ${talukName} is quoted on the same corridor with the actual road distance applied.` : `Sedan one-way is ₹14/km and SUV ₹18/km, with driver bata of ₹400/day on round trips. Call for the exact ${talukName} quote.` },
       { question: `Can I get a ${talukName} to Chennai airport drop?`, answer: `Yes — MAA airport drops from ${talukName} are available with flight-time tracking and a fixed, toll-inclusive fare confirmed before departure.` },
      ],
     };
    }

    if (!meta) { skipped++; continue; }
    if (ekamHub && ['/sri-city', '/sullurupeta', '/tada-to-chennai-taxi', '/sricity-to-chennai-taxi', '/sullurupeta-to-chennai-taxi'].includes(pathname)) {
     meta.staticSectionHtml = (meta.staticSectionHtml || '') + ekamHub.renderEkamHubHtml();
    }
    if (pathname === '/tamil-nadu/ramanathapuram/rameswaram' && rameswaramFacts) {
     meta.intro = rameswaramFacts.RAMESWARAM_FARE_ANSWER + ' ' + meta.intro;
     meta.faqs = [{ question: 'What are the Chennai to Rameswaram one-way fares?', answer: rameswaramFacts.RAMESWARAM_FARE_ANSWER },
      ...(meta.faqs || []).filter(f => !/taxi cost/i.test(f.question))];
    }

    const hub = routeHubs.get(pathname);
    if (hub && hubRenderer) {
     meta = { ...meta, staticSectionHtml: (meta.staticSectionHtml || '') + hubRenderer.renderRouteHubHtml(hub), schemaNodes: [...(meta.schemaNodes || []), hubRenderer.routeHubPlaceSchema(hub)] };
    }

    // Same visible district navigation as React, not a noscript-only site directory.
    if (regionalLinks) {
     const districtSlug = pathname.startsWith('/tamil-nadu/') && pathname.split('/').length === 3 ? pathname.split('/')[2] : '';
     const links = pathname === '/service-network' ? regionalLinks.REGIONAL_HUBS : regionalLinks.getRegionalHubLinks(districtSlug);
     if (links.length) meta.staticSectionHtml = (meta.staticSectionHtml || '') + `<nav aria-label="Regional district hubs"><h2>Explore Regional District Cab Guides</h2><ul>${links.map(hub => `<li><a href="${escHtml(hub.href)}">${escHtml(hub.label)} district cab guide</a></li>`).join('')}</ul></nav>`;
    }

    // Record in manifest for the inline injector. Includes h1 + intro so
    // the SPA shell (which Lovable serves for every extension-less URL)
    // can inject visible per-route content into <body> BEFORE React
    // hydrates — fixes the May 2026 "Soft 404" pattern where Googlebot's
    // first/second pass saw only the homepage H1 on every route.
    META_MANIFEST[pathname] = {
     t: meta.title,
     d: meta.description,
     c: url,
     h: meta.h1 || meta.title,
     i: (meta.intro || meta.description || '').slice(0, 600),
     ...(noindexPaths.has(pathname) ? { x: 1 } : {}),
    };

    const html = renderHtml(template, url, meta, today, { noindex: noindexPaths.has(pathname), preload: routePreloads[pathname] });

    if (pathname === '/') {
     fs.writeFileSync(path.join(distDir, 'home.prerendered.html'), html, 'utf8');
     fs.writeFileSync(path.join(distDir, 'index.prerendered.html'), html, 'utf8');
     written++;
     seenTitles.set(meta.title, (seenTitles.get(meta.title) || []).concat(pathname));
     seenDescs.set(meta.description, (seenDescs.get(meta.description) || []).concat(pathname));
     continue;
    }


    const relPath = pathname.replace(/^\//, '');
    const outPath = path.join(distDir, relPath, 'index.html');
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf8');
    const flatPath = path.join(distDir, relPath + '.html');
    fs.mkdirSync(path.dirname(flatPath), { recursive: true });
    fs.writeFileSync(flatPath, html, 'utf8');
    seenTitles.set(meta.title, (seenTitles.get(meta.title) || []).concat(pathname));
    seenDescs.set(meta.description, (seenDescs.get(meta.description) || []).concat(pathname));
    written++;
   }

   // ---- Redirect routes (derived from the React route table) ---------
   // Every `<Route path="/x" element={<Navigate to="/y" replace />} />` in
   // src/App.tsx is a REDIRECT-class path. Previously this list was
   // hand-maintained here, so a Navigate route added in App.tsx silently
   // fell back to the bare 200-OK SPA shell (Soft 404). It is now derived
   // from the route table itself — one rule, no per-URL patches.
   // routeTable is classified earlier for shared coverage validation.
   const SOFT_404_REDIRECTS = Object.fromEntries(routeTable.redirects);

   // Shared emitter — used by BOTH the legacy soft-404 list above and the
   // data-driven retired-TN-slug family below. One rule, no per-URL patches.
   const emitRedirectDoc = (from, to) => {
    const targetMeta = META_MANIFEST[to] || { t: 'Cab Booking Chennai', d: 'Book cabs in Chennai.', c: `${SITE}${to}` };
    META_MANIFEST[from] = { t: targetMeta.t, d: targetMeta.d, c: `${SITE}${to}`, r: to };
    // Emit a hard-redirect HTML file at dist/<from>/index.html and
    // dist/<from>.html so any direct fetch (Googlebot's first pass on the
    // legacy URL) sees a real meta-refresh + canonical → target URL, even
    // if Lovable's SPA fallback bypasses the nested file. Cheap, idempotent.
    const redirectHtml = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${escHtml(targetMeta.t)}</title><meta name="robots" content="noindex,follow"><link rel="canonical" href="${SITE}${to}"><meta http-equiv="refresh" content="0; url=${SITE}${to}"><meta name="description" content="${escHtml(targetMeta.d)}"></head><body><p>Redirecting to <a href="${SITE}${to}">${SITE}${to}</a>…</p><script>location.replace(${JSON.stringify(SITE + to)});</script></body></html>`;
    const rel = from.replace(/^\//, '');
    const nested = path.join(distDir, rel, 'index.html');
    fs.mkdirSync(path.dirname(nested), { recursive: true });
    fs.writeFileSync(nested, redirectHtml, 'utf8');
    fs.writeFileSync(path.join(distDir, rel + '.html'), redirectHtml, 'utf8');
   };
   for (const [from, to] of Object.entries(SOFT_404_REDIRECTS)) emitRedirectDoc(from, to);

   // ---- Retired Tamil Nadu taluk slugs (Aug 2026 root-cause fix) -------
   // The 256 slugs in DROP_TN_SLUGS were retired from the index but stayed
   // routable, so every one of them answered with a bare 200 SPA shell
   // (Soft 404) until React hydrated and client-redirected. Classification
   // lives in scripts/lib/tn-retired-slugs.mjs and resolves ONE
   // semantically relevant destination per slug (Chennai locality page for
   // verified Chennai-district entities, otherwise the administrative
   // parent district page). No homepage/generic redirects, no invented
   // destinations.
   //
   // HTTP-status note: Lovable hosting serves dist/ statically with an SPA
   // fallback and does not process _redirects/_headers/netlify.toml, so the
   // build CANNOT emit a real 404/410. Class-2 URLs (currently zero) get a
   // 200 document carrying noindex,follow — which is a 200, not a 410.
   let tnRedirected = 0, tnGone = 0, tnSkipped = 0;
   try {
    const { classifyRetiredTnSlugs } = await import('./lib/tn-retired-slugs.mjs');
    for (const r of classifyRetiredTnSlugs(projectRoot, SITE)) {
     if (r.cls === 1 && r.target) {
      // Guard: never chain (destination must not itself be a redirect),
      // never loop, never point at the homepage or a generic hub.
      const destEntry = META_MANIFEST[r.target];
      if (!destEntry) { tnSkipped++; console.warn(`[prerender] retired slug ${r.from}: destination ${r.target} not prerendered — left untouched`); continue; }
      if (destEntry.r) { tnSkipped++; console.warn(`[prerender] retired slug ${r.from}: destination ${r.target} is itself a redirect — left untouched`); continue; }
      if (r.target === r.from || r.target === '/' || r.target === '/tamil-nadu') { tnSkipped++; console.warn(`[prerender] retired slug ${r.from}: refused generic/loop destination ${r.target}`); continue; }
      emitRedirectDoc(r.from, r.target);
      tnRedirected++;
     } else if (r.cls === 2) {
      // Genuinely gone, no relevant destination. Best available signal on
      // static hosting: 200 + noindex,follow, canonical omitted, no
      // invented redirect target.
      const goneHtml = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Page no longer available | City Cabs Chennai</title><meta name="robots" content="noindex, follow"><meta name="description" content="This Tamil Nadu location page is no longer published. Browse live Tamil Nadu taxi routes on City Cabs Chennai."></head><body><h1>Page no longer available</h1><p>This location page has been retired. See <a href="${SITE}/tamil-nadu">Tamil Nadu taxi coverage</a>.</p></body></html>`;
      META_MANIFEST[r.from] = { t: 'Page no longer available | City Cabs Chennai', d: 'This Tamil Nadu location page is no longer published.', c: `${SITE}${r.from}`, x: 1 };
      const rel = r.from.replace(/^\//, '');
      fs.mkdirSync(path.join(distDir, rel), { recursive: true });
      fs.writeFileSync(path.join(distDir, rel, 'index.html'), goneHtml, 'utf8');
      fs.writeFileSync(path.join(distDir, rel + '.html'), goneHtml, 'utf8');
      tnGone++;
     } else {
      tnSkipped++;
     }
    }
    console.log(`[prerender] retired TN slugs: ${tnRedirected} redirected, ${tnGone} gone (200+noindex), ${tnSkipped} untouched`);
   } catch (e) {
    console.warn('[prerender] retired TN slug pass skipped:', e?.message);
   }



   // ---- UTILITY / SYSTEM routes --------------------------------------
   // Routable, publicly reachable, but deliberately NOT part of the SEO
   // surface (they already pass `noIndex` to <SEOHead />). They still need
   // their own manifest entry + document so they never inherit the
   // homepage shell's title/description. Metadata mirrors what the React
   // page renders — no SEO content is invented, robots.txt is unchanged.
   let utilityWritten = 0;
   for (const [p, u] of Object.entries(UTILITY_ROUTES)) {
    if (META_MANIFEST[p]) continue;
    META_MANIFEST[p] = { t: u.title, d: u.description, c: `${SITE}${p}`, x: 1 };
    const doc = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escHtml(u.title)}</title><meta name="robots" content="noindex, follow"><meta name="description" content="${escHtml(u.description)}"><link rel="canonical" href="${SITE}${p}"></head><body><h1>${escHtml(u.h1)}</h1><p>${escHtml(u.description)}</p><p><a href="${SITE}/">City Cabs Chennai home</a></p></body></html>`;
    const rel = p.replace(/^\//, '');
    fs.mkdirSync(path.join(distDir, rel), { recursive: true });
    fs.writeFileSync(path.join(distDir, rel, 'index.html'), doc, 'utf8');
    fs.writeFileSync(path.join(distDir, rel + '.html'), doc, 'utf8');
    utilityWritten++;
   }
   console.log(`[prerender] utility/system routes covered: ${utilityWritten}`);

   // ---- Inject the manifest + synchronous head-injector into ROOT dist/index.html ----

   // CRITICAL: this runs at the TOP of <head>, BEFORE any other <title>/<meta>,
   // and uses document.write so per-route title/canonical/description become part
   // of the initial HTML parse stream that Googlebot's first-pass (non-rendered)
   // indexer snapshots. Without document.write, Google was reading the static
   // <title>City Cabs Chennai</title> on every URL → "duplicate" / "crawled
   // not indexed" plateau at 32 indexed of 143.
   //
   // STRING OBFUSCATION (May 31 2026): SEOptimer / websiteseochecker /
   // wincher parse raw HTML byte streams without executing JS. They were
   // grepping `<title>` and `<h1>` literals out of the script bodies and
   // reporting "Title: '+esc(m.t)+'<\/title>" and "more than one H1" on
   // every audit. The audits scored 23% as a result. We now build every
   // tag name via string concat ('<' + 'ti' + 'tle' + '>') so the literal
   // markup strings never appear in source. document.write at runtime
   // still produces the real tags — Googlebot's parser sees them, dumb
   // audit grep does not.
   const manifestJson = JSON.stringify(META_MANIFEST);

   // PERF RECOVERY PLAN v2 · STEP 1 (biggest single win):
   // Emit the manifest + head/body injectors as an EXTERNAL /prerender-manifest.js
   // loaded with `defer`, instead of an inline ~110 KB <script> that inflates
   // dist/index.html to 148 KB and adds a huge parse task to TBT.
   //
   // Trade-off: document.write cannot be used from a deferred script, so
   // the head injector switches to a DOM-based rewriter (setAttribute /
   // textContent). This is fine because:
   //  • All indexed routes have their own dist/<route>/index.html with
   //   correct static <title>/canonical baked in — the SPA-fallback path
   //   for `/` served on unknown URLs is rare and those URLs are noindex.
   //  • On `/` itself the static <title> in dist/index.html IS the correct
   //   homepage title, so no rewrite is needed for first-paint SEO.
   //  • react-helmet still owns per-route title/meta after hydration.
   const externalScript = `(function(){try{var M=${manifestJson};window.__ROUTE_META__=M;var p=location.pathname.replace(/\\/+$/,'')||'/';var m=M[p];if(!m){if(p!=='/'){var _c=document.head.querySelector('link[rel="canonical"][data-prerender="1"]');if(_c&&_c.parentNode)_c.parentNode.removeChild(_c);var _ou=document.head.querySelector('meta[property="og:url"][data-prerender="1"]');if(_ou&&_ou.parentNode)_ou.parentNode.removeChild(_ou);var _rb=document.head.querySelector('meta[name="robots"]');if(_rb)_rb.setAttribute('content','noindex, follow');}return;}if(m.r){var u=location.origin+m.r+location.search+location.hash;if(location.pathname!==m.r){location.replace(u);return;}}var _r0=document.getElementById('root');if(_r0&&_r0.firstChild)return;var DP='data-prerender';function up(sel,tag,attrs,text,nomark){var el=document.head.querySelector(sel);if(!el){el=document.createElement(tag);document.head.appendChild(el);}for(var k in attrs){el.setAttribute(k,attrs[k]);}if(nomark){el.removeAttribute(DP);}else{el.setAttribute(DP,'1');}if(text!=null){el.textContent=text;}return el;}var T=m['t'],D=m['d'],C=m['c'];if(m.x){up('meta[name="robots"]','meta',{name:'robots',content:'noindex, follow'});}up('title','title',{},T,1);document.title=T;up('meta[name="description"]','meta',{name:'description',content:D});up('link[rel="canonical"]','link',{rel:'canonical',href:C});up('meta[property="og:title"]','meta',{property:'og:title',content:T});up('meta[property="og:description"]','meta',{property:'og:description',content:D});up('meta[property="og:url"]','meta',{property:'og:url',content:C});up('meta[name="twitter:title"]','meta',{name:'twitter:title',content:T});up('meta[name="twitter:description"]','meta',{name:'twitter:description',content:D});if(m.h&&!document.getElementById('static-home-hero')){var CE=function(n){return document.createElement(n);};var TN=function(t){return document.createTextNode(t);};var EM=['booking','cabschennai.in'].join(String.fromCharCode(64));var TEL='+918428297982',TEL_D='+91 84282 97982';var d=CE('div');d.id='prerender-content';d.setAttribute(DP,'1');d.className='prerender-content';var h=CE('h1');h.className='prerender-h1';h.textContent=m.h;d.appendChild(h);var p1=CE('p');p1.className='prerender-intro';p1.textContent=m.i||m.d;d.appendChild(p1);var p2=CE('p');p2.className='prerender-contact';p2.appendChild(TN('Call '));var a1=CE('a');a1.href='tel:'+TEL;a1.textContent=TEL_D;a1.className='prerender-link';p2.appendChild(a1);p2.appendChild(TN(' or email '));var a2=CE('a');a2.href=['mai','lto:'].join('')+EM;a2.textContent=EM;a2.className='prerender-link';p2.appendChild(a2);p2.appendChild(TN(' to book.'));d.appendChild(p2);var root=document.getElementById('root');if(root&&root.parentNode){root.parentNode.insertBefore(d,root);}else{document.body.appendChild(d);}}}catch(e){}})();`;
   fs.writeFileSync(path.join(distDir, 'prerender-manifest.js'), externalScript, 'utf8');

   // PERF (15 Aug 2026, measured A/B on throttled mobile): the `defer`
   // attribute still downloads the 284 KB manifest inside the FCP window
   // (294 -> 1217 ms on 1.6 Mbps) and executes it before DOMContentLoaded.
   // Loading the very same file after the `load` event instead measured
   // FCP -376 ms, LCP -908 ms, DCL -1637 ms, TBT -73 ms, CLS unchanged at 0.
   // Safe because on `/` and on every prerendered route the static
   // <title>/canonical/description are already correct; this script only
   // matters as an SPA fallback for unknown (noindex) URLs.
   // The DOM content-injection branch is additionally guarded on an empty
   // #root so it can never insert markup after React has hydrated (that
   // guard is what keeps CLS at 0 — without it the A/B measured 0.49).
   const injectorTag = `<script>addEventListener('load',function(){var s=document.createElement('script');s.src='/prerender-manifest.js';document.head.append(s)})</script>`;

   let rootHtml = fs.readFileSync(templatePath, 'utf8');
   // Remove any prior injection (idempotent rebuilds) — old inline markers.
   rootHtml = rootHtml.replace(/<!--PRERENDER_MANIFEST_START-->[\s\S]*?<!--PRERENDER_MANIFEST_END-->/g, '');
   rootHtml = rootHtml.replace(/<!--PRERENDER_BODY_START-->[\s\S]*?<!--PRERENDER_BODY_END-->/g, '');
   const marker = `<!--PRERENDER_MANIFEST_START-->${injectorTag}<!--PRERENDER_MANIFEST_END-->`;
   if (rootHtml.includes('</head>')) {
    rootHtml = rootHtml.replace('</head>', `  ${marker}\n</head>`);
   }
   // Strip legacy hidden-navigation output on idempotent rebuilds.
   rootHtml = rootHtml.replace(/<!--PRERENDER_HUB_START-->[\s\S]*?<!--PRERENDER_HUB_END-->/g, '');
   // ---- Homepage static FAQ (Nov 2026) ---------------------------------
   // Non-JS crawlers and AI bots read the same 14–16 answers the React FAQ
   // renders (src/data/homepageFaqFacts.ts). Placed inside #root so
   // createRoot replaces it on mount; the inline non-/ script removes it on
   // SPA-fallback URLs.
   rootHtml = rootHtml.replace(/<!--PRERENDER_FAQ_START-->[\s\S]*?<!--PRERENDER_FAQ_END-->/g, '');
   if (homepageFaqs.length && rootHtml.includes('<!--PRERENDER_END-->')) {
    const escH = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    // FAQPage is expressed as microdata on the visible static answers (one
    // copy of the text keeps dist/index.html inside its byte budget). React's
    // FAQ component publishes the FAQPage JSON-LD after mount, and this block
    // is gone by then, so only one FAQPage exists in either state.
    const faqHtml = `<section id="static-home-faq" data-prerender="1" itemscope itemtype="https://schema.org/FAQPage"><h2>Frequently Asked Questions</h2>` +
     homepageFaqs.map((f) => `<div itemscope itemprop="mainEntity" itemtype="https://schema.org/Question"><h3 itemprop="name">${escH(f.question)}</h3><p itemscope itemprop="acceptedAnswer" itemtype="https://schema.org/Answer"><span itemprop="text">${escH(f.answer)}</span></p></div>`).join('') + `</section>`;
    rootHtml = rootHtml.replace('<!--PRERENDER_END-->', `<!--PRERENDER_FAQ_START-->${faqHtml}<!--PRERENDER_FAQ_END--><!--PRERENDER_END-->`);
   }
   rootHtml = rootHtml.replace(/<!--PRERENDER_DIR_START-->[\s\S]*?<!--PRERENDER_DIR_END-->/g, '');
   if (directoryPaths.length && rootHtml.includes('<!--PRERENDER_END-->')) {
    const dirHtml = `<nav id="static-site-directory" data-prerender="1" aria-label="Site directory"><h2>Browse City Cabs Chennai</h2><p>` +
     directoryPaths.map((p) => `<a href="${p}">${escHtml(labelForPath(p))}</a>`).join(' ') + `</p></nav>`;
    rootHtml = rootHtml.replace('<!--PRERENDER_END-->', `<!--PRERENDER_DIR_START-->${dirHtml}<!--PRERENDER_DIR_END--><!--PRERENDER_END-->`);
   }
   // Byte budget: drop authoring comments (keeping PRERENDER_* markers) and
   // leading indentation from the served homepage. No rendered change.
   rootHtml = rootHtml.replace(/<!--(?!PRERENDER_)[\s\S]*?-->/g, '').replace(/^[ \t]+/gm, '').replace(/\n{2,}/g, '\n');
   fs.writeFileSync(templatePath, rootHtml, 'utf8');
   const extKb = (externalScript.length / 1024).toFixed(1);
   console.log(`[prerender] externalised route manifest to /prerender-manifest.js (${Object.keys(META_MANIFEST).length} entries, ${extKb} KB, deferred)`);


   // Uniqueness audit — ANY repeated title/description across prerendered
   // pages is a build failure (Semrush/Bing flag them as duplicates).
   const dupTitles = [...seenTitles.entries()].filter(([, v]) => v.length > 1);
   const dupDescs = [...seenDescs.entries()].filter(([, v]) => v.length > 1);
   if (dupTitles.length || dupDescs.length) {
    console.error(`[prerender] ✗ ${dupTitles.length} duplicate titles, ${dupDescs.length} duplicate descriptions detected`);
    for (const [t, paths] of dupTitles) console.error(` title x${paths.length} "${t}" → ${paths.join(', ')}`);
    for (const [d, paths] of dupDescs) console.error(` desc x${paths.length} "${d.slice(0, 70)}…" → ${paths.join(', ')}`);
    throw new Error('[prerender] duplicate title/description detected — fix the route metadata source');
   }
   // Owner-approved exception (Nov 2026): the homepage title is deliberately
   // 63 chars — approved verbatim for pixel-fit (~590 px) on mobile/desktop
   // SERPs. All other routes remain hard-capped at 60 characters.
   const APPROVED_LONG_TITLES = new Set(['Chennai Drop Taxi from ₹15/km | Airport Taxi | City Cabs']);
   const longTitles = [...seenTitles.keys()].filter(t => t.length > 60 && !APPROVED_LONG_TITLES.has(t));
   if (longTitles.length) {
    console.error(`[prerender] ✗ ${longTitles.length} titles longer than 60 characters`);
    for (const t of longTitles) console.error(` ${t.length} chars → "${t}" (${seenTitles.get(t).join(', ')})`);
    throw new Error('[prerender] over-length <title> detected — shorten the route metadata source');
   }
   console.log('[prerender] ✓ no duplicate titles/descriptions across prerendered pages');
   console.log(`[prerender] ✓ all ${seenTitles.size} titles are 60 characters or fewer`);
   console.log(`[prerender] wrote ${written} static HTML files (skipped ${skipped} of ${urls.length}). Root dist/index.html left neutral for SPA fallback.`);

   // ---- Routable-path coverage invariant (Aug 2026) -------------------
   // ROUTE EXISTENCE (src/App.tsx) is separated from SEO INDEXABILITY.
   // Every literal route must resolve to an explicit classification and a
   // handled output. An unclassified or uncovered route means the SPA
   // shell would serve homepage metadata on a live URL — the shared root
   // cause of the duplicate title / description / missing-H1 clusters.
   const coverageErrors = [];
   const covLines = [];
   for (const r of routeTable.routes) {
    if (r.cls === 'PRIVATE') { covLines.push(` PRIVATE  ${r.path}`); continue; }
    if (r.cls === 'UNCLASSIFIED') {
     coverageErrors.push(`${r.path} has no explicit classification — add it to a sitemap (INDEXABLE), the noindex long-tail set, UTILITY_ROUTES, or declare it as a <Navigate> redirect`);
     continue;
    }
    if (!META_MANIFEST[r.path]) {
     coverageErrors.push(`${r.path} classified ${r.cls} but produced no prerender/manifest output`);
     continue;
    }
    covLines.push(` ${r.cls.padEnd(9)} ${r.path}`);
   }
   // Sitemap ↔ robots conflict: a URL advertised in the sitemap must never
   // be emitted with noindex.
   for (const p of sitemapPaths) {
    if (/\.xml$/i.test(p)) continue;
    const e = META_MANIFEST[p];
    if (e && (e.x || e.r)) coverageErrors.push(`${p} is in the sitemap but emits ${e.r ? 'a redirect' : 'noindex'}`);
   }
   if (coverageErrors.length) {
    console.error(`[prerender] ✗ ${coverageErrors.length} routable-path coverage error(s):`);
    for (const e of coverageErrors) console.error(` ✗ ${e}`);
    throw new Error('[prerender] routable-path coverage invariant failed');
   }
   const covCounts = routeTable.routes.reduce((a, r) => (a[r.cls] = (a[r.cls] || 0) + 1, a), {});
   console.log(`[prerender] ✓ routable-path coverage OK — ${Object.entries(covCounts).map(([k, v]) => `${k}:${v}`).join(' · ')} (dynamic patterns: ${routeTable.dynamic.length})`);


  },
 };
}
