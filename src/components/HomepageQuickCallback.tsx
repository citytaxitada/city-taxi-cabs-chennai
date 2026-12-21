import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Phone, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { trackFunnel } from "@/lib/funnelTelemetry";
import { submitLead } from "@/lib/leads";
import { contactPhoneSchema } from "@/lib/contactPhone";

/**
 * Homepage Quick Call-Back strip — 2-field lead capture. Creates a real lead
 * (never a placeholder ₹0 booking) and alerts the team by email + WhatsApp.
 */
const schema = z.object({
  customer_name: z.string().trim().min(2, "Enter your name").max(80),
  customer_phone: contactPhoneSchema,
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
    if (submitting || done) return;
    const parsed = schema.safeParse({ customer_name: name, customer_phone: phone });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }

    setSubmitting(true);
    try {
      const r = await submitLead({
        contact_method: "quick_callback",
        name: parsed.data.customer_name,
        phone: parsed.data.customer_phone,
        pickup: from.trim() || undefined,
        drop: to.trim() || undefined,
      });
      setReference(r.reference);
      setDone(true);
      trackFunnel("quick_callback_submitted", { ref: r.reference });
      toast.success(r.reference ? `Callback within 5 minutes during 05:00–22:00 IST; overnight requests reviewed from 05:00 — Ref ${r.reference}` : "We already have your request — our team will contact you shortly");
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
              Our team will call you within 5 minutes during desk hours (05:00–22:00 IST); overnight requests are reviewed from 05:00.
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
          Request a callback — no email needed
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
