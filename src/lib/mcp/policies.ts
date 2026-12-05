import { CANCELLATION_SLABS, CANCELLATION_SUMMARY, CANCELLATION_REFUND } from "../../data/cancellationPolicy";
import { CARD_FEE_RATE } from "../../data/paymentPolicy";
import { eeatFacts } from "../../data/eeatFacts";
import { ALL_INCLUSIVE_NOTE, ESTIMATED_FARE_NOTE } from "../../data/inclusionCopy";

/** Public policy only; never import checkout clients or private invoice records. */
export const cancellationPolicy = {
  summary: CANCELLATION_SUMMARY,
  slabs: CANCELLATION_SLABS.map(({ window, charge }) => ({ window, charge })),
  refundProcessing: CANCELLATION_REFUND,
  sourceUrl: "https://cabschennai.in/cancellation-policy",
};

export const paymentTerms = {
  cardProcessingFee: CARD_FEE_RATE * 100,
  cardProcessingFeeUnit: "percent",
  upiProcessingFee: 0,
  netBankingProcessingFee: 0,
  conditions: `Credit/debit card payments carry an automatic ${CARD_FEE_RATE * 100}% processing fee on the amount paid online, including an advance payment. UPI and Net Banking have no processing fee. The fee is shown before checkout and is separate from the trip fare, including all-inclusive trip fares.`,
  calculation: "Card fee = online payment amount × 4%, rounded to the nearest rupee; payable amount = online payment amount + card fee.",
  example: { onlineAmount: 3000, cardFee: 120, cardTotal: 3120, upiTotal: 3000 },
  options: ["Full online payment", "Online advance with remaining trip balance paid to driver", "Pay to driver"],
  sourceUrl: "https://cabschennai.in/#booking",
};

export const gstTerms = {
  registered: eeatFacts.gstRegistered,
  invoiceOnRequest: true,
  invoiceStatement: "GST invoices are available upon request, including corporate/business bookings.",
  allInclusiveFares: ALL_INCLUSIVE_NOTE,
  otherFares: "GST treatment for other trips must be confirmed in the quotation; do not assume every tariff is GST-inclusive.",
  sourceUrl: "https://cabschennai.in/tariff",
};

export const fareInclusionPolicy = {
  allInclusive: ALL_INCLUSIVE_NOTE,
  otherTrips: ESTIMATED_FARE_NOTE,
  applicability: "Use the route-specific fare response to determine inclusion. Fixed all-inclusive one-way fares include the listed trip charges; generic per-km tariffs do not override them. Card processing fees are separate payment charges.",
};