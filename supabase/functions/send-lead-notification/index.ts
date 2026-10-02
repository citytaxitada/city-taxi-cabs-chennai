// Internal alert for a newly saved lead (email + WhatsApp to the business).
// The lead row is already persisted by create_public_lead; this function only
// notifies and records per-channel delivery status. A failure never deletes
// or hides the lead.
import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { Resend } from "npm:resend@4.0.0";
import { getFrom, getBusinessInbox } from "../_shared/email-sender.ts";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const BUSINESS_WHATSAPP = "918428297982";

const esc = (v: unknown) =>
  String(v ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[m]!));

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  try {
    const { leadId, notificationToken } = await req.json().catch(() => ({}));
    if (!UUID.test(leadId ?? "") || !UUID.test(notificationToken ?? "")) return json({ error: "Invalid request" }, 400);

    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

    // Consume the one-time token atomically — prevents replay / duplicate alerts.
    const { data: lead, error } = await supabase
      .from("leads")
      .update({ notification_token: null })
      .eq("id", leadId)
      .eq("notification_token", notificationToken)
      .select("*")
      .maybeSingle();
    if (error || !lead) return json({ error: "Unauthorized" }, 401);

    const rows: [string, unknown][] = [
      ["Lead ID", lead.lead_reference],
      ["Customer", lead.name],
      ["Phone", lead.phone],
      ["Email", lead.email],
      ["Pickup", lead.pickup],
      ["Drop", lead.drop_location],
      ["Date / time", [lead.travel_date, lead.travel_time].filter(Boolean).join(" ")],
      ["Service", lead.service_type],
      ["Vehicle", lead.vehicle],
      ["Quoted amount", lead.quoted_amount ? `₹${Number(lead.quoted_amount).toLocaleString("en-IN")}` : ""],
      ["Contact method", lead.contact_method],
      ["Landing page", lead.landing_page],
      ["Submitted on", lead.page_path],
      ["UTM / source", [lead.utm_source, lead.utm_medium, lead.utm_campaign].filter(Boolean).join(" / ") || lead.referrer_url],
      ["GCLID / FBCLID", [lead.gclid, lead.fbclid].filter(Boolean).join(" / ")],
      ["Route ID", lead.route_id],
      ["Message", lead.message],
      ["Timestamp", new Date(lead.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })],
    ];
    const filled = rows.filter(([, v]) => v !== null && v !== undefined && String(v).trim() !== "");

    // Email
    let emailStatus = "sent";
    let emailError: string | null = null;
    try {
      const key = Deno.env.get("RESEND_API_KEY");
      if (!key) throw new Error("RESEND_API_KEY not configured");
      const html = `<h2>New enquiry — ${esc(lead.lead_reference)}</h2><table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">${filled
        .map(([k, v]) => `<tr><td style="border:1px solid #ddd"><b>${esc(k)}</b></td><td style="border:1px solid #ddd">${esc(v)}</td></tr>`)
        .join("")}</table>`;
      const { error: sendErr } = await new Resend(key).emails.send({
        from: getFrom("City Cabs Leads"),
        to: [getBusinessInbox()],
        subject: `New enquiry ${lead.lead_reference} — ${lead.name} (${lead.contact_method})`,
        html,
      });
      if (sendErr) throw new Error(sendErr.message ?? "send failed");
    } catch (e) {
      emailStatus = "failed";
      emailError = String((e as Error).message ?? e).slice(0, 500);
    }

    // WhatsApp (Cloud API, to the business number)
    let waStatus = "sent";
    let waError: string | null = null;
    try {
      const token = Deno.env.get("WHATSAPP_ACCESS_TOKEN");
      const phoneId = Deno.env.get("WHATSAPP_PHONE_NUMBER_ID");
      if (!token || !phoneId) throw new Error("WhatsApp credentials not configured");
      const body = `🆕 New enquiry ${lead.lead_reference}\n` + filled.slice(1).map(([k, v]) => `${k}: ${v}`).join("\n");
      const r = await fetch(`https://graph.facebook.com/v18.0/${phoneId}/messages`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ messaging_product: "whatsapp", to: BUSINESS_WHATSAPP, type: "text", text: { body: body.slice(0, 4000) } }),
      });
      if (!r.ok) throw new Error(`WhatsApp API ${r.status}: ${(await r.text()).slice(0, 300)}`);
    } catch (e) {
      waStatus = "failed";
      waError = String((e as Error).message ?? e).slice(0, 500);
    }

    await supabase
      .from("leads")
      .update({ email_status: emailStatus, email_error: emailError, whatsapp_status: waStatus, whatsapp_error: waError })
      .eq("id", leadId);

    return json({ success: true, email: emailStatus, whatsapp: waStatus });
  } catch (e) {
    console.error("send-lead-notification error", (e as Error).message);
    return json({ error: "Internal server error" }, 500);
  }
});
