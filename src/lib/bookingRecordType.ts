// Classifies booking rows so callback/enquiry leads are never counted as
// confirmed bookings. Derived only — does not change any stored status.
export type RecordType = "lead" | "quotation" | "confirmed" | "completed" | "cancelled";

interface Row {
  status?: string | null;
  base_fare?: number | null;
  total_fare?: number | null;
  customer_email?: string | null;
}

const PLACEHOLDER_EMAIL = /^(callback\+[^@]*|enquiry)@cabschennai\.in$/i;

export function isLeadRecord(r: Row): boolean {
  if (r.customer_email && PLACEHOLDER_EMAIL.test(r.customer_email.trim())) return true;
  const fare = Number(r.total_fare ?? r.base_fare ?? 0);
  return Number(r.base_fare ?? 0) === 0 && !(fare > 0);
}

export function recordType(r: Row): RecordType {
  if (r.status === "cancelled" || r.status === "refunded" || r.status === "no_show") return "cancelled";
  if (r.status === "completed") return "completed";
  if (isLeadRecord(r)) return "lead";
  if (r.status === "pending") return "quotation";
  return "confirmed";
}

export const RECORD_TYPE_LABEL: Record<RecordType, string> = {
  lead: "Callback / Enquiry",
  quotation: "Quotation",
  confirmed: "Confirmed booking",
  completed: "Completed",
  cancelled: "Cancelled",
};
