import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface SendMessageRequest {
  to: string;
  message: string;
  templateName?: string;
  templateParams?: string[];
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Verify JWT and check user role
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: "Missing authorization header" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Get user from JWT
    const token = authHeader.replace("Bearer ", "");
    const { data: { user }, error: userError } = await supabase.auth.getUser(token);

    if (userError || !user) {
      return new Response(
        JSON.stringify({ error: "Invalid or expired token" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Check if user has admin or manager role
    const { data: roleData, error: roleError } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id)
      .in("role", ["admin", "manager"])
      .maybeSingle();

    if (roleError || !roleData) {
      console.log("User role check failed:", user.id);
      return new Response(
        JSON.stringify({ error: "Unauthorized: Admin or manager role required" }),
        { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    console.log("Authorized user:", user.id, "role:", roleData.role);

    const { to, message, templateName, templateParams }: SendMessageRequest = await req.json();

    const accessToken = Deno.env.get("WHATSAPP_ACCESS_TOKEN");
    const phoneNumberId = Deno.env.get("WHATSAPP_PHONE_NUMBER_ID");

    if (!accessToken || !phoneNumberId) {
      throw new Error("WhatsApp credentials not configured");
    }

    // Clean phone number (remove non-digits, ensure country code)
    let cleanPhone = String(to ?? "").replace(/\D/g, "");
    if (cleanPhone.startsWith("0")) {
      cleanPhone = "91" + cleanPhone.substring(1);
    } else if (!cleanPhone.startsWith("91") && cleanPhone.length === 10) {
      cleanPhone = "91" + cleanPhone;
    }

    // Recipients are limited to people on a booking (customer or assigned driver) or an enquiry.
    const last10 = cleanPhone.slice(-10);
    if (last10.length !== 10) {
      return new Response(JSON.stringify({ error: "Invalid recipient" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const like = `%${last10}`;
    const [bk, dr, ld] = await Promise.all([
      supabase.from("bookings").select("id").like("customer_phone", like).limit(1),
      supabase.from("bookings").select("id").like("driver_phone", like).limit(1),
      supabase.from("leads").select("id").like("phone", like).limit(1),
    ]);
    const known = (bk.data?.length || 0) + (dr.data?.length || 0) + (ld.data?.length || 0) > 0;
    if (!known) {
      return new Response(JSON.stringify({ error: "Recipient must be a customer on a booking or enquiry" }), {
        status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (!templateName && (typeof message !== "string" || message.length === 0 || message.length > 4096)) {
      return new Response(JSON.stringify({ error: "Invalid message" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    console.log("Sending WhatsApp message to: ***" + cleanPhone.slice(-4));

    let requestBody: any;

    if (templateName) {
      // Send template message
      requestBody = {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: cleanPhone,
        type: "template",
        template: {
          name: templateName,
          language: { code: "en" },
          components: templateParams ? [{
            type: "body",
            parameters: templateParams.map(param => ({ type: "text", text: param }))
          }] : []
        }
      };
    } else {
      // Send text message
      requestBody = {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: cleanPhone,
        type: "text",
        text: { 
          preview_url: true,
          body: message 
        }
      };
    }

    const response = await fetch(
      `https://graph.facebook.com/v18.0/${phoneNumberId}/messages`,
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      console.error("WhatsApp API error:", result);
      throw new Error(result.error?.message || "Failed to send WhatsApp message");
    }

    console.log("WhatsApp message sent successfully:", result);

    return new Response(
      JSON.stringify({ 
        success: true, 
        messageId: result.messages?.[0]?.id,
        to: cleanPhone 
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error: any) {
    console.error("Send WhatsApp error:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
