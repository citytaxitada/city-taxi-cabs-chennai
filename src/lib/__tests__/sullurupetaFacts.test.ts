import { describe, it, expect } from "vitest";
import page from "../../pages/Sullurupeta.tsx?raw";
import prerender from "../../../scripts/vite-plugin-prerender.mjs?raw";
import llms from "../../../public/llms.txt?raw";
import {
  SULLURUPETA_CENTRAL as C,
  SULLURUPETA_AIRPORT as A,
  SULLURUPETA_FAQS,
  SULLURUPETA_META,
  ORR_OPTION,
} from "@/data/sullurupetaFacts";
import { PUBLISHED_PINS, PUBLISHED_DISTANCES, ALL_INCLUSIVE_ROUTES, PUBLISHED_DURATIONS_MIN } from "@/data/canonicalFacts";
import { pinnedFareFor } from "@/lib/pinnedFare";
import { reverseRouteMap } from "@/data/reverseRouteContent";
import { allRoutes } from "@/data/allRoutes";
import { clusterLegFacts } from "@/data/clusterLegFacts";

const rev = reverseRouteMap["sullurupeta-to-chennai-taxi"];

/** Every published text surface that talks about the corridor. */
const surfaces: Record<string, string> = {
  reverse: JSON.stringify({ ...rev, nearbyCoverage: undefined }), // nearby rows are other towns (Tada, Sri City)
  faqs: JSON.stringify(SULLURUPETA_FAQS),
  meta: JSON.stringify(SULLURUPETA_META),
  llmsLine: llms.split("\n").filter((l) => /sullur/i.test(l) && /Chennai (Central|Airport)/.test(l)).join("\n"),
  prerenderBlock: prerender.slice(prerender.indexOf("'/sullurupeta': {"), prerender.indexOf("// Patch 2:")),
  page,
};

describe("Sullurupeta canonical facts", () => {
  it("1–3 Central = 85 km, 3 hours, City route / NH-16", () => {
    expect(C.distanceKm).toBe(85);
    expect(C.durationMinutes).toBe(180);
    expect(C.route).toBe("City route via NH-16");
  });
  it("4–6 Airport = 95 km, 3 hours, City route / NH-16", () => {
    expect(A.distanceKm).toBe(95);
    expect(A.durationMinutes).toBe(180);
    expect(A.route).toBe("City route via NH-16");
  });
  it("7–11 fares and all-inclusive status", () => {
    for (const leg of [C, A]) {
      expect(leg.fares).toEqual({ sedan: 3500, suv: 4500, innova: 5000, crysta: 6000 });
      expect(leg.allInclusive).toBe(true);
    }
  });
  it("12–15 ORR optional, Nallur, up to ₹400, not in base fare", () => {
    expect(A.orrOption).toBe(ORR_OPTION);
    expect(ORR_OPTION.isMandatory).toBe(false);
    expect(ORR_OPTION.entryPoint).toBe("Nallur Toll Plaza");
    expect(ORR_OPTION.additionalChargeMax).toBe(400);
    expect(ORR_OPTION.includedInBaseFare).toBe(false);
    expect(C.orrOption).toBeUndefined();
    expect(A.fares.sedan).toBe(C.fares.sedan); // base fare unchanged by ORR
  });
  it("16–19 Central and Airport cannot swap distance or duration", () => {
    expect(C.directAnswer).toMatch(/Chennai Central is 85 km and approximately 3 hours/);
    expect(A.directAnswer).toMatch(/Chennai Airport is 95 km and approximately 3 hours/);
    expect(PUBLISHED_DISTANCES.SULLURUPETA_CHENNAI_CENTRAL).toBe(85);
    expect(PUBLISHED_DISTANCES.SULLURUPETA_AIRPORT).toBe(95);
    expect(PUBLISHED_DURATIONS_MIN.SULLURUPETA_CHENNAI_CENTRAL).toBe(180);
    expect(PUBLISHED_DURATIONS_MIN.SULLURUPETA_AIRPORT).toBe(180);
    for (const [name, text] of Object.entries(surfaces)) {
      expect(text, name).not.toMatch(/Chennai Central(?:(?!Airport|MAA| and )[^.]){0,40}\b95 km/);
      expect(text, name).not.toMatch(/(Chennai Airport|MAA)(?:(?!Central)[^.;|]){0,25}\b85 km/);
    }
  });
});

describe("No stale Sullurupeta values (20–22)", () => {
  const stale = [/\b80 km/, /₹3,200/, /₹3,700/, /₹5,500/, /1 ?h(r)? 45/, /2 ?h(r)? 15/, /2h 15m/, /\b2 hours\b/, /100 minutes/, /₹250 night/];
  for (const [name, text] of Object.entries(surfaces)) {
    it(`${name} contains no stale fare, distance or duration`, () => {
      // The /sullurupeta page also lists unrelated local legs (Sri City, Tirupati …);
      // only lines naming Chennai Central / Airport are checked there.
      const scoped = name === "page" || name === "prerenderBlock"
        ? text.split("\n").filter((l) => /Chennai (Central|Airport)|MAA/.test(l)).join("\n")
        : text;
      for (const re of stale) expect(scoped, `${name} ${re}`).not.toMatch(re);
    });
  }
  it("route datasets carry the canonical values", () => {
    const fwd = allRoutes.find((r) => r.id === "chennai-sullurupeta")!;
    expect(fwd.distance).toBe(85);
    expect(fwd.duration).toBe("3 hours");
    expect(fwd.sedanFare).toEqual({ min: 3500, max: 3500 });
    expect(fwd.suvFare).toEqual({ min: 4500, max: 4500 });
    const maa = clusterLegFacts.find((l) => l.from === "Sullurupeta" && /Airport/.test(l.to))!;
    const mas = clusterLegFacts.find((l) => l.from === "Sullurupeta" && /Central/.test(l.to))!;
    expect([maa.distance, maa.drive, maa.sedan, maa.suv, maa.innovaCrysta]).toEqual(["95 km", "3 hr", "₹3,500", "₹4,500", "₹6,000"]);
    expect([mas.distance, mas.drive, mas.sedan, mas.suv, mas.innovaCrysta]).toEqual(["85 km", "3 hr", "₹3,500", "₹4,500", "₹6,000"]);
  });
});

