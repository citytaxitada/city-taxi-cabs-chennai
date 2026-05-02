import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { routeToLocationsMap } from "@/data/internalLinksMap";
import { isIndexableTnDistrict } from "@/data/tnIndexableDistricts";

interface ServiceAreaDistrictsProps {
  /** Route key matching keys in routeToLocationsMap, e.g. "bangalore", "tirupati". */
  routeKey: string;
  /** Display name of the destination, e.g. "Bangalore". */
  destination: string;
}

// Mapping where slug differs from internal key
const slugAliases: Record<string, string> = {
  tiruppur: "tirupur",
  kanyakumari: "kanniyakumari",
};

const titleCase = (s: string) =>
  s.replace(/(^|[-\s])\w/g, (m) => m.toUpperCase()).replace(/-/g, " ");

/**
 * Reverse-link strip: surfaces the TN district hubs that this route serves so
 * link equity flows from high-authority route pages back to the indexable
 * `/tamil-nadu/<district>` hubs. Crawlable `<Link>` anchors only.
 */
const ServiceAreaDistricts = ({ routeKey, destination }: ServiceAreaDistrictsProps) => {
  const districts = routeToLocationsMap[routeKey] || [];
  const indexable = districts
    .map((d) => slugAliases[d] || d)
    .filter((d) => isIndexableTnDistrict(d));

  if (indexable.length === 0) return null;

  return (
    <section className="py-8 bg-muted/20 border-t" aria-labelledby="service-area-heading">
      <div className="container px-4 max-w-4xl mx-auto">
        <h2 id="service-area-heading" className="text-lg md:text-xl font-bold mb-3 flex items-center gap-2">
          <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
          Service Area Includes
        </h2>
        <p className="text-sm text-muted-foreground mb-4">
          The Chennai to {destination} route serves passengers from these Tamil Nadu districts —
          tap to see local pickup details, fares, and city-specific information.
        </p>
        <div className="flex flex-wrap gap-2">
          {indexable.map((d) => (
            <Link
              key={d}
              to={`/tamil-nadu/${d}`}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-background border text-sm font-medium hover:border-primary hover:text-primary transition-colors"
              aria-label={`Cab service in ${titleCase(d)} district`}
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Cab service in {titleCase(d)}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceAreaDistricts;
