/**
 * City Cabs fleet taxonomy + capacity model.
 *
 * Two layers are kept deliberately separate:
 *  1. Manufacturer/model identity (model names in manufacturer spelling).
 *     Manufacturer seating varies per model and is NOT encoded here as a
 *     universal number for a commercial category.
 *  2. City Cabs commercial booking category — the recommended passenger
 *     count we accept for comfortable booking, plus availability rules.
 */
export type CommercialCategory = "sedan" | "suv" | "crysta" | "premium" | "tempo";

export interface CategoryCapacity {
  id: CommercialCategory;
  label: string;
  /** Short customer-facing name used on quote cards. */
  displayName: string;
  models: readonly string[];
  /** City Cabs recommended booking capacity (passengers, excluding driver). */
  recommendedPassengers: number;
  /** Customer-facing configuration note (operational, not manufacturer spec). */
  configurationNote: string;
}

export const FLEET_CATEGORIES: Record<CommercialCategory, CategoryCapacity> = {
  sedan: {
    id: "sedan",
    label: "Sedan / Passenger Car",
    displayName: "Sedan (Swift Dzire / Aura / Etios or similar)",
    models: ["Swift Dzire", "Aura", "Amaze", "Sunny", "Zest", "Tigor", "Urban Cruiser Taisor", "Fronx", "Ciaz", "Glanza", "Baleno", "Etios"],
    recommendedPassengers: 4,
    configurationNote: "City Cabs recommended booking capacity: 4 passengers. Manufacturer seating varies by model.",
  },
  suv: {
    id: "suv",
    label: "SUV / MPV",
    displayName: "SUV (Ertiga / Rumion / Innova or similar)",
    models: ["Innova", "Xylo", "Lodgy", "Carens", "Ertiga", "Rumion", "Marazzo"],
    recommendedPassengers: 6,
    configurationNote: "6+1 and 7+1 options, subject to availability.",
  },
  crysta: {
    id: "crysta",
    label: "Toyota Innova Crysta",
    displayName: "Toyota Innova Crysta",
    models: ["Toyota Innova Crysta"],
    recommendedPassengers: 6,
    configurationNote: "Standard City Cabs Crysta service is 6+1. A 7+1 option is subject to availability; baby-seat accommodation in a 6+1 Crysta may be arranged where operationally appropriate and available.",
  },
  premium: {
    id: "premium",
    label: "Premium / Luxury",
    displayName: "Premium / Luxury fleet",
    models: ["Toyota Innova Crysta", "Kia Carnival", "Toyota Urban Cruiser Hyryder", "Toyota Innova Hycross", "Toyota Fortuner", "Toyota Vellfire"],
    recommendedPassengers: 6,
    configurationNote: "6+1 and 7+1 options, subject to availability.",
  },
  tempo: {
    id: "tempo",
    label: "Tempo Traveller",
    displayName: "Tempo Traveller (12+1)",
    models: ["Force Tempo Traveller"],
    recommendedPassengers: 12,
    configurationNote: "12+1 standard; 18+1, 21+1 and 24+1 on demand, subject to availability.",
  },
};

/** Maps booking vehicle_type values (incl. legacy maxi_cab) to a commercial category. */
export const categoryForVehicleType = (t: string): CategoryCapacity => {
  const k = (t || "").toLowerCase().replace(/[- ]/g, "_");
  if (k === "maxi_cab" || k === "tempo" || k === "tempo_traveller") return FLEET_CATEGORIES.tempo;
  if (k === "crysta" || k === "innova_crysta" || k === "premium_suv") return FLEET_CATEGORIES.crysta;
  if (k === "suv") return FLEET_CATEGORIES.suv;
  return FLEET_CATEGORIES.sedan;
};
