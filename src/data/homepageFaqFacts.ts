/**
 * Homepage FAQ — single source of truth (14–16 direct answers).
 *
 * Read by the homepage FAQ component (visible accordion + FAQPage JSON-LD) and
 * by the prerender plugin (static no-JavaScript FAQ section + static
 * FAQPage JSON-LD), so the raw HTML and the hydrated page publish identical
 * answers. Every fare and airport figure is read from a canonical module —
 * never type a number here.
 */
import { PUBLISHED_PINS } from "./canonicalFacts";
import { TIRUPATI_PACKAGE_SUMMARY } from "./tirupatiPackageFacts";
import { BANGALORE_DIRECT_ANSWER } from "./bangaloreFacts";
import { businessFacts } from "./businessFacts";
import {
  MAA_TERMINAL_SUMMARY,
  MAA_PICKUP_GUIDANCE,
  MAA_PRM_EXCEPTION,
  MAA_FLIGHT_MONITORING,
  MAA_AVAILABILITY,
  MAA_WAITING_SUMMARY,
  MAA_WAITING_OVERAGE,
  MAA_PICKUP_ACCESS_CHARGE,
  MAA_DROP_ACCESS_CHARGE,
  MAA_PLACARD_POLICY,
} from "./airportFacts";

export interface HomepageFaqItem {
  question: string;
  answer: string;
}
export interface HomepageFaqGroup {
  category: string;
  items: HomepageFaqItem[];
}

const inr = (n: number | undefined) => (n == null ? "" : `₹${n.toLocaleString("en-IN")}`);
const pin = (route: string, v: "sedan" | "suv" | "crysta" | "tempo") => inr(PUBLISHED_PINS[route]?.[v]?.fare);

export const HOMEPAGE_FAQ_GROUPS: HomepageFaqGroup[] = [
  {
    category: "Pricing",
    items: [
      {
        question: "What is the one-way cab fare from Chennai city to Tirupati?",
        answer: `Chennai city to Tirupati one-way drop: Sedan ${pin("CHENNAI_TIRUPATI", "sedan")}, SUV (Ertiga/Carens) ${pin("CHENNAI_TIRUPATI", "suv")}. Toll, Andhra Pradesh permit and driver bata follow the city-origin quotation shared before you confirm.`,
      },
      {
        question: "What is the cab fare from Chennai Airport to Tirupati?",
        answer: `Chennai Airport (MAA) to Tirupati one-way transfer, inclusive of all charges: Sedan ${pin("CHENNAI_AIRPORT_TIRUPATI", "sedan")}, SUV ${pin("CHENNAI_AIRPORT_TIRUPATI", "suv")}, Innova Crysta ${pin("CHENNAI_AIRPORT_TIRUPATI", "crysta")}, Tempo Traveller ${pin("CHENNAI_AIRPORT_TIRUPATI", "tempo")}. This is a separate product from the city-origin fare.`,
      },
      {
        question: "What is the cab fare from Chennai Airport to Tirumala?",
        answer: `Chennai Airport (MAA) to Tirumala one-way transfer, inclusive of all charges: Sedan ${pin("CHENNAI_AIRPORT_TIRUMALA", "sedan")}, SUV ${pin("CHENNAI_AIRPORT_TIRUMALA", "suv")}, Innova Crysta ${pin("CHENNAI_AIRPORT_TIRUMALA", "crysta")}, Tempo Traveller ${pin("CHENNAI_AIRPORT_TIRUMALA", "tempo")}.`,
      },
      {
        question: "How much is the Tirupati one-day darshan package from Chennai?",
        answer: `${TIRUPATI_PACKAGE_SUMMARY} Any ancillary inclusions are itemised in the written quotation.`,
      },
      {
        question: "What is the one-way cab fare from Chennai to Pondicherry?",
        answer: `Chennai or Chennai Airport to Pondicherry, 150 km via ECR, one-way and inclusive of airport parking, toll and interstate permit: Sedan ${pin("CHENNAI_PONDICHERRY", "sedan")}, SUV ${pin("CHENNAI_PONDICHERRY", "suv")}, Innova Crysta ${pin("CHENNAI_PONDICHERRY", "crysta")}. The same fares apply from Pondicherry to Chennai.`,
      },
      {
        question: "What is the one-way cab fare from Chennai to Bangalore?",
        answer: BANGALORE_DIRECT_ANSWER,
      },
      {
        question: "What are the Gummidipoondi cab fares?",
        answer: `Gummidipoondi ↔ Chennai one-way: Sedan ${pin("GUMMIDIPOONDI_CHENNAI", "sedan")}, SUV ${pin("GUMMIDIPOONDI_CHENNAI", "suv")}, Tempo Traveller ${pin("GUMMIDIPOONDI_CHENNAI", "tempo")} (no interstate permit on this Tamil Nadu route; inclusions are confirmed in your written quotation). Gummidipoondi ↔ Chennai Airport: Sedan ${pin("GUMMIDIPOONDI_AIRPORT", "sedan")}, SUV ${pin("GUMMIDIPOONDI_AIRPORT", "suv")}.`,
      },
    ],
  },
  {
    category: "Airport",
    items: [
      {
        question: "Where do I meet my cab at Chennai Airport?",
        answer: `${MAA_PICKUP_GUIDANCE} This West MLCP arrangement has been in place since the Airports Authority of India change of July 2024. ${MAA_PRM_EXCEPTION}`,
      },
      {
        question: "Which Chennai Airport terminal is domestic and which is international?",
        answer: MAA_TERMINAL_SUMMARY,
      },
      {
        question: "How long will the driver wait at Chennai Airport, and what does extra waiting cost?",
        answer: `${MAA_FLIGHT_MONITORING} ${MAA_WAITING_SUMMARY} ${MAA_WAITING_OVERAGE}`,
      },
      {
        question: "Are airport parking and toll charges included?",
        answer: `${MAA_PICKUP_ACCESS_CHARGE} ${MAA_DROP_ACCESS_CHARGE}`,
      },
      {
        question: "Can I get meet and greet with a name board at Chennai Airport?",
        answer: MAA_PLACARD_POLICY,
      },
    ],
  },
  {
    category: "Booking",
    items: [
      {
        question: "Is City Cabs available 24/7?",
        answer: `${MAA_AVAILABILITY} Human dispatch and support run 05:00–22:00; from 22:01 to 04:59 AI support answers enquiries. The quoted price is the final price; if anything changes, the City Cabs team informs you upfront.`,
      },
      {
        question: "How do I book a cab with City Cabs Chennai?",
        answer: `Book on the homepage booking form for a fare quote, call ${businessFacts.phone} or WhatsApp ${businessFacts.whatsapp}. Driver and vehicle details are shared before pickup after the booking is confirmed.`,
      },
    ],
  },
  {
    category: "Payments & Invoice",
    items: [
      {
        question: "Do you provide GST invoices?",
        answer: "GST invoices are generated upon request for personal and corporate bookings.",
      },
    ],
  },
];

export const HOMEPAGE_FAQS: HomepageFaqItem[] = HOMEPAGE_FAQ_GROUPS.flatMap((g) => g.items);
