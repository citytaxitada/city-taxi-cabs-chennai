import { defineTool } from "@lovable.dev/mcp-js";
import { businessFacts } from "../../../data/businessFacts";
import { editorialPolicy } from "../../../data/editorialPolicy";
import { MAA_FLIGHT_MONITORING, MAA_MEET_PROCEDURE } from "../../../data/airportFacts";
import { SOURCES, factResult, withProvenance } from "../provenance";
import { cancellationPolicy, paymentTerms, gstTerms } from "../policies";

export default defineTool({
  name: "get_booking_policy",
  title: "Get booking policy",
  description:
    "Use this tool for booking confirmation, cancellation/refunds, payment methods, card surcharges or GST invoice questions.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const data = {
      workflow: [
        "Trips are pre-booked in advance rather than hailed on the street.",
        `Book by phone or WhatsApp on ${businessFacts.phone}, by email at ${businessFacts.email}, or through ${businessFacts.website}.`,
        "City Cabs confirms the booking; service is subject to that confirmation.",
        "Driver name and contact number are shared before pickup.",
      ],
      requiredCustomerInformation: [
        "Passenger name and contact number",
        "Pickup location and drop location",
        "Date and pickup time",
        "Passenger count and vehicle preference",
      ],
      flightInformation: `For airport bookings, provide flight number and arrival/departure time. ${MAA_FLIGHT_MONITORING}`,
      driverContactProcedure: MAA_MEET_PROCEDURE,
      confirmationProcess:
        "A booking is treated as active only after City Cabs confirms it; a booking reference is issued on confirmation.",
      corrections: {
        channel: editorialPolicy.corrections.channel,
        responseSlaHours: editorialPolicy.corrections.responseSlaHours,
      },
      cancellationPolicy,
      paymentTerms: {
        acceptedMethods: businessFacts.paymentMethods,
        ...paymentTerms,
      },
      gstTerms,
    };

    return factResult(
      withProvenance(
        `City Cabs trips require advance booking and confirmation. ${cancellationPolicy.summary} ${paymentTerms.conditions} ${gstTerms.invoiceStatement}`,
        data,
        {
          source: SOURCES.cityCabs,
          verifiedAt: businessFacts.lastVerified,
          scope: "City Cabs Chennai booking procedure",
          canonicalUrl: `${businessFacts.website}/contact`,
          note: "Policy-specific source URLs are provided in each policy object. Checkout determines the payment amount; an all-inclusive trip fare does not waive the separate card processing fee.",
        },
      ),
    );
  },
});
