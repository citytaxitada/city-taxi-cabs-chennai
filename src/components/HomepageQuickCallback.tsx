import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Phone, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { trackFunnel, trackEvent } from "@/lib/funnelTelemetry";
import { attributionPayload } from "@/lib/attribution";

/**
 * Homepage Quick Call-Back strip — 2-field lead capture above the full
 * booking panel. Removes friction for visitors who don't want to fill in
 * pickup/drop/date/time + email. Submits to the same create_public_booking
 * RPC with a placeholder pickup date so admin workflow stays the same.
 */
const schema = z.object({
  customer_name: z.string().trim().min(2, "Enter your name").max(80),
  customer_phone: z
    .string()
    .trim()
    .regex(/^(\+?91)?[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile"),
});

const HomepageQuickCallback = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [reference, setReference] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse({ customer_name: name, customer_phone: phone });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }

    setSubmitting(true);
    try {
      const tomorrow = new Date(Date.now() + 86400000);
      const fromTxt = from.trim() || "Chennai (to confirm)";
      const toTxt = to.trim() || "Destination (to confirm)";

      const payload = {
        service_type: "outstation_oneway" as const,
        pickup_locations: [{ id: 1, value: fromTxt }] as unknown as never,
        dropoff_locations: [{ id: 1, value: toTxt }] as unknown as never,
        pickup_date: tomorrow.toISOString().split("T")[0],
        pickup_time: "09:00",
        customer_name: parsed.data.customer_name,
        customer_phone: parsed.data.customer_phone,
        customer_email: `callback+${parsed.data.customer_phone.replace(/\D/g, "")}@cabschennai.in`,
        adults: 1,
        kids: 0,
        bags_23kg: 0,
        bags_15kg: 0,
        base_fare: 0,
        total_fare: 0,
        special_notes: `Homepage quick callback request — ${fromTxt} → ${toTxt}. Please call back within 5 minutes.`,
        attribution: attributionPayload("callback"),
      };

      const { data: rpcRows, error } = await supabase
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .rpc("create_public_booking" as any, { payload: payload as any });
      if (error) throw error;
      const data = Array.isArray(rpcRows) ? rpcRows[0] : rpcRows;
      if (data?.id) trackEvent("generate_lead", { lead_type: "callback", currency: "INR", value: 0 });

      if (data?.id) {
        supabase.functions
          .invoke("send-booking-notification", {
            body: {
              bookingId: data.id,
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              notificationToken: (data as any).notification_token,
              source: "homepage_quick_callback",
            },
          })
          .then(({ error: notifError }) => {
            if (notifError) console.warn("[QuickCallback] notify failed", notifError);
          });
      }

      setReference(data?.booking_reference ?? null);
      setDone(true);
      trackFunnel("quick_callback_submitted", { ref: data?.booking_reference });
      toast.success(
        data?.booking_reference
          ? `We'll call you in 5 minutes — Ref ${data.booking_reference}`
          : "Thank you! We'll call you within 5 minutes."
      );
    } catch (err) {
      console.error("Quick callback failed", err);
      toast.error("Could not submit. Please call +91 84282 97982.");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <Card className="max-w-4xl mx-auto p-4 mb-3 border-2 border-green-500/40 bg-green-50/60 dark:bg-green-950/20">
        <div className="flex items-center justify-center gap-3 text-center">
          <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0" />
          <div>
            <p className="font-semibold text-sm sm:text-base">
              Callback request received{reference ? ` — Ref ${reference}` : ""}
            </p>
            <p className="text-xs text-muted-foreground">
              Our team will call you within 5 minutes with the best fare.
            </p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card id="quick-callback" aria-labelledby="quick-callback-title" className="max-w-4xl mx-auto p-3 sm:p-4 mb-3 border-2 border-primary/30 bg-gradient-to-r from-primary/5 to-secondary/5 scroll-mt-24">
      <div className="flex items-center gap-2 mb-2 justify-center sm:justify-start">
        <Phone className="h-4 w-4 text-primary" />
        <p id="quick-callback-title" className="text-sm sm:text-base font-bold">
          Call me back in 5 minutes — no email needed
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-5 gap-2">
        <Input
          placeholder="Your name *"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-label="Your name"
          className="sm:col-span-1 h-10"
          required
        />
        <Input
          type="tel"
          placeholder="Mobile number *"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          aria-label="Mobile number"
          className="sm:col-span-1 h-10"
          required
        />
        <Input
          placeholder="From (optional)"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          aria-label="From location"
          className="sm:col-span-1 h-10"
        />
        <Input
          placeholder="To (optional)"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          aria-label="To location"
          className="sm:col-span-1 h-10"
        />
        <Button
          type="submit"
          disabled={submitting}
          className="sm:col-span-1 h-10 gap-2 bg-gradient-to-r from-primary to-secondary"
        >
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Phone className="h-4 w-4" />}
          Call Me
        </Button>
      </form>
      <p className="text-[11px] text-muted-foreground mt-1.5 text-center sm:text-left">
        Prefer instant fare? Use the full booking panel below.
      </p>
    </Card>
  );
};

export default HomepageQuickCallback;
