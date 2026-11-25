import { Link } from "react-router-dom";
import { businessFacts } from "@/data/businessFacts";
import { VEHICLE_CATALOGUE } from "@/data/vehicleCatalogue";
import { ONEWAY_RATES, ROUNDTRIP_RATES } from "@/lib/pricing";
import { PUBLISHED_PINS, PUBLISHED_DISTANCES, ALL_INCLUSIVE_ROUTES } from "@/data/canonicalFacts";
import {
  MAA_TERMINAL_SUMMARY,
  MAA_FLIGHT_MONITORING,
  MAA_AVAILABILITY,
} from "@/data/airportFacts";

/**
 * Homepage service overview — crawlable, fact-sourced summary.
 * Every value is read from the canonical modules; no JSON-LD is emitted here
 * (Organization / LocalBusiness / WebPage already exist sitewide).
 * Corridor fares are shown only when a published sedan pin exists.
 */
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const CORRIDORS: Array<{ id: string; label: string; to: string }> = [
  { id: "CHENNAI_AIRPORT_SRI_CITY", label: "Chennai Airport (MAA) → Sri City", to: "/chennai-airport-to-sri-city" },
  { id: "CHENNAI_PONDICHERRY", label: "Chennai → Pondicherry", to: "/chennai-to-pondicherry-taxi" },
  { id: "CHENNAI_TIRUPATI", label: "Chennai → Tirupati (one-way)", to: "/chennai-to-tirupati-taxi" },
  { id: "CHENNAI_BANGALORE", label: "Chennai → Bengaluru", to: "/chennai-to-bangalore-taxi" },
  { id: "GUMMIDIPOONDI_CHENNAI", label: "Chennai ↔ Gummidipoondi", to: "/chennai-to-gummidipoondi-taxi" },
];

const corridorRows = CORRIDORS.flatMap((c) => {
  const sedan = PUBLISHED_PINS[c.id]?.sedan?.fare;
  if (!sedan) return [];
  const suv = PUBLISHED_PINS[c.id]?.suv?.fare;
  return [{ ...c, sedan, suv, km: PUBLISHED_DISTANCES[c.id], allInclusive: ALL_INCLUSIVE_ROUTES.has(c.id) }];
});

const sriCityOffice = businessFacts.branches.find((b) => b.role === "branch");
const hq = businessFacts.headquarters;

const RATE_ROWS: Array<{ key: keyof typeof ONEWAY_RATES; label: string; oneWay: string; roundTrip: string }> = [
  { key: "sedan", label: "Sedan", oneWay: `${inr(ONEWAY_RATES.sedan.perKm)}/km`, roundTrip: `${inr(ROUNDTRIP_RATES.sedan.perKm)}/km` },
  { key: "suv", label: "SUV", oneWay: `${inr(ONEWAY_RATES.suv.perKm)}/km`, roundTrip: `${inr(ROUNDTRIP_RATES.suv.perKm)}/km` },
  { key: "crysta", label: "Innova Crysta", oneWay: "Round trip only", roundTrip: `${inr(ROUNDTRIP_RATES.crysta.perKm)}/km (${ROUNDTRIP_RATES.crysta.minKmPerDay} km min)` },
  { key: "tempo", label: "Tempo Traveller", oneWay: "Billed as round trip", roundTrip: `${inr(ROUNDTRIP_RATES.tempo.perKm)}/km` },
];

