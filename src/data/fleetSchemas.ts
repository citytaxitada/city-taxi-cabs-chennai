/**
 * Fleet schema source — Car / Vehicle entities for Google rich results.
 *
 * PRICING SOURCE OF TRUTH: `src/lib/pricing.ts`. Every `pricePerKm` below is
 * derived from `ONEWAY_RATES` at build time — never hardcode a number here.
 */
import { ONEWAY_RATES } from "@/lib/pricing";
import { HYCROSS_TARIFF_2026 } from "@/data/premiumVehicleTariff2026";
import { FLEET_CATEGORIES } from "@/data/vehicleCapacity";

export type FleetCategory = "sedan" | "suv" | "crysta" | "hycross" | "tempo";

interface FleetEntry {
  category: FleetCategory;
  name: string;
  brand: string;
  model: string;
  /**
   * Manufacturer seating of the named model only when it is unambiguous.
   * Never a commercial-category default (models in a category differ).
   */
  seats?: number;
  /** City Cabs recommended booking capacity / operational configuration. */
  bookingCapacity: string;
  doors: number;
  fuelType: string;
  cargoLitres: number;
  pricePerKm: string;
  image: string;
  description: string;
}

// Hycross is not a fare-engine vehicle; its rate comes from the 2026 tariff source.
const rate = (cat: FleetCategory) =>
  String(cat === "hycross" ? HYCROSS_TARIFF_2026.outstation.perKm : ONEWAY_RATES[cat].perKm);

const FLEET: FleetEntry[] = [
  {
    category: "sedan",
    name: "Sedan Taxi (Swift Dzire / Aura / Etios / Similar)",
    brand: "Maruti Suzuki",
    model: "Swift Dzire",
    bookingCapacity: FLEET_CATEGORIES.sedan.configurationNote,
    doors: 4,
    fuelType: "Diesel",
    cargoLitres: 378,
    pricePerKm: rate("sedan"),
    image: "https://cabschennai.in/city-cabs-logo-new.webp",
    description:
      "Comfortable AC sedan (recommended booking capacity 4 passengers) with ample boot space — ideal for airport transfers, intercity drops, and small-family outstation trips.",
  },
  {
    category: "suv",
    name: "SUV Taxi (Ertiga / Rumion / Innova / Similar)",
    brand: "Toyota",
    model: "Innova",
    bookingCapacity: FLEET_CATEGORIES.suv.configurationNote,
    doors: 4,
    fuelType: "Diesel",
    cargoLitres: 300,
    pricePerKm: rate("suv"),
    image: "https://cabschennai.in/city-cabs-logo-new.webp",
    description:
      "Spacious SUV / MPV (6+1 and 7+1 options, subject to availability) — preferred for outstation trips, hill stations and group family travel across Tamil Nadu.",
  },
  {
    category: "crysta",
    name: "Toyota Innova Crysta",
    brand: "Toyota",
    model: "Innova Crysta",
    bookingCapacity: FLEET_CATEGORIES.crysta.configurationNote,
    doors: 4,
    fuelType: "Diesel",
    cargoLitres: 300,
    pricePerKm: rate("crysta"),
    image: "https://cabschennai.in/city-cabs-logo-new.webp",
    description:
      "Toyota Innova Crysta (6+1 standard, 7+1 subject to availability) with captain seats and superior insulation — the flagship pick for corporate travel, long outstation runs and VIP transfers.",
  },
  {
    category: "hycross",
    name: "Premium MPV (Toyota Innova Hycross)",
    brand: "Toyota",
    model: "Innova Hycross",
    bookingCapacity: FLEET_CATEGORIES.premium.configurationNote,
    doors: 4,
    fuelType: "Petrol Hybrid",
    cargoLitres: 300,
    pricePerKm: rate("hycross"),
    image: "https://cabschennai.in/city-cabs-logo-new.webp",
    description:
      "Toyota Innova Hycross (6+1 / 7+1 subject to availability) for executive airport transfers, hourly city packages and outstation rentals from Chennai.",
  },
  {
    category: "tempo",
    name: "Tempo Traveller (12+1)",
    brand: "Force Motors",
    model: "Traveller",
    bookingCapacity: FLEET_CATEGORIES.tempo.configurationNote,
    doors: 2,
    fuelType: "Diesel",
    cargoLitres: 800,
    pricePerKm: rate("tempo"),
    image: "https://cabschennai.in/city-cabs-logo-new.webp",
    description:
      "12+1 AC Tempo Traveller (18+1, 21+1 and 24+1 on demand, subject to availability) with push-back seats and roof carrier — built for group tours, pilgrimages and corporate outings. All Tempo trips are billed at round-trip rates.",
  },
];

const buildCarNode = (v: FleetEntry) => ({
  "@type": "Car",
  // Namespaced as #vehicle-<category>. The bare `#<category>` fragment is
  // already owned by the per-km Service nodes on /tariff; sharing it made one
  // @id describe both a Service and a Car, which is what surfaced as duplicate
  // declarations in the rendered graph.
  "@id": `https://cabschennai.in/tariff#vehicle-${v.category}`,

  name: v.name,
  description: v.description,
  brand: { "@type": "Brand", name: v.brand },
  model: v.model,
  ...(v.seats ? { vehicleSeatingCapacity: v.seats } : {}),
  additionalProperty: {
    "@type": "PropertyValue",
    name: "City Cabs booking capacity",
    value: v.bookingCapacity,
  },
  numberOfDoors: v.doors,
  fuelType: v.fuelType,
  cargoVolume: {
    "@type": "QuantitativeValue",
    value: v.cargoLitres,
    unitCode: "LTR",
  },
  vehicleConfiguration: "https://schema.org/TaxiVehicleUsage",
  image: v.image,
  offers: {
    "@type": "Offer",
    priceCurrency: "INR",
    price: v.pricePerKm,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: v.pricePerKm,
      priceCurrency: "INR",
      unitCode: "KMT",
      referenceQuantity: {
        "@type": "QuantitativeValue",
        value: "1",
        unitCode: "KMT",
      },
    },
    availability: "https://schema.org/InStock",
    seller: { "@id": "https://cabschennai.in/#localbusiness" },
    url: "https://cabschennai.in/tariff",
  },
});

/**
 * Build a schema.org ItemList of fleet vehicles.
 * Pass categories to filter (e.g., ['suv','crysta'] for luxury page).
 */
export const buildFleetItemList = (
  categories?: FleetCategory[],
  listName = "City Cabs Chennai Fleet"
) => {
  const items = (categories
    ? FLEET.filter((v) => categories.includes(v.category))
    : FLEET
  ).map((v, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    item: buildCarNode(v),
  }));

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: listName,
    itemListElement: items,
  };
};
