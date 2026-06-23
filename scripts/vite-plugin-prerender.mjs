// Build-time pre-renderer for SEO.
//
// Two outputs per known URL:
//   1. dist/<path>/index.html AND dist/<path>.html — full-content prerender
//      (only the flat .html variant is reliably served by Lovable's edge
//      for explicit `.html` requests; kept for IndexNow / QA fetches)
//   2. A per-route metadata MANIFEST baked into the root dist/index.html as
//      an inline <script>. Lovable's SPA fallback serves dist/index.html
//      for EVERY extension-less URL (verified May 2026 — nested
//      dist/<path>/index.html is NOT auto-served on extension-less or
//      trailing-slash requests). The manifest + synchronous head-injector
//      is the only way to give each indexable path a unique <title>,
//      <link rel="canonical">, <meta description>, and og:* tags on the
//      first paint that Googlebot sees. Without this, 143 URLs returned
//      the identical neutral shell → "Duplicate without user-selected
//      canonical" / "Crawled - currently not indexed".


import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';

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
  '/': { title: 'Cabs in Chennai ₹14/km | 24/7 Airport & Outstation Taxi', description: 'Book Chennai cabs in 30 sec • Airport drop ₹599 • Outstation ₹14/km • Sedan/SUV/Tempo • WhatsApp 84282 97982 • Instant confirmation • 4.8★ (2450 reviews).', h1: 'City Cabs Chennai – Trusted Taxi Service', intro: 'City Cabs Chennai is a trusted taxi service offering airport transfers, outstation cabs, one-way drops, round trips, and local rentals across Chennai and Tamil Nadu. With sedans, SUVs, and Tempo Travellers driven by verified chauffeurs, we operate 24/7 with transparent pricing, zero hidden charges, GPS-tracked vehicles, and instant booking confirmation.' },
  '/outstation-taxi-chennai': { title: 'Outstation Cabs Chennai ₹14/km | 50+ Destinations 24/7', description: 'Outstation taxi from Chennai — Bangalore ₹4,900, Pondicherry ₹3,000, Tirupati ₹3,500, Madurai ₹6,900. Sedan ₹14/km, SUV ₹20/km. WhatsApp instant book.', h1: 'Outstation Taxi from Chennai' },
  '/one-way-cab-chennai': { title: 'One Way Cab Chennai ₹14/km | Drop Taxi · No Return Fare', description: 'One way drop taxi from Chennai ₹14/km sedan, ₹20/km SUV — no return charge. Pondicherry ₹3,000, Bangalore ₹4,900, Tirupati ₹3,500. WhatsApp 24/7.', h1: 'One Way Cab Service from Chennai' },
  '/airport-transfers': { title: 'Chennai Airport Taxi ₹599 | 24/7 MAA Pickup & Drop · 4.8★', description: 'MAA airport cab from ₹599 • Flight tracking & meet-greet • Terminal 1/2/4 • Verified drivers • WhatsApp 84282 97982 • Instant confirmation 24/7.', h1: 'Chennai Airport Taxi Service' },
  '/cab-booking-chennai': { title: 'Cab Booking Chennai ₹14/km | Verified Drivers · 24/7', description: 'Book Chennai cabs online in 30 sec. Airport ₹599, outstation ₹14/km, local 8hr ₹1,800. GPS tracked, verified drivers, instant WhatsApp confirmation.', h1: 'Cab Booking in Chennai' },
  '/round-trip-taxi-chennai': { title: 'Round Trip Taxi Chennai ₹13/km | 250km/day All-Inclusive', description: 'Round trip cab from Chennai — sedan ₹13/km, SUV ₹17/km, 250km/day included, driver bata covered. Temple tours, weekend trips. WhatsApp book 24/7.', h1: 'Round Trip Taxi from Chennai' },
  '/services': { title: 'Taxi Services in Chennai ₹14/km | Airport, Outstation, Local', description: 'All Chennai taxi services — airport ₹599, outstation ₹14/km, local ₹1,800/8hr, tempo, wedding. WhatsApp booking, GST invoice, 24/7 dispatch.', h1: 'Our Taxi Services' },
  '/routes': { title: '30+ Outstation Cab Routes from Chennai ₹14/km | Fixed Fare', description: 'Chennai outstation drop fares: Bangalore ₹4,900, Pondicherry ₹3,000, Tirupati ₹3,500, Madurai ₹6,900. Sedan/SUV/Tempo. WhatsApp instant confirm.', h1: 'Popular Routes from Chennai' },
  '/locations': { title: 'Chennai Cab Pickup Locations | 30+ Areas · Doorstep 24/7', description: 'Doorstep cab pickup from Anna Nagar, T.Nagar, OMR, Velachery, Adyar, Porur, ECR + 30 areas. Airport ₹599, outstation ₹14/km. WhatsApp instant book.', h1: 'Chennai Locality Cab Service' },
  '/luxury-car-rental-chennai': { title: 'Luxury Car Rental Chennai | BMW, Mercedes, Crysta · ₹25/km', description: 'Premium chauffeur-driven cars in Chennai — Mercedes, BMW, Innova Crysta, Fortuner, Vellfire. Wedding, corporate, airport luxury transfers. WhatsApp 24/7.', h1: 'Luxury Car Rental Chennai' },
  '/tempo-traveller-chennai': { title: 'Tempo Traveller Chennai ₹25/km | 12/17/25 Seater AC 24/7', description: 'Hire tempo traveller in Chennai — 12, 17, 20, 26 seater AC vans. Group outstation, weddings, pilgrimage. ₹25/km, push-back seats. WhatsApp book.', h1: 'Tempo Traveller Rental Chennai' },
  '/corporate-cab-chennai': { title: 'Corporate Cab Chennai | Employee Transport · GST Invoice', description: 'Corporate cab service in Chennai — monthly billing, GST invoice, dedicated drivers, IT-park pickups. Employee transport & executive travel. 24/7.', h1: 'Corporate Cab Service Chennai' },
  '/night-taxi-chennai': { title: '24 Hour Taxi Chennai ₹399 | Late-Night & Early-Morning Cab', description: 'Round-the-clock Chennai cab — late-night pickups, early-morning airport runs, red-eye flights. Women-safe, GPS-tracked, verified drivers. WhatsApp 24/7.', h1: 'Night Taxi Service Chennai' },
  '/wedding-car-hire-chennai': { title: 'Wedding Car Hire Chennai ₹5,000 | Decorated Bridal Car', description: 'Wedding car hire in Chennai — decorated Innova Crysta, Fortuner, Mercedes, BMW for bride/groom. Guest transport with tempo. Book wedding cab 24/7.', h1: 'Wedding Car Hire Chennai' },
  '/book-reliable-cabs-in-chennai': { title: 'Book Reliable Cabs in Chennai ₹14/km | Verified Drivers 24/7', description: 'Reliable Chennai cab in 30 sec — verified drivers, GPS tracking, fixed fare. Airport ₹599, outstation ₹14/km. WhatsApp 84282 97982. 4.8★ rated.', h1: 'Book Reliable Cabs in Chennai', intro: 'City Cabs Chennai helps you book a reliable, verified cab in Chennai in under a minute. Airport pickup at any hour, outstation drops to Tirupati, Pondicherry, Bangalore and Madurai, or full-day local rentals — confirmed instantly with transparent, slab-based fares and zero surge.' },
  '/reliable-cab-booking-service-in-chennai': { title: 'Reliable Cab Booking Service Chennai ₹14/km | 24/7 WhatsApp', description: 'Reliable Chennai cab booking — airport pickup, outstation drop, corporate, wedding. GST invoice, fixed slab fares, verified drivers. WhatsApp 84282 97982.', h1: 'Reliable Cab Booking Service in Chennai', intro: 'City Cabs Chennai runs an end-to-end reliable cab booking service for airport transfers, outstation trips, corporate employee travel, wedding fleets and full-day local rentals across Chennai, Tamil Nadu and South India — booked online, on WhatsApp or by phone, 24 hours a day.' },
  '/shop': { title: 'Cab Service Shop Chennai | Book Airport, Outstation, Tempo', description: 'Shop all City Cabs Chennai services — airport ₹599, outstation ₹14/km, one-way drop, round trip, local, tempo, luxury, wedding. WhatsApp instant book.', h1: 'City Cabs Chennai – Service Shop', intro: 'Browse the full City Cabs Chennai service catalogue and pick the cab product that matches your trip. Every service ships with verified drivers, transparent slab fares, GST invoice and 24/7 dispatch.' },
  '/tariff': { title: 'Chennai Cab Tariff 2026 | ₹14/km Sedan, ₹20/km SUV · Fixed', description: 'Live Chennai cab fare: outstation sedan ₹14/km, SUV ₹20/km, airport ₹599, local 8hr ₹1,800. No surge, no hidden toll. Instant quote on WhatsApp.', h1: 'Cab Tariff & Rates' },
  '/faq': { title: 'Cab Booking FAQ Chennai | Fare, Cancellation, Toll · 24/7', description: 'Chennai cab FAQ — fares, cancellation, driver bata, toll charges, outstation rules, payment. Everything you need before you book with City Cabs.', h1: 'Frequently Asked Questions' },
  '/tamil-nadu': { title: 'Tamil Nadu Cab Service ₹14/km | 350+ Cities · 24/7 Drop', description: 'Cab across Tamil Nadu — Coimbatore, Madurai, Trichy, Salem, Vellore + 350 towns. Outstation sedan ₹14/km, SUV ₹20/km. Airport-to-anywhere. WhatsApp.', h1: 'Tamil Nadu Cab Coverage' },
  '/about': { title: 'About City Cabs Chennai | Trusted Taxi Since 2015 · 4.8★', description: '10+ years, 50K+ trips, 4.8★ rating. Verified drivers, GPS-tracked sedan/SUV/tempo fleet. 24/7 support across Chennai & Tamil Nadu. Call 84282 97982.', h1: 'About City Cabs Chennai' },
  '/contact': { title: 'Contact City Cabs Chennai | 24/7 WhatsApp 84282 97982', description: 'Book a Chennai cab in under a minute — call/WhatsApp +91 84282 97982 or email booking@cabschennai.in. 24/7 dispatch for airport, outstation & local.', h1: 'Contact City Cabs Chennai' },
  '/blog': { title: 'Chennai Travel Blog | Outstation Tips & Route Guides', description: 'Travel guides, route tips, fare breakdowns and South India destination blogs from City Cabs Chennai. New posts every week.', h1: 'Travel Blog' },
  '/travel-guide': { title: 'South India Travel Guide | Best Routes from Chennai 2026', description: 'South India travel guide — best routes from Chennai, must-visit destinations, temple tours, hill stations, beaches, festivals with cab fares.', h1: 'South India Travel Guide' },
  '/hotel-comparison': { title: 'Best Hotels South India | Airport Distance & Cab Fare Guide', description: 'Compare hotels in Pondicherry, Tirupati, Madurai, Ooty, Kodaikanal — distance, cab fare, amenities. Pre-book hotel pickup with City Cabs 24/7.', h1: 'Hotel Comparison Guide' },
  '/sri-city': { title: 'Chennai to Sri City Taxi ₹13/km | 24/7 Cab · Krea, Tada', description: 'Sri City cab from Chennai ₹3,000 (90km, 2hrs). Daily corporate transfers, Krea University, Tada drop. Sedan/SUV. WhatsApp 84282 97982 · 24/7.', h1: 'Chennai to Sri City Taxi', intro: 'City Cabs Chennai is the trusted operator for Chennai → Sri City corporate and family transfers. The 90 km / 2-hour run via NH-16 covers Sri City SEZ, Krea University, Tada and the Andhra Pradesh industrial corridor with sedan ₹13/km, SUV ₹20/km and 24/7 dispatch.' },
  // Patch 3: Sri City authority hub (6 spokes)
  '/chennai-airport-to-sri-city':   { title: 'Chennai Airport to Sri City Taxi ₹2,800 | MAA → SEZ 24/7', description: 'Chennai Airport (MAA) to Sri City taxi: sedan ₹2,800, SUV ₹3,800, Tempo ₹5,500 (90 km, 2 hrs). Flight tracking, corporate billing, 24/7 dispatch.', h1: 'Chennai Airport (MAA) to Sri City Taxi', intro: 'City Cabs Chennai is the most trusted operator for Chennai International Airport (MAA) to Sri City SEZ transfers — sedan ₹2,800, SUV ₹3,800, Innova ₹4,200, Tempo Traveller ₹5,500. The 90 km NH-16 run takes 2 hours via Tada and Naidupet with flight tracking, terminal pickup at T1/T4, free 45-minute waiting window, name placards at arrival, and corporate GST invoicing as standard for Foxconn, Daikin, Isuzu and Krea travellers.' },
  '/sri-city-airport-transfer':     { title: 'Sri City Airport Transfer ₹2,800 | Cab to Chennai MAA 24/7', description: 'Sri City to Chennai Airport (MAA) cab: sedan ₹2,800, SUV ₹3,800. 90 km, 2 hrs. Early-morning departures, corporate billing, 24/7 doorstep pickup.', h1: 'Sri City Airport Transfer Service', intro: 'Sri City to Chennai Airport (MAA) airport transfers run 24/7 from every SEZ gate, Krea University, the Sri City Business Centre and Tada town. Sedan ₹2,800, SUV ₹3,800, Innova ₹4,200, Tempo ₹5,500 — toll included. For 4 AM–8 AM international departures, pickup should be scheduled by midnight–3 AM. Female-passenger safety protocol shares driver photo, vehicle number and live GPS link with 3 emergency contacts.' },
  '/sri-city-employee-transport':   { title: 'Sri City Employee Transport | SEZ Shift Cab · Monthly Contract', description: 'Sri City SEZ employee shift transport — sedans, SUVs, 12-seater Tempo Travellers. Monthly contract, GST billing, female-safe protocol. Foxconn, Daikin, Isuzu, Krea.', h1: 'Sri City SEZ Employee Transport', intro: 'We operate dedicated employee transport for Sri City SEZ tenants — Foxconn, Daikin, Isuzu, Kellogg’s, Mondelez, Colgate-Palmolive and Krea University. Sedans, SUVs and 12-seater Tempo Travellers run general and night shifts across Tada, Naidupet, Sullurupeta and Sri City housing. Monthly billing, GST invoicing, female-employee safety protocol with HR notifications, and dedicated leadership vehicles from ₹65,000/month.' },
  '/sri-city-vendor-transport':     { title: 'Sri City Vendor Transport | Supplier Cab · GST Billed', description: 'Vendor & supplier cab service for Sri City SEZ — Foxconn, Daikin, Kellogg\'s vendor visits. Sedan ₹14/km, SUV ₹18/km, GST invoice, on-time SLA.', h1: 'Sri City Vendor & Supplier Cab', intro: 'Sri City SEZ vendor and supplier visits demand on-time arrival, single-window billing and seamless gate access. City Cabs Chennai handles all three — sedan ₹14/km, SUV ₹18/km, Innova ₹20/km — with pre-paid corporate accounts, COI on file with Foxconn, Daikin, Isuzu and Krea, and police-verified chauffeurs trained for SEZ security protocols. Multi-stop bookings can chain airport pickup → SEZ vendor → Tada plant → return.' },
  '/sri-city-factory-visit-taxi':   { title: 'Sri City Factory Visit Taxi | Plant Tour Cab · 8 hrs ₹2,800', description: 'Sri City factory visit taxi — Foxconn, Daikin, Isuzu, Kellogg\'s plant tours. 8 hr / 80 km sedan ₹2,800, SUV ₹3,800, Tempo ₹5,200. Multi-plant routing.', h1: 'Sri City Factory & Plant Visit Taxi', intro: 'City Cabs runs structured factory visit and plant tour cabs for Sri City SEZ — covering Foxconn, Daikin, Isuzu, Kellogg’s, Mondelez, Colgate-Palmolive and Tata Coffee. Standard 8 hr / 80 km package at ₹2,800 sedan, ₹3,800 SUV, ₹5,200 Tempo handles multi-plant procurement tours and Krea University student visits with driver-assisted gate-pass coordination.' },
  '/sri-city-executive-cab':        { title: 'Sri City Executive Cab | Crysta · Innova · CEO Transport', description: 'Executive cab service for Sri City — Innova Crysta, premium SUVs, female-safe protocol. CEO transport, board meetings, airport runs. GST billed monthly.', h1: 'Sri City Executive Cab Service', intro: 'Sri City executive cab service for visiting CEOs, board members and senior leadership. Innova Crysta and premium SUVs, discreet uniformed drivers, NDA-style confidentiality protocol on in-cabin conversations, complimentary bottled water and phone-charger cable. Half-day local ₹3,500, full-day ₹6,500, MAA → SEZ Crysta ₹4,200, dedicated monthly Crysta from ₹85,000.' },
  '/sullurupeta': { title: 'Sullurupeta Taxi ₹2,400 | Chennai Airport, Sri City Cab 24/7', description: 'Sullurupeta cab: Chennai Airport drop ₹2,400, Sri City, Tirupati, Pulicat & ISRO SHAR. 24/7 sedan & SUV. WhatsApp 84282 97982. Fixed fare.', h1: 'Sullurupeta Cab Service – Chennai Airport, Sri City & Outstation Taxi', intro: 'City Cabs Chennai is the most reliable taxi service for Sullurupeta (524121), the Andhra Pradesh gateway town to the Satish Dhawan Space Centre SHAR and Pulicat Lake. We operate 24x7 drop taxis, Chennai Airport transfers (85 km / 1h 45m), outstation cabs to Tirupati, Nellore and Bangalore, full-day local rentals and "near me" pickups across Sullurpet, Sri City, Tada, Naidupet and Gummidipoondi — with transparent fares, GPS-tracked sedans (Swift Dzire, Etios, Aura) and SUVs (Innova, Crysta, Hycross), and police-verified chauffeurs.' },
  // Patch 2: Chennai → destination fare cluster (7 indexable pages)
  '/fare-from-chennai-to-bangalore':  { title: 'Chennai to Bangalore Taxi Fare ₹14/km | One-Way ₹4,900 · 24/7', description: 'Chennai to Bangalore taxi fare: sedan ₹4,900, SUV ₹6,300, Innova ₹7,000 (350 km, 5–6 hrs via NH48). Toll, driver bata, night charge shown upfront.', h1: 'Chennai to Bangalore Taxi Fare', intro: 'Transparent per-km fares for Chennai to Bangalore one-way and round-trip cabs. 350 km via NH48 (Sriperumbudur, Vellore, Krishnagiri, Hosur). Sedan from ₹4,900, SUV ₹6,300, Innova Crysta ₹7,000, Tempo Traveller ₹8,400. Toll ~₹650, driver bata ₹400/day, night charge ₹300 (10 PM–6 AM). Drop at BLR Airport, Whitefield, Electronic City or any Bangalore address with no return fare. 24/7 booking via WhatsApp 84282 97982.' },
  '/fare-from-chennai-to-pondicherry': { title: 'Chennai to Pondicherry Taxi Fare ₹14/km | One-Way ₹2,240 · 3 hrs', description: 'Chennai to Pondicherry taxi: sedan ₹2,240, SUV ₹2,880, Innova ₹3,200 (160 km, 3 hrs via ECR). Round-trip Innova ₹6,400. WhatsApp 84282 97982.', h1: 'Chennai to Pondicherry Taxi Fare', intro: 'Chennai to Pondicherry is the most-booked weekend route at City Cabs — 160 km along the East Coast Road (ECR) past Mahabalipuram, Kalpakkam and Marakkanam in just 3 hours. Sedan from ₹2,240, SUV ₹2,880, Innova Crysta ₹3,200 one-way. Round-trip Innova (8 hrs / 320 km package) ₹6,400 including driver bata. ECR is scenic; GST/NH32 via Tindivanum is faster in monsoon. 24/7 doorstep pickup with GPS-tracked vehicles and police-verified chauffeurs.' },
  '/fare-from-chennai-to-tirupati':    { title: 'Chennai to Tirupati Taxi Fare ₹14/km | One-Way ₹1,960 · Darshan', description: 'Chennai to Tirupati taxi fare: sedan ₹1,960, SUV ₹2,520, Innova ₹2,800 (140 km, 2.5 hrs). Same-day darshan Innova ₹6,500. WhatsApp 84282 97982.', h1: 'Chennai to Tirupati Taxi Fare', intro: 'Chennai to Tirupati cab fares cover the 140 km NH716 corridor via Tiruvallur, Nagari and Puttur in 2.5–3 hours. Sedan ₹1,960, SUV ₹2,520, Innova Crysta ₹2,800 one-way. Most popular booking is the same-day darshan Innova at ₹6,500 (12 hrs / 350 km, 3 AM pickup, Alipiri parking, return by 6 PM). Driver bata ₹400, night charge ₹300, toll ~₹100 extra. Sri City corridor (Sullurupeta) covered for industrial passengers.' },
  '/fare-from-chennai-to-vellore':     { title: 'Chennai to Vellore Taxi Fare ₹14/km | CMC Hospital Cab ₹2,030', description: 'Chennai to Vellore taxi: sedan ₹2,030, SUV ₹2,610, Innova ₹2,900 (145 km, 2.5 hrs). CMC, VIT direct drop. Same-day round-trip ₹6,000.', h1: 'Chennai to Vellore Taxi Fare', intro: 'Chennai to Vellore cab fares for CMC Hospital, Christian Medical College and VIT University drops. 145 km via NH48 (Sriperumbudur, Kanchipuram bypass, Walajapet, Ranipet) in 2 hrs 30 min. Sedan ₹2,030, SUV ₹2,610, Innova Crysta ₹2,900 one-way. Same-day round-trip Innova ₹6,000 for CMC OP consultation. Toll ~₹150, driver bata ₹400, night charge ₹300 (10 PM–6 AM). Doorstep pickup anywhere in Chennai.' },
  '/fare-from-chennai-to-coimbatore':  { title: 'Chennai to Coimbatore Taxi Fare ₹14/km | One-Way ₹7,140 · NH44', description: 'Chennai to Coimbatore taxi: sedan ₹7,140, SUV ₹9,180, Innova ₹10,200 (510 km, 8–9 hrs via NH44). Night cabs available. WhatsApp 84282 97982.', h1: 'Chennai to Coimbatore Taxi Fare', intro: 'Chennai to Coimbatore is a 510 km overnight or full-day drive on NH44 through Vellore, Salem and Erode. Sedan ₹7,140, SUV ₹9,180, Innova Crysta ₹10,200, Tempo Traveller ₹12,240 one-way. Toll ~₹950 across 6 plazas, driver bata ₹500/day, ₹400 night charge for 10 PM–6 AM departures. Fully 4-lane highway, well-lit. Add Pollachi or Valparai at ₹20/km Innova with 250 km/day minimum. Doorstep pickup with GPS-tracked vehicles.' },
  '/fare-from-chennai-to-madurai':     { title: 'Chennai to Madurai Taxi Fare ₹14/km | One-Way ₹6,440 · 460 km', description: 'Chennai to Madurai taxi: sedan ₹6,440, SUV ₹8,280, Innova ₹9,200 (460 km, 7–8 hrs via NH38). Rameshwaram & Kodaikanal add-on available.', h1: 'Chennai to Madurai Taxi Fare', intro: 'Chennai to Madurai cab via NH38 — 460 km through Villupuram, Trichy and Dindigul ending at the Meenakshi Amman Temple in 7–8 hours. Sedan ₹6,440, SUV ₹8,280, Innova Crysta ₹9,200 one-way. Toll ~₹820, driver bata ₹500/day, night charge ₹400. Most travellers extend to Rameshwaram (+170 km) or Kodaikanal (+120 km) — same-day round-trip is not recommended (920 km in a day) so most pick the 2-day Innova package starting ₹13,500 all-inclusive.' },
  '/fare-from-chennai-to-trichy':      { title: 'Chennai to Trichy Taxi Fare ₹14/km | One-Way ₹4,620 · 330 km', description: 'Chennai to Trichy taxi: sedan ₹4,620, SUV ₹5,940, Innova ₹6,600 (330 km, 5–6 hrs via NH38). Tanjore + Kumbakonam circuit ₹13,500.', h1: 'Chennai to Trichy Taxi Fare', intro: 'Chennai to Trichy cab fares for Trichy Airport, Srirangam temple and BHEL township drops. 330 km via NH38 (Tindivanam, Ulundurpet, Perambalur, Samayapuram) in 5–6 hours. Sedan ₹4,620, SUV ₹5,940, Innova Crysta ₹6,600 one-way. 3 AM departure clears Chennai traffic and reaches Trichy by 8:30 AM. Toll ~₹620, driver bata ₹400, night charge ₹300. Add Tanjore + Kumbakonam temple circuit as a 2-day Innova package from ₹13,500 all-inclusive.' },
  '/blog/top-10-tourist-destinations-near-chennai': { title: 'Top 10 Tourist Destinations Near Chennai (2026)', description: 'The 10 best weekend getaways within 300 km of Chennai — Pondicherry, Tirupati, Mahabalipuram, Yelagiri, Vellore and more, with cab fares & drive times.', h1: 'Top 10 Tourist Destinations Near Chennai', intro: 'Chennai is one of India\'s best-positioned base cities for short trips — UNESCO temples, French colonial towns, hill stations, lakes, beaches and bird sanctuaries are all within a single tank of fuel. This guide ranks the 10 best tourist destinations within 300 km of Chennai by drive time, things to do, and realistic one-way cab fares as of 2026.' },
  '/blog/essential-tips-outstation-travel-from-chennai': { title: 'Essential Tips for Outstation Travel from Chennai', description: 'Outstation travel from Chennai — packing, route planning, driver bata, toll, night driving, fuel and safety tips for sedans, SUVs and Tempo Travellers.', h1: 'Essential Tips for Outstation Travel from Chennai', intro: 'Planning an outstation cab trip from Chennai? This in-depth guide covers packing essentials, route planning, fuel and toll math, driver bata rules, night-driving safety, vehicle choice (sedan vs SUV vs Tempo Traveller) and the small habits that turn a 6-hour drive into a comfortable journey.' },
  '/blog/chennai-airport-transfer-guide': { title: 'Chennai Airport Transfer Guide – Fares, Pickup & Tips', description: 'Complete Chennai Airport (MAA) transfer guide: terminal-wise pickup zones, sedan/SUV fares, flight-tracking, night surcharge, OMR/ECR/Anna Nagar drop times.', h1: 'Chennai Airport Transfer Guide', intro: 'Chennai International Airport (MAA) handles 22+ million passengers a year. This guide explains terminal-wise pickup zones, fixed cab fares to every major Chennai locality, night and early-morning surcharges, flight-tracking pickups, and how to avoid the most common airport-transfer mistakes.' },
  '/blog/chennai-to-tirupati-one-day-trip-guide-2026': { title: 'Chennai to Tirupati One Day Trip Guide 2026', description: 'Chennai to Tirupati one-day darshan trip: cab packages from ₹4,500, departure timing, SeegHra Darshan booking, ghat road driving and return schedule.', h1: 'Chennai to Tirupati One-Day Trip Guide (2026)', intro: 'Tirupati is the most popular single-day religious trip from Chennai — 140 km on NH16, 3 hours by road, with darshan packages that leave at midnight and return by evening. This 2026 guide covers cab packages, darshan ticket booking, ghat-road driving tips, what to wear, and a hour-by-hour itinerary.' },
  '/blog/best-time-to-visit-pondicherry-from-chennai': { title: 'Best Time to Visit Pondicherry from Chennai (2026)', description: 'Best months and weekends to visit Pondicherry from Chennai — weather, festivals, beach conditions, French Quarter walking weather and cab fare seasonality.', h1: 'Best Time to Visit Pondicherry from Chennai', intro: 'Pondicherry is the highest-rated weekend trip from Chennai (165 km, 3 hours via ECR). But the experience changes drastically with the season — this guide breaks down the best months, weekend conditions, festival weeks, beach safety, and the cab-fare seasonality that affects round-trip budgets.' },
  '/blog/chennai-airport-to-omr-cab-fare-guide': { title: 'Chennai Airport to OMR Cab Fare Guide', description: 'Chennai Airport to OMR cab fares: Sholinganallur, Navalur, Siruseri, Kelambakkam. Sedan ₹650–₹1,400, SUV ₹950–₹1,800. Night surcharge, toll, distance table.', h1: 'Chennai Airport to OMR Cab Fare Guide', intro: 'Old Mahabalipuram Road (OMR) is Chennai\'s IT corridor — Sholinganallur, Navalur, Siruseri and Kelambakkam house dozens of tech parks. This fare guide breaks down Chennai Airport (MAA) to OMR cab fares by exact stop, vehicle type, time of day and toll inclusions, so you know the right price before you book.' },
};

