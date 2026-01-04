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
  // Route Pages
  { path: '/chennai-to-pondicherry-taxi', priority: '0.9', changefreq: 'weekly' },
  { path: '/chennai-to-tirupati-cab', priority: '0.9', changefreq: 'weekly' },
  { path: '/chennai-to-bangalore-taxi', priority: '0.9', changefreq: 'weekly' },
  // Service Landing Pages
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
  { path: '/tamil-nadu', priority: '0.8', changefreq: 'weekly' },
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
      .select('slug, updated_at')
      .eq('is_active', true)
      .order('slug');

    if (error) {
      console.error('Error fetching TN locations:', error);
      throw error;
    }

    console.log(`Found ${tnLocations?.length || 0} active TN locations`);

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

    // Generate URL entries for Tamil Nadu locations
    const tnUrls = (tnLocations || []).map(loc => {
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

    // Combine all URLs into sitemap XML
    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
  <!-- Generated on ${today} -->
  <!-- Static Pages: ${staticPages.length} -->
  <!-- Chennai Localities: ${chennaiLocalities.length} -->
  <!-- Tamil Nadu Locations: ${tnLocations?.length || 0} -->
  <!-- Total URLs: ${staticPages.length + chennaiLocalities.length + (tnLocations?.length || 0)} -->
${staticUrls}
${chennaiUrls}
${tnUrls}
</urlset>`;

    console.log(`Sitemap generated with ${staticPages.length + chennaiLocalities.length + (tnLocations?.length || 0)} URLs`);

    // Return the sitemap XML
    return new Response(sitemapXml, {
      headers: {
        ...corsHeaders,
        'Content-Type': 'application/xml',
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
