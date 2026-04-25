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
      .select('slug, updated_at, district, taluk')
      .eq('is_active', true)
      .order('slug');

    if (error) {
      console.error('Error fetching TN locations:', error);
      throw error;
    }

    // Filter out duplicate URLs where taluk equals district (e.g., kanchipuram/kanchipuram)
    const filteredTnLocations = (tnLocations || []).filter(loc => {
      if (!loc.slug.includes('/')) return true; // Single-level slugs are fine
      const parts = loc.slug.split('/');
      if (parts.length === 2) {
        // Check if district/taluk pattern where both are same
        const districtSlug = loc.district?.toLowerCase().replace(/\s+/g, '-');
        const talukSlug = loc.taluk?.toLowerCase().replace(/\s+/g, '-');
        if (districtSlug === talukSlug) {
          console.log(`Filtering duplicate URL: /tamil-nadu/${loc.slug}`);
          return false;
        }
      }
      return true;
    });

    console.log(`Found ${tnLocations?.length || 0} active TN locations, ${filteredTnLocations.length} after filtering duplicates`);

    const today = new Date().toISOString().split('T')[0];

    // Generate URL entries for static pages
    const staticUrls = staticPages.map(page => `
  <url>
    <loc>${HOST}${page.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('');

    // Generate URL entries for Chennai localities
    const chennaiUrls = chennaiLocalities.map(locality => `
  <url>
    <loc>${HOST}/chennai/${locality}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`).join('');

    // Generate URL entries for Tamil Nadu locations (using filtered list)
    const tnUrls = filteredTnLocations.map(loc => {
      const lastmod = loc.updated_at 
        ? new Date(loc.updated_at).toISOString().split('T')[0]
        : today;
      return `
  <url>
    <loc>${HOST}/tamil-nadu/${loc.slug}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`;
    }).join('');

    const totalUrls = staticPages.length + chennaiLocalities.length + filteredTnLocations.length;

    // Combine all URLs into sitemap XML
    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
  <!-- Generated on ${today} -->
  <!-- Static Pages: ${staticPages.length} -->
  <!-- Chennai Localities: ${chennaiLocalities.length} -->
  <!-- Tamil Nadu Locations: ${filteredTnLocations.length} (filtered from ${tnLocations?.length || 0}) -->
  <!-- Total URLs: ${totalUrls} -->
${staticUrls}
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
        chennaiLocalities: chennaiLocalities.length,
        tnLocations: filteredTnLocations.length,
        duplicatesFiltered: (tnLocations?.length || 0) - filteredTnLocations.length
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
