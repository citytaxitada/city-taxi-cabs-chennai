import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { ALL_INCLUSIVE_ROUTES } from "@/data/canonicalFacts";
import { EDGE_CORRIDORS } from "../../../supabase/functions/_shared/canonicalRates";
import { CANCELLATION_SHORT } from "@/data/cancellationPolicy";

const read = (p: string) => readFileSync(p, "utf8");
const airport = read("src/pages/AirportTransfers.tsx");
const reverse = read("src/data/reverseRouteContent.ts");
const whatsapp = read("supabase/functions/whatsapp-webhook/index.ts");

describe("Batch 2 fact corrections", () => {
  it("Gummidipoondi ↔ Chennai/Airport are not canonical all-inclusive routes", () => {
    const list = [...(ALL_INCLUSIVE_ROUTES as ReadonlySet<string>)];
    expect(list).not.toContain("GUMMIDIPOONDI_CHENNAI");
    expect(list).not.toContain("GUMMIDIPOONDI_AIRPORT");
  });

  it("no page calls the Gummidipoondi ₹1,800 / ₹2,800 fare inclusive", () => {
    const bad = /(₹1,800|₹2,800|₹7,500)[^'"]{0,160}(all[- ]inclusive|fully inclusive|inclusive of)/i;
    const gummi = [airport, reverse].flatMap((s) => s.split("\n")).filter((l) => /Gummidipoondi/.test(l) && !/Elavur/.test(l));
    expect(gummi.filter((l) => bad.test(l))).toEqual([]);
  });

  it("airport and city Tirupati are separate identities; city sedan is owner-pinned at ₹3,500 (2026-11-10)", () => {
    const air = EDGE_CORRIDORS.find((c) => c.id === "CHENNAI_AIRPORT_TIRUPATI");
    const city = EDGE_CORRIDORS.find((c) => c.id === "CHENNAI_TIRUPATI") as { sedan?: number; suv?: number } | undefined;
    expect(air?.sedan).toBe(3500);
    expect(city?.suv).toBe(5800);
    expect(city?.sedan).toBe(3500);
    expect((city as { allInclusive?: boolean })?.allInclusive).toBe(false);
  });

  it("Ponneri → airport has no unsupported fixed fare", () => {
    expect(airport).not.toMatch(/sedan ₹1,800 all-inclusive/);
    expect(airport).not.toMatch(/₹2,700/);
  });

  it("T1 has no airline list; T1/T4 Domestic, T2 International", () => {
    expect(airport).not.toMatch(/IndiGo, Air India Express, Akasa Air/);
    expect(airport).toMatch(/Terminal 1 \(T1\)<\/strong> — Domestic/);
    expect(airport).toMatch(/Terminal 4 \(T4\)<\/strong> — Domestic/);
    expect(airport).toMatch(/Terminal 2 \(T2\)<\/strong> — Anna International Terminal/);
  });

  it("WhatsApp cancellation reply matches the published policy page", () => {
    expect(CANCELLATION_SHORT).toMatch(/up to 6 hours/);
    expect(whatsapp).toMatch(/Free cancellation up to 6 hours before pickup/);
    expect(whatsapp).toMatch(/25% charge for no-shows/);
  });
});