const HomepageServiceOverview = () => (
  <section aria-labelledby="home-overview-title" className="py-10 bg-background">
    <div className="container px-4">
      <h2 id="home-overview-title" className="text-2xl md:text-3xl font-bold mb-2">
        City Cabs Chennai at a glance
      </h2>
      <p id="home-overview-summary" className="text-muted-foreground max-w-3xl mb-6">
        {businessFacts.brandName} is a Chennai taxi company offering pre-booked airport transfers,
        one-way and round-trip outstation cabs since {businessFacts.founded}, with offices in{" "}
        {hq.locality}, {hq.city}{sriCityOffice ? ` and ${sriCityOffice.locality}` : ""}.{" "}
        {businessFacts.hoursOfOperation}
      </p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <article>
          <p className="text-lg font-semibold mb-2">Offices and service area</p>
          <dl className="text-sm space-y-2">
            <div>
              <dt className="font-medium">Offices</dt>
              <dd className="text-muted-foreground">
                {hq.locality}, {hq.city} (head office)
                {sriCityOffice ? ` and ${sriCityOffice.locality}, ${sriCityOffice.state}` : ""}.
              </dd>
            </div>
            <div>
              <dt className="font-medium">Northern corridor</dt>
              <dd className="text-muted-foreground">
                Ponneri, Gummidipoondi (branch office, KAT Complex, GNT Rd), Tada, Sri City and Sullurupeta.
              </dd>
            </div>
            <div>
              <dt className="font-medium">Outstation coverage</dt>
              <dd className="text-muted-foreground">
                {businessFacts.primaryStates.join(", ")}. Kerala is drop-off only — no pickups in Kerala.
              </dd>
            </div>
            <div>
              <dt className="font-medium">Major pickup points</dt>
              <dd className="text-muted-foreground">
                Pre-booked cab pickups can be arranged at major Chennai railway stations, bus terminals, airport and business locations, including Chennai Central (MAS), Chennai Egmore, Koyambedu CMBT, Kilambakkam KCBT, Chennai Airport (MAA), Chennai Trade Centre, DLF IT Park, Manapakkam and the OMR IT Corridor, subject to pickup-zone access, vehicle availability and booking confirmation.
              </dd>
            </div>
          </dl>
          <Link to="/service-network" className="text-sm font-semibold text-primary hover:underline inline-flex items-center min-h-12 mt-1">
            View service network
          </Link>
        </article>

        <article>
          <p className="text-lg font-semibold mb-2">Chennai Airport transfers</p>
          <ul className="text-sm text-muted-foreground space-y-1.5 list-disc pl-5">
            <li>{MAA_TERMINAL_SUMMARY}</li>
            <li>{MAA_FLIGHT_MONITORING}</li>
            <li>{MAA_AVAILABILITY}</li>
          </ul>
          <Link to="/airport-transfers" className="text-sm font-semibold text-primary hover:underline inline-flex items-center min-h-12 mt-1">
            Airport transfer fares
          </Link>
        </article>

        <article>
          <p className="text-lg font-semibold mb-2">One-way and round-trip outstation</p>
          <table className="w-full text-sm">
            <caption className="sr-only">Outstation per-km base rates by vehicle</caption>
            <thead>
              <tr className="text-left border-b">
                <th scope="col" className="py-1 font-medium">Vehicle</th>
                <th scope="col" className="py-1 font-medium">One-way</th>
                <th scope="col" className="py-1 font-medium">Round trip</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {RATE_ROWS.map((r) => (
                <tr key={r.key} className="border-b border-border/50">
                  <th scope="row" className="py-1 font-normal text-foreground">{r.label}</th>
                  <td className="py-1">{r.oneWay}</td>
                  <td className="py-1">{r.roundTrip}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-muted-foreground mt-2">
            Sedan and SUV one-way trips have a {ONEWAY_RATES.sedan.minBillableKm} km minimum; round trips have a{" "}
            {ROUNDTRIP_RATES.sedan.minKmPerDay} km/day minimum. Tolls, permits and parking are billed at actuals
            on per-km trips. Fixed-fare routes marked all-inclusive cover them; inclusions on other fixed-fare
            routes are confirmed in your quotation.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-2 text-sm font-semibold">
            <Link to="/one-way-cab-chennai" className="inline-flex items-center min-h-12 text-primary hover:underline">One-way cab fares</Link>
            <Link to="/outstation-taxi-chennai" className="inline-flex items-center min-h-12 text-primary hover:underline">Outstation taxi from Chennai</Link>
            <Link to="/tariff" className="inline-flex items-center min-h-12 text-primary hover:underline">Full tariff and charges</Link>
          </div>
        </article>

        <article>
          <p className="text-lg font-semibold mb-2">Fixed-fare corridors (Sedan and SUV)</p>
          <table className="w-full text-sm">
            <caption className="sr-only">Published fixed one-way Sedan and SUV fares and distances from Chennai</caption>
            <thead>
              <tr className="text-left border-b">
                <th scope="col" className="py-1 font-medium">Route</th>
                <th scope="col" className="py-1 font-medium">Sedan</th>
                <th scope="col" className="py-1 font-medium">SUV</th>
                <th scope="col" className="py-1 font-medium">Distance</th>
              </tr>
            </thead>
            <tbody>
              {corridorRows.map((r) => (
                <tr key={r.id} className="border-b border-border/50">
                  <th scope="row" className="py-1 font-normal">
                    <Link to={r.to} className="text-primary hover:underline">{r.label}</Link>
                  </th>
                  <td className="py-1 pl-2 text-muted-foreground whitespace-nowrap">{inr(r.sedan)}</td>
                  <td className="py-1 pl-2 text-muted-foreground whitespace-nowrap">{r.suv ? inr(r.suv) : "—"}</td>
                  <td className="py-1 pl-2 text-muted-foreground whitespace-nowrap">{r.km ? `${r.km} km` : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-muted-foreground mt-2">
            All-inclusive routes: {corridorRows.filter((r) => r.allInclusive).map((r) => r.label).join(", ") || "none"}.
            Inclusions on other routes are confirmed in your quotation.
          </p>
        </article>

        <article>
          <p className="text-lg font-semibold mb-2">Corporate and Sri City travel</p>
          <p className="text-sm text-muted-foreground">
            Employee, visitor and airport transport for Sri City and the Gummidipoondi industrial belt,
            with GST invoices available for business bookings.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-2 text-sm font-semibold">
            <Link to="/sri-city" className="inline-flex items-center min-h-12 text-primary hover:underline">Sri City taxi</Link>
            <Link to="/gummidipoondi" className="inline-flex items-center min-h-12 text-primary hover:underline">Gummidipoondi</Link>
          </div>
        </article>

        <article>
          <p className="text-lg font-semibold mb-2">Vehicle categories</p>
          <ul className="text-sm space-y-1.5">
            {VEHICLE_CATALOGUE.map((v) => (
              <li key={v.id}>
                <span className="font-medium">{v.name}</span>{" "}
                <span className="text-muted-foreground">
                  — {v.models}; up to {v.pax} passengers, excluding the driver{v.roundTripOnly ? "; round trip only" : ""}.
                </span>
              </li>
            ))}
          </ul>
          <Link to="/tempo-traveller-chennai" className="text-sm font-semibold text-primary hover:underline inline-flex items-center min-h-12 mt-1">
            Tempo Traveller hire
          </Link>
        </article>
      </div>
    </div>
  </section>
);

export default HomepageServiceOverview;
