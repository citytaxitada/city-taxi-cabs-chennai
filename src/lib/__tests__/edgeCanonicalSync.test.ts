import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import {
  EDGE_RATES, EDGE_AIRPORT_SLABS, EDGE_AIRPORT_SUV_FROM, EDGE_TERMINALS,
  EDGE_AIRPORT_CHARGE_DISCLOSURE, EDGE_CORRIDORS,
  chatbotPricingBlock, whatsappFareReply, whatsappAirportReply,
} from "../../../supabase/functions/_shared/canonicalRates";
import { ONEWAY_RATES, ROUNDTRIP_RATES, AIRPORT_SLABS } from "@/lib/pricing";
import { PUBLISHED_PINS, PUBLISHED_DISTANCES, ALL_INCLUSIVE_ROUTES } from "@/data/canonicalFacts";
import { HYCROSS_TARIFF_2026 } from "@/data/premiumVehicleTariff2026";
import { OWNER_DIRECTIONAL_FARES } from "@/data/ownerDirectionalFares";
import { MAA_TERMINALS, AIRPORT_CHARGE_DISCLOSURE } from "@/data/airportFacts";

const read = (p: string) => readFileSync(p, "utf8");

describe("edge-function canonical mirror stays in sync", () => {
  it("per-km rates match the pricing engine", () => {
    for (const v of ["sedan", "suv", "crysta", "tempo"] as const) {
      expect(EDGE_RATES.oneWay[v]).toBe(ONEWAY_RATES[v].perKm);
      expect(EDGE_RATES.roundTrip[v]).toBe(ROUNDTRIP_RATES[v].perKm);
    }
    expect(EDGE_RATES.oneWay.sedan).toBe(15);
    expect(EDGE_RATES.roundTrip.suv).toBe(18);
    expect(EDGE_RATES.hycrossPerKm).toBe(HYCROSS_TARIFF_2026.outstation.perKm);
  });

  it("airport minimums are ₹800 up to 15 km and ₹1,000 for 15–20 km", () => {
    expect(EDGE_AIRPORT_SLABS[0]).toEqual({ maxKm: 15, sedan: 800 });
    expect(EDGE_AIRPORT_SLABS[1]).toEqual({ maxKm: 20, sedan: 1000 });
    expect(AIRPORT_SLABS.sedan[0]).toEqual({ maxKm: 15, price: 800 });
    expect(AIRPORT_SLABS.sedan[1]).toEqual({ maxKm: 20, price: 1000 });
    expect(EDGE_AIRPORT_SUV_FROM).toBe(AIRPORT_SLABS.suv[0].price);
  });

  it("terminals: T1 and T4 domestic, T2 international", () => {
    for (const t of MAA_TERMINALS) expect(EDGE_TERMINALS[t.code]).toBe(t.traffic);
    expect(EDGE_TERMINALS.T4).toBe("Domestic");
    expect(EDGE_AIRPORT_CHARGE_DISCLOSURE).toBe(AIRPORT_CHARGE_DISCLOSURE);
  });

  it("corridor fares, distances and inclusion flags match canonical pins", () => {
    for (const c of EDGE_CORRIDORS) {
      // Forward-only owner fares (e.g. Chennai → Vellore Sedan) mirror ownerDirectionalFares.ts.
      const owner = (OWNER_DIRECTIONAL_FARES as Record<string, { sedan: number; suv?: number; distanceKm: number; allInclusive: boolean }>)[c.id];
      if (owner) {
        expect([c.sedan, c.suv, c.km, c.allInclusive]).toEqual([owner.sedan, owner.suv, owner.distanceKm, owner.allInclusive]);
        continue;
      }
      expect(c.sedan).toBe(PUBLISHED_PINS[c.id]?.sedan?.fare);
      expect(c.suv).toBe(PUBLISHED_PINS[c.id]?.suv?.fare);
      expect(c.km).toBe(PUBLISHED_DISTANCES[c.id]);
      expect(c.allInclusive).toBe(ALL_INCLUSIVE_ROUTES.has(c.id));
    }
  });
});

describe("chatbot and WhatsApp replies", () => {
  it("WhatsApp fare reply quotes canonical rates, never ₹12/₹15 sedan/SUV", () => {
    const r = whatsappFareReply();
    expect(r).toContain("Sedan: ₹15/km one-way · ₹14/km round trip");
    expect(r).toContain("SUV: ₹22/km one-way · ₹18/km round trip");
    expect(r).toContain("₹800 up to 15 km · ₹1,000 for 15–20 km");
    expect(r).not.toMatch(/₹12\/km/);
  });

  it("WhatsApp airport reply labels T4 domestic and discloses parking in the quote", () => {
    const r = whatsappAirportReply();
    expect(r).toContain("Terminal 1 & Terminal 4: Domestic");
    expect(r).toContain("Terminal 2: International");
    expect(r).toContain(AIRPORT_CHARGE_DISCLOSURE);
  });

  it("chatbot block carries pinned fares and never calls Gummidipoondi all-inclusive", () => {
    const b = chatbotPricingBlock();
    expect(b).toContain("Chennai to Gummidipoondi: 60 km | Sedan ₹1,800 | SUV ₹2,800 (fixed one-way fare; inclusions confirmed in the quotation)");
    expect(b).toContain("Chennai to Bengaluru: 330 km | Sedan ₹6,500 | SUV ₹9,500 (fixed one-way fare, all-inclusive)");
    expect(b).toContain("Terminal 1 and Terminal 4 are Domestic; Terminal 2 is International");
  });

  it("edge function sources hold no retired rates", () => {
    const chat = read("supabase/functions/chatbot/index.ts");
    const wa = read("supabase/functions/whatsapp-webhook/index.ts");
    expect(wa).not.toMatch(/₹12\/km|SUV: ₹15\/km/);
    expect(chat).not.toMatch(/Sedan 14 Rupees per km|SUV 20 Rupees per km|0-10 km: 700|Gummidipoondi: 55 km|Bangalore: 350 km|from 18 Rupees\/km/);
  });

  it("airport page labels Terminal 4 domestic", () => {
    const page = read("src/pages/AirportTransfers.tsx");
    expect(page).not.toMatch(/Terminal 4 \(T4\)<\/strong> — International/);
    expect(page).toContain("Terminal 4 (T4)</strong> — Domestic");
  });
});
