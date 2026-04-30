// Build-time pre-renderer for SEO.
// Generates per-route static HTML files in dist/ so Googlebot sees full
// title/meta/H1/content/JSON-LD on first byte without needing JS execution.
//
// Strategy:
//   1) Parse the 3 sitemap XML files (public/sitemap-{pages,routes,locations}.xml)
//   2) For each URL, look up route/locality/service metadata
//   3) Take dist/index.html as a template, rewrite head + #root with
//      route-specific SEO HTML, and write to dist/<path>/index.html
//   4) Apache serves the pre-rendered file before the SPA fallback (rule 6).
//      Once React hydrates, the app behaves identically to before.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');
const publicDir = path.join(projectRoot, 'public');

const SITE = 'https://cabschennai.in';

// ---------- 1) Collect URLs from sitemaps ----------
function readSitemapUrls(filename) {
  const file = path.join(publicDir, filename);
  if (!fs.existsSync(file)) return [];
  const xml = fs.readFileSync(file, 'utf8');
  const urls = [];
  const re = /<loc>([^<]+)<\/loc>/g;
  let m;
  while ((m = re.exec(xml)) !== null) {
    urls.push(m[1].trim());
  }
  return urls;
}

const allUrls = [
  ...readSitemapUrls('sitemap-pages.xml'),
  ...readSitemapUrls('sitemap-routes.xml'),
  ...readSitemapUrls('sitemap-locations.xml'),
];

// ---------- 2) Load data sources ----------
async function loadData() {
  const routesMod = await import(pathToFileURL(path.join(projectRoot, 'src/data/allRoutes.ts')).href);
  const localitiesMod = await import(pathToFileURL(path.join(projectRoot, 'src/data/chennaiLocalities.ts')).href);
  const routeContentMod = await import(pathToFileURL(path.join(projectRoot, 'src/data/routeContent.ts')).href);
  return {
    routes: routesMod.allRoutes ?? [],
    localities: localitiesMod.chennaiLocalities ?? [],
    routeContent: routeContentMod.routeContentMap ?? {},
  };
}

