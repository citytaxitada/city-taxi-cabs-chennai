/**
 * Owner-approved titles and descriptions for Chennai locality pages (2026-12-22).
 * LocalityPage.tsx and scripts/vite-plugin-prerender.mjs both read this map, so
 * the raw HTML and the loaded page stay byte-identical. Slugs not listed keep
 * the shared formula.
 */
import { CONFIRMED_AIRPORT_ROAD_KM, airportFaresForKm } from "./localityAirportFacts";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const velacheryKm = CONFIRMED_AIRPORT_ROAD_KM.velachery;
const velacheryFare = airportFaresForKm(velacheryKm);

export const LOCALITY_META: Record<string, { title: string; description: string }> = {
  velachery: {
    title: `Velachery Cab Service | Chennai Airport ${velacheryKm} km`,
    description: `Cabs in Velachery, Chennai. Chennai Airport (MAA) is ${velacheryKm} km by road: sedan ${inr(velacheryFare.sedan)}, SUV ${inr(velacheryFare.suv)}. Outstation cabs to Pondicherry and Tirupati on advance booking.`,
  },
  "t-nagar": {
    title: "T Nagar Taxi Service | Chennai Local Cab Hire",
    description: "Book local cabs in T. Nagar, Chennai for shopping, business and airport transfers. Outstation one-way drop taxis to Pondicherry, Bangalore and Tirupati.",
  },
  "anna-nagar": {
    title: "Anna Nagar Cab Booking | Chennai Outstation Taxi",
    description: "Local and outstation cabs from Anna Nagar, Chennai. Upfront fares for airport drops, city trips and one-way drop taxis to Vellore, Bangalore and Tirupati.",
  },
  mylapore: {
    title: "Mylapore Taxi Service | Temple & Airport Cabs",
    description: "Cab service in Mylapore, Chennai for Kapaleeshwarar temple visits, local travel and airport drops. One-way outstation taxis to Pondicherry and Mahabalipuram.",
  },
  guindy: {
    title: "Guindy Cab Service | Business & Airport Taxis",
    description: "Cab hire in Guindy, Chennai near Olympia Tech Park and Kathipara. Direct airport transfers and outstation drop taxis to Sri City, Kanchipuram and Pondicherry.",
  },
};
