import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Send, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { submitLead } from "@/lib/leads";
import { contactPhoneSchema } from "@/lib/contactPhone";

interface QuickEnquiryFormProps {
  from: string;
  to: string;
}

const enquirySchema = z.object({
  customer_name: z.string().trim().min(2, "Enter your full name").max(80),
  customer_phone: contactPhoneSchema,
});

/** 2-field quick enquiry — creates a real lead (not a booking) and alerts the team. */
const QuickEnquiryForm = ({ from, to }: QuickEnquiryFormProps) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [reference, setReference] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || done) return;
    const parsed = enquirySchema.safeParse({ customer_name: name, customer_phone: phone });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }

    setSubmitting(true);
    try {
      const r = await submitLead({
        contact_method: "web_enquiry",
        name: parsed.data.customer_name,
        phone: parsed.data.customer_phone,
        pickup: from,
        drop: to,
        service_type: "outstation_oneway",
      });
      setReference(r.reference);
      setDone(true);
      toast.success(r.reference ? `Enquiry received — Ref ${r.reference}` : "We already have your request — our team will contact you shortly");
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
            Our team will call you within 5 minutes during desk hours (05:00–22:00 IST) with a fare for{" "}
            {from} → {to}. Overnight requests are reviewed from 05:00.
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
          We'll call you back within 5 minutes during desk hours (05:00–22:00 IST); overnight requests are reviewed from 05:00. No spam, ever.
        </p>
      </CardContent>
    </Card>
  );
};

export default QuickEnquiryForm;
