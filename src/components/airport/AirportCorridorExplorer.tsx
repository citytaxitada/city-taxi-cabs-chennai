import { Helmet } from "react-helmet";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeftRight, Clock, Plane } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/funnelTelemetry";
import {
  AIRPORT_CORRIDORS, AIRPORT_CORRIDOR_HEADING, AIRPORT_CORRIDOR_INTRO, AIRPORT_CORRIDOR_COMMON,
  AIRPORT_CORRIDOR_SOURCES, AIRPORT_HOTEL_NOTE, airportCorridorSchema,
} from "@/data/airportCorridors";

const track = (cta: string) => trackEvent("funnel_cta_clicked", { source_page: "/airport-transfers", cta_type: cta });

/**
 * Corridor picker for /airport-transfers. Every corridor stays in the page
 * (inactive ones are only hidden) so the content matches the prerendered HTML.
 */
export default function AirportCorridorExplorer() {
  const [params, setParams] = useSearchParams();
  const requested = params.get("corridor");
  const active = AIRPORT_CORRIDORS.some((c) => c.id === requested) ? requested! : AIRPORT_CORRIDORS[0].id;
  const select = (id: string) => {
    setParams((prev) => { const next = new URLSearchParams(prev); next.set("corridor", id); return next; }, { replace: true, preventScrollReset: true });
    track(`corridor_${id}`);
  };

  return (
    <section id="airport-corridors" className="py-10 bg-muted/30" aria-labelledby="airport-corridors-heading">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify({ "@context": "https://schema.org", ...airportCorridorSchema() }).replace(/</g, "\\u003c")}</script>
      </Helmet>
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 id="airport-corridors-heading" className="text-2xl md:text-3xl font-bold mb-2">{AIRPORT_CORRIDOR_HEADING}</h2>
        <p className="text-muted-foreground mb-5">{AIRPORT_CORRIDOR_INTRO}</p>

        <div role="tablist" aria-label="Airport corridors" className="flex flex-wrap gap-2 mb-4">
          {AIRPORT_CORRIDORS.map((c) => (
            <button key={c.id} type="button" role="tab" id={`corridor-tab-${c.id}`} aria-selected={active === c.id} aria-controls={`corridor-${c.id}`}
              onClick={() => select(c.id)}
              className={`min-h-12 rounded-full border px-4 text-sm font-medium transition-colors ${active === c.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:bg-muted"}`}>
              {c.tab}
            </button>
          ))}
        </div>

        {AIRPORT_CORRIDORS.map((c) => (
          <div key={c.id} role="tabpanel" id={`corridor-${c.id}`} aria-labelledby={`corridor-tab-${c.id}`} hidden={active !== c.id}
            className="rounded-lg border bg-card p-5 space-y-4">
            <h3 className="text-xl font-bold flex items-start gap-2"><Plane className="h-5 w-5 mt-1 text-primary shrink-0" aria-hidden="true" />{c.heading}</h3>
            <p className="text-muted-foreground">{c.answer}</p>
            <ul className="space-y-1 text-sm">
              {c.fares.map((f) => <li key={f} className="rounded-md bg-muted/60 px-3 py-2">{f}</li>)}
            </ul>
            <dl className="grid gap-3 md:grid-cols-2 text-sm">
              {c.intents.map((i) => (
                <div key={i.label}>
                  <dt className="font-semibold">{i.label}</dt>
                  <dd className="text-muted-foreground">{i.text}</dd>
                </div>
              ))}
              {c.hotels.length > 0 && (
                <div className="md:col-span-2">
                  <dt className="font-semibold">Hotels on this corridor</dt>
                  <dd className="text-muted-foreground">
                    {c.hotels.map((h, n) => (
                      <span key={h.name}>{n > 0 && ", "}{h.stayUrl
                        ? <a href={h.stayUrl} target="_blank" rel="noopener sponsored" className="text-primary underline">{h.name} ({h.area})</a>
                        : `${h.name} (${h.area})`}</span>
                    ))}. {AIRPORT_HOTEL_NOTE}
                  </dd>
                </div>
              )}
            </dl>
            <div className="flex flex-wrap gap-2">
              <Button asChild size="lg"><Link to={c.arrival.href} rel="nofollow" onClick={() => track(`corridor_arrival_${c.id}`)}>{c.arrival.label}</Link></Button>
              <Button asChild size="lg" variant="outline"><Link to={c.departure.href} rel="nofollow" onClick={() => track(`corridor_departure_${c.id}`)}><ArrowLeftRight className="h-4 w-4 mr-1" aria-hidden="true" />{c.departure.label}</Link></Button>
              {c.dayCab && <Button asChild size="lg" variant="outline"><Link to={c.dayCab.href} rel="nofollow" onClick={() => track(`corridor_daycab_${c.id}`)}><Clock className="h-4 w-4 mr-1" aria-hidden="true" />{c.dayCab.label}</Link></Button>}
            </div>
            <nav aria-label={`${c.tab} pages`}>
              <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                {c.links.map((l) => <li key={l.href}><Link to={l.href} className="inline-flex min-h-12 items-center text-primary underline">{l.label}</Link></li>)}
              </ul>
            </nav>
          </div>
        ))}

        <h3 className="text-lg font-semibold mt-6 mb-2">Applies to every corridor</h3>
        <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
          {AIRPORT_CORRIDOR_COMMON.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <p className="text-sm text-muted-foreground mt-4">
          Official information:{" "}
          {AIRPORT_CORRIDOR_SOURCES.map((s, n) => (
            <span key={s.href}>{n > 0 && " · "}<a href={s.href} target="_blank" rel="noopener noreferrer" className="text-primary underline">{s.label}</a></span>
          ))}
        </p>
      </div>
    </section>
  );
}
