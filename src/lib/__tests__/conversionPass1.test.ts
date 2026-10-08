import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));

import { parseBookingPrefill } from "@/components/HeroBookingPanel";
import { newSubmissionToken, validationFailurePayload } from "@/components/booking/BookingForm";
import { trackEvent, getQueuedEventCount } from "@/lib/funnelTelemetry";

describe("route CTA prefill", () => {
  it("reads pickup, drop and routeId from the URL", () => {
    const p = parseBookingPrefill("?pickup=Chennai&drop=Tirupati&routeId=chennai-to-tirupati-taxi");
    expect(p).toEqual({ pickup: "Chennai", drop: "Tirupati", serviceType: "outstation-oneway", routeId: "chennai-to-tirupati-taxi" });
  });
  it("keeps an explicit known serviceType", () => {
    expect(parseBookingPrefill("?pickup=A&drop=B&serviceType=airport-transfer")?.serviceType).toBe("airport-transfer");
  });
  it("returns null without params so normal homepage booking is unchanged", () => {
    expect(parseBookingPrefill("")).toBeNull();
  });
});

describe("validation telemetry", () => {
  it("contains field names only, never customer values", () => {
    const payload = validationFailurePayload(
      [{ path: ["phone"], code: "invalid_string" }],
      { routeId: "r1", serviceType: "outstation-oneway" },
    );
    expect(payload).toEqual({ step: "passenger_details", reason: "phone:invalid_string", route_id: "r1", service_type: "outstation-oneway" });
    expect(JSON.stringify(payload)).not.toMatch(/\d{10}/);
  });
});

describe("submission token", () => {
  it("is a UUID and unique per attempt", () => {
    const a = newSubmissionToken();
    const b = newSubmissionToken();
    expect(a).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i);
    expect(a).not.toBe(b);
  });
});

describe("CTA click telemetry", () => {
  beforeEach(() => {
    (window as unknown as { gtag?: unknown }).gtag = undefined;
  });
  it("sends funnel_cta_clicked to GA4", () => {
    const gtag = vi.fn();
    (window as unknown as { gtag: unknown }).gtag = gtag;
    trackEvent("funnel_cta_clicked", { cta_type: "book_now", route_id: "r1" });
    expect(gtag).toHaveBeenCalledWith("event", "funnel_cta_clicked", { cta_type: "book_now", route_id: "r1" });
    expect(getQueuedEventCount()).toBe(0);
  });
});
