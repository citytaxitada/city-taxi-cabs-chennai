import { useState } from "react";
import { z } from "zod";
import { Loader2, Phone, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { submitLead } from "@/lib/leads";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  phone: z.string().trim().regex(/^(?:(?:\+?91)?[6-9]\d{9}|\+[1-9][\d\s-]{6,16}\d)$/, "Enter a 10-digit Indian mobile or international number with + country code"),
});

export interface QuoteSnapshot {
  vehicle: string;
  vehicle_name: string;
  quoted_amount: number;
  currency: "INR";
  service_type: string;
  distance_km: number;
  duration_min?: number;
  pickup: string;
  drop: string;
  all_inclusive: boolean;
  formula: string;
  shown_at: string;
}

/** Explicit "request callback for this quote" — the only point a quote becomes a lead. */
export function QuoteCallbackForm({ snapshot }: { snapshot: QuoteSnapshot }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [ref, setRef] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy || ref !== null) return;
    const p = schema.safeParse({ name, phone });
    if (!p.success) return toast.error(p.error.issues[0]?.message ?? "Invalid input");
    setBusy(true);
    try {
      const r = await submitLead({
        contact_method: "quote_request",
        name: p.data.name,
        phone: p.data.phone,
        pickup: snapshot.pickup,
        drop: snapshot.drop,
        service_type: snapshot.service_type,
        vehicle: snapshot.vehicle,
        quoted_amount: snapshot.quoted_amount,
        quote_snapshot: snapshot as unknown as Record<string, unknown>,
      });
      setRef(r.reference ?? "");
      toast.success(r.reference ? `Request received — Ref ${r.reference}` : "We already have your request — our team will contact you shortly");
    } catch (err) {
      const msg = String((err as Error)?.message ?? "");
      toast.error(msg.includes("rate_limited") ? "Too many requests. Please call +91 84282 97982." : "Could not submit. Please call +91 84282 97982.");
    } finally {
      setBusy(false);
    }
  };

  if (ref !== null) {
    return (
      <p className="text-xs flex items-center gap-1.5 text-primary mt-2">
        <CheckCircle2 className="h-4 w-4" /> We'll call you shortly{ref ? ` — Ref ${ref}` : ""}
      </p>
    );
  }
  return (
    <form onSubmit={submit} className="space-y-1.5 mt-2">
      <Input className="h-9 text-sm" placeholder="Your name" aria-label="Your name" value={name} onChange={(e) => setName(e.target.value)} />
      <Input className="h-9 text-sm" type="tel" placeholder="Mobile number" aria-label="Mobile number" value={phone} onChange={(e) => setPhone(e.target.value)} />
      <Button type="submit" variant="outline" disabled={busy} className="w-full h-9 text-xs gap-1.5">
        {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Phone className="h-3.5 w-3.5" />}
        Call me with this quote
      </Button>
    </form>
  );
}
