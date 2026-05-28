/**
 * Fleet schema source — Car / Vehicle entities for Google rich results.
 *
 * Each entry produces a schema.org `Car` node that can be embedded in an
 * `ItemList` on relevant pages (Tariff, LuxuryCarRental, TempoTraveller).
 *
 * Specs sourced from internal vehicle-specifications memory. Pricing reflects
 * base per-km outstation rate (INR). Ratings are inherited from SITE_RATING
 * so they remain consistent sitewide.
 */
import { SITE_RATING } from "@/config/ratingConfig";

export type FleetCategory = "sedan" | "suv" | "tempo";

interface FleetEntry {
  category: FleetCategory;
  name: string;
  brand: string;
  model: string;
  seats: number;
  doors: number;
  fuelType: string;
  cargoLitres: number;
  pricePerKm: string;
  image: string;
  description: string;
}

const FLEET: FleetEntry[] = [
  {
    category: "sedan",
    name: "Sedan Taxi (Swift Dzire / Honda Amaze)",
    brand: "Maruti Suzuki",
    model: "Swift Dzire",
    seats: 4,
    doors: 4,
    fuelType: "Diesel",
    cargoLitres: 378,
    pricePerKm: "14",
    image: "https://cabschennai.in/city-cabs-logo-new.webp",
    description:
      "Comfortable AC sedan for 4 passengers with ample boot space — ideal for airport transfers, intercity drops, and small-family outstation trips.",
  },
  {
    category: "suv",
    name: "SUV Taxi (Innova Crysta)",
    brand: "Toyota",
    model: "Innova Crysta",
    seats: 7,
    doors: 4,
    fuelType: "Diesel",
    cargoLitres: 300,
    pricePerKm: "20",
    image: "https://cabschennai.in/city-cabs-logo-new.webp",
    description:
      "Premium 7-seater SUV with reclining captain seats — preferred for outstation trips, hill stations, and group family travel across Tamil Nadu.",
  },
  {
    category: "tempo",
    name: "Tempo Traveller (12 Seater)",
    brand: "Force Motors",
    model: "Force Traveller 3700",
    seats: 12,
    doors: 2,
    fuelType: "Diesel",
    cargoLitres: 800,
    pricePerKm: "25",
    image: "https://cabschennai.in/city-cabs-logo-new.webp",
    description:
      "12-seater AC tempo traveller with push-back seats and roof carrier — built for group tours, pilgrimages and corporate outings.",
  },
];

const buildCarNode = (v: FleetEntry) => ({
  "@type": "Car",
  "@id": `https://cabschennai.in/tariff#${v.category}`,
  name: v.name,
  description: v.description,
  brand: { "@type": "Brand", name: v.brand },
  model: v.model,
  vehicleSeatingCapacity: v.seats,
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
  aggregateRating: {
    "@type": "AggregateRating",
    ...SITE_RATING,
  },
});

/**
 * Build a schema.org ItemList of fleet vehicles.
 * Pass categories to filter (e.g., ['suv'] for luxury page, ['tempo'] for tempo page).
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
