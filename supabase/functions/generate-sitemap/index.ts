import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const HOST = 'https://cabschennai.in';
const BUILD_DATE = '2026-04-26';

// ============================================================
// PAGE_LASTMOD — keep in sync with src/config/pageLastmod.ts
// Real edit dates per route. Avoids stamping every URL with today.
// ============================================================
const PAGE_LASTMOD: Record<string, string> = {
  '/chennai-to-pondicherry-one-way-taxi': '2026-12-30',
  '/chennai-to-pondicherry-round-trip-taxi': '2026-12-30',
  '/chennai-to-pondicherry-tour-package': '2026-12-30',
  '/chennai-airport-to-pondicherry-taxi': '2026-12-30',
  '/pondicherry-to-chennai-taxi': '2026-12-30',
  '/fare-from-chennai-to-pondicherry': '2026-12-30',
  '/blog/best-time-to-visit-pondicherry-from-chennai': '2026-12-30',

  '/': '2026-04-26',
  '/services': '2026-04-20',
  '/tariff': '2026-12-27',
  '/about': '2026-03-10',
  '/contact': '2026-04-25',
  '/faq': '2026-04-10',
  '/blog': '2026-04-22',
  '/travel-guide': '2026-04-05',
  '/routes': '2026-04-25',
  '/locations': '2026-04-18',
  '/sri-city': '2026-03-28',
  '/hotel-comparison': '2026-03-15',
  '/airport-transfers': '2026-04-12',
  '/outstation-taxi-chennai': '2026-04-12',
  '/one-way-cab-chennai': '2026-04-12',
  '/round-trip-taxi-chennai': '2026-04-12',
  '/cab-booking-chennai': '2026-04-26',
  '/luxury-car-rental-chennai': '2026-04-08',
  '/tempo-traveller-chennai': '2026-04-08',
  '/corporate-cab-chennai': '2026-04-08',
  '/night-taxi-chennai': '2026-04-25',
  '/wedding-car-hire-chennai': '2026-04-08',
  '/chennai-to-pondicherry-taxi': '2026-12-30',
  '/chennai-to-tirupati-taxi': '2026-04-15',
  '/chennai-to-bangalore-taxi': '2026-04-15',
  '/tamil-nadu': '2026-04-22',
  '/sitemap': '2026-04-26',
  '/privacy-policy': '2025-12-01',
  '/terms-conditions': '2025-12-01',
  '/cancellation-policy': '2025-12-01',
  '/refund-policy': '2025-12-01',
  '/delivery-policy': '2025-12-01',
  '/best-practices': '2025-12-01',
  '/data-deletion': '2025-12-01',
};

const lm = (path: string) => PAGE_LASTMOD[path] ?? null;

