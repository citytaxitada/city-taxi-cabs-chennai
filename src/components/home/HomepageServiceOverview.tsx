import { Link } from "react-router-dom";
import { businessFacts } from "@/data/businessFacts";
import { VEHICLE_CATALOGUE } from "@/data/vehicleCatalogue";
import { ONEWAY_RATES, ROUNDTRIP_RATES } from "@/lib/pricing";
import { PUBLISHED_PINS, PUBLISHED_DISTANCES } from "@/data/canonicalFacts";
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
  { id: "CHENNAI_BANGALORE", label: "Chennai → Bengaluru", to: "/chennai-to-bangalore-taxi" },
  { id: "GUMMIDIPOONDI_CHENNAI", label: "Chennai ↔ Gummidipoondi", to: "/chennai-to-gummidipoondi-taxi" },
];

const corridorRows = CORRIDORS.flatMap((c) => {
  const sedan = PUBLISHED_PINS[c.id]?.sedan?.fare;
  if (!sedan) return [];
  return [{ ...c, sedan, km: PUBLISHED_DISTANCES[c.id] }];
});

const sriCityOffice = businessFacts.branches.find((b) => b.role === "branch");
const hq = businessFacts.headquarters;

const HomepageServiceOverview = () => (
  <section aria-labelledby="home-overview-title" className="py-10 bg-background">
    <div className="container px-4">
      <h2 id="home-overview-title" className="text-2xl md:text-3xl font-bold mb-2">
        City Cabs Chennai at a glance
      </h2>
      <p className="text-muted-foreground max-w-3xl mb-6">
        {businessFacts.brandName} has offered pre-booked taxi services since {businessFacts.founded}.{" "}
        {businessFacts.hoursOfOperation}
      </p>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <article>
          <h3 className="text-lg font-semibold mb-2">Offices and service area</h3>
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
                Ponneri, Gummidipoondi (stationed fleet, not an office), Tada, Sri City and Sullurupeta.
              </dd>
            </div>
            <div>
              <dt className="font-medium">Outstation coverage</dt>
              <dd className="text-muted-foreground">
                {businessFacts.primaryStates.join(", ")}. Kerala is drop-off only — no pickups in Kerala.
              </dd>
            </div>
          </dl>
          <Link to="/service-network" className="text-sm font-semibold text-primary hover:underline inline-block mt-2">
            View service network
          </Link>
        </article>

        <article>
          <h3 className="text-lg font-semibold mb-2">Chennai Airport transfers</h3>
          <ul className="text-sm text-muted-foreground space-y-1.5 list-disc pl-5">
            <li>{MAA_TERMINAL_SUMMARY}</li>
            <li>{MAA_FLIGHT_MONITORING}</li>
            <li>{MAA_AVAILABILITY}</li>
          </ul>
          <Link to="/airport-transfers" className="text-sm font-semibold text-primary hover:underline inline-block mt-2">
            Airport transfer fares
          </Link>
        </article>

        <article>
          <h3 className="text-lg font-semibold mb-2">One-way and round-trip outstation</h3>
          <ul className="text-sm text-muted-foreground space-y-1.5 list-disc pl-5">
            <li>Sedan: {inr(ONEWAY_RATES.sedan.perKm)}/km one-way, {inr(ROUNDTRIP_RATES.sedan.perKm)}/km round trip.</li>
            <li>SUV: {inr(ONEWAY_RATES.suv.perKm)}/km one-way, {inr(ROUNDTRIP_RATES.suv.perKm)}/km round trip.</li>
            <li>One-way trips bill only the outward journey.</li>
          </ul>
          <div className="flex flex-wrap gap-x-4 mt-2 text-sm font-semibold">
            <Link to="/one-way-cab-chennai" className="text-primary hover:underline">One-way cabs</Link>
            <Link to="/outstation-taxi-chennai" className="text-primary hover:underline">Outstation taxi</Link>
            <Link to="/tariff" className="text-primary hover:underline">Full tariff</Link>
          </div>
        </article>

        <article>
          <h3 className="text-lg font-semibold mb-2">Fixed-fare corridors (sedan)</h3>
          <ul className="text-sm space-y-1.5">
            {corridorRows.map((r) => (
              <li key={r.id} className="flex justify-between gap-3">
                <Link to={r.to} className="text-primary hover:underline">{r.label}</Link>
                <span className="text-muted-foreground whitespace-nowrap">
                  {inr(r.sedan)}{r.km ? ` · ${r.km} km` : ""}
                </span>
              </li>
            ))}
          </ul>
        </article>

        <article>
          <h3 className="text-lg font-semibold mb-2">Corporate and Sri City travel</h3>
          <p className="text-sm text-muted-foreground">
            Employee, visitor and airport transport for Sri City and the Gummidipoondi industrial belt,
            with GST invoices available for business bookings.
          </p>
          <div className="flex flex-wrap gap-x-4 mt-2 text-sm font-semibold">
            <Link to="/sri-city" className="text-primary hover:underline">Sri City taxi</Link>
            <Link to="/gummidipoondi" className="text-primary hover:underline">Gummidipoondi</Link>
          </div>
        </article>

        <article>
          <h3 className="text-lg font-semibold mb-2">Vehicle categories</h3>
          <ul className="text-sm space-y-1.5">
            {VEHICLE_CATALOGUE.map((v) => (
              <li key={v.id}>
                <span className="font-medium">{v.name}</span>{" "}
                <span className="text-muted-foreground">
                  — {v.models}; up to {v.pax} passengers{v.roundTripOnly ? "; round trip only" : ""}.
                </span>
              </li>
            ))}
          </ul>
          <Link to="/tempo-traveller-chennai" className="text-sm font-semibold text-primary hover:underline inline-block mt-2">
            Tempo Traveller hire
          </Link>
        </article>
      </div>
    </div>
  </section>
);

export default HomepageServiceOverview;