// ---------- 3) Per-page SEO metadata ----------
const STATIC_PAGE_META = {
  '/': {
    title: 'City Cabs Chennai – Airport Taxi & Outstation Cabs 24/7',
    description: 'Book reliable cabs in Chennai for airport transfers, outstation trips, and local rides. Transparent fares, verified drivers, instant confirmation. Call +91 84282 97982.',
    h1: 'City Cabs Chennai – Trusted Taxi Service',
    intro: 'City Cabs Chennai is a trusted taxi service offering airport transfers, outstation cabs, one-way drops, round trips, and local rentals across Chennai and Tamil Nadu. With sedans, SUVs, and Tempo Travellers driven by verified chauffeurs, we operate 24/7 with transparent pricing, zero hidden charges, GPS-tracked vehicles, and instant booking confirmation. Call +91 84282 97982 or book online for safe, comfortable, and on-time cab service to Pondicherry, Tirupati, Bangalore, Mahabalipuram, Madurai and 30+ South India destinations.',
  },
  '/outstation-taxi-chennai': { title: 'Outstation Taxi Chennai – One Way & Round Trip', description: 'Book outstation taxi from Chennai to Pondicherry, Tirupati, Bangalore, Madurai. Sedan, SUV, Tempo Traveller. One-way drops & round trips. Transparent fares.', h1: 'Outstation Taxi from Chennai' },
  '/one-way-cab-chennai': { title: 'One Way Cab Chennai – Drop Taxi to All Cities', description: 'One way drop taxi from Chennai. Pay only for outbound leg. No return fare. Sedan ₹13/km, SUV ₹18/km. Available 24/7. Instant booking.', h1: 'One Way Cab Service from Chennai' },
  '/airport-transfers': { title: 'Chennai Airport Taxi – 24/7 Pickup & Drop', description: 'Chennai airport taxi service 24/7. Doorstep pickup, flight tracking, fixed fares. Sedan ₹800, SUV ₹1,200. Book online or call +91 84282 97982.', h1: 'Chennai Airport Taxi Service' },
  '/cab-booking-chennai': { title: 'Cab Booking Chennai – Reliable Taxi Service', description: 'Book cabs in Chennai for local rides, airport transfers, and outstation trips. Verified drivers, GPS tracking, transparent fares. 24/7 booking.', h1: 'Cab Booking in Chennai' },
  '/round-trip-taxi-chennai': { title: 'Round Trip Taxi Chennai – Outstation Packages', description: 'Round trip taxi from Chennai to all South India destinations. 250km/day minimum. Driver bata included. Sedan, SUV, Maxi available.', h1: 'Round Trip Taxi from Chennai' },
  '/services': { title: 'Taxi Services in Chennai – City Cabs', description: 'Complete taxi services from City Cabs Chennai: airport transfers, outstation, one-way, round trip, local rentals, corporate, wedding cars.', h1: 'Our Taxi Services' },
  '/routes': { title: 'Popular Cab Routes from Chennai', description: 'Explore 30+ popular cab routes from Chennai including Pondicherry, Tirupati, Bangalore, Madurai, Coimbatore, Ooty, Kodaikanal and more.', h1: 'Popular Routes from Chennai' },
  '/locations': { title: 'Chennai Locality Cab Service – 30+ Areas', description: 'Cab pickup from 30+ Chennai localities including Anna Nagar, T. Nagar, Adyar, Velachery, OMR, ECR, Tambaram and more. 24/7 service.', h1: 'Chennai Locality Cab Service' },
  '/luxury-car-rental-chennai': { title: 'Luxury Car Rental Chennai – Premium Fleet', description: 'Luxury car rental in Chennai. BMW, Mercedes, Audi, Innova Crysta with chauffeur. Wedding, corporate, airport luxury transfers.', h1: 'Luxury Car Rental Chennai' },
  '/tempo-traveller-chennai': { title: 'Tempo Traveller Chennai – 12/17/25 Seater', description: 'Tempo Traveller rental in Chennai. 12, 17, 25 seater AC vans for group outstation trips, weddings, corporate events. Verified drivers.', h1: 'Tempo Traveller Rental Chennai' },
  '/corporate-cab-chennai': { title: 'Corporate Cab Service Chennai – Monthly Billing', description: 'Corporate cab service in Chennai with GST invoice, monthly billing, dedicated account manager. Employee transport, executive travel.', h1: 'Corporate Cab Service Chennai' },
  '/night-taxi-chennai': { title: 'Night Taxi Chennai – 24/7 Late Night Cab', description: 'Night taxi service in Chennai available 24/7. Late-night airport drops, women-safe rides, GPS tracked. Sedan & SUV.', h1: 'Night Taxi Service Chennai' },
  '/wedding-car-hire-chennai': { title: 'Wedding Car Hire Chennai – Decorated Cars', description: 'Wedding car hire Chennai. Decorated luxury cars, vintage cars, BMW, Mercedes for bride/groom. Photography-ready.', h1: 'Wedding Car Hire Chennai' },
  '/tariff': { title: 'Cab Tariff Chennai – Transparent Rates', description: 'Transparent cab tariff for Chennai: sedan ₹13/km, SUV ₹18/km, Maxi ₹22/km. Airport, outstation, local rates with no hidden charges.', h1: 'Cab Tariff & Rates' },
  '/faq': { title: 'Cab Booking FAQ – City Cabs Chennai', description: 'Frequently asked questions about cab booking, fares, cancellation, driver bata, toll charges, and outstation trips with City Cabs Chennai.', h1: 'Frequently Asked Questions' },
  '/tamil-nadu': { title: 'Tamil Nadu Cab Service – Districts & Cities', description: 'Cab service across Tamil Nadu districts including Coimbatore, Madurai, Trichy, Salem, Tirunelveli, Vellore. Outstation drops & round trips.', h1: 'Tamil Nadu Cab Coverage' },
  '/about': { title: 'About City Cabs Chennai – Our Story', description: 'About City Cabs Chennai – trusted taxi service since 2015. Verified drivers, GPS-tracked fleet, 24/7 customer support, transparent pricing.', h1: 'About City Cabs Chennai' },
  '/contact': { title: 'Contact City Cabs Chennai – Phone & Email', description: 'Contact City Cabs Chennai. Phone +91 84282 97982. Email booking@cabschennai.in. 24/7 booking. Branch offices in Chennai.', h1: 'Contact City Cabs Chennai' },
  '/blog': { title: 'Travel Blog – City Cabs Chennai', description: 'Travel guides, route tips, and South India destination blogs from City Cabs Chennai.', h1: 'Travel Blog' },
  '/travel-guide': { title: 'South India Travel Guide – City Cabs', description: 'South India travel guide: best routes from Chennai, must-visit destinations, temple tours, hill stations, beaches, festivals.', h1: 'South India Travel Guide' },
  '/hotel-comparison': { title: 'Hotel Comparison South India – Best Stays', description: 'Compare hotels across South India destinations: Pondicherry, Tirupati, Madurai, Ooty, Kodaikanal. Pricing, amenities, location.', h1: 'Hotel Comparison Guide' },
  '/sri-city': { title: 'Chennai to Sri City Taxi – Industrial Hub', description: 'Cab service from Chennai to Sri City SEZ (55 km). Daily corporate transport, employee shuttles, airport transfers. Sedan & SUV.', h1: 'Chennai to Sri City Taxi' },
};

function escHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function buildRouteMeta(url, data) {
  const slug = url.replace(`${SITE}/chennai-to-`, '').replace('-taxi', '');
  const id = `chennai-${slug}`;
  const route = data.routes.find(r => r.id === id);
  if (!route) return null;
  const content = data.routeContent[id];
  const title = `Chennai to ${route.to} Taxi – ${route.distanceDisplay} Cab Fare`.slice(0, 60);
  const description = `Book Chennai to ${route.to} cab (${route.distanceDisplay}, ${route.duration}). Sedan from ₹${route.sedanFare.min.toLocaleString('en-IN')}, SUV from ₹${route.suvFare.min.toLocaleString('en-IN')}. One-way & round trip. 24/7.`.slice(0, 160);
  const h1 = `Chennai to ${route.to} Taxi`;
  const intro = content?.routeDescription
    || `Book a Chennai to ${route.to} cab for the ${route.distanceDisplay} journey (approximately ${route.duration}). City Cabs offers sedans (Swift Dzire, Etios) from ₹${route.sedanFare.min.toLocaleString('en-IN')}, SUVs (Innova, Ertiga) from ₹${route.suvFare.min.toLocaleString('en-IN')}, and Tempo Travellers for groups. Choose one-way drop, round trip, or multi-day packages with verified chauffeurs, GPS tracking, transparent toll-included fares, and 24/7 booking confirmation.`;
  const highlights = content?.highlights ?? [`${route.distanceDisplay} from Chennai`, `~${route.duration} drive`, 'Verified drivers', 'Sedan, SUV & Tempo Traveller options', 'One-way & round-trip available', '24/7 booking'];
  const faqs = content?.faqs ?? [];
  return { title, description, h1, intro, highlights, faqs, route };
}

function buildLocalityMeta(url, data) {
  const slug = url.replace(`${SITE}/chennai/`, '');
  const loc = data.localities.find(l => l.slug === slug);
  if (!loc) return null;
  const title = `${loc.name} Cab Service – Outstation & Airport Taxi`.slice(0, 60);
  const description = `Book cabs from ${loc.name}, Chennai. Airport transfers, outstation drops to Pondicherry, Tirupati, Bangalore. Doorstep pickup, 24/7 service.`.slice(0, 160);
  const h1 = `Cab Service in ${loc.name}, Chennai`;
  return { title, description, h1, intro: loc.description, highlights: loc.pickupPoints, faqs: loc.faqs, locality: loc };
}

