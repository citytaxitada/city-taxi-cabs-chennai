import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.81.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const { action } = await req.json();

    if (action === "increment") {
      // Increment both total and daily counts
      const [totalResult, dailyResult] = await Promise.all([
        supabase.rpc("increment_visitor_count"),
        supabase.rpc("increment_daily_visitor_count"),
      ]);

      if (totalResult.error) throw totalResult.error;
      if (dailyResult.error) throw dailyResult.error;

      return new Response(
        JSON.stringify({ count: totalResult.data, todayCount: dailyResult.data }),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    } else {
      // Get both counts
      const [totalResult, dailyResult] = await Promise.all([
        supabase.rpc("get_visitor_count"),
        supabase.rpc("get_daily_visitor_count"),
      ]);

      if (totalResult.error) throw totalResult.error;
      if (dailyResult.error) throw dailyResult.error;

      return new Response(
        JSON.stringify({ count: totalResult.data, todayCount: dailyResult.data }),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }
  } catch (error: any) {
    // The visitor counter is non-critical: if the counter functions are
    // unavailable, degrade gracefully instead of failing the page with a 500.
    console.warn("track-visitor unavailable:", error?.message ?? error);
    return new Response(
      JSON.stringify({ count: null, todayCount: null, unavailable: true }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
};

serve(handler);
