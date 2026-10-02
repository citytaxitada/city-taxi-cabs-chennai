import { describe, it, expect, vi, beforeEach } from "vitest";
import { readFileSync } from "node:fs";

const rpc = vi.fn();
const invoke = vi.fn().mockResolvedValue({ error: null });
vi.mock("@/integrations/supabase/client", () => ({ supabase: { rpc: (...a: unknown[]) => rpc(...a), functions: { invoke: (...a: unknown[]) => invoke(...a) } } }));

describe("lead capture", () => {
  beforeEach(() => { rpc.mockReset(); invoke.mockClear(); });

  it("callback creates one lead via create_public_lead (not a booking) and fires the alert", async () => {
    rpc.mockResolvedValue({ data: [{ id: "11111111-1111-1111-1111-111111111111", lead_reference: "LD260101-ABCDE", notification_token: "22222222-2222-2222-2222-222222222222", duplicate: false }], error: null });
    const { submitLead } = await import("@/lib/leads");
    const r = await submitLead({ contact_method: "quick_callback", name: "Ravi", phone: "9876543210", pickup: "Guindy", drop: "MAA" });
    expect(rpc).toHaveBeenCalledTimes(1);
    expect(rpc.mock.calls[0][0]).toBe("create_public_lead");
    expect(rpc.mock.calls[0][0]).not.toBe("create_public_booking");
    expect(r.reference).toBe("LD260101-ABCDE");
    expect(invoke).toHaveBeenCalledWith("send-lead-notification", expect.anything());
  });

  it("rapid duplicate clicks share one submission", async () => {
    rpc.mockResolvedValue({ data: [{ id: "11111111-1111-1111-1111-111111111111", lead_reference: "LD1", notification_token: null, duplicate: false }], error: null });
    const { submitLead } = await import("@/lib/leads");
    const input = { contact_method: "web_enquiry" as const, name: "Asha", phone: "9876500000", pickup: "A", drop: "B" };
    await Promise.all([submitLead(input), submitLead(input), submitLead(input)]);
    expect(rpc).toHaveBeenCalledTimes(1);
  });

  it("server-side duplicate does not re-alert", async () => {
    rpc.mockResolvedValue({ data: [{ id: "11111111-1111-1111-1111-111111111111", lead_reference: "LD2", notification_token: null, duplicate: true }], error: null });
    const { submitLead } = await import("@/lib/leads");
    const r = await submitLead({ contact_method: "quote_request", name: "Kumar", phone: "9000000001" });
    expect(r.duplicate).toBe(true);
    expect(invoke).not.toHaveBeenCalled();
  });

  it("quote request saves the snapshot shown and attribution", async () => {
    sessionStorage.setItem("cc_attribution_v1", JSON.stringify({ utm_source: "google", gclid: "abc", landing_page: "/sri-city" }));
    const { buildLeadPayload } = await import("@/lib/leads");
    const p = buildLeadPayload({ contact_method: "quote_request", name: "X Y", phone: "9000000002", vehicle: "sedan", quoted_amount: 3000, quote_snapshot: { quoted_amount: 3000, vehicle: "sedan" } });
    expect(p.quote_snapshot).toEqual({ quoted_amount: 3000, vehicle: "sedan" });
    expect(p.quoted_amount).toBe(3000);
    expect(p.attribution.contact_method).toBe("quote_request");
  });

  it("lead surfaces no longer create placeholder ₹0 bookings; quote view stays telemetry-only", () => {
    for (const f of ["src/components/HomepageQuickCallback.tsx", "src/components/routes/QuickEnquiryForm.tsx"]) {
      const s = readFileSync(f, "utf8");
      expect(s).not.toMatch(/create_public_booking/);
      expect(s).not.toMatch(/callback\+|enquiry@cabschennai/);
    }
    const modal = readFileSync("src/components/booking/QuotationModal.tsx", "utf8");
    const effect = modal.slice(modal.indexOf("funnel_quote_shown"), modal.indexOf("getVehicleInclusions"));
    expect(effect).not.toMatch(/submitLead|create_public_lead/);
    expect(readFileSync("src/components/booking/BookingForm.tsx", "utf8")).toMatch(/create_public_booking/);
  });

  it("phone/WhatsApp click tracking never creates leads", () => {
    const attr = readFileSync("src/lib/attribution.ts", "utf8");
    expect(attr).not.toMatch(/submitLead|create_public_lead/);
    const surfaces = ["src/components/HomepageQuickCallback.tsx", "src/components/routes/QuickEnquiryForm.tsx", "src/components/booking/QuoteCallbackForm.tsx", "src/pages/Contact.tsx"];
    for (const f of surfaces) expect(readFileSync(f, "utf8")).not.toMatch(/contact_method:\s*["'](phone_click|whatsapp_click)/);
  });

  it("trackFunnelOnce de-duplicates repeated clicks", async () => {
    const m = await import("@/lib/funnelTelemetry");
    expect(m.trackFunnelOnce("phone_click", "/x")).toBe(true);
    expect(m.trackFunnelOnce("phone_click", "/x")).toBe(false);
  });
});
