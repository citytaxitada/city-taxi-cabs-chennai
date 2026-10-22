import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};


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

    // Templates only: callers pick a booking and a fixed message type. The
    // recipient and every word of the message are built server-side from the
    // booking record; no free text or arbitrary phone numbers are accepted.
    const body = await req.json().catch(() => ({}));
    const bookingId = typeof body?.bookingId === "string" ? body.bookingId : "";
    const type = typeof body?.type === "string" ? body.type : "";
    const TYPES = ["booking_confirmed", "booking_updated", "driver_assigned", "booking_cancelled"];
    if (!/^[0-9a-f-]{36}$/i.test(bookingId) || !TYPES.includes(type)) {
      return new Response(JSON.stringify({ error: "Invalid request" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const accessToken = Deno.env.get("WHATSAPP_ACCESS_TOKEN");
    const phoneNumberId = Deno.env.get("WHATSAPP_PHONE_NUMBER_ID");

    if (!accessToken || !phoneNumberId) {
      throw new Error("WhatsApp credentials not configured");
    }

    const { data: bk } = await supabase
      .from("bookings")
      .select("booking_reference, customer_name, customer_phone, pickup_date, pickup_time, driver_name, driver_phone, driver_vehicle_number")
      .eq("id", bookingId)
      .maybeSingle();
    if (!bk?.customer_phone) {
      return new Response(JSON.stringify({ error: "Booking not found" }), {
        status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    let cleanPhone = String(bk.customer_phone).replace(/\D/g, "");
    if (cleanPhone.startsWith("0")) cleanPhone = "91" + cleanPhone.substring(1);
    else if (!cleanPhone.startsWith("91") && cleanPhone.length === 10) cleanPhone = "91" + cleanPhone;
    if (cleanPhone.slice(-10).length !== 10) {
      return new Response(JSON.stringify({ error: "Invalid recipient" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const clip = (v: unknown, n = 80) => String(v ?? "").replace(/[\r\n]+/g, " ").slice(0, n);
    const ref = clip(bk.booking_reference, 20);
    const when = `${clip(bk.pickup_date, 10)} ${clip(bk.pickup_time, 5)}`.trim();
    const hi = `Hello ${clip(bk.customer_name, 60)},`;
    const footer = "\n\nCity Cabs Chennai · +91 8428297982";
    const message = ({
      booking_confirmed: `${hi}\nYour booking ${ref} for ${when} is confirmed.`,
      booking_updated: `${hi}\nYour booking ${ref} for ${when} has been updated. Reply here if anything looks wrong.`,
      driver_assigned: `${hi}\nDriver for booking ${ref}: ${clip(bk.driver_name, 60)} (${clip(bk.driver_phone, 20)}), vehicle ${clip(bk.driver_vehicle_number, 20)}.`,
      booking_cancelled: `${hi}\nYour booking ${ref} has been cancelled.`,
    } as Record<string, string>)[type] + footer;
    const templateName: string | undefined = undefined;
    const templateParams: string[] | undefined = undefined;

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
          preview_url: false,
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

    console.log("WhatsApp message sent:", result.messages?.[0]?.id);

    return new Response(
      JSON.stringify({ 
        success: true, 
        messageId: result.messages?.[0]?.id 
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
