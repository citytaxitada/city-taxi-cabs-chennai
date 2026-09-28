import { describe, it, expect, beforeEach, vi } from "vitest";

describe("funnelTelemetry queue", () => {
  beforeEach(() => {
    vi.resetModules();
    delete (window as any).gtag;
    delete (window as any).__ccFlushAnalytics;
  });

  it("buffers events before gtag exists and flushes in order", async () => {
    const m = await import("../funnelTelemetry");
    m.trackEvent("click_to_call", { a: 1 });
    m.trackFunnel("quote_shown", { quoted_amount: 2200 });
    expect(m.getQueuedEventCount()).toBe(2);
    const calls: unknown[][] = [];
    (window as any).gtag = (...args: unknown[]) => calls.push(args);
    (window as any).__ccFlushAnalytics();
    expect(calls.map((c) => c[1])).toEqual(["click_to_call", "funnel_quote_shown"]);
    expect(m.getQueuedEventCount()).toBe(0);
  });

  it("caps the queue", async () => {
    const m = await import("../funnelTelemetry");
    for (let i = 0; i < m.MAX_QUEUE + 10; i++) m.trackEvent("e" + i);
    expect(m.getQueuedEventCount()).toBe(m.MAX_QUEUE);
  });
});

describe("attribution", () => {
  beforeEach(() => {
    vi.resetModules();
    sessionStorage.clear();
  });

  it("captures first touch and never overwrites it", async () => {
    window.history.pushState({}, "", "/sri-city?utm_source=google&utm_medium=cpc&gclid=abc");
    const a = await import("../attribution");
    const first = a.captureAttribution();
    expect(first).toMatchObject({ utm_source: "google", utm_medium: "cpc", gclid: "abc", landing_page: "/sri-city" });
    vi.resetModules();
    window.history.pushState({}, "", "/tariff?utm_source=facebook");
    const b = await import("../attribution");
    expect(b.captureAttribution().utm_source).toBe("google");
    expect(b.attributionPayload("callback").contact_method).toBe("callback");
  });

  it("survives blocked storage", async () => {
    const spy = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("blocked"); });
    const a = await import("../attribution");
    expect(() => a.getAttribution()).not.toThrow();
    spy.mockRestore();
  });

  it("classifies contact links", async () => {
    const a = await import("../attribution");
    expect(a.classifyContactHref("tel:+918428297982")).toBe("tel");
    expect(a.classifyContactHref("https://wa.me/918428297982?text=hi")).toBe("whatsapp");
    expect(a.classifyContactHref("/tariff")).toBeNull();
  });
});

describe("booking record type", () => {
  it("never counts callbacks as confirmed", async () => {
    const { recordType } = await import("../bookingRecordType");
    expect(recordType({ status: "confirmed", base_fare: 0, total_fare: 0, customer_email: "callback+9@cabschennai.in" })).toBe("lead");
    expect(recordType({ status: "pending", base_fare: 0, total_fare: 0 })).toBe("lead");
    expect(recordType({ status: "pending", base_fare: 2000, total_fare: 2200, customer_email: "a@b.com" })).toBe("quotation");
    expect(recordType({ status: "confirmed", base_fare: 2000, total_fare: 2200, customer_email: "a@b.com" })).toBe("confirmed");
  });
});
