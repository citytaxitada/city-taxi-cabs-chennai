import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@4.0.0";
import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";
import { getFrom, getBusinessInbox, readSendResult } from "../_shared/email-sender.ts";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));


const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

// Server-side input validation schema
const contactEmailSchema = z.object({
  name: z.string()
    .trim()
    .min(1, "Name is required")
    .max(100, "Name must be less than 100 characters")
    .regex(/^[a-zA-Z\s\-'.]+$/, "Name contains invalid characters"),
  email: z.string()
    .trim()
    .email("Invalid email address")
    .max(255, "Email must be less than 255 characters"),
  phone: z.string()
    .trim()
    .min(10, "Phone must be at least 10 digits")
    .max(15, "Phone must be less than 15 digits")
    .regex(/^\+?[\d\s\-]+$/, "Phone contains invalid characters"),
  message: z.string()
    .trim()
    .min(1, "Message is required")
    .max(2000, "Message must be less than 2000 characters"),
});

type ContactEmailRequest = z.infer<typeof contactEmailSchema>;

const escapeHtml = (text: string): string => {
  const map: { [key: string]: string } = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
};

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const rawBody = await req.json();
    
    // Validate input using Zod schema
    const validationResult = contactEmailSchema.safeParse(rawBody);
    
    if (!validationResult.success) {
      const errorMessages = validationResult.error.errors
        .map(err => `${err.path.join('.')}: ${err.message}`)
        .join(', ');
      console.error("Validation failed:", errorMessages);
      return new Response(
        JSON.stringify({ error: `Validation failed: ${errorMessages}` }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }
    
    const { name, email, phone, message } = validationResult.data;

    console.log("Contact form submission received (validated)");

    // Persist the lead BEFORE sending email so a mail failure never loses it.
    const ALLOWED = ["utm_source","utm_medium","utm_campaign","gclid","fbclid","landing_page","referrer_url","contact_method"];
    const rawAttr = rawBody?.attribution && typeof rawBody.attribution === "object" ? rawBody.attribution : {};
    const attribution: Record<string, string> = {};
    for (const k of ALLOWED) {
      if (typeof rawAttr[k] === "string") attribution[k] = rawAttr[k].slice(0, 500);
    }
    const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    let enquiryId: string | null = null;
    {
      const { data: row, error: insErr } = await db
        .from("contact_enquiries")
        .insert({ name, email, phone, message, attribution })
        .select("id")
        .single();
      if (insErr) console.error("[contact] persist failed:", insErr.message);
      else enquiryId = row.id;
    }
    const markEmail = async (status: string, err?: string) => {
      if (!enquiryId) return;
      await db.from("contact_enquiries").update({ email_status: status, email_error: err ?? null }).eq("id", enquiryId);
    };

    // Send email to business
    const businessEmail = await resend.emails.send({
      from: getFrom("City Cabs Contact"),
      to: [getBusinessInbox()],
      reply_to: email,
      subject: `New Contact Form Submission from ${escapeHtml(name)}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">New Contact Form Submission</h2>
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
          </div>
          <p style="color: #666; font-size: 12px;">This email was sent from the City Cabs contact form.</p>
        </div>
      `,
    });

    const businessResult = readSendResult("contact:business", businessEmail);
    await markEmail(businessResult.ok ? "sent" : "failed", businessResult.error);

    // No confirmation email is sent to the submitted address: it is unverified,
    // so sending to it would let anyone use this form to email strangers.
    // The customer sees an on-screen confirmation instead.

    // The business copy is the enquiry itself — if it is rejected the lead is
    // lost, so surface a hard failure instead of a silent success.
    if (!businessResult.ok) {
      return new Response(
        JSON.stringify({
          success: false,
          error: "Could not deliver your enquiry",
        }),
        {
          status: 502,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        businessEmailId: businessResult.id,
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );

  } catch (error: any) {
    console.error("Error in send-contact-email function:", error?.message ?? error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
