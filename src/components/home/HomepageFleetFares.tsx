import { Link } from "react-router-dom";
import { VEHICLE_CATALOGUE } from "@/data/vehicleCatalogue";
import {
  HOME_FLEET_HEADING,
  HOME_FLEET_INTRO,
  HOME_FLEET_CARDS,
  HOME_BILLING,
  HOME_BILLING_TIP,
  HOME_INCLUSION_COLUMNS,
  HOME_INCLUSION_ROWS,
  HOME_INCLUSION_NOTES,
  HOME_FLEET_LINKS,
} from "@/data/homepageFleetFares";

/**
 * Homepage fleet, billing and inclusions section. All text and figures come
 * from src/data/homepageFleetFares.ts.
 * No JSON-LD here.
 */
const IMAGE_TYPE: Record<string, string> = { sedan: "sedan", suv: "suv", crysta: "crysta", tempo: "maxi_cab" };
const imageFor = (id: string) => VEHICLE_CATALOGUE.find((v) => v.vehicle_type === IMAGE_TYPE[id]);

const linkClass = "inline-flex items-center min-h-12 text-sm font-semibold text-primary hover:underline";

const HomepageFleetFares = () => (
  <section id="fleet-and-fares" aria-labelledby="home-fleet-title" className="py-10 bg-muted/30">
    <div className="container px-4">
      <h2 id="home-fleet-title" className="text-2xl md:text-3xl font-bold mb-2">{HOME_FLEET_HEADING}</h2>
      <p className="text-muted-foreground max-w-3xl mb-6">{HOME_FLEET_INTRO}</p>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HOME_FLEET_CARDS.map((c) => {
          const img = imageFor(c.id);
          return (
            <li key={c.id} className="flex flex-col rounded-lg border bg-card p-4">
              {img?.image && (
                <img
                  src={img.image}
                  alt={img.imageCaption ? img.imageCaption.replace(/^Pictured:\s*/, "") : c.name}
                  width={320}
                  height={180}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-video object-contain mb-3"
                />
              )}
              <h3 className="text-lg font-semibold leading-snug">{c.name}</h3>
              <p className="text-sm font-medium text-primary mt-1">Up to {c.capacity}, excluding the driver</p>
              <p className="text-sm text-muted-foreground mt-1">{c.note}</p>
              <p className="text-sm mt-2"><span className="font-medium">Suits:</span> <span className="text-muted-foreground">{c.suits}</span></p>
              <ul className="text-sm text-muted-foreground mt-2 space-y-1 list-disc pl-5">
                <li>{c.outstation}</li>
                <li>{c.local}</li>
              </ul>
              <div className="mt-auto pt-2 flex flex-wrap items-center gap-x-4">
                <a href="#booking" className={linkClass}>Book this vehicle</a>
                <Link to={c.link.href} className={linkClass}>{c.link.label}</Link>
              </div>
            </li>
          );
        })}
      </ul>

      <h3 className="text-xl font-semibold mt-8 mb-3">One-way drop or round trip: how you are billed</h3>
      <div className="grid gap-4 md:grid-cols-2">
        {HOME_BILLING.map((b) => (
          <article key={b.title} className="rounded-lg border bg-card p-4">
            <h4 className="text-lg font-semibold">{b.title}</h4>
            <p className="text-sm text-muted-foreground mt-1">{b.answer}</p>
            <p className="text-sm text-foreground mt-2">{b.example}</p>
            <Link to={b.link.href} className={linkClass}>{b.link.label}</Link>
          </article>
        ))}
      </div>
      <p className="text-sm text-muted-foreground mt-3 max-w-3xl">{HOME_BILLING_TIP}</p>

      <h3 className="text-xl font-semibold mt-8 mb-3">What each fare includes</h3>
      <div className="overflow-x-auto rounded-lg border bg-card">
        <table className="w-full text-sm">
          <caption className="sr-only">Toll, permit, parking and driver allowance by fare type</caption>
          <thead className="bg-muted/50 text-left">
            <tr>
              {HOME_INCLUSION_COLUMNS.map((h) => (
                <th key={h} scope="col" className="p-2 sm:p-3 font-semibold sm:whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {HOME_INCLUSION_ROWS.map((r) => (
              <tr key={r.fareType} className="border-t align-top">
                <th scope="row" className="p-2 sm:p-3 text-left font-semibold text-foreground min-w-[9rem] sm:min-w-[14rem]">
                  {r.fareType}
                  {r.detail && <span className="block font-normal text-muted-foreground">{r.detail}</span>}
                </th>
                {[r.toll, r.permit, r.parking, r.bata].map((v, i) => (
                  <td key={i} className={`p-2 sm:p-3 sm:whitespace-nowrap ${v === "Included" ? "text-foreground font-medium" : "text-muted-foreground"}`}>{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="text-xs text-muted-foreground mt-2 space-y-1 list-disc pl-5 max-w-4xl">
        {HOME_INCLUSION_NOTES.map((n) => <li key={n}>{n}</li>)}
      </ul>

      <nav aria-label="Fares and tariff pages" className="flex flex-wrap gap-x-5 mt-2">
        {HOME_FLEET_LINKS.map((l) => (
          <Link key={l.href} to={l.href} className={linkClass}>{l.label}</Link>
        ))}
      </nav>
    </div>
  </section>
);

export default HomepageFleetFares;
