import { supabase } from "@/integrations/supabase/client";
import { attributionPayload } from "@/lib/attribution";
import { trackFunnel, trackEvent } from "@/lib/funnelTelemetry";
import { contactPhoneSchema } from "@/lib/contactPhone";

/**
 * Real lead capture. A lead is an enquiry/sales object — never a booking.
 * Persists via the create_public_lead RPC (validation, duplicate guard and
 * rate limit live server-side), then fires the internal email + WhatsApp alert.
 * Alert failures are recorded on the lead and never lose it.
 */
export type LeadContactMethod =
  | "web_enquiry"
  | "quick_callback"
  | "quote_request"
  | "whatsapp_click"
  | "phone_click"
  | "contact_form";

export interface LeadInput {
  name: string;
  phone: string;
  email?: string;
  pickup?: string;
  drop?: string;
  travel_date?: string;
  travel_time?: string;
  service_type?: string;
  vehicle?: string;
  quoted_amount?: number;
  route_id?: string;
  message?: string;
  quote_snapshot?: Record<string, unknown>;
  contact_method: LeadContactMethod;
}

export interface LeadResult {
  /** Null for a repeat enquiry: the earlier lead's details are never returned. */
  id: string | null;
  reference: string | null;
  duplicate: boolean;
}

export function buildLeadPayload(input: LeadInput) {
  const attr = attributionPayload(input.contact_method);
  return {
    ...input,
    name: input.name.trim(),
    phone: contactPhoneSchema.parse(input.phone),
    email: input.email?.trim() || undefined,
    quoted_amount: input.quoted_amount && input.quoted_amount > 0 ? Math.round(input.quoted_amount) : undefined,
    page_path: typeof window !== "undefined" ? window.location.pathname : undefined,
    attribution: attr,
  };
}

const inFlight = new Map<string, Promise<LeadResult>>();

export function submitLead(input: LeadInput): Promise<LeadResult> {
  // Client-side de-dupe for rapid repeat clicks; server also de-dupes.
  const key = [input.contact_method, input.phone.replace(/\D/g, ""), input.pickup ?? "", input.drop ?? ""].join("|");
  const existing = inFlight.get(key);
  if (existing) return existing;
  const p = doSubmit(input).finally(() => setTimeout(() => inFlight.delete(key), 3000));
  inFlight.set(key, p);
  return p;
}

async function doSubmit(input: LeadInput): Promise<LeadResult> {
  const payload = buildLeadPayload(input);
  const { data, error } = await supabase
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .rpc("create_public_lead" as any, { payload: payload as any });
  if (error) throw error;
  const row = (Array.isArray(data) ? data[0] : data) as
    | { id: string | null; lead_reference: string | null; notification_token: string | null; duplicate: boolean }
    | undefined;
  if (!row || (!row.duplicate && !row.id)) throw new Error("Lead not saved");

  if (!row.duplicate && row.id) {
    trackFunnel("lead_submitted", { contact_method: input.contact_method, ref: row.lead_reference });
    trackEvent("generate_lead", {
      lead_type: input.contact_method,
      currency: "INR",
      value: payload.quoted_amount ?? 0,
    });
    if (row.notification_token) {
      supabase.functions
        .invoke("send-lead-notification", { body: { leadId: row.id, notificationToken: row.notification_token } })
        .then(({ error: e }) => e && console.warn("[lead] alert failed (lead saved)", e));
    }
  }
  return row.duplicate
    ? { id: null, reference: null, duplicate: true }
    : { id: row.id, reference: row.lead_reference, duplicate: false };
}
