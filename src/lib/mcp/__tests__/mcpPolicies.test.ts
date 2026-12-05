import { describe, expect, it } from "vitest";
import booking from "../tools/get-booking-policy";
import fare from "../tools/get-fare-policy";
import { cardFee, CARD_FEE_RATE } from "../../../data/paymentPolicy";
import { cancellationPolicy, paymentTerms, gstTerms, fareInclusionPolicy } from "../policies";

describe("MCP canonical policy rules", () => {
  it("charges cards 4%, with an automatic ₹120 fee on ₹3,000", () => {
    expect(CARD_FEE_RATE).toBe(0.04);
    expect(cardFee(3000)).toBe(120);
    expect(paymentTerms.cardProcessingFee).toBe(4);
    expect(paymentTerms.example.cardTotal).toBe(3120);
  });
  it("charges UPI and Net Banking no processing fee", () => {
    expect(paymentTerms.upiProcessingFee).toBe(0);
    expect(paymentTerms.netBankingProcessingFee).toBe(0);
  });
  it("keeps cancellation free at six hours", () => {
    expect(cancellationPolicy.slabs[1]).toEqual({ window: "6–12 hours before pickup", charge: "0% of the total fare" });
  });
  it("charges 10% under six hours", () => {
    expect(cancellationPolicy.slabs[2].charge).toBe("10% of the total fare");
  });
  it("charges 25% for a no-show", () => {
    expect(cancellationPolicy.slabs[3].charge).toBe("25% of the total fare");
  });
  it("retains full operator-cancellation refunds and 5–7 business-day processing", () => {
    expect(cancellationPolicy.summary).toContain("full refund within 5–7 business days");
    expect(cancellationPolicy.refundProcessing).toContain("original payment method");
  });
  it("provides GST invoices on request without publishing a registration number", () => {
    expect(gstTerms.registered).toBe(true);
    expect(gstTerms.invoiceOnRequest).toBe(true);
    expect(gstTerms).not.toHaveProperty("gstin");
  });
  it("distinguishes trip inclusions from payment fees", () => {
    expect(fareInclusionPolicy.allInclusive).toContain("GST, parking and driver bata are already included");
    expect(fareInclusionPolicy.applicability).toContain("Card processing fees are separate");
  });
  it("both handlers expose the same cancellation, payment and GST policies", async () => {
    const a = await booking.handler({}, {} as never);
    const b = await fare.handler({}, {} as never);
    const aText = a.content[0];
    const bText = b.content[0];
    if (aText?.type !== "text" || bText?.type !== "text") throw new Error("Expected policy text");
    const first = JSON.parse(aText.text).data;
    const second = JSON.parse(bText.text).data;
    expect(first.cancellationPolicy).toEqual(second.cancellationCharges);
    expect(first.paymentTerms.cardProcessingFee).toBe(second.paymentTerms.cardProcessingFee);
    expect(first.gstTerms).toEqual(second.gstTreatment);
    expect(JSON.stringify([a, b])).not.toMatch(/NEEDS[ _]SOURCE/);
  });
});