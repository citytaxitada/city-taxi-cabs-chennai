// Prints the figures the 2027 rate card PDF is built from, straight from the
// fare engine, so the PDF can never drift from the booking quote.
// Run: bun scripts/rate-card-data.ts > /tmp/rc/data.json
import { ONEWAY_RATES, ROUNDTRIP_RATES, AIRPORT_SLABS, LOCAL_PACKAGES, LOCAL_PACKAGE_STEP } from "../src/lib/pricing";
import { CRYSTA_TARIFF_2026, HYCROSS_TARIFF_2026 } from "../src/data/premiumVehicleTariff2026";
import { FLEET_CATEGORIES } from "../src/data/vehicleCapacity";
import { RATE_CARD_2027 } from "../src/data/rateCard";

console.log(JSON.stringify({
  oneWay: ONEWAY_RATES, roundTrip: ROUNDTRIP_RATES, airport: AIRPORT_SLABS,
  local: LOCAL_PACKAGES, step: LOCAL_PACKAGE_STEP,
  crysta: CRYSTA_TARIFF_2026, hycross: HYCROSS_TARIFF_2026, fleet: FLEET_CATEGORIES, rateCard: RATE_CARD_2027,
}, null, 1));
