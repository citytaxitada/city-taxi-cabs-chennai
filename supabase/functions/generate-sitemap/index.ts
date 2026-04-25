import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const HOST = 'https://cabschennai.in';

// Static pages with their priorities and change frequencies
const staticPages = [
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
  { path: '/sitemap', priority: '0.5', changefreq: 'monthly' },
  { path: '/privacy-policy', priority: '0.3', changefreq: 'yearly' },
  { path: '/terms-conditions', priority: '0.3', changefreq: 'yearly' },
  { path: '/cancellation-policy', priority: '0.3', changefreq: 'yearly' },
  { path: '/refund-policy', priority: '0.3', changefreq: 'yearly' },
  { path: '/delivery-policy', priority: '0.3', changefreq: 'yearly' },
  { path: '/best-practices', priority: '0.3', changefreq: 'yearly' },
  { path: '/data-deletion', priority: '0.3', changefreq: 'yearly' },
  { path: '/tamil-nadu', priority: '0.9', changefreq: 'weekly' },
  // Landing pages
  { path: '/book-reliable-cab-in-chennai', priority: '0.8', changefreq: 'weekly' },
  { path: '/reliable-cab-booking-service', priority: '0.7', changefreq: 'weekly' },
  { path: '/luxury-car-rental-chennai', priority: '0.85', changefreq: 'weekly' },
  { path: '/tempo-traveller-chennai', priority: '0.85', changefreq: 'weekly' },
  { path: '/corporate-cab-chennai', priority: '0.85', changefreq: 'weekly' },
  { path: '/night-taxi-chennai', priority: '0.85', changefreq: 'weekly' },
  { path: '/wedding-car-hire-chennai', priority: '0.85', changefreq: 'weekly' },
];

// All outstation route landing pages — each gets a /chennai-to-{slug}-taxi or -cab page
// Mirrors src/data/allRoutes.ts. Use 'taxi' suffix for all to match published patterns
// where dedicated landing pages exist; routes without a dedicated page are still
// linked from /routes (the canonical hub) so Google can discover them.
const dedicatedRoutePages = [
  { path: '/chennai-to-pondicherry-taxi', priority: '0.9' },
  { path: '/chennai-to-tirupati-cab', priority: '0.9' },
  { path: '/chennai-to-bangalore-taxi', priority: '0.9' },
];

// All other routes still get an entry under the /routes hub (canonical),
// no individual landing page yet — listed here as deep anchors so they appear in sitemap.
const routeHubAnchors = [
  'chennai-nellore', 'chennai-gummidipoondi', 'chennai-sullurupeta', 'chennai-sricity',
  'chennai-kanchipuram', 'chennai-vellore', 'chennai-mahabalipuram', 'chennai-madurai',
  'chennai-coimbatore', 'chennai-thanjavur', 'chennai-rameswaram', 'chennai-kodaikanal',
  'chennai-ooty', 'chennai-kumbakonam', 'chennai-trichy', 'chennai-mysore',
  'chennai-yelagiri', 'chennai-yercaud', 'chennai-chidambaram', 'chennai-thiruvannamalai',
  'chennai-cuddalore', 'chennai-salem', 'chennai-hosur', 'chennai-nagapattinam',
  'chennai-kanyakumari', 'chennai-hyderabad', 'chennai-vijayawada', 'chennai-auroville',
  'chennai-sriperumbudur', 'chennai-tiruttani',
];