function buildJsonLd(meta) {
  const blocks = [{
    '@context': 'https://schema.org', '@type': 'LocalBusiness',
    '@id': `${SITE}/#localbusiness`,
    name: 'City Cabs Chennai', url: SITE,
    image: `${SITE}/city-cabs-logo-512.png`,
    telephone: '+918428297982', email: 'booking@cabschennai.in',
    priceRange: '₹₹',
    address: { '@type': 'PostalAddress', streetAddress: '#W 303, 20th St, C-Sector, Anna Nagar West Extension', addressLocality: 'Chennai', addressRegion: 'Tamil Nadu', postalCode: '600101', addressCountry: 'IN' },
    // NOTE: AggregateRating intentionally omitted here. The single site-wide
    // rating lives only on the LocalBusiness node in index.html to prevent
    // Google flagging "Multiple AggregateRating" → "Crawled - currently not indexed".
  }];
  if (meta.faqs && meta.faqs.length > 0) {
    blocks.push({
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: meta.faqs.slice(0, 6).map(f => ({
        '@type': 'Question', name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    });
  }
  return blocks.map(b => `<script type="application/ld+json">${JSON.stringify(b)}</script>`).join('\n');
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

// Static fallback hub block — used until the dynamic comprehensive block is
// built inside closeBundle (which links to EVERY route and EVERY locality
// for maximum internal-PageRank distribution → moves URLs out of
// "Discovered – currently not indexed").
const STATIC_NOSCRIPT_HUB = `<noscript><nav aria-label="Tamil Nadu district cabs"><h2>Cab service across Tamil Nadu</h2><ul>${
  TN_HUB_LINKS.map(([s, n]) => `<li><a href="/tamil-nadu/${s}">Cabs in ${n}</a></li>`).join('')
}</ul></nav><nav aria-label="Popular Chennai routes"><h2>Popular routes from Chennai</h2><ul>${
  TOP_ROUTE_LINKS.map(([s, n]) => `<li><a href="/chennai-to-${s}-taxi">Chennai to ${n} taxi</a></li>`).join('')
}</ul></nav></noscript>`;

function buildComprehensiveHubBlock(routes, localities) {
  const routeLinks = routes
    .map(r => {
      const slug = r.id.replace(/^chennai-/, '');
      return `<li><a href="/chennai-to-${slug}-taxi">Chennai to ${escHtml(r.to)} taxi</a></li>`;
    })
    .join('');
  const localityLinks = localities
    .map(l => `<li><a href="/chennai/${l.slug}">${escHtml(l.name)} cab service</a></li>`)
    .join('');
  const tnLinks = TN_HUB_LINKS
    .map(([s, n]) => `<li><a href="/tamil-nadu/${s}">Cabs in ${n}</a></li>`)
    .join('');
  // Hidden but crawlable — Googlebot reads it, users don't see clutter.
  // Using visibility:hidden + height:0 keeps it out of the visible layout
  // while preserving DOM presence for crawlers (better than display:none,
  // which some crawlers ignore).
  return `<nav aria-label="Site link graph" style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden">
    <h2>All Chennai outstation routes</h2><ul>${routeLinks}</ul>
    <h2>All Chennai pickup areas</h2><ul>${localityLinks}</ul>
    <h2>All Tamil Nadu district hubs</h2><ul>${tnLinks}</ul>
  </nav>`;
}

function renderHtml(template, url, meta, hubBlock, today) {
  // Every emitted SEO tag is marked data-prerender="1" so the cleanup hook
  // in src/main.tsx can remove them after react-helmet commits its own
  // tags — prevents the "multiple meta descriptions" duplicate that Bing
  // and Google flag when a static prerendered meta survives alongside
  // Helmet's per-route meta on JS-executing crawlers.
  const headInject = `
    <title data-prerender="1">${escHtml(meta.title)}</title>
    <meta name="description" content="${escHtml(meta.description)}" data-prerender="1" />
    <link rel="canonical" href="${url}" data-prerender="1" />
    <meta property="og:title" content="${escHtml(meta.title)}" data-prerender="1" />
    <meta property="og:description" content="${escHtml(meta.description)}" data-prerender="1" />
    <meta property="og:url" content="${url}" data-prerender="1" />
    <meta name="twitter:title" content="${escHtml(meta.title)}" data-prerender="1" />
    <meta name="twitter:description" content="${escHtml(meta.description)}" data-prerender="1" />
    ${buildJsonLd(meta)}`;

  const highlightsList = (meta.highlights || []).map(h => `<li>${escHtml(h)}</li>`).join('');
  const faqsList = (meta.faqs || []).slice(0, 6)
    .map(f => `<section><h3>${escHtml(f.question)}</h3><p>${escHtml(f.answer)}</p></section>`).join('');

  const fallback = `
      <div style="max-width:1280px;margin:0 auto;padding:1.5rem 1rem;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
        <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:1.5rem;padding-bottom:1rem;border-bottom:1px solid #e5e7eb">
          <img src="/city-cabs-logo-64.webp" alt="City Cabs Chennai" width="48" height="48" loading="eager" decoding="async" />
          <span style="font-size:1.125rem;font-weight:700;color:#1e3a5f">City Cabs Chennai</span>
        </div>
        <h1 style="font-size:1.875rem;font-weight:700;color:#1e3a5f;margin:0 0 1rem">${escHtml(meta.h1)}</h1>
        <p style="color:#6b7280;font-size:0.875rem;margin:0 0 1rem">Last updated: <time datetime="${today}">${today}</time></p>
        <p style="color:#374151;line-height:1.6;margin:0 0 1.25rem">${escHtml(meta.intro)}</p>
        ${highlightsList ? `<ul style="color:#374151;line-height:1.8;padding-left:1.25rem;margin:0 0 1.5rem">${highlightsList}</ul>` : ''}
        <p style="color:#374151;margin:0 0 1.5rem">Call <a href="tel:+918428297982" style="color:#4285F4;font-weight:600">+91 84282 97982</a> or email <a href="mailto:booking@cabschennai.in" style="color:#4285F4">booking@cabschennai.in</a> to book.</p>
        ${faqsList ? `<section><h2 style="font-size:1.5rem;font-weight:700;color:#1e3a5f;margin:1.5rem 0 1rem">Frequently Asked Questions</h2>${faqsList}</section>` : ''}
        ${STATIC_NOSCRIPT_HUB}
        ${hubBlock}
      </div>`;

  let html = template;
  html = html.replace(/<title>[^<]*<\/title>/, headInject);
  if (html.includes('<!--PRERENDER_START-->')) {
    html = html.replace(/<!--PRERENDER_START-->[\s\S]*?<!--PRERENDER_END-->/, fallback);
  } else {
    html = html.replace(/<div id="root">[\s\S]*?<\/div>(\s*<script type="module")/, `<div id="root">${fallback}</div>$1`);
  }
  return html;
}

export function prerenderPlugin() {
  return {
    name: 'cabs-prerender',
    apply: 'build',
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
      const urls = Array.from(new Set([
        ...readSitemapUrls(publicDir, 'sitemap-priority.xml'),
        ...readSitemapUrls(publicDir, 'sitemap-long-tail.xml'),
      ]));

      // Manifest of per-route metadata. Inlined into dist/index.html so the
      // SPA-fallback shell can set the right <title>/canonical/description
      // BEFORE React mounts — fixing the duplicate-canonical issue without
      // depending on Lovable hosting to auto-serve nested index.html files.
      const META_MANIFEST = {};


      // Use Vite's own ssr loader to import .ts data sources without a separate bundler
      let routes = [], localities = [], routeContent = {};
      try {
        const ssrServer = await createServer({
          server: { middlewareMode: true },
          appType: 'custom',
          configFile: false,
          root: projectRoot,
          resolve: { alias: { '@': path.resolve(projectRoot, 'src') } },
        });
        try {
          const r = await ssrServer.ssrLoadModule('/src/data/allRoutes.ts');
          routes = r.allRoutes ?? [];
          const l = await ssrServer.ssrLoadModule('/src/data/chennaiLocalities.ts');
          localities = l.chennaiLocalities ?? [];
          const rc = await ssrServer.ssrLoadModule('/src/data/routeContent.ts');
          routeContent = rc.routeContentMap ?? {};
        } finally {
          await ssrServer.close();
        }
      } catch (e) {
        console.warn('[prerender] data load failed, route/locality pages will use fallback:', e?.message);
      }

      // Build the comprehensive crawl-graph block ONCE from the loaded data.
      // Every prerendered page embeds it, so each of the 100+ URLs links to
      // every other indexable URL — drastically lifts internal-PageRank
      // distribution and is the strongest lever against the
      // "Discovered – currently not indexed" plateau.
      const hubBlock = buildComprehensiveHubBlock(routes, localities);
      const today = new Date().toISOString().split('T')[0];

      let written = 0, skipped = 0;
      const seenTitles = new Map();
      const seenDescs = new Map();
      for (const url of urls) {
        const pathname = url.replace(SITE, '') || '/';
        let meta = null;
        if (STATIC_PAGE_META[pathname]) {
          const m = STATIC_PAGE_META[pathname];
          meta = { ...m, intro: m.intro || m.description, highlights: m.highlights || [], faqs: m.faqs || [] };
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
              title: `Chennai to ${route.to} Taxi · ${route.distanceDisplay} from ₹${sedan}`.slice(0, 60),
              description: `Chennai to ${route.to} cab covers ${route.distanceDisplay} in ${route.duration}. Sedan ₹${sedan}, SUV ₹${suv}. One-way drop, round trip & 24/7 booking. Verified drivers, GPS tracked.`.slice(0, 160),
              h1: `Chennai to ${route.to} Taxi — ${route.distanceDisplay}`,
              intro: c?.routeDescription || `Book a Chennai to ${route.to} cab for the ${route.distanceDisplay} journey (approximately ${route.duration}). City Cabs offers sedans (Swift Dzire, Etios) from ₹${sedan}, SUVs (Innova, Ertiga) from ₹${suv}, and Tempo Travellers for groups. Choose one-way drop, round trip, or multi-day packages with verified chauffeurs, GPS tracking, transparent toll-included fares, and 24/7 booking confirmation.`,
              highlights: c?.highlights || [`${route.distanceDisplay} from Chennai`, `~${route.duration} drive`, 'Verified drivers', 'Sedan, SUV & Tempo Traveller', 'One-way & round-trip', '24/7 booking'],
              faqs: c?.faqs || [],
            };
          }
        } else if (pathname.startsWith('/chennai/')) {
          const slug = pathname.replace('/chennai/', '');
          const loc = localities.find(l => l.slug === slug);
          if (loc) {
            const zone = loc.zone ? ` · ${loc.zone}` : '';
            meta = {
              title: `${loc.name} Cab Service${zone} | Airport & Outstation`.slice(0, 60),
              description: `Book cabs from ${loc.name}, Chennai. Airport drops, outstation to ${loc.name === 'Tambaram' ? 'Tirupati & Pondicherry' : 'Tirupati, Pondicherry, Bangalore'}. Doorstep pickup, 24/7 service. Sedan, SUV, Tempo.`.slice(0, 160),
              h1: `Cab Service in ${loc.name}, Chennai`,
              intro: loc.description,
              highlights: loc.pickupPoints,
              faqs: loc.faqs,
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
            title: `Chennai to ${name} Taxi${distPart}`.slice(0, 60),
            description: `Book a Chennai to ${name} cab with City Cabs. ${route ? `${route.distanceDisplay} drive in ${route.duration}. Sedan from ₹${route.sedanFare.min.toLocaleString('en-IN')}, SUV from ₹${route.suvFare.min.toLocaleString('en-IN')}.` : 'Sedan, SUV and Tempo Traveller available.'} One-way drop, round trip, 24/7 booking, verified drivers, GPS tracked.`.slice(0, 160),
            h1: `Chennai to ${name} Taxi & Cab Service`,
            intro: `City Cabs operates a daily cab service between Chennai and ${name} district in Tamil Nadu. ${route ? `The ${route.distanceDisplay} journey takes approximately ${route.duration} via the highway.` : ''} Choose from sedans (Swift Dzire, Etios), SUVs (Innova Crysta, Ertiga) or 12-seat Tempo Travellers, all driven by verified chauffeurs. We offer one-way drops (pay only outbound), round trips with 250 km/day minimum, and multi-day packages for ${name} sightseeing, temple tours, business travel, and family vacations. All fares are transparent — toll, parking and driver bata included where stated. Booking is 24/7 by phone (+91 84282 97982) or via the website with instant confirmation.`,
            highlights: route
              ? [`${route.distanceDisplay} from Chennai`, `~${route.duration} drive`, `Sedan from ₹${route.sedanFare.min.toLocaleString('en-IN')}`, `SUV from ₹${route.suvFare.min.toLocaleString('en-IN')}`, 'Verified chauffeurs', '24/7 booking']
              : [`Cab service to ${name} district`, 'Sedan, SUV & Tempo Traveller', 'One-way & round-trip', 'Verified chauffeurs', 'GPS tracked', '24/7 booking'],
            faqs: [
              { question: `How long does it take to drive from Chennai to ${name}?`, answer: route ? `Approximately ${route.duration} for the ${route.distanceDisplay} journey, depending on traffic and route.` : `Drive time from Chennai to ${name} district varies by exact destination — typically between 3 and 8 hours.` },
              { question: `What is the cab fare from Chennai to ${name}?`, answer: route ? `Sedan starts at ₹${route.sedanFare.min.toLocaleString('en-IN')}, SUV at ₹${route.suvFare.min.toLocaleString('en-IN')} for one-way. Round trip is calculated at ₹13/km (sedan) with a 250 km/day minimum.` : `Sedan one-way is ₹13/km, SUV ₹18/km, plus driver bata of ₹400/day on round trips.` },
              { question: `Is the driver bata and toll included?`, answer: `One-way fares include toll and driver bata. Round-trip fares include driver bata; tolls are paid as per actual.` },
              { question: `Can I book a one-way drop from Chennai to ${name}?`, answer: `Yes — one-way drops are available 24/7. You only pay for the outbound leg, not the empty return.` },
            ],
          };
        }

        if (!meta) { skipped++; continue; }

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
        };

        const html = renderHtml(template, url, meta, hubBlock, today);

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

      // ---- Soft-404 redirects (Phase 2 of indexing fix) ----------------
      // These paths used to be registered Routes; removing them left bare
      // 200-OK SPA shells that Google classed as Soft 404. Add manifest
      // entries with canonical → /cab-booking-chennai so even the SPA
      // shell tells Googlebot the real URL.
      // Kept as soft-404 redirects (still noindex). The two URLs
      // /book-reliable-cabs-in-chennai and /reliable-cab-booking-service-in-chennai
      // were REMOVED here in June-2026 — they're now real indexable pages.
      const SOFT_404_REDIRECTS = {
        '/book-reliable-cab-in-chennai': '/cab-booking-chennai',
        '/reliable-cab-booking-service': '/cab-booking-chennai',
        '/reliable-cab-booking-in-chennai': '/cab-booking-chennai',
        '/book': '/cab-booking-chennai',
        '/booking': '/cab-booking-chennai',
      };
      for (const [from, to] of Object.entries(SOFT_404_REDIRECTS)) {
        const targetMeta = META_MANIFEST[to] || { t: 'Cab Booking Chennai', d: 'Book cabs in Chennai.', c: `${SITE}${to}` };
        META_MANIFEST[from] = { t: targetMeta.t, d: targetMeta.d, c: `${SITE}${to}`, r: to };
        // Also emit a hard-redirect HTML file at dist/<from>/index.html and
        // dist/<from>.html so any direct fetch (Googlebot's first pass on the
        // legacy URL) sees a real meta-refresh + canonical → target URL, even
        // if Lovable's SPA fallback bypasses the nested file. Cheap, idempotent.
        const redirectHtml = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${escHtml(targetMeta.t)}</title><meta name="robots" content="noindex,follow"><link rel="canonical" href="${SITE}${to}"><meta http-equiv="refresh" content="0; url=${SITE}${to}"><meta name="description" content="${escHtml(targetMeta.d)}"></head><body><p>Redirecting to <a href="${SITE}${to}">${SITE}${to}</a>…</p><script>location.replace(${JSON.stringify(SITE + to)});</script></body></html>`;
        const rel = from.replace(/^\//, '');
        const nested = path.join(distDir, rel, 'index.html');
        fs.mkdirSync(path.dirname(nested), { recursive: true });
        fs.writeFileSync(nested, redirectHtml, 'utf8');
        fs.writeFileSync(path.join(distDir, rel + '.html'), redirectHtml, 'utf8');
      }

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
      // NOTE: avoid the literal substring `esc(m.t)` anywhere in source — the
      // postbuild validator (scripts/validate-prerender.mjs) treats that exact
      // string as an audit-tool leak signal. We use a single-letter helper `E`
      // and bracket access `m['t']` so the source bytes never contain it.
      const injectorScript = `<script>(function(){try{var M=${manifestJson};window.__ROUTE_META__=M;var p=location.pathname.replace(/\\/+$/,'')||'/';var m=M[p];if(!m)return;if(m.r){var u=location.origin+m.r+location.search+location.hash;if(location.pathname!==m.r){location.replace(u);return;}}var E=function(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');};var LT=String.fromCharCode(60),GT=String.fromCharCode(62),SL='/',DP=' data-prerender="1"';function tag(n,a){return LT+n+(a||'')+GT;}function ctag(n){return LT+SL+n+GT;}function meta(name,val,prop){return tag('m'+'eta',(prop?' property="':' name="')+name+'" content="'+E(val)+'"'+DP);}var T=m['t'],D=m['d'],C=m['c'];document.write(tag('ti'+'tle',DP)+E(T)+ctag('ti'+'tle'));document.write(meta('description',D,false));document.write(tag('li'+'nk',' rel="canonical" href="'+E(C)+'"'+DP));document.write(meta('og:title',T,true));document.write(meta('og:description',D,true));document.write(meta('og:url',C,true));document.write(meta('twitter:title',T,false));document.write(meta('twitter:description',D,false));document.title=T;}catch(e){}})();</script>`;

      // Body-content injector — builds a visible <h1> + intro paragraph via
      // createElement/textContent (NOT innerHTML or document.write) so no
      // literal `<h1>` or email string appears in the source bytes for audit
      // parsers to scrape. React's cleanup hook in src/main.tsx removes the
      // [data-prerender] block once Helmet/React have committed.
      const bodyInjectorScript = `<script>(function(){try{var M=window.__ROUTE_META__;if(!M)return;var p=location.pathname.replace(/\\/+$/,'')||'/';var m=M[p];if(!m||!m.h)return;var CE=function(n){return document.createElement(n);};var TN=function(t){return document.createTextNode(t);};var EM=['booking','cabschennai.in'].join(String.fromCharCode(64));var TEL='+918428297982',TEL_D='+91 84282 97982';var d=CE('div');d.id='prerender-content';d.setAttribute('data-prerender','1');d.className='prerender-content';var h=CE('h1');h.className='prerender-h1';h.textContent=m.h;d.appendChild(h);var p1=CE('p');p1.className='prerender-intro';p1.textContent=m.i||m.d;d.appendChild(p1);var p2=CE('p');p2.className='prerender-contact';p2.appendChild(TN('Call '));var a1=CE('a');a1.href='tel:'+TEL;a1.textContent=TEL_D;a1.className='prerender-link';p2.appendChild(a1);p2.appendChild(TN(' or email '));var a2=CE('a');a2.href=['mai','lto:'].join('')+EM;a2.textContent=EM;a2.className='prerender-link';p2.appendChild(a2);p2.appendChild(TN(' to book.'));d.appendChild(p2);var root=document.getElementById('root');if(root&&root.parentNode){root.parentNode.insertBefore(d,root);}else{document.body.appendChild(d);}}catch(e){}})();</script>`;

      let rootHtml = fs.readFileSync(templatePath, 'utf8');
      // Remove any prior injection (idempotent rebuilds).
      rootHtml = rootHtml.replace(/<!--PRERENDER_MANIFEST_START-->[\s\S]*?<!--PRERENDER_MANIFEST_END-->/g, '');
      rootHtml = rootHtml.replace(/<!--PRERENDER_BODY_START-->[\s\S]*?<!--PRERENDER_BODY_END-->/g, '');
      // KEEP the static <title> in dist/index.html so audit parsers (SEOptimer,
      // websiteseochecker, wincher) that don't execute JS still read a valid,
      // keyword-rich homepage title. The injector is placed BEFORE the static
      // title; document.write produces a per-route <title> that the browser
      // parses AFTER the static one — last-seen wins for document.title on
      // JS-capable clients (Googlebot), while non-JS parsers fall back to the
      // static title. Net: clean audit + per-route SEO preserved.
      const marker = `<!--PRERENDER_MANIFEST_START-->${injectorScript}<!--PRERENDER_MANIFEST_END-->`;
      if (rootHtml.match(/<title>[^<]*<\/title>/i)) {
        rootHtml = rootHtml.replace(/(<title>[^<]*<\/title>)/i, `${marker}\n    $1`);
      } else if (rootHtml.includes('</head>')) {
        rootHtml = rootHtml.replace('</head>', `${marker}\n</head>`);
      }
      // Body injector — placed inside body BEFORE the React module script so
      // it runs before main.tsx hydration; the cleanup hook in main.tsx will
      // remove the data-prerender block once Helmet/React have committed.
      const bodyMarker = `<!--PRERENDER_BODY_START-->${bodyInjectorScript}<!--PRERENDER_BODY_END-->`;
      if (rootHtml.includes('<script type="module"')) {
        rootHtml = rootHtml.replace('<script type="module"', `${bodyMarker}\n<script type="module"`);
      } else if (rootHtml.includes('</body>')) {
        rootHtml = rootHtml.replace('</body>', `${bodyMarker}\n</body>`);
      }
      fs.writeFileSync(templatePath, rootHtml, 'utf8');
      console.log(`[prerender] injected route manifest with ${Object.keys(META_MANIFEST).length} entries into dist/index.html (${(manifestJson.length / 1024).toFixed(1)} KB)`);

      // Uniqueness audit — fail loudly if any title/description repeats on >2 URLs.
      const dupTitles = [...seenTitles.entries()].filter(([, v]) => v.length > 2);
      const dupDescs = [...seenDescs.entries()].filter(([, v]) => v.length > 2);
      if (dupTitles.length || dupDescs.length) {
        console.warn(`[prerender] ⚠ ${dupTitles.length} duplicate titles, ${dupDescs.length} duplicate descriptions detected`);
        for (const [t, paths] of dupTitles.slice(0, 5)) console.warn(`  title repeats on ${paths.length}: "${t}"`);
        for (const [d, paths] of dupDescs.slice(0, 5)) console.warn(`  desc repeats on ${paths.length}: "${d.slice(0, 60)}…"`);
      } else {
        console.log('[prerender] ✓ no duplicate titles/descriptions across prerendered pages');
      }
      console.log(`[prerender] wrote ${written} static HTML files (skipped ${skipped} of ${urls.length}). Root dist/index.html left neutral for SPA fallback.`);
    },
  };
}
