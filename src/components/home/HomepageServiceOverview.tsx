import { Link } from "react-router-dom";
import { businessFacts } from "@/data/businessFacts";
import { FLEET_CATEGORIES } from "@/data/vehicleCapacity";
import { ONEWAY_RATES, ROUNDTRIP_RATES, LOCAL_PACKAGES } from "@/lib/pricing";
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

const LOCAL_ROWS = [
  { key: "4hr-40km", label: "4 hr / 40 km" },
  { key: "8hr-80km", label: "8 hr / 80 km" },
  { key: "10hr-100km", label: "10 hr / 100 km" },
].flatMap((r) => (LOCAL_PACKAGES[r.key] ? [{ ...r, ...LOCAL_PACKAGES[r.key] }] : []));

const RETURN_LINKS = [
  { to: "/pondicherry-to-chennai-taxi", label: "Pondicherry to Chennai" },
  { to: "/sricity-to-chennai-taxi", label: "Sri City to Chennai" },
  { to: "/tada-to-chennai-taxi", label: "Tada to Chennai" },
  { to: "/sullurupeta-to-chennai-taxi", label: "Sullurupeta to Chennai" },
  { to: "/gummidipoondi-to-chennai-taxi", label: "Gummidipoondi to Chennai" },
  { to: "/nellore-to-chennai-taxi", label: "Nellore to Chennai" },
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
                Chennai Central (MAS), Chennai Egmore (MS), Tambaram (TBM) and Chennai Airport (MAA).
                Bus connections include Kilambakkam (KCBT) for southern routes, Koyambedu (CMBT)
                and Madhavaram (MMBT) for northern routes. Confirm the exact station entrance,
                terminal and permitted meeting point when booking.
              </dd>
            </div>
            <div>
              <dt className="font-medium">Port and business transfers</dt>
              <dd className="text-muted-foreground">
                Pre-book transfers to and from Chennai Port, Kamarajar Port (Ennore) and
                Kattupalli Port and shipyard, as well as Chennai Trade Centre, DLF IT Park,
                Manapakkam and the OMR IT Corridor. Port entry is controlled: share your gate,
                visitor authorization and reporting time. Pickups depend on permitted access,
                vehicle availability and booking confirmation; a taxi booking does not grant port entry.
              </dd>
            </div>
          </dl>
          <Link to="/service-network" className="text-sm font-semibold text-primary hover:underline inline-flex items-center min-h-12 mt-1">
            View service network
          </Link>
          <p className="text-sm text-muted-foreground mt-2">
            <strong className="text-foreground">Service and support hours:</strong>{" "}
            {businessFacts.hoursOfOperation}
          </p>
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
            {[FLEET_CATEGORIES.sedan, FLEET_CATEGORIES.suv, FLEET_CATEGORIES.crysta, FLEET_CATEGORIES.tempo].map((v) => (
              <li key={v.id}>
                <span className="font-medium">{v.displayName}</span>{" "}
                <span className="text-muted-foreground">
                  — recommended booking capacity: {v.recommendedPassengers} passengers, excluding the driver.
                  {" "}{v.configurationNote}
                  {v.id === "crysta" || v.id === "tempo" ? " Outstation bookings are billed as round trips." : ""}
                </span>
              </li>
            ))}
          </ul>
          <Link to="/tempo-traveller-chennai" className="text-sm font-semibold text-primary hover:underline inline-flex items-center min-h-12 mt-1">
            Tempo Traveller hire
          </Link>
        </article>
        <article>
          <p className="text-lg font-semibold mb-2">Hospital and medical travel</p>
          <p className="text-sm text-muted-foreground">
            Pre-booked drops to Apollo Hospitals (Greams Road and Vanagaram), MIOT International
            (Manapakkam), MGM Healthcare, Kauvery Hospital and outstation trips to CMC Vellore.
            Tell us when booking if you travel with senior parents, an expecting mother, an infant
            or a wheelchair, so we can plan boot space, rest stops and the hospital entrance drop point.
          </p>
        </article>

        <article>
          <p className="text-lg font-semibold mb-2">Industrial belts and SEZ travel</p>
          <p className="text-sm text-muted-foreground">
            Employee, vendor and visitor cabs for Sriperumbudur, Oragadam, Irungattukottai,
            Maraimalai Nagar and Sri City SEZ, with GST invoices for business bookings. Share the
            plant gate and reporting time when booking.
          </p>
        </article>

        <article>
          <p className="text-lg font-semibold mb-2">Local hourly rental packages</p>
          <table className="w-full text-sm">
            <caption className="sr-only">Local Chennai rental package fares</caption>
            <thead>
              <tr className="text-left border-b">
                <th scope="col" className="py-1 font-medium">Package</th>
                <th scope="col" className="py-1 font-medium">Sedan</th>
                <th scope="col" className="py-1 font-medium">SUV</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {LOCAL_ROWS.map((r) => (
                <tr key={r.key} className="border-b border-border/50">
                  <th scope="row" className="py-1 font-normal text-foreground">{r.label}</th>
                  <td className="py-1">{inr(r.sedan)}</td>
                  <td className="py-1">{inr(r.suv)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <Link to="/tariff" className="text-sm font-semibold text-primary hover:underline inline-flex items-center min-h-12 mt-1">
            All local packages
          </Link>
        </article>
      </div>
      <nav aria-label="Return trips to Chennai" className="mt-4 border-t border-border pt-3">
        <h3 className="text-lg font-semibold">Return trips to Chennai</h3>
        <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">
          {RETURN_LINKS.map((l) => (
            <Link key={l.to} to={l.to} className="inline-flex items-center min-h-12 text-primary hover:underline">
              {l.label} taxi
            </Link>
          ))}
        </div>
      </nav>
      <nav aria-label="Chennai destination fare guides" className="mt-4 border-t border-border pt-3">
        <h3 className="text-lg font-semibold">Chennai destination fare guides</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Compare one-way and return-trip options, published fares and route details before booking.
          Check each guide for inclusions; not every route has an all-inclusive fare.
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">
          {["Bangalore", "Pondicherry", "Tirupati", "Vellore", "Madurai", "Coimbatore", "Trichy"].map((destination) => (
            <Link key={destination} to={`/fare-from-chennai-to-${destination.toLowerCase()}`} className="inline-flex items-center min-h-12 text-primary hover:underline">
              Chennai to {destination} fares
            </Link>
          ))}
        </div>
      </nav>
    </div>
  </section>
);

export default HomepageServiceOverview;
