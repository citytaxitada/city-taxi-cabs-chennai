/**
 * 2027 private rate card (PDF) — one place for its address and wording, used by
 * the /tariff page, its FAQ and the prerendered /tariff section.
 * The PDF itself is built from the same owner-confirmed figures as the fare
 * engine by scripts/build-rate-card-pdf.py and is checked into public/downloads.
 */
export const RATE_CARD_2027 = {
  href: "/downloads/city-cabs-chennai-2027-tariff-rate-card.pdf",
  fileName: "city-cabs-chennai-2027-tariff-rate-card.pdf",
  title: "2027 City Cabs Chennai Private Taxi Tariff & Rate Card",
  tagline: "Urban Rides, Seamless Journeys",
  linkLabel: "Download the 2027 rate card (PDF)",
  notice:
    "This is City Cabs Chennai's own private rate card. It is not a government-approved or government-notified taxi fare list.",
  summary:
    "A three-page PDF with Chennai Airport transfer rates, local hourly packages for Sedan, SUV, Innova Crysta, Innova Hycross and Tempo Traveller, outstation per-km rates, vehicle categories, optional service charges and the fare conditions.",
} as const;
