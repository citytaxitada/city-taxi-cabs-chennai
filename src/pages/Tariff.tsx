import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { trackEvent } from "@/lib/funnelTelemetry";
import Header from "@/components/Header";
const Footer = lazy(() => import("@/components/Footer"));
import PageStickyNav from "@/components/PageStickyNav";
import SocialShare from "@/components/SocialShare";
import SEOHead from "@/components/SEOHead";
import { buildFleetItemList } from "@/data/fleetSchemas";
import InterstateNoticeBanner from "@/components/InterstateNoticeBanner";
import { ONEWAY_RATES, ROUNDTRIP_RATES, LOCAL_PACKAGES, LOCAL_PACKAGE_STEP, LOCAL_QUOTE_ON_REQUEST, resolveLocalPackageProgression, AIRPORT_SLABS, calculateFare, type FareVehicle } from "@/lib/pricing";
import { FLEET_CATEGORIES } from "@/data/vehicleCapacity";
import { LOCAL_PROGRESSION_TEXT, LOCAL_BOOKING_FORM_NOTE, LOCAL_PACKAGE_ROWS, LOCAL_CAPACITY, OUTSTATION_SCOPES } from "@/data/tariffLocalSummary";
import { CANCELLATION_SUMMARY } from "@/data/cancellationPolicy";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { serializeGraph } from "@/lib/schemaSerializer";
import { pinnedFareFor } from "@/lib/pinnedFare";
import { RATE_CARD_2027 } from "@/data/rateCard";
import { PUBLISHED_PINS, ALL_INCLUSIVE_ROUTES } from "@/data/canonicalFacts";
import { TARIFF_HERO, TARIFF_HERO_INTRO_CLASS } from "@/data/tariffHero";
import {
  PREMIUM_TARIFFS,
  PREMIUM_CHARGEABLE_NOTE,
  PREMIUM_EXTRAS_WINDOW,
  PREMIUM_PERMIT_STATES,
  CRYSTA_TARIFF_2026,
  HYCROSS_TARIFF_2026,
} from "@/data/premiumVehicleTariff2026";
import {
  Phone,
  MessageCircle,
  Car,
  MapPin,
  Clock,
  IndianRupee,
  Users,
  Briefcase,
  Info,
  CheckCircle,
} from "lucide-react";
import { SITE_CONTENT_REVISED } from "@/data/contentRevision";

// ─── SINGLE SOURCE OF TRUTH — every ₹ derived from `src/lib/pricing.ts` ───
// Editing SUV from 22 → 23 requires ONE change in pricing.ts; every number
// on this page re-derives automatically.

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

// Airport slabs — reformatted from the engine's AIRPORT_SLABS map.
const airportTransferSlabs = (() => {
  const distances = Array.from(
    new Set([...AIRPORT_SLABS.sedan, ...AIRPORT_SLABS.suv, ...AIRPORT_SLABS.crysta, ...AIRPORT_SLABS.tempo].map((s) => s.maxKm))
  ).sort((a, b) => a - b);
  const priceFor = (v: FareVehicle, km: number) => {
    const slab = AIRPORT_SLABS[v].find((s) => km <= s.maxKm) ?? AIRPORT_SLABS[v].slice(-1)[0];
    return inr(slab.price);
  };
  return distances.map((km) => ({
    distance: `0-${km} km`,
    sedan: priceFor("sedan", km),
    suv: priceFor("suv", km),
    crysta: priceFor("crysta", km),
    tempo: priceFor("tempo", km),
  }));
})();

const owMinFare = (v: FareVehicle) => {
  const r = ONEWAY_RATES[v];
  return Math.max(r.minBillableKm, r.garageBufferKm) * r.perKm + r.driverBata + r.margin;
};

const outstationOnewayPricing: {
  vehicle: string; baseKm: string; basePrice: string; extraKm: string; driverBata: string; margin: string; pax: string; formula: string;
}[] = [
  {
    vehicle: "Sedan (Swift Dzire, Aura, Etios)",
    baseKm: `${ONEWAY_RATES.sedan.minBillableKm} km`,
    basePrice: inr(owMinFare("sedan")),
    extraKm: `${inr(ONEWAY_RATES.sedan.perKm)}/km`,
    driverBata: `${inr(ONEWAY_RATES.sedan.driverBata)}/day`,
    margin: inr(ONEWAY_RATES.sedan.margin),
    pax: "4",
    formula: `${ONEWAY_RATES.sedan.minBillableKm} × ${ONEWAY_RATES.sedan.perKm} + ${ONEWAY_RATES.sedan.driverBata} + ${ONEWAY_RATES.sedan.margin}`,
  },
  {
    vehicle: "SUV (Innova, Ertiga, Rumion)",
    baseKm: `${ONEWAY_RATES.suv.minBillableKm} km`,
    basePrice: inr(owMinFare("suv")),
    extraKm: `${inr(ONEWAY_RATES.suv.perKm)}/km`,
    driverBata: `${inr(ONEWAY_RATES.suv.driverBata)}/day`,
    margin: inr(ONEWAY_RATES.suv.margin),
    pax: "6/7",
    formula: `${ONEWAY_RATES.suv.minBillableKm} × ${ONEWAY_RATES.suv.perKm} + ${ONEWAY_RATES.suv.driverBata} + ${ONEWAY_RATES.suv.margin}`,
  },
  {
    vehicle: "Toyota Innova Crysta",
    baseKm: `${ONEWAY_RATES.crysta.minBillableKm} km`,
    basePrice: inr(owMinFare("crysta")),
    extraKm: `${inr(ONEWAY_RATES.crysta.perKm)}/km`,
    driverBata: `${inr(ONEWAY_RATES.crysta.driverBata)}/day`,
    margin: `${inr(ONEWAY_RATES.crysta.margin)} (Premium)`,
    pax: "6/7",
    formula: `${ONEWAY_RATES.crysta.minBillableKm} × ${ONEWAY_RATES.crysta.perKm} + ${ONEWAY_RATES.crysta.driverBata} + ${ONEWAY_RATES.crysta.margin}`,
  },
  {
    vehicle: "Tempo Traveller (12 Seater)",
    baseKm: "Round-Trip Only",
    basePrice: "Auto Round-Trip",
    extraKm: `${inr(ONEWAY_RATES.tempo.perKm)}/km`,
    driverBata: `${inr(ONEWAY_RATES.tempo.driverBata)}/day`,
    margin: inr(ONEWAY_RATES.tempo.margin),
    pax: "12",
    formula: `(dist × 2 + ${ONEWAY_RATES.tempo.garageBufferKm}) × ${ONEWAY_RATES.tempo.perKm} + ${ONEWAY_RATES.tempo.driverBata} + ${ONEWAY_RATES.tempo.margin}`,
  },
];

const outstationRoundtripPricing = [
  {
    vehicle: "Sedan (Swift Dzire, Aura, Etios)",
    baseKmDay: `${ROUNDTRIP_RATES.sedan.minKmPerDay} km/day`,
    perKm: `${inr(ROUNDTRIP_RATES.sedan.perKm)}/km`,
    driverBata: `${inr(ROUNDTRIP_RATES.sedan.driverBata)}/day`,
    margin: inr(ROUNDTRIP_RATES.sedan.margin),
    garage: `${ROUNDTRIP_RATES.sedan.garageBufferKm} km`,
    pax: "4",
  },
  {
    vehicle: "SUV (Innova, Ertiga, Rumion)",
    baseKmDay: `${ROUNDTRIP_RATES.suv.minKmPerDay} km/day`,
    perKm: `${inr(ROUNDTRIP_RATES.suv.perKm)}/km`,
    driverBata: `${inr(ROUNDTRIP_RATES.suv.driverBata)}/day`,
    margin: inr(ROUNDTRIP_RATES.suv.margin),
    garage: `${ROUNDTRIP_RATES.suv.garageBufferKm} km`,
    pax: "6/7",
  },
  {
    vehicle: "Toyota Innova Crysta",
    baseKmDay: `${ROUNDTRIP_RATES.crysta.minKmPerDay} km/day`,
    perKm: `${inr(ROUNDTRIP_RATES.crysta.perKm)}/km`,
    driverBata: `${inr(ROUNDTRIP_RATES.crysta.driverBata)}/day`,
    margin: `${inr(ROUNDTRIP_RATES.crysta.margin)} (Premium)`,
    garage: `${ROUNDTRIP_RATES.crysta.garageBufferKm} km`,
    pax: "6/7",
  },
  {
    vehicle: "Tempo Traveller (12 Seater)",
    baseKmDay: `${ROUNDTRIP_RATES.tempo.minKmPerDay} km/day`,
    perKm: `${inr(ROUNDTRIP_RATES.tempo.perKm)}/km`,
    driverBata: `${inr(ROUNDTRIP_RATES.tempo.driverBata)}/day`,
    margin: inr(ROUNDTRIP_RATES.tempo.margin),
    garage: `${ROUNDTRIP_RATES.tempo.garageBufferKm} km`,
    pax: "12",
  },
];

