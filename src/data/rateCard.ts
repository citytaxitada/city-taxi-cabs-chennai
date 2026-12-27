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
  /** Shown on /tariff and in the PDF. Government references checked 2026-12-27. */
  disclaimer:
    "This is the independently published commercial tariff of City Cabs Chennai, a private operator in Chennai, Tamil Nadu. It is not a Government of Tamil Nadu gazette notification, not a government-approved fare schedule and not a statutory fare order. Fares may be revised; the fare for a trip is the one confirmed in the written quotation before travel, together with the vehicle category, inclusions and any applicable extras.",
  regulatory:
    "G.O. (Ms) No. 366, Home (Transport-I) Department, dated 27 October 2026 (Tamil Nadu Government Gazette Extraordinary No. 466) fixes fares for contract carriage auto rickshaws only; it does not fix private taxi or tourist cab fares. Rule 169-A of the Tamil Nadu Motor Vehicles Rules, 1989 sets out the guiding principles for granting tourist motor cab and tourist maxi cab permits.",
  references: [
    { label: "Tamil Nadu Government Gazette Extraordinary No. 466 — G.O. (Ms) No. 366, 27 October 2026", href: "https://www.stationeryprinting.tn.gov.in/extraordinary/2026/466_Ex_II_2_2026.pdf" },
    { label: "State Transport Authority, Chennai — revised auto rickshaw fare notice", href: "https://tnsta.gov.in/whatsnew/whatsnew_tn_8fDPIHO_2026_11_02.pdf" },
    { label: "Motor Vehicles Act, 1988 — India Code", href: "https://www.indiacode.nic.in/handle/123456789/1798" },
    { label: "Tamil Nadu State Transport Authority", href: "https://tnsta.gov.in/" },
    { label: "Parivahan Sewa — vehicle and permit verification", href: "https://parivahan.gov.in/" },
  ],
  summary:
    "A three-page PDF with Chennai Airport transfer rates, local hourly packages for Sedan, SUV, Innova Crysta, Innova Hycross and Tempo Traveller, outstation per-km rates, vehicle categories, optional service charges and the fare conditions.",
} as const;
