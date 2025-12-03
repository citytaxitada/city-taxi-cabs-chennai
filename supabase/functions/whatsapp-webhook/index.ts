import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const url = new URL(req.url);

  // Webhook Verification (GET request from Meta)
  if (req.method === "GET") {
    const mode = url.searchParams.get("hub.mode");
    const token = url.searchParams.get("hub.verify_token");
    const challenge = url.searchParams.get("hub.challenge");

    const verifyToken = Deno.env.get("WHATSAPP_VERIFY_TOKEN");

    console.log("Webhook verification request:", { mode, token: token?.substring(0, 10) + "..." });

    if (mode === "subscribe" && token === verifyToken) {
      console.log("Webhook verified successfully");
      return new Response(challenge, {
        status: 200,
        headers: { "Content-Type": "text/plain" },
      });
    } else {
      console.error("Webhook verification failed");
      return new Response("Forbidden", { status: 403 });
    }
  }

  // Handle incoming messages (POST request from Meta)
  if (req.method === "POST") {
    try {
      const body = await req.json();
      console.log("Incoming webhook:", JSON.stringify(body, null, 2));

      // Extract message data
      const entry = body.entry?.[0];
      const changes = entry?.changes?.[0];
      const value = changes?.value;

      // Handle message status updates
      if (value?.statuses) {
        const status = value.statuses[0];
        console.log("Message status update:", {
          id: status.id,
          status: status.status,
          timestamp: status.timestamp,
          recipient: status.recipient_id,
        });

        // Could update database with delivery status here
        return new Response(JSON.stringify({ success: true }), {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      // Handle incoming messages
      if (value?.messages) {
        const message = value.messages[0];
        const contact = value.contacts?.[0];
        const phoneNumberId = value.metadata?.phone_number_id;

        console.log("Incoming message:", {
          from: message.from,
          type: message.type,
          text: message.text?.body,
          name: contact?.profile?.name,
        });

        // Get WhatsApp credentials
        const accessToken = Deno.env.get("WHATSAPP_ACCESS_TOKEN");
        const myPhoneNumberId = Deno.env.get("WHATSAPP_PHONE_NUMBER_ID");

        // Auto-reply to customer
        const replyText = getAutoReply(message.text?.body || "");

        // Send reply using WhatsApp Cloud API
        const sendResponse = await fetch(
          `https://graph.facebook.com/v18.0/${myPhoneNumberId}/messages`,
          {
            method: "POST",
            headers: {
              "Authorization": `Bearer ${accessToken}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              messaging_product: "whatsapp",
              recipient_type: "individual",
              to: message.from,
              type: "text",
              text: { body: replyText },
            }),
          }
        );

        const sendResult = await sendResponse.json();
        console.log("Auto-reply sent:", sendResult);

        return new Response(JSON.stringify({ success: true }), {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      return new Response(JSON.stringify({ success: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    } catch (error: any) {
      console.error("Webhook error:", error);
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
  }

  return new Response("Method not allowed", { status: 405 });
});

// Auto-reply based on message content
function getAutoReply(message: string): string {
  const lowerMessage = message.toLowerCase();

  if (lowerMessage.includes("book") || lowerMessage.includes("cab") || lowerMessage.includes("taxi")) {
    return `🚖 *Welcome to City Cabs Chennai!*

To book a cab, please visit:
🌐 https://cabschennai.in

Or call us directly:
📞 +91 8428297982

*Our Services:*
• Airport Transfers
• Outstation One-Way
• Full Day Rental
• Half Day Rental

We offer Sedan, SUV & Maxi Cab options.

Reply with your pickup location and destination for a quick quote!`;
  }

  if (lowerMessage.includes("price") || lowerMessage.includes("rate") || lowerMessage.includes("fare") || lowerMessage.includes("quote")) {
    return `💰 *City Cabs Chennai - Fare Rates*

*Per KM Rates:*
🚗 Sedan: ₹12/km
🚙 SUV: ₹15/km
🚐 Maxi Cab: ₹22/km

*Additional Charges:*
• Driver Bata: ₹400/day
• Night Surcharge (10PM-6AM): 10%

For exact quote, please share:
📍 Pickup location
📍 Drop location
📅 Date & Time

Visit: https://cabschennai.in`;
  }

  if (lowerMessage.includes("airport")) {
    return `✈️ *Airport Transfer Service*

We provide 24/7 airport pickup & drop service at Chennai International Airport (MAA).

*Features:*
• Flight tracking
• Meet & Greet
• Free waiting time
• Clean, AC vehicles

📍 Terminal 1 & Terminal 4 coverage
🕐 24/7 availability

Book now: https://cabschennai.in
📞 +91 8428297982`;
  }

  if (lowerMessage.includes("cancel") || lowerMessage.includes("refund")) {
    return `📋 *Cancellation & Refund Policy*

• Free cancellation up to 6 hours before pickup
• 10% charge for cancellations within 6 hours
• 25% charge for no-shows

For cancellation requests, please share your booking reference number.

Full policy: https://cabschennai.in/cancellation-policy

Need help? Call: +91 8428297982`;
  }

  if (lowerMessage.includes("hello") || lowerMessage.includes("hi") || lowerMessage.includes("hey")) {
    return `👋 *Hello! Welcome to City Cabs Chennai*

How can I help you today?

1️⃣ Book a Cab
2️⃣ Check Fare Rates
3️⃣ Airport Transfer Info
4️⃣ Track My Booking
5️⃣ Speak to Support

Reply with a number or type your query!

🌐 https://cabschennai.in
📞 +91 8428297982`;
  }

  // Default response
  return `🚖 *City Cabs Chennai*

Thank you for your message! Our team will respond shortly.

*Quick Links:*
🌐 Book Online: https://cabschennai.in
📞 Call: +91 8428297982
📧 Email: booking@cabschennai.in

*Business Hours:*
Reservations: 24/7
Office: 9 AM - 9 PM

We typically respond within 30 minutes during business hours.`;
}