const localPackagePricing = Object.entries(LOCAL_PACKAGES).map(([key, p]) => {
  const [hrs, km] = key.split("-");
  return {
    package: `${hrs.replace("hr", " Hours")} ${km.toUpperCase()}`,
    sedan: inr(p.sedan),
    suv: inr(p.suv),
    tempo: p.tempo != null ? inr(p.tempo) : LOCAL_QUOTE_ON_REQUEST,
  };
});

// Schema offers — scopes come from OUTSTATION_SCOPES / LOCAL_PACKAGE_ROWS so
// every structured price states its trip type and minimum-distance basis.
const SCHEMA_VEHICLE_LABEL = { sedan: "Sedan", suv: "SUV", crysta: "Innova Crysta", tempo: "Tempo Traveller" } as const;
const perKmOffer = (name: string, perKm: number, description: string) => ({
  "@type": "Offer",
  name,
  description,
  url: "https://cabschennai.in/tariff",
  seller: { "@id": "https://cabschennai.in/#organization" },
  priceCurrency: "INR",
  price: String(perKm),
  priceSpecification: {
    "@type": "UnitPriceSpecification",
    price: String(perKm),
    priceCurrency: "INR",
    unitText: "per kilometer",
    referenceQuantity: { "@type": "QuantitativeValue", value: "1", unitCode: "KMT" },
    description,
  },
  availability: "https://schema.org/InStock",
});
function outstationOffers(v: keyof typeof OUTSTATION_SCOPES) {
  const s = OUTSTATION_SCOPES[v];
  const label = SCHEMA_VEHICLE_LABEL[v];
  const out: ReturnType<typeof perKmOffer>[] = [];
  if (s.oneWay) {
    out.push(perKmOffer(`${label} one-way outstation taxi`, s.oneWay.perKm,
      `One-way outstation taxi — ${inr(s.oneWay.perKm)} per km, minimum ${s.oneWay.minKm} km billable.`));
  }
  out.push(perKmOffer(`${label} round-trip outstation taxi`, s.roundTrip.perKm,
    `Round-trip outstation taxi — ${inr(s.roundTrip.perKm)} per km, minimum ${s.roundTrip.minKmPerDay} km per day.`));
  return out;
}
const localPackageOffers = LOCAL_PACKAGE_ROWS.map((r) => ({
  "@type": "Offer",
  "@id": `https://cabschennai.in/tariff#local-${r.id}`,
  name: `Local ${r.vehicle} — ${r.hours} Hours / ${r.km} km`,
  description: `Chennai local car rental with driver: ${r.vehicle}, ${r.hours} hours / ${r.km} km for ${inr(r.price)}. ${r.note}.`,
  url: "https://cabschennai.in/tariff#local-chennai",
  seller: { "@id": "https://cabschennai.in/#organization" },
  price: String(r.price),
  priceCurrency: "INR",
  eligibleDuration: { "@type": "QuantitativeValue", value: r.hours, unitCode: "HUR" },
  availability: "https://schema.org/InStock",
}));

const localFullDay = (["sedan", "suv"] as const).map((id) => ({
  id,
  label: id === "sedan" ? "Sedan" : "SUV",
  models: FLEET_CATEGORIES[id].models.slice(0, 3).join(" / ") + " or similar",
  pax: FLEET_CATEGORIES[id].recommendedPassengers,
  base: LOCAL_PACKAGES["12hr-120km"][id],
  step: LOCAL_PACKAGE_STEP[id],
}));

// Popular routes — pinned rows show owner-published fixed fares from
// PUBLISHED_PINS (canonicalFacts.ts); unpinned rows derive from calculateFare().
// Distances match allRoutes.ts / PUBLISHED_DISTANCES — never a hand-typed km.
interface PopularRouteRow {
  route: string;
  from: string;
  to: string;
  slug: string;
  km: number;
  /** Canonical route identity in PUBLISHED_PINS, when the owner has pinned fares. */
  pinRouteId?: string;
}
const routeDistances: PopularRouteRow[] = [
  { route: "Chennai to Pondicherry",   from: "Chennai", to: "Pondicherry", slug: "chennai-to-pondicherry-taxi", km: 150, pinRouteId: "CHENNAI_PONDICHERRY" },
  { route: "Chennai to Tirupati",      from: "Chennai", to: "Tirupati",    slug: "chennai-to-tirupati-taxi",    km: 160, pinRouteId: "CHENNAI_TIRUPATI" },
  { route: "Chennai to Bangalore",     from: "Chennai", to: "Bangalore",   slug: "chennai-to-bangalore-taxi",   km: 330, pinRouteId: "CHENNAI_BANGALORE" },
  { route: "Chennai to Vellore",       from: "Chennai", to: "Vellore",     slug: "chennai-to-vellore-taxi",     km: 140 },
  { route: "Chennai to Sri City, Krea University", from: "Chennai", to: "Sri City", slug: "sri-city", km: 90, pinRouteId: "MAS_SRI_CITY" },
  { route: "Chennai to Gummidipoondi", from: "Chennai", to: "Gummidipoondi", slug: "gummidipoondi", km: 60, pinRouteId: "GUMMIDIPOONDI_CHENNAI" },
  { route: "Gummidipoondi to Sri City", from: "Gummidipoondi", to: "Sri City", slug: "gummidipoondi", km: 32, pinRouteId: "GUMMIDIPOONDI_SRI_CITY" },
  { route: "Gummidipoondi to Ponneri", from: "Gummidipoondi", to: "Ponneri", slug: "gummidipoondi", km: 22, pinRouteId: "GUMMIDIPOONDI_PONNERI" },
  { route: "Chennai to Madurai",       from: "Chennai", to: "Madurai",     slug: "chennai-to-madurai-taxi",     km: 460 },
  { route: "Chennai to Coimbatore",    from: "Chennai", to: "Coimbatore",  slug: "chennai-to-coimbatore-taxi",  km: 510 },
  { route: "Chennai to Trichy",        from: "Chennai", to: "Trichy",      slug: "chennai-to-trichy-taxi",      km: 330 },
  { route: "Chennai to Nellore",       from: "Chennai", to: "Nellore",     slug: "routes",                      km: 180 },
  { route: "Chennai to Kanchipuram",   from: "Chennai", to: "Kanchipuram", slug: "routes",                      km: 75 },
  { route: "Chennai to Mahabalipuram", from: "Chennai", to: "Mahabalipuram", slug: "routes",                    km: 60 },
  { route: "Chennai to Salem",         from: "Chennai", to: "Salem",       slug: "routes",                      km: 340 },
  { route: "Chennai to Ooty",          from: "Chennai", to: "Ooty",        slug: "routes",                      km: 560 },
  { route: "Chennai to Kodaikanal",    from: "Chennai", to: "Kodaikanal",  slug: "routes",                      km: 470 },
  { route: "Chennai to Rameswaram via Pudukkottai & Karaikudi", from: "Chennai", to: "Rameswaram", slug: "chennai-to-rameswaram-taxi", km: 540, pinRouteId: "CHENNAI_RAMESWARAM" },
  { route: "Chennai to Rameswaram via Madurai", from: "Chennai", to: "Rameswaram", slug: "chennai-to-rameswaram-taxi", km: 610, pinRouteId: "CHENNAI_RAMESWARAM_VIA_MADURAI" },
  { route: "Chennai to Yercaud",       from: "Chennai", to: "Yercaud",     slug: "routes",                      km: 360 },
];

// Owner-published (pinned, all-inclusive) fares always win over the per-km engine.
const routeFare = (dest: string, v: FareVehicle, km: number) => {
  const pin = pinnedFareFor("Chennai", dest, v, "outstation_oneway");
  return inr(pin ? pin.total : calculateFare({ serviceType: "outstation_oneway", vehicleType: v, distanceKm: km }).total);
};
const popularRoutesPricing = routeDistances.map((r) => {
  const pin = r.pinRouteId ? PUBLISHED_PINS[r.pinRouteId] : undefined;
  const fare = (v: FareVehicle): string | null => {
    const p = pin?.[v];
    if (p) return inr(p.fare);
    // On a pinned corridor, never publish an engine guess beside owner fares.
    if (r.pinRouteId) return null;
    // Owner-confirmed one-way fares (Madurai Sedan/SUV, Vellore Sedan/SUV) win over the per-km estimate.
    const owner = pinnedFareFor(r.from, r.to, v, "outstation_oneway");
    if (owner) return inr(owner.total);
    return inr(calculateFare({ serviceType: "outstation_oneway", vehicleType: v, distanceKm: r.km }).total);
  };
  const ownerSedan = r.pinRouteId ? null : pinnedFareFor(r.from, r.to, "sedan", "outstation_oneway");
  return {
    route: r.route,
    from: r.from,
    to: r.to,
    slug: r.slug,
    distance: `${r.km} km`,
    sedan:  fare("sedan"),
    suv:    fare("suv"),
    crysta: fare("crysta"),
    tempo:  fare("tempo"),
    pinned: Boolean(r.pinRouteId),
    allInclusive: r.pinRouteId ? ALL_INCLUSIVE_ROUTES.has(r.pinRouteId) : false,
    /** Owner fare that covers only some vehicles or is not all-inclusive. */
    ownerBadge: ownerSedan
      ? ownerSedan.allInclusive
        ? "Sedan & SUV fare all-inclusive · other vehicles estimated, toll & permit extra"
        : "Owner-confirmed Sedan & SUV fare · tolls extra"
      : null,
  };
});

