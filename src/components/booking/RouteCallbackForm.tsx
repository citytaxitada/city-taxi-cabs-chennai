import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Phone } from "lucide-react";
import { submitLead, type LeadInput } from "@/lib/leads";
import { contactPhoneSchema } from "@/lib/contactPhone";
import { toast } from "sonner";

export function RouteCallbackForm({ details }: { details: Omit<LeadInput, "name" | "phone" | "contact_method"> }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [reference, setReference] = useState<string | null>(null);
  if (reference !== null) return <p role="status" className="text-sm text-primary">Callback request received{reference ? ` — ${reference}` : ""}</p>;
  return <form className="space-y-2 mt-3" onSubmit={async (e) => {
    e.preventDefault();
    if (busy) return;
    const parsed = contactPhoneSchema.safeParse(phone);
    if (name.trim().length < 2 || name.trim().length > 80) return toast.error("Enter your name (2–80 characters)");
    if (!parsed.success) return toast.error(parsed.error.issues[0]?.message);
    setBusy(true);
    try {
      const result = await submitLead({ ...details, name: name.trim(), phone: parsed.data, contact_method: "quick_callback" });
      setReference(result.reference ?? "");
    } catch { toast.error("Could not submit. Please call +91 84282 97982."); }
    finally { setBusy(false); }
  }}>
    <p className="text-sm text-muted-foreground break-words">{details.pickup || "Pickup not entered"} → {details.drop || "Drop not entered"}</p>
    <div className="grid sm:grid-cols-2 gap-2">
      <Input aria-label="Callback name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} maxLength={80} required />
      <Input aria-label="Callback phone" placeholder="Phone with country code" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={48} required />
    </div>
    <Button className="min-h-12 w-full" disabled={busy} type="submit">{busy ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Phone className="h-4 w-4 mr-2" />}Request Call-back</Button>
  </form>;
}