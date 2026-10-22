import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const HOST = "cabschennai.in";
const GOOGLE_INDEXING_API = "https://indexing.googleapis.com/v3/urlNotifications:publish";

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
  "/sitemap",
  "/airport-transfers",
  "/tamil-nadu",
  "/chennai-to-pondicherry-taxi",
  "/chennai-to-tirupati-cab",
  "/chennai-to-bangalore-taxi",
  "/outstation-taxi-chennai",
  "/one-way-cab-chennai",
  "/round-trip-taxi-chennai",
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

interface ServiceAccountKey {
  type: string;
  project_id: string;
  private_key_id: string;
  private_key: string;
  client_email: string;
  client_id: string;
  auth_uri: string;
  token_uri: string;
  auth_provider_x509_cert_url: string;
  client_x509_cert_url: string;
}

// Create JWT for Google API authentication
async function createJWT(serviceAccount: ServiceAccountKey): Promise<string> {
  const header = {
    alg: "RS256",
    typ: "JWT",
  };

  const now = Math.floor(Date.now() / 1000);
  const payload = {
    iss: serviceAccount.client_email,
    scope: "https://www.googleapis.com/auth/indexing",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  };

  const encoder = new TextEncoder();
  const headerB64 = btoa(JSON.stringify(header)).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
  const payloadB64 = btoa(JSON.stringify(payload)).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
  
  const signInput = `${headerB64}.${payloadB64}`;
  
  // Import the private key
  const privateKeyPem = serviceAccount.private_key;
  const pemContents = privateKeyPem
    .replace("-----BEGIN PRIVATE KEY-----", "")
    .replace("-----END PRIVATE KEY-----", "")
    .replace(/\s/g, "");
  
  const binaryKey = Uint8Array.from(atob(pemContents), c => c.charCodeAt(0));
  
  const cryptoKey = await crypto.subtle.importKey(
    "pkcs8",
    binaryKey,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );
  
  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    cryptoKey,
    encoder.encode(signInput)
  );
  
  const signatureB64 = btoa(String.fromCharCode(...new Uint8Array(signature)))
    .replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
  
  return `${signInput}.${signatureB64}`;
}

// Get access token from Google
async function getAccessToken(serviceAccount: ServiceAccountKey): Promise<string> {
  const jwt = await createJWT(serviceAccount);
  
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });
  
  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to get access token: ${error}`);
  }
  
  const data = await response.json();
  return data.access_token;
}

// Submit URL to Google Indexing API
async function submitUrl(url: string, accessToken: string, type: "URL_UPDATED" | "URL_DELETED" = "URL_UPDATED"): Promise<{ url: string; success: boolean; error?: string }> {
  try {
    const response = await fetch(GOOGLE_INDEXING_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        url: url,
        type: type,
      }),
    });
    
    if (!response.ok) {
      const error = await response.text();
      return { url, success: false, error };
    }
    
    return { url, success: true };
  } catch (error) {
    return { url, success: false, error: error instanceof Error ? error.message : "Unknown error" };
  }
}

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
  const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
  const authClient = createClient(SUPABASE_URL, Deno.env.get('SUPABASE_ANON_KEY')!);
  const { data: { user } } = await authClient.auth.getUser(jwt);
  if (!user) {
    return new Response(JSON.stringify({ success: false, error: 'Unauthorized' }), {
      status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
  const roleClient = createClient(SUPABASE_URL, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const { data: roleRow } = await roleClient.from('user_roles').select('role').eq('user_id', user.id).maybeSingle();
  if (!roleRow || !['admin','manager'].includes(roleRow.role)) {
    return new Response(JSON.stringify({ success: false, error: 'Forbidden' }), {
      status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  try {
    // Check for Google service account credentials
    const serviceAccountJson = Deno.env.get("GOOGLE_SERVICE_ACCOUNT_JSON");
    
    if (!serviceAccountJson) {
      return new Response(
        JSON.stringify({
          success: false,
          error: "GOOGLE_SERVICE_ACCOUNT_JSON secret not configured",
          message: "Please add your Google Cloud service account JSON key as a secret",
        }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 400,
        }
      );
    }

    let serviceAccount: ServiceAccountKey;
    try {
      serviceAccount = JSON.parse(serviceAccountJson);
    } catch {
      return new Response(
        JSON.stringify({
          success: false,
          error: "Invalid GOOGLE_SERVICE_ACCOUNT_JSON format",
          message: "The service account JSON is not valid JSON",
        }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 400,
        }
      );
    }

    const body = await req.json().catch(() => ({}));
    const { urls, submitAll } = body;
    const type = body?.type === "URL_DELETED" ? "URL_DELETED" : "URL_UPDATED";

    console.log("Starting Google Indexing API submission...", { urls, submitAll, type });

    // Get access token
    const accessToken = await getAccessToken(serviceAccount);
    console.log("Successfully obtained access token");

    let urlList: string[] = [];

    if (urls && Array.isArray(urls) && urls.length > 0) {
      // Only this site's own pages may be submitted with our Google credentials.
      urlList = urls
        .filter((url: unknown): url is string => typeof url === 'string' && url.length > 0 && url.length < 2048)
        .map((url: string) => (url.startsWith('/') ? `https://${HOST}${url}` : url))
        .filter((url: string) => {
          try {
            const u = new URL(url);
            return u.protocol === 'https:' && u.hostname === HOST;
          } catch {
            return false;
          }
        });
      if (urlList.length === 0) {
        return new Response(JSON.stringify({ error: `Only https://${HOST} URLs can be submitted` }), {
          status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
    } else if (submitAll) {
      // Fetch all TN locations from database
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

      // Filter out duplicate URLs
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

    console.log(`Submitting ${urlList.length} URLs to Google Indexing API...`);

    // Google Indexing API has rate limits - submit in batches with delay
    const batchSize = 100; // Google allows 200 requests per day for new sites
    const results: { url: string; success: boolean; error?: string }[] = [];
    
    for (let i = 0; i < Math.min(urlList.length, batchSize); i++) {
      const result = await submitUrl(urlList[i], accessToken, type);
      results.push(result);
      
      // Small delay to avoid rate limiting
      if (i < urlList.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }
    }

    const successCount = results.filter(r => r.success).length;
    const failureCount = results.filter(r => !r.success).length;

    console.log(`Google Indexing API submission complete: ${successCount} success, ${failureCount} failed`);

    return new Response(
      JSON.stringify({
        success: failureCount === 0,
        urlsSubmitted: results.length,
        successCount,
        failureCount,
        totalUrls: urlList.length,
        message: urlList.length > batchSize 
          ? `Submitted ${results.length} of ${urlList.length} URLs (batch limit). Run again for remaining URLs.`
          : `Submitted ${results.length} URLs to Google`,
        results: results.slice(0, 10), // Only return first 10 results for brevity
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      }
    );
  } catch (error) {
    console.error("Error submitting to Google Indexing API:", error);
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
