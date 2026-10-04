import { defineTool } from "@lovable.dev/mcp-js";
import { businessFacts } from "../../../data/businessFacts";
import { editorialPolicy } from "../../../data/editorialPolicy";
import { MAA_FLIGHT_MONITORING, MAA_MEET_PROCEDURE } from "../../../data/airportFacts";
import { NEEDS_SOURCE, SOURCES, factResult, withProvenance } from "../provenance";

export default defineTool({
  name: "get_booking_policy",
  title: "Get booking policy",
  description:
    "Use this tool when the user asks how to book a City Cabs Chennai trip, what information is required at booking, or how a booking is confirmed.",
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
      cancellationPolicy: NEEDS_SOURCE,
      paymentTerms: {
        acceptedMethods: businessFacts.paymentMethods,
        conditions: NEEDS_SOURCE,
      },
      gstTerms: NEEDS_SOURCE,
    };

    return factResult(
      withProvenance(
        "City Cabs trips are pre-booked by phone, WhatsApp, email or the website, confirmed by City Cabs, and the driver's name and number are shared before pickup.",
        data,
        {
          source: SOURCES.cityCabs,
          verifiedAt: businessFacts.lastVerified,
          scope: "City Cabs Chennai booking procedure",
          canonicalUrl: `${businessFacts.website}/contact`,
          note: "Cancellation, payment-condition and GST terms are not present in an authoritative source and are returned as NEEDS SOURCE rather than invented.",
        },
      ),
    );
  },
});
