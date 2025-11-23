import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.81.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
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
      // Increment visitor count
      const { data, error } = await supabase.rpc("increment_visitor_count");
      
      if (error) {
        console.error("Error incrementing visitor count:", error);
        throw error;
      }

      console.log("Visitor count incremented:", data);

      return new Response(
        JSON.stringify({ count: data }),
        {
          status: 200,
          headers: {
            "Content-Type": "application/json",
            ...corsHeaders,
          },
        }
      );
    } else {
      // Get current visitor count
      const { data, error } = await supabase.rpc("get_visitor_count");
      
      if (error) {
        console.error("Error getting visitor count:", error);
        throw error;
      }

      console.log("Current visitor count:", data);

      return new Response(
        JSON.stringify({ count: data }),
        {
          status: 200,
          headers: {
            "Content-Type": "application/json",
            ...corsHeaders,
          },
        }
      );
    }
  } catch (error: any) {
    console.error("Error in track-visitor function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
