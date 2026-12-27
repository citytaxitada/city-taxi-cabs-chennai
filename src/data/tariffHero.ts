/**
 * /tariff hero copy — SHARED by the React page (src/pages/Tariff.tsx) and the
 * build-time prerender (scripts/vite-plugin-prerender.mjs loads this module
 * via ssrLoadModule). One string, two renderers → the static first paint and
 * the hydrated hero carry identical visible text, so hydration cannot swap in
 * a larger LCP paragraph. Every ₹ value is derived from the fare engine.
 */
import { ONEWAY_RATES, AIRPORT_SLABS } from "../lib/pricing";
import { CRYSTA_TARIFF_2026, HYCROSS_TARIFF_2026 } from "./premiumVehicleTariff2026";

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

export const TARIFF_HERO = {
  title: "2027 Chennai Taxi Cab Tariff & Rate Card | City Cabs",
  h1: "2027 Chennai Taxi Cab Tariff & Rate Card",
  intro:
    `Chennai taxi fare is ${inr(ONEWAY_RATES.sedan.perKm)}/km for a sedan and ${inr(ONEWAY_RATES.suv.perKm)}/km for an SUV on one-way outstation trips. ` +
    `Chennai Airport transfers start at ${inr(AIRPORT_SLABS.sedan[0].price)}, Innova Crysta rents at ${inr(CRYSTA_TARIFF_2026.outstation.perKm)}/km ` +
    `and Hycross at ${inr(HYCROSS_TARIFF_2026.outstation.perKm)}/km. These are City Cabs Chennai's published commercial rates.`,
  description:
    `2027 latest Chennai taxi cab tariff & rate card: sedan ${inr(ONEWAY_RATES.sedan.perKm)}/km, SUV ${inr(ONEWAY_RATES.suv.perKm)}/km, airport from ${inr(AIRPORT_SLABS.sedan[0].price)}, ` +
    `Crysta ${inr(CRYSTA_TARIFF_2026.outstation.perKm)}/km, Hycross ${inr(HYCROSS_TARIFF_2026.outstation.perKm)}/km, hourly packages.`,
} as const;

/** Tailwind classes of the hero paragraph; prerender mirrors them in inline CSS. */
export const TARIFF_HERO_INTRO_CLASS = "text-lg text-muted-foreground mb-6";
