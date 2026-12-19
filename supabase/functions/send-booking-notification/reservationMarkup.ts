// Schema.org TaxiReservation for the customer confirmation email.
// Metadata only: it restates what the email already shows and never adds a
// fare the server did not verify.

export interface ReservationInput {
  reference: string;
  customerName: string;
  pickupDate: string; // YYYY-MM-DD
  pickupTime: string; // HH:MM or HH:MM:SS, India time
  pickup: string;
  dropoff: string;
  /** Verified fare in rupees, or null when the fare is still to be confirmed. */
  fare: number | null;
}

export function buildReservationData(input: ReservationInput): Record<string, unknown> {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "TaxiReservation",
    reservationId: input.reference,
    reservationStatus: "https://schema.org/ReservationConfirmed",
    underName: { "@type": "Person", name: input.customerName },
    provider: {
      "@type": "TaxiService",
      name: "City Cabs Chennai",
      url: "https://cabschennai.in",
      telephone: "+918428297982",
    },
    reservationFor: { "@type": "TaxiService", name: "City Cabs Chennai", url: "https://cabschennai.in" },
  };
  if (input.pickup) data.pickupLocation = { "@type": "Place", name: input.pickup };
  const date = /^\d{4}-\d{2}-\d{2}$/.test(input.pickupDate || "") ? input.pickupDate : null;
  const time = /^(\d{2}:\d{2})/.exec(input.pickupTime || "")?.[1] ?? null;
  if (date && time) data.pickupTime = `${date}T${time}:00+05:30`;
  if (input.dropoff) data.description = `Cab to ${input.dropoff}`;
  if (typeof input.fare === "number" && input.fare > 0) {
    data.totalPrice = String(input.fare);
    data.priceCurrency = "INR";
  }
  return data;
}

/** Script tag for the email head; "<" is escaped so no value can close the tag. */
export function buildReservationMarkup(input: ReservationInput): string {
  const json = JSON.stringify(buildReservationData(input)).replace(/</g, "\\u003c");
  return `<script type="application/ld+json">${json}</script>`;
}