// ============================================================
// SPLIT 1: PAGES — core, service, landing, policy
// ============================================================
const corePages = [
  { path: '/', priority: '1.0', changefreq: 'daily' },
  { path: '/services', priority: '0.9', changefreq: 'weekly' },
  { path: '/tariff', priority: '0.8', changefreq: 'weekly' },
  { path: '/about', priority: '0.7', changefreq: 'monthly' },
  { path: '/contact', priority: '0.8', changefreq: 'monthly' },
  { path: '/faq', priority: '0.7', changefreq: 'monthly' },
  { path: '/blog', priority: '0.8', changefreq: 'weekly' },
  { path: '/travel-guide', priority: '0.7', changefreq: 'weekly' },
  { path: '/routes', priority: '0.8', changefreq: 'weekly' },
  { path: '/locations', priority: '0.8', changefreq: 'weekly' },
  { path: '/sri-city', priority: '0.7', changefreq: 'weekly' },
  { path: '/hotel-comparison', priority: '0.6', changefreq: 'monthly' },
  { path: '/airport-transfers', priority: '0.9', changefreq: 'weekly' },
  { path: '/outstation-taxi-chennai', priority: '0.9', changefreq: 'weekly' },
  { path: '/one-way-cab-chennai', priority: '0.9', changefreq: 'weekly' },
  { path: '/round-trip-taxi-chennai', priority: '0.9', changefreq: 'weekly' },
  // Consolidated cab-booking landing (replaces the two duplicate URLs)
  { path: '/cab-booking-chennai', priority: '0.85', changefreq: 'weekly' },
  { path: '/luxury-car-rental-chennai', priority: '0.85', changefreq: 'weekly' },
  { path: '/tempo-traveller-chennai', priority: '0.85', changefreq: 'weekly' },
  { path: '/corporate-cab-chennai', priority: '0.85', changefreq: 'weekly' },
  { path: '/night-taxi-chennai', priority: '0.85', changefreq: 'weekly' },
  { path: '/wedding-car-hire-chennai', priority: '0.85', changefreq: 'weekly' },
  { path: '/tamil-nadu', priority: '0.8', changefreq: 'weekly' },
  { path: '/sitemap', priority: '0.5', changefreq: 'monthly' },
  { path: '/privacy-policy', priority: '0.3', changefreq: 'yearly' },
  { path: '/terms-conditions', priority: '0.3', changefreq: 'yearly' },
  { path: '/cancellation-policy', priority: '0.3', changefreq: 'yearly' },
  { path: '/refund-policy', priority: '0.3', changefreq: 'yearly' },
  { path: '/delivery-policy', priority: '0.3', changefreq: 'yearly' },
  { path: '/best-practices', priority: '0.3', changefreq: 'yearly' },
  { path: '/data-deletion', priority: '0.3', changefreq: 'yearly' },
];

// ============================================================
// SPLIT 2: ROUTES — dedicated /chennai-to-* landing pages only.
// Fragment URLs (e.g. /routes#chennai-coimbatore) are NEVER emitted —
// they are not separately indexable per Google guidelines.
// ============================================================
const dedicatedRoutePages = [
  { path: '/chennai-to-pondicherry-taxi', priority: '0.9', changefreq: 'weekly' },
  { path: '/chennai-to-tirupati-taxi',    priority: '0.9', changefreq: 'weekly' },
  { path: '/chennai-to-bangalore-taxi',   priority: '0.9', changefreq: 'weekly' },
  // Dynamic /chennai-to-:dest-taxi pages (Phase 2 expansion → 50 total)
  ...[
    'mahabalipuram','madurai','coimbatore','thanjavur','rameswaram','kodaikanal','ooty',
    'kumbakonam','trichy','mysore','yelagiri','yercaud','chidambaram','thiruvannamalai',
    'cuddalore','salem','hosur','nagapattinam','kanyakumari','hyderabad','vijayawada',
    'auroville','sriperumbudur','tiruttani','tindivanam','villupuram','tirunelveli',
    'tuticorin','karaikal','karur','erode','namakkal','dindigul','pudukkottai',
    'sivagangai','theni','krishnagiri','dharmapuri','arakkonam','nellore','gummidipoondi',
    'sullurupeta','sricity','kanchipuram','vellore'
  ].map(d => ({ path: `/chennai-to-${d}-taxi`, priority: '0.85', changefreq: 'weekly' })),
];

// ============================================================
// SPLIT 3: LOCATIONS — Chennai localities (flat) + qualifying TN pages
// Quality gate: published AND >=600 words. Below that, page emits
// noindex,follow and is excluded from the sitemap.
// 3-segment URLs (/tamil-nadu/d/t/city) are always excluded.
// ============================================================
const chennaiLocalities = [
  'adyar', 'anna-nagar', 'besant-nagar', 'chrompet', 'ecr', 'egmore',
  'guindy', 'kelambakkam', 'kodambakkam', 'kolathur', 'koyambedu',
  'madipakkam', 'medavakkam', 'mogappair', 'mylapore', 'nungambakkam',
  'omr', 'pallavaram', 'perambur', 'perungudi', 'porur', 'sholinganallur',
  't-nagar', 'tambaram', 'thiruvanmiyur', 'vadapalani', 'velachery',
  'villivakkam', 'virugambakkam', 'west-mambalam',
];

