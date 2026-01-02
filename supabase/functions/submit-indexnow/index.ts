import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const INDEXNOW_KEY = "dd6a039fe78d4a1e9ac833c53719014a";
const HOST = "cabschennai.in";

// All website URLs to submit
const SITE_URLS = [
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
  // Chennai localities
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

  try {
    console.log("Starting IndexNow submission...");

    // Build full URLs
    const urlList = SITE_URLS.map((path) => `https://${HOST}${path}`);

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