// Chennai localities
const chennaiLocalities = [
  'adyar', 'anna-nagar', 'besant-nagar', 'chrompet', 'ecr', 'egmore',
  'guindy', 'kelambakkam', 'kodambakkam', 'kolathur', 'koyambedu',
  'madipakkam', 'medavakkam', 'mogappair', 'mylapore', 'nungambakkam',
  'omr', 'pallavaram', 'perambur', 'perungudi', 'porur', 'sholinganallur',
  't-nagar', 'tambaram', 'thiruvanmiyur', 'vadapalani', 'velachery',
  'villivakkam', 'virugambakkam', 'west-mambalam'
];

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    console.log('Generating dynamic sitemap...');

    // Fetch all active Tamil Nadu locations
    const { data: tnLocations, error } = await supabase
      .from('tn_locations')
      .select('slug, updated_at, district, taluk, content_status, content_word_count')
      .eq('is_active', true)
      .order('slug');

    if (error) {
      console.error('Error fetching TN locations:', error);
      throw error;
    }

    // Filter:
    //  1. Drop duplicate URLs where taluk equals district (e.g., kanchipuram/kanchipuram)
    //  2. Drop thin / draft pages (word_count < 400 or status != 'published') so they
    //     don't dilute crawl budget. Those pages also emit <meta robots="noindex">.
    const filteredTnLocations = (tnLocations || []).filter(loc => {
      // Quality gate
      const wc = (loc as any).content_word_count ?? 0;
      const status = (loc as any).content_status ?? 'draft';
      if (status !== 'published' || wc < 400) {
        return false;
      }
      // Duplicate gate
      if (!loc.slug.includes('/')) return true;
      const parts = loc.slug.split('/');
      if (parts.length === 2) {
        const districtSlug = loc.district?.toLowerCase().replace(/\s+/g, '-');
        const talukSlug = loc.taluk?.toLowerCase().replace(/\s+/g, '-');
        if (districtSlug === talukSlug) {
          return false;
        }
      }
      return true;
    });

    console.log(`Found ${tnLocations?.length || 0} active TN locations, ${filteredTnLocations.length} after quality+dedupe filtering`);

    const today = new Date().toISOString().split('T')[0];

    const buildUrl = (path: string, priority: string, changefreq: string, lastmod: string = today) => `
  <url>
    <loc>${HOST}${path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;

    // Static pages
    const staticUrls = staticPages.map(p => buildUrl(p.path, p.priority, p.changefreq)).join('');

    // Dedicated route landing pages
    const dedicatedRouteUrls = dedicatedRoutePages.map(r => buildUrl(r.path, r.priority, 'weekly')).join('');

    // Other route hub anchors (deep links into /routes#chennai-coimbatore)
    const routeAnchorUrls = routeHubAnchors.map(slug => buildUrl(`/routes#${slug}`, '0.6', 'weekly')).join('');

    // Chennai localities
    const chennaiUrls = chennaiLocalities.map(loc => buildUrl(`/chennai/${loc}`, '0.7', 'weekly')).join('');

    // Tamil Nadu locations (quality-filtered)
    const tnUrls = filteredTnLocations.map(loc => {
      const lastmod = loc.updated_at
        ? new Date(loc.updated_at).toISOString().split('T')[0]
        : today;
      return buildUrl(`/tamil-nadu/${loc.slug}`, '0.7', 'weekly', lastmod);
    }).join('');

    const totalUrls =
      staticPages.length +
      dedicatedRoutePages.length +
      routeHubAnchors.length +
      chennaiLocalities.length +
      filteredTnLocations.length;

    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
  <!-- Generated on ${today} -->
  <!-- Static Pages: ${staticPages.length} -->
  <!-- Dedicated Route Pages: ${dedicatedRoutePages.length} -->
  <!-- Route Hub Anchors: ${routeHubAnchors.length} -->
  <!-- Chennai Localities: ${chennaiLocalities.length} -->
  <!-- Tamil Nadu Locations (published, >=400 words): ${filteredTnLocations.length} of ${tnLocations?.length || 0} -->
  <!-- Total URLs: ${totalUrls} -->
${staticUrls}
${dedicatedRouteUrls}
${routeAnchorUrls}
${chennaiUrls}
${tnUrls}
</urlset>`;

    console.log(`Sitemap generated with ${totalUrls} URLs (filtered ${(tnLocations?.length || 0) - filteredTnLocations.length} duplicates)`);

    // Return JSON response with sitemap XML for admin UI
    return new Response(JSON.stringify({
      sitemap: sitemapXml,
      urlCount: totalUrls,
      breakdown: {
        static: staticPages.length,
        dedicatedRoutePages: dedicatedRoutePages.length,
        routeHubAnchors: routeHubAnchors.length,
        chennaiLocalities: chennaiLocalities.length,
        tnLocations: filteredTnLocations.length,
        tnLocationsExcluded: (tnLocations?.length || 0) - filteredTnLocations.length
      }
    }), {
      headers: {
        ...corsHeaders,
        'Content-Type': 'application/json',
      },
    });

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error generating sitemap:', errorMessage);
    return new Response(
      JSON.stringify({ error: errorMessage }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
