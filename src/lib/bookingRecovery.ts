import type { CatalogueVehicle } from "@/data/vehicleCatalogue";

export const JOURNEY_TYPES = ["airport-transfer", "outstation-oneway", "outstation-roundtrip", "local-cab"] as const;
export type JourneyType = typeof JOURNEY_TYPES[number];

export const TRIP_PLANNER_BOOKING = { serviceType: "local-cab", rentalPackage: "8hr-80km" } as const;

export function bookingContext(pathname: string, prefilled?: string) {
  if (JOURNEY_TYPES.includes(prefilled as JourneyType)) return { serviceType: prefilled as JourneyType, premium: false };
  if (prefilled === "luxury-rental") return { serviceType: "local-cab" as const, premium: true };
  if (prefilled === "luxury") return { serviceType: "outstation-oneway" as const, premium: true };
  if (/airport/.test(pathname)) return { serviceType: "airport-transfer" as const, premium: false };
  if (/round-trip|roundtrip/.test(pathname)) return { serviceType: "outstation-roundtrip" as const, premium: false };
  if (/local-cab|local-rental|hourly/.test(pathname)) return { serviceType: "local-cab" as const, premium: false };
  return { serviceType: "outstation-oneway" as const, premium: /luxury/.test(pathname) };
}

/** Package key stays unchanged for pricing; enum classification uses duration only. */
export function bookingServiceEnum(serviceType: string, rentalPackage?: string) {
  const service = serviceType.replace(/-/g, "_");
  if (service === "local_cab" || service === "luxury_rental") {
    const hours = Number(rentalPackage?.match(/^(\d+)hr-\d+km$/)?.[1]);
    if (!(hours >= 4 && hours <= 12)) return null;
    return hours <= 6 ? "halfday" : "fullday";
  }
  if (["outstation_oneway", "airport_transfer", "outstation_roundtrip", "fullday", "halfday"].includes(service)) return service;
  return null;
}

export function validCoordinates(coords?: { lat: number; lng: number }) {
  return !!coords && Number.isFinite(coords.lat) && Number.isFinite(coords.lng)
    && Math.abs(coords.lat) <= 90 && Math.abs(coords.lng) <= 180;
}

export function preferredVehicles(vehicles: readonly CatalogueVehicle[], premium: boolean) {
  return premium ? vehicles.filter((v) => v.vehicle_type === "crysta") : vehicles;
}

export function routeCallbackDetails(trip: {
  serviceType: string; pickupLocations: { value: string }[]; dropoffLocations: { value: string }[];
  pickupDate: string; pickupTime: string; endDate?: string; endTime?: string;
  rentalPackage?: string; preferredCategory?: string; flightNumber?: string;
  adults: number; kids: number; bags23kg: number; bags15kg: number; routeId?: string;
}) {
  return {
    pickup: trip.pickupLocations.map((l) => l.value.trim()).filter(Boolean).join(" → ").slice(0, 300),
    drop: trip.dropoffLocations.map((l) => l.value.trim()).filter(Boolean).join(" → ").slice(0, 300),
    travel_date: trip.pickupDate || undefined,
    travel_time: trip.pickupTime || undefined,
    service_type: bookingServiceEnum(trip.serviceType, trip.rentalPackage) ?? trip.serviceType,
    route_id: trip.routeId,
    message: [trip.endDate && `Return: ${trip.endDate} ${trip.endTime || ""}`,
      trip.rentalPackage && `Package: ${trip.rentalPackage}`, trip.preferredCategory && `Vehicle preference: ${trip.preferredCategory}`,
      trip.flightNumber && `Flight: ${trip.flightNumber}`,
      `Passengers: ${trip.adults} adults, ${trip.kids} children; bags: ${trip.bags23kg} large, ${trip.bags15kg} medium`,
    ].filter(Boolean).join(" | "),
  };
}