import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Send, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { trackEvent } from "@/lib/funnelTelemetry";
import { attributionPayload } from "@/lib/attribution";

interface QuickEnquiryFormProps {
  from: string;
  to: string;
}

const enquirySchema = z.object({
  customer_name: z.string().trim().min(2, "Enter your full name").max(80),
  customer_phone: z
    .string()
    .trim()
    .regex(/^(\+?91)?[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile"),
});

/**
 * 2-field quick enquiry — minimal friction lead capture for the drop taxi service.
 * Writes to bookings with status='pending' and a placeholder pickup date so the
 * existing admin workflow can follow up.
 */
const QuickEnquiryForm = ({ from, to }: QuickEnquiryFormProps) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [reference, setReference] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = enquirySchema.safeParse({ customer_name: name, customer_phone: phone });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }

    setSubmitting(true);
    try {
      const today = new Date();
      const tomorrow = new Date(today.getTime() + 86400000);
      // booking_reference is auto-assigned by the set_booking_reference trigger
      // (CCYYMMDD… format). The TS row type requires it, so we cast.
      const payload = {
        service_type: "outstation_oneway" as const,
        pickup_locations: [{ address: from }] as unknown as never,
        dropoff_locations: [{ address: to }] as unknown as never,
        pickup_date: tomorrow.toISOString().split("T")[0],
        pickup_time: "09:00",
        customer_name: parsed.data.customer_name,
        customer_phone: parsed.data.customer_phone,
        customer_email: "enquiry@cabschennai.in",
        adults: 1,
        kids: 0,
        bags_23kg: 0,
        bags_15kg: 0,
        base_fare: 0,
        total_fare: 0,
        special_notes: `Quick enquiry from ${from} → ${to} drop taxi page`,
        attribution: attributionPayload("quick_enquiry"),
      };

      // SECURITY: use SECURITY DEFINER RPC so the just-created booking's
      // id/reference comes back without a permissive anon SELECT policy on
      // bookings (avoids the 30s window PII leak).
      const { data: rpcRows, error } = await supabase
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .rpc("create_public_booking" as any, { payload: payload as any });

      if (error) throw error;
      const data = Array.isArray(rpcRows) ? rpcRows[0] : rpcRows;
      if (data?.id) trackEvent("generate_lead", { lead_type: "quick_enquiry", currency: "INR", value: 0 });

      // Fire WhatsApp + email notification to operator. Non-blocking — the
      // lead is already saved, so we never fail the UI on a notification error.
      if (data?.id) {
        supabase.functions
          .invoke("send-booking-notification", {
            body: {
              bookingId: data.id,
              notificationToken: (data as any).notification_token,
              source: "quick_enquiry",
            },
          })
          .then(({ error: notifError }) => {
            if (notifError) {
              console.warn("[QuickEnquiry] WhatsApp notification failed", notifError);
            }
          });
      }

      setReference(data?.booking_reference ?? null);
      setDone(true);
      toast.success(
        data?.booking_reference
          ? `Enquiry received — Ref ${data.booking_reference}`
          : "Thank you! We'll call you within 5 minutes."
      );
    } catch (err) {
      console.error("Enquiry submission failed", err);
      toast.error("Could not submit. Please call +91 84282 97982.");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <Card className="border-primary/40 bg-primary/5">
        <CardContent className="pt-6 text-center">
          <h3 className="font-semibold text-lg mb-1">Enquiry received ✓</h3>
          {reference && (
            <p className="text-sm font-medium mb-1">
              Reference: <span className="font-mono text-primary">{reference}</span>
            </p>
          )}
          <p className="text-sm text-muted-foreground">
            Our team will call you in 5 minutes with the best fare for{" "}
            {from} → {to}.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Get Instant Quote — 2 Fields</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid sm:grid-cols-3 gap-3">
          <Input
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-label="Your name"
            required
          />
          <Input
            type="tel"
            placeholder="Mobile number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-label="Mobile number"
            required
          />
          <Button type="submit" disabled={submitting} className="gap-2">
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            Get Fare
          </Button>
        </form>
        <p className="text-xs text-muted-foreground mt-2">
          We'll call you back within 5 minutes. No spam, ever.
        </p>
      </CardContent>
    </Card>
  );
};

export default QuickEnquiryForm;
