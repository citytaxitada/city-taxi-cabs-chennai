import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const INDEXNOW_KEY = "dd6a039fe78d4a1e9ac833c53719014a";
const HOST = "cabschennai.in";

// Static website URLs
const STATIC_URLS = [
  "/",
  "/services",
  "/routes",
  "/locations",
  "/contact",
  "/about",
  "/tariff",
  "/faq",
  "/blog",
  "/sri-city",
  "/hotel-comparison",
  "/travel-guide",
  "/best-practices",
  "/book-reliable-cab-in-chennai",
  "/reliable-cab-booking-service",
  "/privacy-policy",
  "/terms-conditions",
  "/refund-policy",
  "/cancellation-policy",
  "/delivery-policy",
  "/data-deletion",
  "/sitemap",
  "/airport-transfers",
  "/tamil-nadu",
];

// Chennai localities
const CHENNAI_LOCALITIES = [
  "/chennai/anna-nagar",
  "/chennai/t-nagar",
  "/chennai/adyar",
  "/chennai/velachery",
  "/chennai/omr",
  "/chennai/tambaram",
  "/chennai/porur",
  "/chennai/ecr",
  "/chennai/guindy",
  "/chennai/nungambakkam",
  "/chennai/perambur",
  "/chennai/mylapore",
  "/chennai/egmore",
  "/chennai/vadapalani",
];

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  // Require admin/manager JWT
  const authHeader = req.headers.get('Authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return new Response(JSON.stringify({ success: false, error: 'Unauthorized' }), {
      status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
  const jwt = authHeader.replace('Bearer ', '');
  const SB_URL = Deno.env.get('SUPABASE_URL')!;
  const authClient = createClient(SB_URL, Deno.env.get('SUPABASE_ANON_KEY')!);
  const { data: { user } } = await authClient.auth.getUser(jwt);
  if (!user) {
    return new Response(JSON.stringify({ success: false, error: 'Unauthorized' }), {
      status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
  const roleClient = createClient(SB_URL, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const { data: roleRow } = await roleClient.from('user_roles').select('role').eq('user_id', user.id).maybeSingle();
  if (!roleRow || !['admin','manager'].includes(roleRow.role)) {
    return new Response(JSON.stringify({ success: false, error: 'Forbidden' }), {
      status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const { urls, submitAll } = body;

    console.log("Starting IndexNow submission...", { urls, submitAll });

    let urlList: string[] = [];

    if (urls && Array.isArray(urls) && urls.length > 0) {
      // Submit specific URLs provided
      // Only this site's own pages may be submitted.
      urlList = urls
        .filter((url: unknown): url is string => typeof url === 'string' && url.length <= 2048)
        .map((url: string) => (url.startsWith('/') ? `https://${HOST}${url}` : url))
        .filter((url: string) => {
          try { const u = new URL(url); return u.protocol === 'https:' && u.hostname === HOST; } catch { return false; }
        })
        .slice(0, 10000);
      if (urlList.length === 0) {
        return new Response(JSON.stringify({ success: false, error: 'No valid site URLs' }), {
          status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
    } else if (submitAll) {
      // Fetch all TN locations from database and combine with static URLs
      const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
      const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
      const supabase = createClient(supabaseUrl, supabaseKey);

      const { data: tnLocations, error } = await supabase
        .from("tn_locations")
        .select("slug, district, taluk")
        .eq("is_active", true);

      if (error) {
        console.error("Error fetching TN locations:", error);
        throw error;
      }

      // Filter out duplicate URLs where taluk equals district
      const filteredTnLocations = (tnLocations || []).filter(
        (loc: { slug: string; district: string; taluk: string | null }) => {
          if (!loc.slug.includes('/')) return true;
          const parts = loc.slug.split('/');
          if (parts.length === 2 && loc.district && loc.taluk) {
            const districtSlug = loc.district.toLowerCase().replace(/\s+/g, '-');
            const talukSlug = loc.taluk.toLowerCase().replace(/\s+/g, '-');
            if (districtSlug === talukSlug) return false;
          }
          return true;
        }
      );

      const tnUrls = filteredTnLocations.map(
        (loc: { slug: string }) => `https://${HOST}/tamil-nadu/${loc.slug}`
      );

      urlList = [
        ...STATIC_URLS.map((path) => `https://${HOST}${path}`),
        ...CHENNAI_LOCALITIES.map((path) => `https://${HOST}${path}`),
        ...tnUrls,
      ];
    } else {
      // Default to static URLs only
      urlList = [
        ...STATIC_URLS.map((path) => `https://${HOST}${path}`),
        ...CHENNAI_LOCALITIES.map((path) => `https://${HOST}${path}`),
      ];
    }

    // IndexNow API payload
    const payload = {
      host: HOST,
      key: INDEXNOW_KEY,
      keyLocation: `https://${HOST}/${INDEXNOW_KEY}.txt`,
      urlList: urlList,
    };

    console.log(`Submitting ${urlList.length} URLs to IndexNow...`);

    // Submit to IndexNow API
    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const status = response.status;
    let message = "";

    switch (status) {
      case 200:
        message = "URLs submitted and indexed successfully";
        break;
      case 202:
        message = "URLs accepted for processing";
        break;
      case 400:
        message = "Bad request - invalid format";
        break;
      case 403:
        message = "Key not valid or not matching";
        break;
      case 422:
        message = "URLs don't belong to the host";
        break;
      case 429:
        message = "Too many requests - rate limited";
        break;
      default:
        message = `Unexpected response: ${status}`;
    }

    console.log(`IndexNow response: ${status} - ${message}`);

    return new Response(
      JSON.stringify({
        success: status === 200 || status === 202,
        status,
        message,
        urlsSubmitted: urlList.length,
        urls: urlList,
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      }
    );
  } catch (error) {
    console.error("Error submitting to IndexNow:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return new Response(
      JSON.stringify({
        success: false,
        error: errorMessage,
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
});