const buildUrl = (
  loc: string,
  lastmod: string | null,
  changefreq: string,
  priority: string,
) => `
  <url>
    <loc>${loc}</loc>
    ${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;

const wrapUrlset = (body: string) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>`;

const wrapIndex = (entries: string) => `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</sitemapindex>`;

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const url = new URL(req.url);
    const which = url.searchParams.get('file'); // pages | routes | locations | index | combined

    // Build pages sitemap
    const pagesXml = wrapUrlset(
      corePages
        .map((p) => buildUrl(`${HOST}${p.path}`, lm(p.path), p.changefreq, p.priority))
        .join(''),
    );

    // Build routes sitemap
    const routesXml = wrapUrlset(
      dedicatedRoutePages
        .map((p) => buildUrl(`${HOST}${p.path}`, lm(p.path), p.changefreq, p.priority))
        .join(''),
    );

    // Build locations sitemap (Chennai + qualifying TN)
    const { data: tnLocations, error } = await supabase
      .from('tn_locations')
      .select('slug, updated_at, district, taluk, content_status, content_word_count')
      .eq('is_active', true)
      .order('slug');
    if (error) throw error;

    // Phase 1 keep-list: only allow districts + high-priority taluks (priority>=80, excl. Chennai).
    // Mirrors src/data/keepTnSlugs.ts. 256 dropped slugs are 301'd at runtime + via .htaccess.
    const KEEP_TN_SLUGS = new Set<string>([
      "ariyalur","ariyalur/ariyalur-town","chengalpattu","chengalpattu/chengalpattu-taluk",
      "chengalpattu/pallavaram","chengalpattu/tambaram","chengalpattu/vandalur","chennai",
      "coimbatore","coimbatore/coimbatore-north","coimbatore/coimbatore-south","coimbatore/pollachi",
      "cuddalore","cuddalore/cuddalore-taluk","dharmapuri","dharmapuri/dharmapuri-town",
      "dindigul","dindigul/kodaikanal","erode","kallakurichi","kallakurichi/kallakurichi-town",
      "kanchipuram","kanchipuram/kanchipuram-town","kanchipuram/sriperumbudur","kanniyakumari",
      "karur","karur/karur-town","krishnagiri","krishnagiri/hosur",
      "krishnagiri/krishnagiri-taluk","krishnagiri/krishnagiri-town",
      "madurai","madurai/madurai-east","madurai/madurai-north","madurai/madurai-south","madurai/madurai-west",
      "mayiladuthurai","mayiladuthurai/mayiladuthurai-town","nagapattinam",
      "namakkal","namakkal/namakkal-town","nilgiris","nilgiris/coonoor","nilgiris/udhagamandalam",
      "perambalur","perambalur/perambalur-town","pudukkottai","pudukkottai/pudukkottai-taluk",
      "ramanathapuram","ramanathapuram/ramanathapuram-taluk","ramanathapuram/rameswaram","ranipet",
      "salem","salem/yercaud","sivaganga","sivaganga/sivaganga-taluk",
      "tenkasi","tenkasi/tenkasi-town","thanjavur","thanjavur/kumbakonam","thanjavur/thanjavur-taluk",
      "theni","theni/theni-town",
      "thiruvallur","thiruvallur/ambattur","thiruvallur/avadi","thiruvallur/gummidipoondi",
      "thiruvallur/pallipattu","thiruvallur/ponneri","thiruvallur/poonamallee","thiruvallur/tiruttani",
      "thiruvallur/tiruvallur","thiruvallur/uthukottai",
      "thiruvannamalai","thiruvannamalai/thiruvannamalai-town",
      "thiruvarur","thiruvarur/thiruvarur-taluk","thiruvarur/thiruvarur-town",
      "thoothukudi","thoothukudi/thoothukudi-taluk",
      "tiruchirappalli","tiruchirappalli/srirangam","tiruchirappalli/tiruchirappalli-west",
      "tirunelveli","tirunelveli/palayamkottai","tirunelveli/tirunelveli-taluk",
      "tirupathur","tirupathur/tirupathur-town",
      "tirupur","tirupur/tirupur-north","tirupur/tirupur-south",
      "vellore","vellore/vellore-town",
      "villupuram","villupuram/villupuram-town","virudhunagar",
    ]);

    const filteredTn = (tnLocations || []).filter((loc: any) => {
      const wc = loc.content_word_count ?? 0;
      const status = loc.content_status ?? 'draft';
      if (status !== 'published' || wc < 600) return false;
      if ((loc.slug.match(/\//g) || []).length >= 2) return false;
      if (loc.slug.includes('/')) {
        const [d, t] = loc.slug.split('/');
        if (d === t) return false;
      }
      // Phase 1 gate: must be on keep-list
      if (!KEEP_TN_SLUGS.has(loc.slug)) return false;
      return true;
    });

    const locationsBody =
      chennaiLocalities
        .map((slug) => buildUrl(`${HOST}/chennai/${slug}`, null, 'weekly', '0.7'))
        .join('') +
      filteredTn
        .map((loc: any) => {
          const lastmod = loc.updated_at
            ? new Date(loc.updated_at).toISOString().split('T')[0]
            : BUILD_DATE;
          return buildUrl(`${HOST}/tamil-nadu/${loc.slug}`, lastmod, 'weekly', '0.7');
        })
        .join('');
    const locationsXml = wrapUrlset(locationsBody);

    // Build sitemap index
    const indexXml = wrapIndex(
      [
        { loc: `${HOST}/sitemap-pages.xml`,     lastmod: BUILD_DATE },
        { loc: `${HOST}/sitemap-routes.xml`,    lastmod: BUILD_DATE },
        { loc: `${HOST}/sitemap-locations.xml`, lastmod: BUILD_DATE },
      ]
        .map((s) => `  <sitemap>\n    <loc>${s.loc}</loc>\n    <lastmod>${s.lastmod}</lastmod>\n  </sitemap>`)
        .join('\n'),
    );

    // Single-file mode
    if (which === 'pages') {
      return new Response(pagesXml, {
        headers: { ...corsHeaders, 'Content-Type': 'application/xml' },
      });
    }
    if (which === 'routes') {
      return new Response(routesXml, {
        headers: { ...corsHeaders, 'Content-Type': 'application/xml' },
      });
    }
    if (which === 'locations') {
      return new Response(locationsXml, {
        headers: { ...corsHeaders, 'Content-Type': 'application/xml' },
      });
    }
    if (which === 'index') {
      return new Response(indexXml, {
        headers: { ...corsHeaders, 'Content-Type': 'application/xml' },
      });
    }

    // Default: JSON bundle (used by snapshot script + admin UI)
    const totalUrls =
      corePages.length + dedicatedRoutePages.length + chennaiLocalities.length + filteredTn.length;

    // Backwards-compat: combined sitemap (no fragment URLs anymore)
    const combinedXml = wrapUrlset(
      corePages
        .map((p) => buildUrl(`${HOST}${p.path}`, lm(p.path), p.changefreq, p.priority))
        .join('') +
        dedicatedRoutePages
          .map((p) => buildUrl(`${HOST}${p.path}`, lm(p.path), p.changefreq, p.priority))
          .join('') +
        locationsBody,
    );

    return new Response(
      JSON.stringify({
        sitemap: combinedXml,
        urlCount: totalUrls,
        breakdown: {
          pages: corePages.length,
          routes: dedicatedRoutePages.length,
          chennaiLocalities: chennaiLocalities.length,
          tnLocations: filteredTn.length,
          tnLocationsExcluded: (tnLocations?.length || 0) - filteredTn.length,
        },
        files: {
          'sitemap-index.xml': indexXml,
          'sitemap-pages.xml': pagesXml,
          'sitemap-routes.xml': routesXml,
          'sitemap-locations.xml': locationsXml,
        },
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    );
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error generating sitemap:', errorMessage);
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