function buildJsonLd(meta, url) {
  const blocks = [
    {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'City Cabs Chennai',
      url: SITE,
      telephone: '+91-84282-97982',
      email: 'booking@cabschennai.in',
      address: { '@type': 'PostalAddress', streetAddress: 'Chennai', addressLocality: 'Chennai', addressRegion: 'Tamil Nadu', postalCode: '600001', addressCountry: 'IN' },
      aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', reviewCount: '1247' },
    },
  ];
  if (meta.faqs && meta.faqs.length > 0) {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: meta.faqs.slice(0, 6).map(f => ({
        '@type': 'Question', name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    });
  }
  return blocks.map(b => `<script type="application/ld+json">${JSON.stringify(b)}</script>`).join('\n');
}

function renderHtml(template, url, meta) {
  const canonical = url;
  const headInject = `
    <title>${escHtml(meta.title)}</title>
    <meta name="description" content="${escHtml(meta.description)}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:title" content="${escHtml(meta.title)}" />
    <meta property="og:description" content="${escHtml(meta.description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta name="twitter:title" content="${escHtml(meta.title)}" />
    <meta name="twitter:description" content="${escHtml(meta.description)}" />
    ${buildJsonLd(meta, url)}
  `;

  // Visible SEO fallback inside #root — replaced on hydration by React.
  const highlightsList = (meta.highlights || []).map(h => `<li>${escHtml(h)}</li>`).join('');
  const faqsList = (meta.faqs || []).slice(0, 6)
    .map(f => `<section><h3>${escHtml(f.question)}</h3><p>${escHtml(f.answer)}</p></section>`)
    .join('');

  const fallback = `
    <div style="max-width:1280px;margin:0 auto;padding:1.5rem 1rem;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif">
      <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:1.5rem;padding-bottom:1rem;border-bottom:1px solid #e5e7eb">
        <img src="/city-cabs-logo-64.webp" alt="City Cabs Chennai" width="48" height="48" loading="eager" decoding="async" />
        <span style="font-size:1.125rem;font-weight:700;color:#1e3a5f">City Cabs Chennai</span>
      </div>
      <h1 style="font-size:1.875rem;font-weight:700;color:#1e3a5f;margin:0 0 1rem">${escHtml(meta.h1)}</h1>
      <p style="color:#374151;line-height:1.6;margin:0 0 1.25rem">${escHtml(meta.intro)}</p>
      ${highlightsList ? `<ul style="color:#374151;line-height:1.8;padding-left:1.25rem;margin:0 0 1.5rem">${highlightsList}</ul>` : ''}
      <p style="color:#374151;margin:0 0 1.5rem">Call <a href="tel:+918428297982" style="color:#4285F4;font-weight:600">+91 84282 97982</a> or email <a href="mailto:booking@cabschennai.in" style="color:#4285F4">booking@cabschennai.in</a> to book.</p>
      ${faqsList ? `<section><h2 style="font-size:1.5rem;font-weight:700;color:#1e3a5f;margin:1.5rem 0 1rem">Frequently Asked Questions</h2>${faqsList}</section>` : ''}
    </div>
  `;

  let html = template;
  // Replace title
  html = html.replace(/<title>[^<]*<\/title>/, '<!-- prerender:meta -->');
  html = html.replace('<!-- prerender:meta -->', headInject);
  // Replace #root contents
  html = html.replace(/<div id="root">[\s\S]*?<\/div>\s*<script type="module"/, `<div id="root">${fallback}</div>\n    <script type="module"`);
  return html;
}

async function run() {
  if (!fs.existsSync(distDir)) {
    console.warn('[prerender] dist/ not found, skipping');
    return;
  }
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    console.warn('[prerender] dist/index.html not found, skipping');
    return;
  }
  const template = fs.readFileSync(templatePath, 'utf8');

  let data;
  try {
    data = await loadData();
  } catch (e) {
    console.error('[prerender] failed to load data sources:', e.message);
    return;
  }

  let written = 0, skipped = 0;
  for (const url of allUrls) {
    const pathname = url.replace(SITE, '') || '/';
    let meta = null;
    if (STATIC_PAGE_META[pathname]) {
      const m = STATIC_PAGE_META[pathname];
      meta = { ...m, intro: m.intro || m.description, highlights: [], faqs: [] };
    } else if (pathname.startsWith('/chennai-to-') && pathname.endsWith('-taxi')) {
      meta = buildRouteMeta(url, data);
    } else if (pathname.startsWith('/chennai/')) {
      meta = buildLocalityMeta(url, data);
    }
    if (!meta) { skipped++; continue; }

    const html = renderHtml(template, url, meta);
    const outPath = pathname === '/'
      ? templatePath
      : path.join(distDir, pathname.replace(/^\//, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf8');
    written++;
  }
  console.log(`[prerender] wrote ${written} static HTML files (skipped ${skipped})`);
}

run().catch(e => { console.error('[prerender] error:', e); process.exit(0); /* never block deploy */ });
