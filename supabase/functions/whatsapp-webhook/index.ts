import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-hub-signature-256",
};

// Convert hex string to Uint8Array for crypto operations
function hexToBytes(hex: string): Uint8Array {
  const clean = hex.replace(/^0x/, "");
  const bytes = new Uint8Array(clean.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(clean.substr(i * 2, 2), 16);
  }
  return bytes;
}

function bytesToHex(bytes: ArrayBuffer): string {
  return Array.from(new Uint8Array(bytes))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// Constant-time comparison of two byte arrays
function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

async function verifyMetaSignature(rawBody: string, headerSig: string | null, secret: string): Promise<boolean> {
  if (!headerSig || !headerSig.startsWith("sha256=")) return false;
  const provided = headerSig.slice("sha256=".length).trim();
  if (!/^[0-9a-f]+$/i.test(provided)) return false;

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sigBuf = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(rawBody));
  const expected = bytesToHex(sigBuf);

  try {
    return timingSafeEqual(hexToBytes(provided), hexToBytes(expected));
  } catch {
    return false;
  }
}

serve(async (req) => {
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

    if (mode === "subscribe" && token === verifyToken) {
      return new Response(challenge, {
        status: 200,
        headers: { "Content-Type": "text/plain" },
      });
    }
    console.error("Webhook verification failed");
    return new Response("Forbidden", { status: 403 });
  }

  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  try {
    // SECURITY: Verify Meta's X-Hub-Signature-256 against raw body before doing anything else.
    const appSecret = Deno.env.get("WHATSAPP_APP_SECRET");
    if (!appSecret) {
      console.error("WHATSAPP_APP_SECRET is not configured; rejecting webhook delivery");
      return new Response("Forbidden", { status: 403 });
    }

    const rawBody = await req.text();
    const headerSig = req.headers.get("x-hub-signature-256");
    const ok = await verifyMetaSignature(rawBody, headerSig, appSecret);
    if (!ok) {
      console.error("WhatsApp webhook signature verification failed");
      return new Response("Forbidden", { status: 403 });
    }

    const body = JSON.parse(rawBody);

    const entry = body.entry?.[0];
    const changes = entry?.changes?.[0];
    const value = changes?.value;

    if (value?.statuses) {
      return new Response(JSON.stringify({ success: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (value?.messages) {
      const message = value.messages[0];
      const accessToken = Deno.env.get("WHATSAPP_ACCESS_TOKEN");
      const myPhoneNumberId = Deno.env.get("WHATSAPP_PHONE_NUMBER_ID");
      const replyText = getAutoReply(message.text?.body || "");

      await fetch(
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
        },
      );

      return new Response(JSON.stringify({ success: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("Webhook error:", error?.message ?? error);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});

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
