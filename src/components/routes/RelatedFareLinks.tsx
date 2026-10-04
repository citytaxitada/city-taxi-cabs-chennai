import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface Props {
  destination: string;
  destinationSlug: string;
}

// Patch 5: Internal link strip on route pages.
// Boosts crawl depth from route → service hubs + reverse route + tariff.
const RelatedFareLinks = ({ destination, destinationSlug }: Props) => {
  const links = [
    { to: "/tariff", label: `Chennai Taxi Tariff & Per-KM Rates` },
    { to: "/one-way-cab-chennai", label: `One-Way Cab from Chennai` },
    { to: "/round-trip-taxi-chennai", label: `Round-Trip Taxi from Chennai` },
    { to: "/chennai-airport-drop-taxi", label: `Chennai Airport Drop Taxi` },
    { to: "/outstation-taxi-chennai", label: `All Outstation Taxi Services` },
    { to: `/${destinationSlug}-to-chennai-taxi`, label: `${destination} to Chennai Return Taxi` },
  ];

  return (
    <section className="py-8 bg-muted/20 border-t" aria-label="Related fare & service links">
      <div className="container px-4 max-w-4xl mx-auto">
        <h2 className="text-xl md:text-2xl font-bold mb-4">
          Related Fares & Services for Chennai → {destination}
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="flex items-center justify-between gap-2 p-3 rounded-md border bg-card hover:border-primary hover:text-primary transition-colors text-sm"
              >
                <span className="truncate">{l.label}</span>
                <ArrowRight className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default RelatedFareLinks;
