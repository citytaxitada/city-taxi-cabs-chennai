/**
 * Booking-step vehicle catalogue. Local and database-independent so the
 * "Select Your Vehicle" step always renders. Capacity comes from
 * vehicleCapacity.ts; fares are computed by src/lib/pricing.ts.
 */
import sedanImage from "@/assets/sedan-hyundai-aura.webp";
import crystaImage from "@/assets/suv-crysta-white.webp";
import suvImage from "@/assets/suv-ertiga-white.jpg";
import tempoImage from "@/assets/maxicab-tempo-traveller.webp";
import { FLEET_CATEGORIES } from "@/data/vehicleCapacity";

export interface CatalogueVehicle {
  /** Stable non-UUID id; BookingForm sends vehicle_id = null for these. */
  id: string;
  name: string;
  /** Value understood by pricing.ts / pinnedFare.ts. */
  vehicle_type: "sedan" | "suv" | "crysta" | "maxi_cab";
  models: string;
  pax: number;
  rate_per_km: number;
  description: string;
  /** Only bookable as Round Trip when the customer picked One Way. */
  roundTripOnly: boolean;
  /** Verified image of a listed model, or null → labelled placeholder. */
  image: string | null;
  imageCaption: string | null;
}

export const VEHICLE_CATALOGUE: readonly CatalogueVehicle[] = [
  {
    id: "cat-sedan",
    name: "Sedan",
    vehicle_type: "sedan",
    models: "Maruti Suzuki Dzire / Hyundai Aura / Toyota Etios",
    pax: FLEET_CATEGORIES.sedan.recommendedPassengers,
    rate_per_km: 15,
    description: FLEET_CATEGORIES.sedan.configurationNote,
    roundTripOnly: false,
    image: sedanImage,
    imageCaption: "Pictured: Hyundai Aura",
  },
  {
    id: "cat-suv",
    name: "SUV",
    vehicle_type: "suv",
    models: "Ertiga / Innova / Kia Carens",
    pax: FLEET_CATEGORIES.suv.recommendedPassengers,
    rate_per_km: 22,
    description: FLEET_CATEGORIES.suv.configurationNote,
    roundTripOnly: false,
    image: suvImage,
    imageCaption: "Pictured: Maruti Suzuki Ertiga",
  },
  {
    id: "cat-premium-suv",
    name: "Premium SUV",
    vehicle_type: "crysta",
    models: "Innova Crysta / Innova Hycross",
    pax: FLEET_CATEGORIES.crysta.recommendedPassengers,
    rate_per_km: 0,
    description: FLEET_CATEGORIES.crysta.configurationNote,
    roundTripOnly: true,
    image: crystaImage,
    imageCaption: "Pictured: Toyota Innova Crysta",
  },
  {
    id: "cat-maxi-cab",
    name: "Maxi Cab",
    vehicle_type: "maxi_cab",
    models: "12 / 18 / 21 / 24-seater Tempo Traveller",
    pax: FLEET_CATEGORIES.tempo.recommendedPassengers,
    rate_per_km: 24,
    description: "12-seater standard; 18, 21 and 24-seater on demand, subject to availability.",
    roundTripOnly: true,
    image: tempoImage,
    imageCaption: "Pictured: Force Tempo Traveller",
  },
];

export const isOneWayService = (serviceType: string) =>
  (serviceType || "").toLowerCase().replace(/_/g, "-") === "outstation-oneway";

/** True when the vehicle needs the customer to switch to Round Trip first. */
export const needsRoundTripSwitch = (v: Pick<CatalogueVehicle, "roundTripOnly">, serviceType: string, approvedFixedTransfer = false) =>
  v.roundTripOnly && isOneWayService(serviceType) && !approvedFixedTransfer;
