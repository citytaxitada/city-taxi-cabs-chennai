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
  { path: '/airport-transfers', priority: '0.8', changefreq: 'weekly' },
  { path: '/sitemap', priority: '0.5', changefreq: 'monthly' },
  { path: '/privacy-policy', priority: '0.3', changefreq: 'yearly' },
  { path: '/terms-conditions', priority: '0.3', changefreq: 'yearly' },
  { path: '/cancellation-policy', priority: '0.3', changefreq: 'yearly' },
  { path: '/refund-policy', priority: '0.3', changefreq: 'yearly' },
  { path: '/delivery-policy', priority: '0.3', changefreq: 'yearly' },
  { path: '/best-practices', priority: '0.3', changefreq: 'yearly' },
  { path: '/data-deletion', priority: '0.3', changefreq: 'yearly' },
  { path: '/tamil-nadu', priority: '0.8', changefreq: 'weekly' },
];

// Route pages (outstation destinations)
const routePages = [
  { path: '/chennai-to-pondicherry-taxi', priority: '0.9', changefreq: 'weekly' },
  { path: '/chennai-to-tirupati-cab', priority: '0.9', changefreq: 'weekly' },
  { path: '/chennai-to-bangalore-taxi', priority: '0.9', changefreq: 'weekly' },
  { path: '/outstation-taxi-chennai', priority: '0.9', changefreq: 'weekly' },
  { path: '/one-way-cab-chennai', priority: '0.9', changefreq: 'weekly' },
  { path: '/round-trip-taxi-chennai', priority: '0.9', changefreq: 'weekly' },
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

// Generate a single sitemap XML for a category
const generateSitemapXml = (urls: Array<{ loc: string; lastmod: string; changefreq: string; priority: string }>) => {
  const urlEntries = urls.map(url => `
  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${urlEntries}
</urlset>`;
};

// Generate sitemap index XML
const generateSitemapIndexXml = (sitemaps: Array<{ loc: string; lastmod: string }>) => {
  const sitemapEntries = sitemaps.map(sm => `
  <sitemap>
    <loc>${sm.loc}</loc>
    <lastmod>${sm.lastmod}</lastmod>
  </sitemap>`).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries}
</sitemapindex>`;
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const category = url.searchParams.get('category');
    
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Documented content revision date, not the request date.
    const today = '2026-12-07';

    // If requesting a specific category sitemap
    if (category) {
      let urls: Array<{ loc: string; lastmod: string; changefreq: string; priority: string }> = [];

      switch (category) {
        case 'static':
          urls = staticPages.map(page => ({
            loc: `${HOST}${page.path}`,
            lastmod: today,
            changefreq: page.changefreq,
            priority: page.priority
          }));
          break;

        case 'routes':
          urls = routePages.map(page => ({
            loc: `${HOST}${page.path}`,
            lastmod: today,
            changefreq: page.changefreq,
            priority: page.priority
          }));
          break;

        case 'chennai':
          urls = chennaiLocalities.map(locality => ({
            loc: `${HOST}/chennai/${locality}`,
            lastmod: today,
            changefreq: 'weekly',
            priority: '0.7'
          }));
          break;

        case 'tn':
          // Fetch Tamil Nadu locations from database
          const { data: tnLocations, error } = await supabase
            .from('tn_locations')
            .select('slug, updated_at, district, taluk')
            .eq('is_active', true)
            .order('slug');

          if (error) throw error;

          // Filter out duplicate URLs where taluk equals district
          const filteredTnLocations = (tnLocations || []).filter(loc => {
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

          urls = filteredTnLocations.map(loc => ({
            loc: `${HOST}/tamil-nadu/${loc.slug}`,
            lastmod: loc.updated_at ? new Date(loc.updated_at).toISOString().split('T')[0] : today,
            changefreq: 'weekly',
            priority: '0.7'
          }));
          break;

        default:
          return new Response(JSON.stringify({ error: 'Invalid category' }), {
            status: 400,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
          });
      }

      const sitemapXml = generateSitemapXml(urls);
      
      return new Response(JSON.stringify({
        category,
        urlCount: urls.length,
        sitemap: sitemapXml
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    // Generate sitemap index with all category sitemaps
    // First, get counts for each category
    const { data: tnLocations, error: tnError } = await supabase
      .from('tn_locations')
      .select('slug, district, taluk')
      .eq('is_active', true);

    if (tnError) throw tnError;

    // Filter TN locations
    const filteredTnCount = (tnLocations || []).filter(loc => {
      if (!loc.slug.includes('/')) return true;
      const parts = loc.slug.split('/');
      if (parts.length === 2) {
        const districtSlug = loc.district?.toLowerCase().replace(/\s+/g, '-');
        const talukSlug = loc.taluk?.toLowerCase().replace(/\s+/g, '-');
        if (districtSlug === talukSlug) return false;
      }
      return true;
    }).length;

    const sitemaps = [
      { loc: `${HOST}/sitemap-static.xml`, lastmod: today },
      { loc: `${HOST}/sitemap-routes.xml`, lastmod: today },
      { loc: `${HOST}/sitemap-chennai.xml`, lastmod: today },
      { loc: `${HOST}/sitemap-tn.xml`, lastmod: today },
    ];

    const sitemapIndexXml = generateSitemapIndexXml(sitemaps);

    const totalUrls = staticPages.length + routePages.length + chennaiLocalities.length + filteredTnCount;

    return new Response(JSON.stringify({
      sitemapIndex: sitemapIndexXml,
      sitemaps: [
        { name: 'sitemap-static.xml', urls: staticPages.length },
        { name: 'sitemap-routes.xml', urls: routePages.length },
        { name: 'sitemap-chennai.xml', urls: chennaiLocalities.length },
        { name: 'sitemap-tn.xml', urls: filteredTnCount },
      ],
      totalUrls
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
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
