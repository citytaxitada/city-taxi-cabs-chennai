import { describe, it, expect } from "vitest";
import sriCitySrc from "../../pages/SriCity.tsx?raw";
import airportSrc from "../../pages/AirportTransfers.tsx?raw";
import prerenderSrc from "../../../scripts/vite-plugin-prerender.mjs?raw";
import sitemapSrc from "../../../scripts/generate-sitemaps.mjs?raw";
import { buildGummidipoondiServiceNodes, GUMMIDIPOONDI_FARE_ROWS } from "@/data/gummidipoondiSchema";
import { getForwardRouteKnowledge } from "@/data/forwardRouteKnowledge";
import { blogPosts } from "@/data/blogPosts";

const files: Record<string, string> = {
  "src/pages/SriCity.tsx": sriCitySrc,
  "src/pages/AirportTransfers.tsx": airportSrc,
  "scripts/vite-plugin-prerender.mjs": prerenderSrc,
  "scripts/generate-sitemaps.mjs": sitemapSrc,
};
const read = (p: string) => files[p];

describe("Gummidipoondi discovery links", () => {
  it("/sri-city has the 32 km statement linked to the hub", () => {
    expect(read("src/pages/SriCity.tsx")).toMatch(/<Link to="\/gummidipoondi"[^>]*>Gummidipoondi<\/Link> ↔ Sri City: 32 km/);
  });
  it("/airport-transfers links the hub", () => {
    expect(read("src/pages/AirportTransfers.tsx")).toContain('<Link to="/gummidipoondi"');
  });
  it("forward route links the hub", () => {
    expect(getForwardRouteKnowledge("chennai-to-gummidipoondi-taxi")?.hubLink?.href).toBe("/gummidipoondi");
  });
  it("blog post links the hub", () => {
    const post = blogPosts.find((p) => p.slug === "essential-tips-outstation-travel-from-chennai");
    expect(post?.relatedRoutes.some((r) => r.href === "/gummidipoondi")).toBe(true);
  });
});

describe("Gummidipoondi schema", () => {
  const nodes = buildGummidipoondiServiceNodes();
  it("has TaxiService + Service with organization provider", () => {
    expect(nodes.map((n) => n["@type"])).toEqual(["TaxiService", "Service"]);
    for (const n of nodes) expect(n.provider).toEqual({ "@id": "https://cabschennai.in/#organization" });
  });
  it("introduces no LocalBusiness / address / phone", () => {
    const json = JSON.stringify(nodes);
    expect(json).not.toMatch(/LocalBusiness|PostalAddress|address|telephone/);
  });
  it("prerender plugin injects the shared nodes", () => {
    const src = read("scripts/vite-plugin-prerender.mjs");
    expect(src).toContain("buildGummidipoondiServiceNodes()");
    expect(src).toContain("meta.schemaNodes");
  });
  it("canonical fares unchanged", () => {
    const f = Object.fromEntries(GUMMIDIPOONDI_FARE_ROWS.map((r) => [r.to, [r.distance, r.sedan, r.suv]]));
    const n = (v: unknown) => Number(String(v ?? "").replace(/[^\d]/g, ""));
    const exp: Record<string, [number, number]> = {
      "Chennai (city)": [1800, 2800], "Chennai Airport (MAA)": [1800, 2800], "Sri City": [1500, 2500],
      Ponneri: [1000, 1600], Sullurupeta: [2200, 3300], "Sullurupeta Railway Station (SPE)": [2200, 3300],
      Nellore: [3800, 5200], Tirupati: [3800, 6000], Tirumala: [4200, 6600],
    };
    for (const [k, [s, u]] of Object.entries(exp)) {
      expect(n(f[k][1])).toBe(s);
      expect(n(f[k][2])).toBe(u);
    }
    expect(String(f["Sri City"][0])).toMatch(/^32/);
    expect(String(f["Tada"][0])).toMatch(/^24/);
    expect(String(f["Ponneri"][0])).toMatch(/^22/);
    expect(String(f["Sullurupeta"][0])).toMatch(/^32/);
    expect(String(f["Nellore"][0])).toMatch(/^110/);
    expect(String(f["Tirupati"][0])).toMatch(/^114/);
    expect(String(f["Tirumala"][0])).toMatch(/^134/);
  });
});

describe("Sitemap placement", () => {
  it("forward route listed once in the priority set", () => {
    const src = read("scripts/generate-sitemaps.mjs");
    expect(src.match(/'\/chennai-to-gummidipoondi-taxi'/g)?.length).toBe(1);
  });
});
