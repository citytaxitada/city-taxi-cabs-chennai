import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { Resend } from "https://esm.sh/resend@4.0.0";
import { getFrom } from "../_shared/email-sender.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-webhook-signature",
};

const ALERT_TO = "booking@cabschennai.in";
const OPEN_STATUSES = ["pending"];
const STAGES = [
  { id: "immediate", label: "New booking — needs review", minAgeMin: 15, maxAgeMin: null as number | null },
  { id: "plus_2h", label: "Still pending after 2 hours", minAgeMin: 120, maxAgeMin: null },
  { id: "t_minus_5h", label: "5 hours before pickup — still pending", pickupWithinMin: 300 },
  { id: "t_minus_1h", label: "1 hour before pickup — still pending", pickupWithinMin: 60 },
] as any[];

const escape = (t: any) => String(t ?? "").replace(/[&<>"']/g, (m) => (
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[m]!
));

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  // Auth gate: this endpoint reads live bookings with the service role and
  // sends admin alert emails, so it must never be publicly invocable.
  // Accept EITHER the cron webhook secret OR an admin/manager JWT — the same
  // pattern used by send-scheduled-report and seo-health-check.
  const webhookSecret = Deno.env.get("WEBHOOK_SECRET");
  const signature = req.headers.get("x-webhook-signature");
  const isCronCall = !!webhookSecret && signature === webhookSecret;

  if (!isCronCall) {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const jwt = authHeader.replace("Bearer ", "");
    const SB_URL = Deno.env.get("SUPABASE_URL")!;
    const authClient = createClient(SB_URL, Deno.env.get("SUPABASE_ANON_KEY") ?? "");
    const { data: { user } } = await authClient.auth.getUser(jwt);
    if (!user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const roleClient = createClient(SB_URL, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "");
    const { data: roleRow } = await roleClient
      .from("user_roles").select("role").eq("user_id", user.id).maybeSingle();
    if (!roleRow || !["admin", "manager"].includes(roleRow.role)) {
      return new Response(JSON.stringify({ error: "Forbidden" }), {
        status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
  }



  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );
    const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

    const nowIso = new Date().toISOString();
    const { data: bookings, error } = await supabase
      .from("bookings")
      .select("id, booking_reference, customer_name, customer_phone, pickup_date, pickup_time, status, created_at, pending_alert_stages, deleted_at, pickup_locations, dropoff_locations, total_fare")
      .in("status", OPEN_STATUSES)
      .is("deleted_at", null)
      .gte("pickup_date", new Date(Date.now() - 24 * 3600_000).toISOString().slice(0, 10))
      .limit(200);

    if (error) throw error;

    let sent = 0;
    let skipped = 0;

    for (const b of bookings || []) {
      const already: string[] = Array.isArray((b as any).pending_alert_stages)
        ? (b as any).pending_alert_stages
        : [];
      const createdAtMs = new Date((b as any).created_at || nowIso).getTime();
      const ageMin = (Date.now() - createdAtMs) / 60000;
      const pickupMs = Date.parse(`${b.pickup_date}T${b.pickup_time || "00:00"}:00+05:30`);
      const minsToPickup = Number.isFinite(pickupMs) ? (pickupMs - Date.now()) / 60000 : Infinity;

      for (const stage of STAGES) {
        if (already.includes(stage.id)) continue;
        const dueByAge = stage.minAgeMin != null && ageMin >= stage.minAgeMin;
        const dueByPickup = stage.pickupWithinMin != null && minsToPickup > 0 && minsToPickup <= stage.pickupWithinMin;
        if (!dueByAge && !dueByPickup) continue;

        const firstPickup = Array.isArray(b.pickup_locations) ? (b.pickup_locations[0] as any)?.value ?? (b.pickup_locations[0] as any)?.name : (b.pickup_locations as any)?.name;
        const firstDrop = Array.isArray(b.dropoff_locations) ? (b.dropoff_locations[0] as any)?.value ?? (b.dropoff_locations[0] as any)?.name : (b.dropoff_locations as any)?.name;

        const subject = `⚠ Booking Still Pending — ${b.booking_reference} — ${stage.label}`;
        const html = `
          <h2>Pending booking needs attention</h2>
          <p><strong>${escape(stage.label)}</strong></p>
          <table style="border-collapse:collapse">
            <tr><td><strong>Booking Ref:</strong></td><td>${escape(b.booking_reference)}</td></tr>
            <tr><td><strong>Customer:</strong></td><td>${escape(b.customer_name)} · ${escape(b.customer_phone)}</td></tr>
            <tr><td><strong>Pickup:</strong></td><td>${escape(b.pickup_date)} ${escape(b.pickup_time)}</td></tr>
            <tr><td><strong>From:</strong></td><td>${escape(firstPickup || "—")}</td></tr>
            <tr><td><strong>To:</strong></td><td>${escape(firstDrop || "—")}</td></tr>
            <tr><td><strong>Fare:</strong></td><td>₹${escape(b.total_fare)}</td></tr>
            <tr><td><strong>Status:</strong></td><td>${escape(b.status)}</td></tr>
          </table>
          <p style="margin-top:16px"><a href="https://cabschennai.in/admin">Open Admin Dashboard →</a></p>
        `;

        let success = true;
        let errMsg: string | null = null;
        try {
          await resend.emails.send({
            from: getFrom("CabsChennai Alerts"),
            to: [ALERT_TO],
            subject,
            html,
          });
        } catch (e: any) {
          success = false;
          errMsg = e?.message ?? String(e);
        }

        await supabase.from("pending_alert_log").insert({
          booking_id: b.id,
          stage: stage.id,
          success,
          error: errMsg,
        });

        if (success) {
          const nextStages = [...already, stage.id];
          await supabase.from("bookings").update({ pending_alert_stages: nextStages }).eq("id", b.id);
          sent += 1;
        } else {
          skipped += 1;
        }
      }
    }

    return new Response(JSON.stringify({ ok: true, scanned: bookings?.length || 0, sent, skipped }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e: any) {
    console.error("check-pending-bookings error", e);
    return new Response(JSON.stringify({ error: e?.message ?? String(e) }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
