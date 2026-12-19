import { describe, it, expect } from "vitest";
import {
  buildReservationData,
  buildReservationMarkup,
} from "../../../supabase/functions/send-booking-notification/reservationMarkup";

const base = {
  reference: "CC2612190001",
  customerName: "Asha",
  pickupDate: "2026-12-25",
  pickupTime: "05:30:00",
  pickup: "Chennai Airport",
  dropoff: "Sri City",
  fare: 3000,
};

describe("booking email reservation markup", () => {
  it("states the booking reference, India pickup time and verified fare", () => {
    const d = buildReservationData(base);
    expect(d.reservationId).toBe("CC2612190001");
    expect(d.pickupTime).toBe("2026-12-25T05:30:00+05:30");
    expect(d.totalPrice).toBe("3000");
    expect(d.priceCurrency).toBe("INR");
  });

  it("never states a fare the server did not verify, or an expiry date", () => {
    const d = buildReservationData({ ...base, fare: null });
    expect(d).not.toHaveProperty("totalPrice");
    expect(JSON.stringify(d)).not.toContain("priceValidUntil");
  });

  it("cannot be closed early by customer-typed text", () => {
    const html = buildReservationMarkup({ ...base, customerName: "</script><b>x" });
    expect(html.match(/<\/script>/g)).toHaveLength(1);
  });
});