describe("Surfaces derive from the canonical source (23–29)", () => {
  it("23 visible /sullurupeta content renders the canonical direct answers", () => {
    expect(page).toMatch(/data-aeo-direct-answer/);
    expect(page).toMatch(/\{leg\.directAnswer\}/);
    expect(page).toMatch(/\[SULLURUPETA_CENTRAL, SULLURUPETA_AIRPORT\]/);
  });
  it("24 FAQ covers every required topic and matches the source", () => {
    const qs = SULLURUPETA_FAQS.map((f) => f.question + " " + f.answer).join("\n");
    for (const re of [/Central[\s\S]*85 km/, /Airport[\s\S]*95 km/, /3 hours/, /NH-16/, /Nallur Toll Plaza/, /up to ₹400/, /toll, permit, GST and driver charges are included/, /Ertiga\/Rumion/]) {
      expect(qs).toMatch(re);
    }
    expect(page).toMatch(/SULLURUPETA_FAQS\.map/);
    expect(page).toMatch(/"mainEntity": faqs\.map/);
    expect(rev.tldr).toBe(C.directAnswer);
  });
  it("25 metadata is canonical", () => {
    expect(SULLURUPETA_META.title.length).toBeLessThanOrEqual(60);
    expect(SULLURUPETA_META.description.length).toBeLessThanOrEqual(160);
    expect(SULLURUPETA_META.description).toMatch(/Central 85 km, Airport 95 km, about 3 hours/);
    expect(page).toMatch(/<title>\{SULLURUPETA_META\.title\}<\/title>/);
    expect(rev.metaTitle).toMatch(/Chennai Central .*₹3,500 .*85 km/);
  });
  it("26 JSON-LD offers come from the source and ORR is a separate add-on", () => {
    expect(page).toMatch(/price": String\(SULLURUPETA_CENTRAL\.fares\[v\.key\]\)/);
    expect(page).toMatch(/price": String\(SULLURUPETA_AIRPORT\.fares\[v\.key\]\)/);
    expect(page).toMatch(/"addOn"/);
    expect(page).not.toMatch(/"price": "2400"|minPrice": "2400"/);
    expect(rev.vehicleFares?.map((v) => v.fare)).toEqual(["3,500", "4,500", "5,000", "6,000"]);
  });
  it("27 prerender loads the canonical module for answers, meta and FAQs", () => {
    expect(prerender).toMatch(/ssrLoadModule\('\/src\/data\/sullurupetaFacts\.ts'\)/);
    expect(prerender).toMatch(/suf\.SULLURUPETA_CENTRAL\.directAnswer/);
    expect(prerender).toMatch(/suf\.SULLURUPETA_AIRPORT\.directAnswer/);
    expect(prerender).toMatch(/faqs: suf\.SULLURUPETA_FAQS/);
    expect(prerender).toMatch(/d\.metaTitle \?\?/);
  });
  it("28 llms.txt distinguishes Central 85 km / Airport 95 km with canonical fares", () => {
    const line = surfaces.llmsLine;
    expect(line).toMatch(/Chennai Central[^.]*: 85 km, approximately 3 hours/);
    expect(line).toMatch(/Chennai Airport[^.]*: 95 km, approximately 3 hours/);
    expect(line).toMatch(/Sedan ₹3,500; SUV \(Ertiga\/Rumion\) ₹4,500; Innova ₹5,000; Innova Crysta ₹6,000/);
    expect(line).toMatch(/Nallur Toll Plaza[^.]*up to ₹400/);
  });
  it("29 booking/quotation locks to the canonical fares", () => {
    for (const [to, km] of [["Chennai Central", 85], ["Chennai International Airport", 95]] as const) {
      for (const [v, fare] of [["sedan", 3500], ["suv", 4500], ["Innova", 5000], ["crysta", 6000]] as const) {
        expect(pinnedFareFor("Sullurupeta", to, v, "outstation-oneway")).toMatchObject({ total: fare, distanceKm: km, allInclusive: true });
        expect(pinnedFareFor(to, "Sullurpet", v, "airport_transfer")).toMatchObject({ total: fare, distanceKm: km });
      }
    }
    expect(PUBLISHED_PINS.SULLURUPETA_AIRPORT.sedan?.fare).toBe(3500);
    expect(ALL_INCLUSIVE_ROUTES.has("SULLURUPETA_CHENNAI_CENTRAL")).toBe(true);
    expect(ALL_INCLUSIVE_ROUTES.has("SULLURUPETA_AIRPORT")).toBe(true);
    // Gummidipoondi → Sullurupeta pins are untouched.
    expect(pinnedFareFor("Gummidipoondi", "Sullurupeta", "sedan")).toMatchObject({ total: 2200 });
  });
});

describe("Sullurupeta Tempo Traveller is not pinned to the sedan fare", () => {
  it("returns no fixed fare for tempo so the engine quotes it", async () => {
    const { pinnedFareFor } = await import("@/lib/pinnedFare");
    expect(pinnedFareFor("Chennai Central", "Sullurupeta", "tempo", "outstation_oneway")).toBeNull();
    expect(pinnedFareFor("Sullurupeta", "Chennai Airport", "tempo_traveller", "airport_transfer")).toBeNull();
  });
});