const Tariff = () => {
  // Live per-vehicle worked-example strings — engine-derived.
  const sedanMin = inr(owMinFare("sedan"));
  const suvMin = inr(owMinFare("suv"));
  const crystaMin = inr(owMinFare("crysta"));
  const airportMin = inr(AIRPORT_SLABS.sedan[0].price);

  const allIncl = (dest: string) => pinnedFareFor("Chennai", dest, "sedan", "outstation_oneway");
  const quickAnswers = [
    {
      q: "What is the taxi fare per km in Chennai?",
      a: `Sedan ${inr(ONEWAY_RATES.sedan.perKm)}/km and SUV ${inr(ONEWAY_RATES.suv.perKm)}/km one-way (minimum ${ONEWAY_RATES.sedan.minBillableKm} km); round trips are ${inr(ROUNDTRIP_RATES.sedan.perKm)}/km sedan and ${inr(ROUNDTRIP_RATES.suv.perKm)}/km SUV with a ${ROUNDTRIP_RATES.sedan.minKmPerDay} km/day minimum.`,
      href: "#outstation-oneway", link: "See the per-km table",
    },
    {
      q: "What is the Chennai cab fare?",
      a: `A Chennai cab costs from ${airportMin} for an airport transfer, ${inr(LOCAL_PACKAGES["4hr-40km"].sedan)} for a 4 hr / 40 km sedan package, and ${inr(ONEWAY_RATES.sedan.perKm)}/km for outstation sedan trips.`,
      href: "#local-chennai", link: "See city packages",
    },
    {
      q: "What is the Chennai Airport taxi fare?",
      a: `Local Chennai Airport (MAA) transfers are slab-priced by distance: sedan from ${airportMin} (up to ${AIRPORT_SLABS.sedan[0].maxKm} km), SUV from ${inr(AIRPORT_SLABS.suv[0].price)}, Innova Crysta from ${inr(CRYSTA_TARIFF_2026.airportTransfer)} (up to 20 km), Toyota Hycross ${inr(HYCROSS_TARIFF_2026.airportTransfer)}, Tempo Traveller from ${inr(AIRPORT_SLABS.tempo[0].price)} (up to 20 km).`,
      href: "#airport-transfer", link: "See airport slabs",
    },
    {
      q: "What are Chennai airport transfer charges for outstation routes?",
      a: "Route-specific airport fares are published separately and are fixed, e.g. Chennai Airport → Tirupati, Tirumala, Sri City and Pondicherry; those published fares are all-inclusive.",
      href: "/airport-transfers", link: "See airport route fares",
    },
    {
      q: "What is a one-way / drop taxi tariff from Chennai?",
      a: `You pay only the outbound distance: ${inr(ONEWAY_RATES.sedan.perKm)}/km sedan, ${inr(ONEWAY_RATES.suv.perKm)}/km SUV, with no return-leg charge.${allIncl("Pondicherry") ? ` Published drops such as Chennai → Pondicherry are fixed at ${inr(allIncl("Pondicherry")!.total)} sedan, all-inclusive.` : ""}`,
      href: "/one-way-cab-chennai", link: "One-way cab details",
    },
    {
      q: "What are full-day and hourly cab packages in Chennai?",
      a: `Sedan packages run from ${inr(LOCAL_PACKAGES["4hr-40km"].sedan)} (4 hr / 40 km) to ${inr(LOCAL_PACKAGES["12hr-120km"].sedan)} (12 hr / 120 km). Innova Crysta packages are ${CRYSTA_TARIFF_2026.packages.map((p) => `${inr(p.price)} for ${p.hours} hr`).join(", ")}; Hycross ${HYCROSS_TARIFF_2026.packages.map((p) => `${inr(p.price)} for ${p.hours} hr`).join(", ")}.`,
      href: "#premium-tariff", link: "Crysta & Hycross packages",
    },
    {
      q: "What is the outstation cab tariff from Chennai?",
      a: `Outstation one-way: sedan ${inr(ONEWAY_RATES.sedan.perKm)}/km, SUV ${inr(ONEWAY_RATES.suv.perKm)}/km, Innova Crysta ${inr(CRYSTA_TARIFF_2026.outstation.perKm)}/km (min ${CRYSTA_TARIFF_2026.outstation.minKmPerDay} km), Toyota Hycross ${inr(HYCROSS_TARIFF_2026.outstation.perKm)}/km (min ${HYCROSS_TARIFF_2026.outstation.minKmPerDay} km/day), plus driver allowance.`,
      href: "/outstation-taxi-chennai", link: "Outstation taxi guide",
    },
    {
      q: "How can I book a cab in Chennai?",
      a: "Book online in about 30 seconds, or call / WhatsApp +91 84282 97982 any time; the fare is confirmed before pickup.",
      href: "/cab-booking-chennai", link: "Book a Chennai cab",
    },
  ];

  // Expanded FAQs for Google Q&A and Voice Search (AEO)
  const faqs = [
    {
      question: "What is the per km rate for outstation one-way drop from Chennai?",
      answer:
        `Our outstation one-way drop rates are: Sedan ${inr(ONEWAY_RATES.sedan.perKm)}/km (min ${ONEWAY_RATES.sedan.minBillableKm} km = ${sedanMin}), SUV ${inr(ONEWAY_RATES.suv.perKm)}/km (min ${ONEWAY_RATES.suv.minBillableKm} km = ${suvMin}), Premium SUV / Innova Crysta ${inr(ONEWAY_RATES.crysta.perKm)}/km (min ${ONEWAY_RATES.crysta.minBillableKm} km = ${crystaMin}). Driver allowance and operational charges are included in the fare shown.`,
    },
    {
      question: "How much does a cab from Chennai Airport to city cost?",
      answer:
        `Chennai Airport sedan transfer starts at ${airportMin} (0-${AIRPORT_SLABS.sedan[0].maxKm} km). SUV starts at ${inr(AIRPORT_SLABS.suv[0].price)}. Innova Crysta airport transfer starts at ${inr(CRYSTA_TARIFF_2026.airportTransfer)} (up to 20 km) and rises by distance to ${inr(AIRPORT_SLABS.crysta[AIRPORT_SLABS.crysta.length - 1].price)} (75–120 km); Toyota Hycross is ${inr(HYCROSS_TARIFF_2026.airportTransfer)}; Tempo Traveller starts at ${inr(AIRPORT_SLABS.tempo[0].price)} (up to 20 km). There is no night surcharge.`,
    },
    {
      question: "How much is a full-day local car rental in Chennai?",
      answer:
        `The 12 hours / 120 km package is ${inr(LOCAL_PACKAGES["12hr-120km"].sedan)} (Sedan) or ${inr(LOCAL_PACKAGES["12hr-120km"].suv)} (SUV). For local full-day packages, exceeding either 12 hours or 120 km moves the booking to the next applicable package level. Each additional level costs ${inr(LOCAL_PACKAGE_STEP.sedan)} for a Sedan or ${inr(LOCAL_PACKAGE_STEP.suv)} for an SUV and covers an additional 1 hour and 10 km. If both limits are exceeded within the same level, only one increment applies. Additional usage is calculated and confirmed by our operations team. The online booking form accepts packages up to 12 hours / 120 km only; additional usage is not charged online.`,
    },
    {
      question: "How is the next local package level charged?",
      answer:
        "The next package level applies whenever either the included hours or the included kilometres are exceeded. Going over both within the same level is charged as one level only. No additional driver bata is charged on local packages; airport pickup or access charges, parking and applicable entry fees are additional at actual cost. Local packages are for city travel — outstation trips use the per-km tariff.",
    },
    {
      question: "How are Tempo Traveller bookings over 8 hours billed?",
      answer: `Tempo Traveller bookings over 8 hours, including 9, 10 and 11 hours, use the 12 hr / 120 km package at ${inr(LOCAL_PACKAGES["12hr-120km"].tempo)}. Beyond 12 hr / 120 km requires a custom quotation.`,
    },
    {
      question: "Is the round-trip garage allowance added on each leg?",
      answer: "No. Sedan round trips have no garage allowance. SUV, Innova Crysta and Tempo Traveller round trips add 10 km in total, once to the return distance, not 10 km on each leg. Existing multi-day minimum billing applies. Route-specific all-inclusive fares remain unchanged.",
    },
    {
      question: "Are toll charges included in the cab fare?",
      answer:
        "For standard per-km trips, toll charges, parking fees, interstate permit charges, and hill station entry fees are additional and charged as per actuals during the journey. Owner-published all-inclusive routes — Chennai ↔ Pondicherry, Tada, Sri City, Bangalore and Rameswaram (Sedan / SUV), and Chennai Airport or Chennai city → Vellore (Sedan / SUV, one-way) — already include toll, permit, GST, parking and driver bata in the quoted fare.",
    },
    {
      question: "What is the driver bata (allowance) for outstation trips?",
      answer:
        `Driver allowance is ${inr(ONEWAY_RATES.sedan.driverBata)}/day for Sedan, ${inr(ONEWAY_RATES.suv.driverBata)}/day for SUV, ${inr(ONEWAY_RATES.crysta.driverBata)}/day for Premium SUV, and ${inr(ONEWAY_RATES.tempo.driverBata)}/day for Tempo Traveller. This covers driver's food and night stay.`,
    },
    {
      question: "What is the minimum fare for an outstation one-way trip?",
      answer:
        `Minimum billing: Sedan ${sedanMin} (${ONEWAY_RATES.sedan.minBillableKm} km), SUV ${suvMin} (${ONEWAY_RATES.suv.minBillableKm} km), Premium SUV ${crystaMin} (${ONEWAY_RATES.crysta.minBillableKm} km). Tempo is always billed as a round trip.`,
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept Cash, UPI (Google Pay, PhonePe, Paytm), Credit/Debit cards, International cards, AMEX, and digital wallets. A 4% processing fee applies to card payments; UPI and cash carry no fee.",
    },
    {
      question: "What is the cancellation policy for cab bookings?",
      answer:
        CANCELLATION_SUMMARY,
    },
    {
      question: "Can I book a round trip cab for multiple days?",
      answer:
        `Yes! Multi-day round trips are charged at ${inr(ROUNDTRIP_RATES.sedan.perKm)}/km Sedan, ${inr(ROUNDTRIP_RATES.suv.perKm)}/km SUV, ${inr(ROUNDTRIP_RATES.crysta.perKm)}/km Premium SUV, ${inr(ROUNDTRIP_RATES.tempo.perKm)}/km Tempo Traveller — 250 km/day minimum — and ${inr(HYCROSS_TARIFF_2026.outstation.perKm)}/km Toyota Hycross with a ${HYCROSS_TARIFF_2026.outstation.minKmPerDay} km/day minimum. Driver allowance is additional.`,
    },
    {
      question: "What vehicles are available for outstation trips?",
      answer:
        "Sedan / passenger car: Swift Dzire, Aura, Amaze, Sunny, Zest, Tigor, Urban Cruiser Taisor, Fronx, Ciaz, Glanza, Baleno, Etios — City Cabs recommended booking capacity 4 passengers (manufacturer seating varies by model). SUV / MPV: Innova, Xylo, Lodgy, Carens, Ertiga, Rumion, Marazzo — 6+1 and 7+1 options subject to availability. Toyota Innova Crysta: 6+1 standard, 7+1 subject to availability. Tempo Traveller: 12+1 standard; 18+1, 21+1 and 24+1 on demand, subject to availability. All are AC.",
    },
    {
      question: "Is there a night surcharge?",
      answer:
        "No night surcharge applies to airport transfers or local packages. For outstation round trips only, a pickup or drop between 23:00 and 05:00 may attract an additional driver allowance, confirmed in the written quotation. Published all-inclusive fares remain unchanged.",
    },
    {
      question: "Do you provide AC cabs only or non-AC also?",
      answer:
        "All our cabs are fully air-conditioned. We do not operate non-AC vehicles.",
    },
    {
      question: "What is the fare from Chennai to Tirupati?",
      answer:
        (() => {
          const u = routeFare("Tirupati", "suv", 160);
          const sd = routeFare("Tirupati", "sedan", 160);
          return `Chennai to Tirupati (160 km, about 3 hrs): the owner-confirmed one-way fare from Chennai city is ${sd} for a Sedan and ${u} for an SUV (Ertiga/Carens); toll, AP permit and driver bata follow the quotation. The Innova Crysta fare is confirmed at booking. Chennai Airport → Tirupati is a separate all-inclusive transfer (sedan ${inr(3500)}). Same-day return packages available.`;
        })(),
    },
    {
      question: "What is the Innova Crysta rental tariff in Chennai?",
      answer: `Innova Crysta 2027: Chennai Airport transfer from ${inr(CRYSTA_TARIFF_2026.airportTransfer)} (up to 20 km, by distance slab); city packages ${CRYSTA_TARIFF_2026.packages.map((p) => `${p.hours} hr/${p.km} km ${inr(p.price)}`).join(", ")}; outstation ${inr(CRYSTA_TARIFF_2026.outstation.perKm)}/km with a ${CRYSTA_TARIFF_2026.outstation.minKmPerDay} km/day minimum and ${inr(CRYSTA_TARIFF_2026.outstation.driverBataPerDay)}/day driver allowance.`,
    },
    {
      question: "What is the Toyota Hycross rental tariff in Chennai?",
      answer: `Toyota Hycross 2027: Chennai Airport transfer ${inr(HYCROSS_TARIFF_2026.airportTransfer)}; city packages ${HYCROSS_TARIFF_2026.packages.map((p) => `${p.hours} hr/${p.km} km ${inr(p.price)}`).join(", ")}; outstation ${inr(HYCROSS_TARIFF_2026.outstation.perKm)}/km with a ${HYCROSS_TARIFF_2026.outstation.minKmPerDay} km/day minimum and ${inr(HYCROSS_TARIFF_2026.outstation.driverBataPerDay)}/day driver allowance.`,
    },
    {
      question: "Is this the government taxi tariff for Chennai?",
      answer: "No. These are City Cabs Chennai's own published commercial rates for pre-booked private cabs. They are not a government-notified or government-approved fare. Government meter or auto-rickshaw fare notifications are separate regulatory references.",
    },
    // Question and its "No" answer stay on one line: the truth audit rejects any un-negated government-approval wording.
    { question: "Is there a government-approved taxi fare PDF for Chennai or Tamil Nadu on this page?", answer: `No. City Cabs Chennai does not publish a government-approved fare list, and the fares here are not government rates. Government fare notifications in Tamil Nadu, such as the auto-rickshaw meter fare order, are separate regulatory references. What you can download here is our own ${RATE_CARD_2027.title} — a private operator rate card for pre-booked cabs.` },
    {
      question: "Where can I download the Chennai taxi fare chart and rate card?",
      answer: `Download the ${RATE_CARD_2027.title} from the rate card section of this page. ${RATE_CARD_2027.summary} The final fare for your trip is confirmed in a written quotation before pickup.`,
    },
    {
      question: "Do you provide Tempo Traveller for groups?",
      answer:
        `Yes — 12-seater Tempo Traveller at ${inr(ONEWAY_RATES.tempo.perKm)}/km. Tempo is always billed as round trip (auto round-trip for one-way searches) with driver allowance ${inr(ONEWAY_RATES.tempo.driverBata)}/day.`,
    },
  ];

  // Comprehensive JSON-LD Schema for Rich Results
  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/tariff#webpage",
        url: "https://cabschennai.in/tariff",
        name: TARIFF_HERO.title,
        description:
          `Chennai outstation cab tariff: Sedan ${inr(ONEWAY_RATES.sedan.perKm)}/km, SUV ${inr(ONEWAY_RATES.suv.perKm)}/km, Premium SUV ${inr(ONEWAY_RATES.crysta.perKm)}/km. Airport transfer from ${airportMin}. Book 24/7 at +91 84282 97982.`,
        isPartOf: { "@id": "https://cabschennai.in#website" },
        datePublished: "2024-01-15",
        dateModified: SITE_CONTENT_REVISED,
      },
      {
        "@type": "WebSite",
        "@id": "https://cabschennai.in#website",
        url: "https://cabschennai.in",
        name: "City Cabs Chennai",
        publisher: { "@id": "https://cabschennai.in#organization" },
      },
      {
        "@type": "Organization",
        "@id": "https://cabschennai.in#organization",
        name: "City Cabs Chennai",
        url: "https://cabschennai.in",
        logo: {
          "@type": "ImageObject",
          url: "https://cabschennai.in/city-cabs-logo-512.png",
          width: "512",
          height: "512",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-8428297982",
          contactType: "Customer Service",
          availableLanguage: ["English", "Tamil", "Hindi"],
        },
        sameAs: [
          "https://www.facebook.com/www.citytaxi.co.in/",
          "https://x.com/AirportTaxi_Cab",
          "https://www.instagram.com/citycabsoutstation/",
          "https://www.linkedin.com/in/city-taxi-461053227/",
          "https://www.youtube.com/@taxitrends"
        ],
      },
      {
        "@type": "TaxiService",
        "@id": "https://cabschennai.in/tariff#taxiservice",
        name: "City Cab Outstation Chennai",
        description:
          "Affordable outstation cab tariff from Chennai - One way drop, Round trip, Airport transfer, Local packages",
        provider: { "@id": "https://cabschennai.in#organization" },
        areaServed: {
          "@type": "GeoCircle",
          geoMidpoint: {
            "@type": "GeoCoordinates",
            latitude: 13.0827,
            longitude: 80.2707,
          },
          geoRadius: "600",
        },
        serviceType: "Outstation Cab Service",
      },
      // Vehicle-class Service entries — prices derived from pricing engine.
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/tariff#sedan",
        name: "Sedan Outstation Cab - Chennai (One-Way and Round-Trip)",
        description: "Comfortable sedan cab (Swift Dzire, Aura, Etios / similar) for 4 passengers with 3 bags capacity",
        provider: { "@id": "https://cabschennai.in/#organization" },
        serviceType: "Taxi Service",
        areaServed: { "@type": "State", "name": "Tamil Nadu" },
        offers: outstationOffers("sedan"),
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/tariff#suv",
        name: "SUV Outstation Cab - Chennai (One-Way and Round-Trip)",
        description: "Spacious SUV cab (Innova, Ertiga, Rumion / similar) for 6/7 passengers with 4 bags capacity",
        provider: { "@id": "https://cabschennai.in/#organization" },
        serviceType: "Taxi Service",
        areaServed: { "@type": "State", "name": "Tamil Nadu" },
        offers: outstationOffers("suv"),
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/tariff#crysta",
        name: "Premium SUV — Toyota Innova Crysta - Chennai (Round-Trip Outstation)",
        description: "Toyota Innova Crysta — 6+1 standard (7+1 subject to availability). Outstation rate is round-trip only; no one-way Crysta rate is offered.",
        provider: { "@id": "https://cabschennai.in/#organization" },
        serviceType: "Taxi Service",
        areaServed: { "@type": "State", "name": "Tamil Nadu" },
        offers: outstationOffers("crysta"),
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/tariff#tempo",
        name: "Tempo Traveller (12-seater) - Chennai",
        description: "12-seater Tempo Traveller for group travel, weddings, and corporate events — always billed as round-trip.",
        provider: { "@id": "https://cabschennai.in/#organization" },
        serviceType: "Taxi Service",
        areaServed: { "@type": "State", "name": "Tamil Nadu" },
        offers: outstationOffers("tempo"),
      },
      // Service offerings
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/tariff#airport-transfer",
        name: "Chennai Airport Transfer Service",
        description: `Pick-up and drop service to Chennai Airport (MAA) and major railway stations. Starting ${airportMin}.`,
        provider: { "@id": "https://cabschennai.in#organization" },
        offers: {
          "@type": "Offer",
          priceSpecification: {
            "@type": "PriceSpecification",
            price: String(AIRPORT_SLABS.sedan[0].price),
            priceCurrency: "INR",
            minPrice: String(AIRPORT_SLABS.sedan[0].price),
            maxPrice: String(AIRPORT_SLABS.tempo[AIRPORT_SLABS.tempo.length - 1].price),
          },
        },
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/tariff#local-chennai",
        name: "Local Chennai Car Rental Packages",
        description: `Hourly local car rental with driver in Chennai, 4 hr / 40 km to 12 hr / 120 km; beyond 12 hr / 120 km each additional package level (1 hour and 10 km) is ${inr(LOCAL_PACKAGE_STEP.sedan)} (Sedan) or ${inr(LOCAL_PACKAGE_STEP.suv)} (SUV)`,
        provider: { "@id": "https://cabschennai.in#organization" },
        offers: localPackageOffers,
      },
      // BreadcrumbList
      {
        "@type": "BreadcrumbList",
        "@id": "https://cabschennai.in/tariff#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://cabschennai.in/" },
          { "@type": "ListItem", position: 2, name: "Tariff", item: "https://cabschennai.in/tariff" },
        ],
      },
      // FAQPage schema — merged into a single node (Google requires one FAQPage per URL)
      {
        "@type": "FAQPage",
        "@id": "https://cabschennai.in/tariff#faq",
        mainEntity: [
          ...faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
          {
            "@type": "Question",
            name: "How do I book a Chennai outstation cab?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Visit cabschennai.in or call +91 84282 97982, enter pickup, drop and travel date, choose Sedan, SUV or Maxi Cab, review the fare and confirm — you receive a WhatsApp confirmation with driver details within minutes.",
            },
          },
        ],
      },
      // ItemList for routes
      {
        "@type": "ItemList",
        name: "Chennai Outstation Cab Routes & Fares",
        numberOfItems: popularRoutesPricing.length,
        itemListElement: popularRoutesPricing.map((route, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "TaxiReservation",
            name: route.route,
            description: `${route.route} - ${route.distance} - Sedan ${route.sedan ?? "on request"}, SUV ${route.suv ?? "on request"}`,
            pickupLocation: {
              "@type": "Place",
              name: route.from,
            },
            dropoffLocation: {
              "@type": "Place",
              name: route.to,
            },
          },
        })),
      },
      // LocalBusiness
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/tariff#localbusiness",
        name: "City Cabs Chennai",
        image: "https://cabschennai.in/og-image.jpg",
        url: "https://cabschennai.in",
        telephone: "+91-8428297982",
        priceRange: "₹₹",
        address: {
          "@type": "PostalAddress",
          streetAddress: "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
          addressLocality: "Chennai",
          addressRegion: "Tamil Nadu",
          postalCode: "600101",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 13.0827,
          longitude: 80.2707,
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "05:00",
          closes: "22:00",
        },
      },
    ],
  };

  const seo = {
    title: TARIFF_HERO.title,
    description: TARIFF_HERO.description,
    keywords: "Chennai taxi fare, taxi fare per km Chennai, Chennai cab tariff 2027, Chennai taxi rate card 2027, Innova Crysta tariff, Hycross tariff, outstation taxi rates, Chennai airport taxi price, cab fare Chennai, drop taxi rate Chennai, drop taxi service, one way cab booking fare, drop cab service from Chennai airport, pre-book taxi India, Innova Crysta Chennai",
  };

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="keywords" content={seo.keywords} />
        

        {/* Open Graph - matches title/description */}
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:url" content="https://cabschennai.in/tariff" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />

        {/* Twitter - matches title/description */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        <meta name="twitter:image" content="https://cabschennai.in/og-image.jpg" />

        <script type="application/ld+json">{serializeGraph(schemaGraph)}</script>
        <script type="application/ld+json">{serializeGraph(buildFleetItemList(undefined, "City Cabs Chennai — Full Fleet & Tariff"))}</script>
      </Helmet>

      <SEOHead path="/tariff" />
      <div className="min-h-screen bg-background">
        <Header />

        {/* Sticky Navigation Bar */}
        <PageStickyNav
          breadcrumbs={[{ label: "Tariff" }]}
          shareUrl="https://cabschennai.in/tariff"
          shareTitle={seo.title}
          shareDescription={seo.description}
        />

        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-12">
          <div className="container px-4">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">{TARIFF_HERO.h1}</h1>
            <p className={TARIFF_HERO_INTRO_CLASS}>{TARIFF_HERO.intro}</p>

            {/* Quick Pricing Summary - GEO Optimized */}
            <div className="price-summary bg-background rounded-xl p-6 max-w-5xl mx-auto shadow-lg border">
              <h2 className="text-xl font-semibold text-center mb-4 text-primary">Quick Pricing Summary — Per Km (One Way)</h2>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                <div className="p-3 bg-primary/5 rounded-lg">
                  <p className="text-2xl font-bold text-primary">{airportMin}</p>
                  <p className="text-sm text-muted-foreground">Airport Transfer (min)</p>
                </div>
                <div className="p-3 bg-primary/5 rounded-lg">
                  <p className="text-2xl font-bold text-primary">{inr(ONEWAY_RATES.sedan.perKm)}/km</p>
                  <p className="text-sm text-muted-foreground">Sedan</p>
                </div>
                <div className="p-3 bg-primary/5 rounded-lg">
                  <p className="text-2xl font-bold text-primary">{inr(ONEWAY_RATES.suv.perKm)}/km</p>
                  <p className="text-sm text-muted-foreground">SUV</p>
                </div>
                <div className="p-3 bg-primary/5 rounded-lg">
                  <p className="text-2xl font-bold text-primary">{inr(ONEWAY_RATES.crysta.perKm)}/km</p>
                  <p className="text-sm text-muted-foreground">(Crysta)&nbsp;(Round-Trip)</p>
                </div>
                <div className="p-3 bg-primary/5 rounded-lg">
                  <p className="text-2xl font-bold text-primary">{inr(ROUNDTRIP_RATES.tempo.perKm)}/km</p>
                  <p className="text-sm text-muted-foreground">Tempo (Round-Trip)</p>
                </div>
              </div>
              <p className="text-xs text-center text-muted-foreground mt-4">
                <Clock className="inline h-3 w-3 mr-1" />
                Rates synced with the booking engine · revised {new Date(`${SITE_CONTENT_REVISED}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
              </p>
            </div>
          </div>
        </section>


        {/* Answer-first fare questions (GSC query themes) — every ₹ engine-derived */}
        <section className="container px-4 py-8" id="fare-answers" aria-labelledby="fare-answers-heading">
          <div className="max-w-4xl mx-auto space-y-5">
            <h2 id="fare-answers-heading" className="text-2xl font-bold">Chennai Cab Fare — Quick Answers</h2>
            {quickAnswers.map((qa) => (
              <div key={qa.q}>
                <h3 className="text-lg font-semibold mb-1">{qa.q}</h3>
                <p className="text-muted-foreground">
                  {qa.a}{" "}
                  <a href={qa.href} className="text-primary underline">{qa.link}</a>
                </p>
              </div>
            ))}
            <div className="rounded-lg border p-4 bg-muted/40 text-sm" role="note">
              <strong>Commercial tariff notice:</strong> the fares on this page are City Cabs Chennai's own published commercial rates for pre-booked private cabs. They are not a government-notified or government-approved tariff. Government auto-rickshaw or meter-fare notifications are separate regulatory references and do not apply to these bookings.{" "}
              <a href={RATE_CARD_2027.href} download={RATE_CARD_2027.fileName} className="text-primary underline font-medium" data-testid="rate-card-download-top" onClick={() => trackEvent("funnel_cta_clicked", { source_page: "/tariff", cta_type: "rate_card_pdf_top" })}>{RATE_CARD_2027.linkLabel}</a>
            </div>
          </div>
        </section>

        {/* Drop Taxi & International Pricing Content */}
        <section className="container px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Drop Taxi Service Rates & One Way Cab Booking Fares</h2>
            <div className="prose prose-sm dark:prose-invert max-w-none space-y-4 text-justify">
              <p className="text-muted-foreground leading-relaxed text-justify">
                Looking for transparent <strong>drop taxi service rates</strong> from Chennai? Our tariff is designed for clarity — what you see is what you pay. Whether you need a <strong>one way cab booking</strong> from Chennai Airport to Pondicherry or a round-trip package to Tirupati, every fare component is listed above with no hidden surcharges. International travelers and NRIs arriving at MAA can <strong>pre-book their taxi from overseas</strong> at these exact rates, locked in at the time of reservation.
              </p>
              <p className="text-muted-foreground leading-relaxed text-justify">
                Our <strong>Chennai airport drop cab pricing</strong> starts from just {airportMin} for destinations within {AIRPORT_SLABS.sedan[0].maxKm} km — covering key areas like Meenambakkam, Pallavaram, and Chrompet. For outstation destinations, the one-way <strong>drop taxi service</strong> charges {inr(ONEWAY_RATES.sedan.perKm)}/km (sedan) with a {ONEWAY_RATES.sedan.minBillableKm} km minimum, which translates to significant savings compared to round-trip fares. Toll charges and a {inr(ONEWAY_RATES.sedan.driverBata)} daily driver allowance are the only additions, clearly disclosed before you confirm.
              </p>
              <p className="text-muted-foreground leading-relaxed text-justify">
                We accept Visa, Mastercard, UPI, Google Pay, and cash — ensuring seamless payment for visitors from the USA, UK, UAE, Australia, and Singapore. GST invoices available on request. Every fare includes a clean, air-conditioned vehicle with a verified, English-speaking driver and complimentary flight tracking for airport pickups.
              </p>
            </div>
          </div>
        </section>

        {/* Social Share */}
        <div className="container px-4 pt-6">
          <SocialShare
            url="https://cabschennai.in/tariff"
            title="2027 Chennai Taxi Cab Tariff & Rate Card | City Cabs Chennai"
            description={`Sedan ${inr(ONEWAY_RATES.sedan.perKm)}/km, SUV ${inr(ONEWAY_RATES.suv.perKm)}/km, Premium SUV ${inr(ONEWAY_RATES.crysta.perKm)}/km. Transparent pricing.`}
          />
        </div>


        {/* Main Content */}
        <section className="container px-4 py-8">
          {/* Airport / Railway Transfer Table */}
          <Card className="mb-8" id="airport-transfer">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-6 w-6 text-primary" />
                Airport / Railway Station Transfer Tariff
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-muted-foreground mb-4 text-justify">
                Fixed fare slabs for Chennai Airport (MAA), Chennai Central, Egmore, and Tambaram railway stations. No
                hidden charges.
              </p>

              <div className="overflow-x-auto">
                <Table aria-label="Airport Transfer Pricing Table">
                  <TableHeader>
                    <TableRow>
                      <TableHead scope="col" className="font-semibold">
                        Distance
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Sedan (4)
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        SUV (6/7)
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Premium (Crysta)
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Tempo (12)
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {airportTransferSlabs.map((slab, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{slab.distance}</TableCell>
                        <TableCell className="text-primary font-semibold">{slab.sedan}</TableCell>
                        <TableCell className="text-primary font-semibold">{slab.suv}</TableCell>
                        <TableCell className="text-primary font-semibold">{slab.crysta}</TableCell>
                        <TableCell className="text-primary font-semibold">{slab.tempo}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="mt-4 p-4 bg-muted/50 rounded-lg space-y-2">
                <p className="text-sm flex items-start gap-2">
                  <Info className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>
                    <strong>Note:</strong> No night surcharge — the quoted fare is final. Meet & greet
                    service included at airport arrivals.
                  </span>
                </p>
                <p className="text-sm flex items-start gap-2">
                  <Info className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>
                    <strong>Extra:</strong> Toll, Parking, Interstate Permit/Tax, Roof top Carrier and Hill Charges, Pet
                    charges, Additional luggage charges if any will be charged extra with prior information.
                  </span>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Outstation One-Way Table */}
          <Card className="mb-8" id="outstation-oneway">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <Car className="h-6 w-6 text-primary" />
                Outstation One-Way Drop Tariff
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-muted-foreground mb-4 text-justify">
                Pay only for the distance you travel. Ideal for one-way relocations, airport drops to other cities, and
                intercity travel.
              </p>

              <div className="overflow-x-auto">
                <Table aria-label="Outstation One-Way Pricing Table">
                  <TableHeader>
                    <TableRow>
                      <TableHead scope="col" className="font-semibold">
                        Vehicle Type
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Base Distance
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Base Price
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Extra Per Km
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Driver Bata
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Capacity
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {outstationOnewayPricing.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{item.vehicle}</TableCell>
                        <TableCell>{item.baseKm}</TableCell>
                        <TableCell className="text-primary font-semibold">{item.basePrice}</TableCell>
                        <TableCell>{item.extraKm}</TableCell>
                        <TableCell>{item.driverBata}</TableCell>
                        <TableCell>
                          <span className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {item.pax}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="mt-4 grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Included:</strong> Fuel, driver, AC, taxes
                    </span>
                  </p>
                </div>
                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm flex items-start gap-2">
                    <Info className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Extra:</strong> Toll, parking, interstate permit (₹500-1,500)
                    </span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Outstation Round Trip Table */}
          <Card className="mb-8" id="outstation-roundtrip">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <Car className="h-6 w-6 text-primary" />
                Outstation Round Trip Tariff
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-muted-foreground mb-4 text-justify">
                Best value for return journeys. Same driver stays with you. Perfect for weekend trips, multi-day tours,
                and family vacations.
              </p>

              <div className="overflow-x-auto">
                <Table aria-label="Outstation Round Trip Pricing Table">
                  <TableHeader>
                    <TableRow>
                      <TableHead scope="col" className="font-semibold">
                        Vehicle Type
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Base Km/Day
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Per Km
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Driver Bata
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Garage Buffer
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Capacity
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {outstationRoundtripPricing.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{item.vehicle}</TableCell>
                        <TableCell>{item.baseKmDay}</TableCell>
                        <TableCell className="text-primary font-semibold">{item.perKm}</TableCell>
                        <TableCell>{item.driverBata}</TableCell>
                        <TableCell>{item.garage}</TableCell>
                        <TableCell>
                          <span className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {item.pax}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Local Chennai car rental packages — every ₹ from LOCAL_PACKAGES / LOCAL_PACKAGE_STEP */}
          <Card className="mb-8" id="local-chennai">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle as="h2" className="flex items-center gap-2">
                <Clock className="h-6 w-6 text-primary" />
                Local Chennai Car Rental Packages
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <p className="text-muted-foreground">
                Hourly car rental in Chennai with a driver: each package includes a set number of hours and kilometres for city travel, business meetings, shopping and sightseeing. No additional driver bata is charged on these local packages.
              </p>

              <section aria-labelledby="local-full-day">
                <h3 id="local-full-day" className="text-xl font-semibold mb-3">Local Full-Day Car Rental in Chennai</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  {localFullDay.map((v) => (
                    <div key={v.id} className="rounded-lg border p-4">
                      <h4 className="font-semibold text-lg">{v.label}</h4>
                      <p className="text-sm text-muted-foreground mb-3">{v.models} · up to {v.pax} passengers, excluding the driver</p>
                      <dl className="space-y-2">
                        <div className="flex justify-between gap-4"><dt>12 hours / 120 km</dt><dd className="text-primary font-semibold">{inr(v.base)}</dd></div>
                        <div className="flex justify-between gap-4"><dt>13 hours / 130 km (one additional level)</dt><dd className="text-primary font-semibold">{inr(v.base + v.step)}</dd></div>
                        <div className="flex justify-between gap-4"><dt>Each additional level (1 hour and 10 km)</dt><dd className="text-primary font-semibold">{inr(v.step)}</dd></div>
                      </dl>
                      <p className="text-sm text-muted-foreground mt-3">
                        Each level covers an additional 1 hour and 10 km. Example: 13 hr 20 min or 135 km is 2 levels ({inr(v.base + 2 * v.step)}).
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-4 bg-muted/50 rounded-lg text-sm space-y-2" role="note">
                  <p><strong>How the package progresses:</strong> {LOCAL_PROGRESSION_TEXT} {LOCAL_BOOKING_FORM_NOTE} Tempo Traveller bookings over 8 hours are strictly billed as the 12 hr / 120 km package; only trips beyond 12 hr / 120 km are quoted by our live agent.</p>
                  <p><strong>Innova Crysta local package:</strong> {inr(LOCAL_PACKAGE_ROWS.find((r) => r.id === "crysta-15h")!.price)} for 15 hours / 150 km (Premium SUV, up to {LOCAL_CAPACITY.crysta} passengers excluding the driver) — not a 12 hours / 120 km package.</p>
                  <p><strong>Driver bata:</strong> not charged on local packages.</p>
                  <p><strong>Airport pickup, parking and entry charges:</strong> airport pickup or access charges, parking (for example at shopping malls or Marina Beach) and tourist-spot entry fees are additional at actual cost where they apply. They depend on the location and are not included in the package price.</p>
                </div>
              </section>

              <section aria-labelledby="local-half-day">
                <h3 id="local-half-day" className="text-xl font-semibold mb-3">Local Half-Day Taxi and Cab Packages</h3>
                <div className="overflow-x-auto">
                  <Table aria-label="Local Chennai car rental package fares">
                    <TableHeader>
                      <TableRow>
                        <TableHead scope="col" className="font-semibold">Package</TableHead>
                        <TableHead scope="col" className="font-semibold">Sedan (4)</TableHead>
                        <TableHead scope="col" className="font-semibold">SUV (6)</TableHead>
                        <TableHead scope="col" className="font-semibold">Tempo (12)</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {localPackagePricing.map((item) => (
                        <TableRow key={item.package}>
                          <TableCell className="font-medium">{item.package}</TableCell>
                          <TableCell className="text-primary font-semibold">{item.sedan}</TableCell>
                          <TableCell className="text-primary font-semibold">{item.suv}</TableCell>
                          <TableCell className="text-primary font-semibold">{item.tempo}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <p className="text-sm text-muted-foreground mt-2">Tempo Traveller bookings over 8 hours, including 9, 10 and 11 hours, are strictly billed as the 12 hr / 120 km package at ₹10,500. Beyond 12 hr / 120 km requires a custom quotation. Innova Crysta and Toyota Hycross packages are listed separately below.</p>
              </section>

              <section aria-labelledby="local-sightseeing">
                <h3 id="local-sightseeing" className="text-xl font-semibold mb-2">Chennai Local Sightseeing and City Tour Cabs</h3>
                <p className="text-muted-foreground">
                  A full-day package suits a Chennai city tour cab — temples, Marina Beach, museums and shopping in one booking — and also works as a business travel cab for multiple meetings. Local packages are for travel within Chennai; for trips out of the city see our{" "}
                  <Link to="/outstation-taxi-chennai" className="text-primary underline">outstation taxi fares</Link> or the{" "}
                  <Link to="/one-way-cab-chennai" className="text-primary underline">one-way drop cab service</Link>. For Chennai Airport pickup and drop to your hotel or home, see{" "}
                  <Link to="/airport-transfers" className="text-primary underline">airport transfers</Link>. Browse all{" "}
                  <Link to="/services" className="text-primary underline">car rental services with driver</Link> or{" "}
                  <Link to="/cab-booking-chennai" className="text-primary underline">book a cab online</Link>.
                </p>
              </section>
            </CardContent>
          </Card>

          {/* Crysta + Hycross — from src/data/premiumVehicleTariff2026.ts */}
          <Card className="mb-8" id="premium-tariff">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <Car className="h-6 w-6 text-primary" />
                Innova Crysta &amp; Toyota Hycross Tariff 2027
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <p className="text-muted-foreground">
                Innova Crysta rents at {inr(CRYSTA_TARIFF_2026.outstation.perKm)}/km and Toyota Hycross at {inr(HYCROSS_TARIFF_2026.outstation.perKm)}/km for outstation trips; city airport transfers start at {inr(CRYSTA_TARIFF_2026.airportTransfer)} (Crysta, up to 20 km — see the airport table above) and {inr(HYCROSS_TARIFF_2026.airportTransfer)} (Hycross). Hourly city packages for both are listed below.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                {PREMIUM_TARIFFS.map((t) => (
                  <div key={t.id} className="rounded-lg border p-4">
                    <h3 className="font-semibold text-lg mb-2">{t.name} <span className="text-sm text-muted-foreground">({t.seats})</span></h3>
                    <Table aria-label={`${t.name} tariff`}>
                      <TableBody>
                        <TableRow><TableCell>Chennai Airport transfer</TableCell><TableCell className="text-primary font-semibold">{t.id === "crysta" ? `From ${inr(t.airportTransfer)} (up to 20 km)` : inr(t.airportTransfer)}</TableCell></TableRow>
                        {t.packages.map((p) => (
                          <TableRow key={p.key}><TableCell>{p.hours} hours / {p.km} km</TableCell><TableCell className="text-primary font-semibold">{inr(p.price)}</TableCell></TableRow>
                        ))}
                        <TableRow><TableCell>Outstation (min {t.outstation.minKmPerDay} km/day)</TableCell><TableCell className="text-primary font-semibold">{inr(t.outstation.perKm)}/km</TableCell></TableRow>
                        <TableRow><TableCell>Driver allowance</TableCell><TableCell>{inr(t.outstation.driverBataPerDay)}/day</TableCell></TableRow>
                        <TableRow><TableCell>Roof-top carrier (on demand)</TableCell><TableCell>{inr(t.extras.roofCarrier)}</TableCell></TableRow>
                        <TableRow><TableCell>Hill-road charge (where applicable)</TableCell><TableCell>{inr(t.extras.hillRoad)}</TableCell></TableRow>
                        <TableRow><TableCell>{PREMIUM_PERMIT_STATES} permit</TableCell><TableCell>{inr(t.extras.interstatePermit)}</TableCell></TableRow>
                        <TableRow><TableCell>Outstation round trips only: night driver allowance ({PREMIUM_EXTRAS_WINDOW})</TableCell><TableCell>{inr(t.extras.nightAllowance)}</TableCell></TableRow>
                      </TableBody>
                    </Table>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">{PREMIUM_CHARGEABLE_NOTE}</p>
            </CardContent>
          </Card>

          {/* Popular Routes Pricing Table */}
          <Card className="mb-8" id="popular-routes">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-6 w-6 text-primary" />
                Popular Routes from Chennai - Estimated Fares
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-muted-foreground mb-4 text-justify">
                One-way drop fares for popular destinations. Rows marked <strong>All-inclusive</strong> are
                owner-published fixed fares — toll, permit, GST, parking and driver bata are already included, with no
                hidden charges. Other rows are per-km engine estimates; toll, parking and interstate permit are extra
                at actuals.
              </p>

              <div className="overflow-x-auto">
                <Table aria-label="Popular Routes Pricing Table">
                  <TableHeader>
                    <TableRow>
                      <TableHead scope="col" className="font-semibold">
                        Route
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Distance
                      </TableHead>
                      <TableHead scope="col" className="font-semibold route-price">
                        Sedan<br />Dzire/Aura
                      </TableHead>
                      <TableHead scope="col" className="font-semibold route-price">
                        SUV<br />Ertiga/Carens
                      </TableHead>
                      <TableHead scope="col" className="font-semibold route-price">
                        Crysta<br />Innova
                      </TableHead>
                      <TableHead scope="col" className="font-semibold route-price">
                        Tempo (12)
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Book
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {popularRoutesPricing.map((route, index) => {
                      const bookingUrl = `/?pickup=${encodeURIComponent(route.from)}&drop=${encodeURIComponent(route.to)}&serviceType=outstation-oneway&routeId=${encodeURIComponent(route.slug)}#booking`;
                      const fareCell = (v: string | null, cls: string) =>
                        v ?? (
                          <Link to={bookingUrl} className={`${cls} text-sm underline`}>
                            Custom quote
                          </Link>
                        );
                      return (
                      <TableRow key={index}>
                        <TableCell className="font-medium">
                          <Link to="/routes" className="hover:text-primary hover:underline">
                            {route.route}
                          </Link>
                          <div className="mt-1">
                            {route.allInclusive ? (
                              <Badge variant="secondary">All-inclusive</Badge>
                            ) : route.ownerBadge ? (
                              <Badge variant="outline">{route.ownerBadge}</Badge>
                            ) : route.pinned ? (
                              <Badge variant="outline">Fixed fare · toll &amp; permit extra</Badge>
                            ) : (
                              <Badge variant="outline">Estimated · toll &amp; permit extra</Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>{route.distance}</TableCell>
                        <TableCell className="route-price text-primary">{fareCell(route.sedan, "text-primary")}</TableCell>
                        <TableCell className="route-price">{fareCell(route.suv, "")}</TableCell>
                        <TableCell className="route-price">{fareCell(route.crysta, "")}</TableCell>
                        <TableCell className="route-price">{fareCell(route.tempo, "")}</TableCell>
                        <TableCell>
                          <div className="flex flex-col sm:flex-row gap-2">
                            <Button asChild size="sm" className="min-h-[44px]">
                              <Link
                                to={bookingUrl}
                                onClick={() => trackEvent("funnel_cta_clicked", { source_page: "/tariff", cta_type: "tariff_book_fare", route_id: route.slug })}
                              >
                                Book this fare
                              </Link>
                            </Button>
                            <Button asChild size="sm" variant="outline" className="min-h-[44px]">
                              <a
                                href={`https://wa.me/918428297982?text=${encodeURIComponent(`Hi City Cabs, I want to book ${route.route} one-way taxi (${route.distance}). ${route.sedan ? `Sedan fare shown: ${route.sedan}. ` : ""}Please confirm the fare and availability.`)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackEvent("funnel_cta_clicked", { source_page: "/tariff", cta_type: "tariff_whatsapp", route_id: route.slug })}
                              >
                                WhatsApp
                              </a>
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>

              <div className="mt-4 text-center">
                <Link to="/routes">
                  <Button variant="outline" className="gap-2">
                    <MapPin className="h-4 w-4" />
                    View All 35+ Routes with Detailed Info
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Vehicle Comparison */}
          <Card className="mb-8" id="vehicle-comparison">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <Car className="h-6 w-6 text-primary" />
                Choose Your One Way Drop Taxi Vehicle
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="border rounded-lg p-5 bg-card text-center">
                  <Car className="h-12 w-12 mx-auto mb-3 text-primary" />
                  <h3 className="font-semibold text-lg mb-2">Sedan</h3>
                  <p className="text-sm text-muted-foreground mb-3 text-justify">Maruti Ciaz,  Swift Dzire, Hyundai Aura, Xcent, Toyota Etios</p>
                  <ul className="text-sm space-y-1 text-left">
                    <li>✓ 4 passengers</li>
                    <li>✓ 3 large bags</li>
                    <li>✓ AC, music system</li>
                    <li>✓ Budget-friendly</li>
                  </ul>
                  <p className="mt-4 text-xl font-bold text-primary">From ₹15/km</p>
                </div>

                <div className="border-2 border-primary rounded-lg p-5 bg-primary/5 text-center relative">
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                    POPULAR
                  </span>
                  <Car className="h-12 w-12 mx-auto mb-3 text-primary" />
                  <h3 className="font-semibold text-lg mb-2">SUV</h3>
                  <p className="text-sm text-muted-foreground mb-3 text-justify">Toyota Innova, Rumion, Mahindra Xylo, Maruti Ertiga</p>
                  <ul className="text-sm space-y-1 text-left">
                    <li>✓ 6+1 and 7+1, subject to availability</li>
                    <li>✓ 4 large bags</li>
                    <li>✓ Extra legroom</li>
                    <li>✓ Premium comfort</li>
                  </ul>
                  <p className="mt-4 text-xl font-bold text-primary">From ₹22/km</p>
                </div>

                <div className="border rounded-lg p-5 bg-card text-center">
                  <Briefcase className="h-12 w-12 mx-auto mb-3 text-primary" />
                  <h3 className="font-semibold text-lg mb-2">Maxi Cab</h3>
                  <p className="text-sm text-muted-foreground mb-3 text-justify">Tempo Traveller (Auto Round Trip)</p>
                  <ul className="text-sm space-y-1 text-left">
                    <li>✓ 12+1 standard (18+1 / 21+1 / 24+1 on demand)</li>
                    <li>✓ 12+ bags</li>
                    <li>✓ Group travel</li>
                    <li>✓ Weddings, events</li>
                  </ul>
                  <p className="mt-4 text-xl font-bold text-primary">{inr(ROUNDTRIP_RATES.tempo.perKm)}/km · round trip only</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Important Notes */}
          <Card className="mb-8 border-primary/30" id="terms-conditions">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10">
              <CardTitle className="text-primary">Important Terms & Conditions</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>
                    Per-km and estimated fares are base rates — toll, parking, interstate permit (₹500-1,500), and
                    hill station fees are additional. Routes published as all-inclusive (Pondicherry, Tada, Sri City,
                    Bangalore, Rameswaram, Chennai Airport or city → Vellore for Sedan / SUV, and airport pilgrim transfers) already include toll, permit, GST, parking and driver bata.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Driver bata: ₹500/day (Sedan), ₹600/day (SUV / Premium SUV), ₹1,000/day (Tempo Traveller) on one-way trips; ₹500/day (Sedan) and ₹700/day (SUV) on round trips.</span>
                </li>
                <li className="flex items-start gap-2">
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>One-way minimum: 130 km billing (Innova Crysta {CRYSTA_TARIFF_2026.outstation.minKmPerDay} km). Round trip minimum: 250 km/day (Toyota Hycross {HYCROSS_TARIFF_2026.outstation.minKmPerDay} km/day). Tempo Traveller is round trip only.</span>
                </li>
                <li className="flex items-start gap-2">
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>No night surcharge on airport transfers or local packages. Outstation round trips only: a pickup or drop between 23:00 and 05:00 may attract a driver allowance, confirmed before booking; all-inclusive fares are unchanged.</span>
                </li>
                <li className="flex items-start gap-2">
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Payment: Cash, UPI, Cards (4% processing fee; none on UPI or cash), Digital wallets accepted.</span>
                </li>
                <li className="flex items-start gap-2">
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>GST applicable as per government regulations.</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* 2027 private rate card download */}
          <Card className="mb-8" id="rate-card">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle as="h2" className="flex items-center gap-2">
                <IndianRupee className="h-6 w-6 text-primary" />
                {RATE_CARD_2027.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <p className="text-muted-foreground text-justify">{RATE_CARD_2027.summary} Every figure matches this page and the booking quote.</p>
              <div className="text-sm rounded-lg border p-4 bg-muted/40 space-y-2" role="note" id="fare-disclaimer" data-testid="fare-disclaimer">
                <p className="font-semibold text-foreground">Important fare disclaimer</p>
                <p className="text-justify">{RATE_CARD_2027.disclaimer}</p>
                <p className="text-justify"><strong>Regulatory context:</strong> {RATE_CARD_2027.regulatory}</p>
                <p><strong>Official government references:</strong></p>
                <ul className="list-disc pl-5 space-y-1">
                  {RATE_CARD_2027.references.map((r) => (
                    <li key={r.href}><a href={r.href} target="_blank" rel="noopener noreferrer" className="text-primary underline">{r.label}</a></li>
                  ))}
                </ul>
              </div>
              <Button asChild className="min-h-[48px]">
                <a href={RATE_CARD_2027.href} download={RATE_CARD_2027.fileName} data-testid="rate-card-download" onClick={() => trackEvent("funnel_cta_clicked", { source_page: "/tariff", cta_type: "rate_card_pdf" })}>
                  {RATE_CARD_2027.linkLabel}
                </a>
              </Button>
            </CardContent>
          </Card>

          {/* FAQ Section */}
          <Card className="mb-8" id="tariff-faq">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle>Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`faq-${index}`}>
                    <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground faq-answer">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          {/* CTA Section */}
          <div className="text-center space-y-6 py-8 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl p-8">
            <h2 className="text-2xl md:text-3xl font-bold">Ready to Book Your Cab?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-justify">
              Get instant quotes and booking confirmation. 24/7 service on advance booking; human support 05:00–22:00 IST.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="tel:+918428297982">
                <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                  <Phone className="mr-2 h-5 w-5" />
                  Call: +91 84282 97982
                </Button>
              </a>
              <a
                href="https://wa.me/918428297982?text=Hi%2C%20I%20need%20a%20cab%20booking.%20Please%20share%20the%20fare%20details."
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" className="bg-green-600 hover:bg-green-700">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  WhatsApp Us
                </Button>
              </a>
            </div>
            <div className="flex gap-4 justify-center mt-6 flex-wrap">
              <Link to="/" className="text-primary hover:underline font-medium">
                Book Online →
              </Link>
              <Link to="/airport-transfers" className="text-primary hover:underline font-medium">
                Airport Transfers →
              </Link>
              <Link to="/routes" className="text-primary hover:underline font-medium">
                All Routes →
              </Link>
              <Link to="/contact" className="text-primary hover:underline font-medium">
                Contact Us →
              </Link>
            </div>
          </div>
        </section>

        <Suspense fallback={<div className="h-64 bg-card"></div>}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
};

export default Tariff;
