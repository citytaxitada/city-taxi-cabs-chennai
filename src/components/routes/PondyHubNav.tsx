import { Link, useLocation } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Car, RotateCw, MapPinned, Plane, ArrowLeftRight, Compass, IndianRupee } from "lucide-react";

/**
 * Internal hub-nav for the 6-page Pondicherry topical cluster.
 * Surfaces sibling URLs so Googlebot + AI crawlers see the full hub.
 * Auto-hides the link to the current page.
 */
interface HubLink {
  to: string;
  label: string;
  hint: string;
  Icon: typeof Car;
}

const LINKS: HubLink[] = [
  { to: "/chennai-to-pondicherry-taxi", label: "Hub · All Pondicherry Cabs", hint: "Distance, fares, sights, hotels", Icon: Compass },
  { to: "/fare-from-chennai-to-pondicherry", label: "Fare Chart · Chennai to Pondicherry", hint: "All vehicle fares on one page · 150 km via ECR", Icon: IndianRupee },
  { to: "/chennai-to-pondicherry-one-way-taxi", label: "One-Way Drop Taxi", hint: "Sedan ₹3,200 · SUV ₹4,800 · all-inclusive", Icon: Car },
  { to: "/chennai-to-pondicherry-round-trip-taxi", label: "Round Trip Cab", hint: "1D Sedan ₹5,680 · 1D SUV ₹8,000 · Sedan 2D ₹8,900 · 3D ₹12,400 · 4D ₹16,200", Icon: RotateCw },
  { to: "/chennai-to-pondicherry-tour-package", label: "Tour Package", hint: "1–4 day Auroville · Paradise Beach itineraries", Icon: MapPinned },
  { to: "/chennai-airport-to-pondicherry-taxi", label: "Airport (MAA) → Pondy", hint: "150 km · ₹3,200 all-inclusive · flight tracking", Icon: Plane },
  { to: "/pondicherry-to-chennai-taxi", label: "Pondicherry → Chennai", hint: "150 km · same all-inclusive rates", Icon: ArrowLeftRight },
];

interface Props {
  /** Heading text override. */
  title?: string;
}

const PondyHubNav = ({ title = "Pondicherry Cab Services — Pick Your Trip Type" }: Props) => {
  const { pathname } = useLocation();

  return (
    <section className="py-10 bg-muted/40 border-y border-border" aria-label="Pondicherry services">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">{title}</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Choose the service that matches your trip — all these pages share the same fleet, drivers and transparent pricing.
          </p>
          <div className="grid md:grid-cols-3 gap-3">
            {LINKS.filter((l) => l.to !== pathname).map(({ to, label, hint, Icon }) => (
              <Card key={to} className="hover:border-primary/40 transition-colors">
                <CardContent className="pt-4 pb-4">
                  <Link to={to} className="flex items-start gap-3 group">
                    <Icon className="h-5 w-5 text-primary mt-1 flex-shrink-0" aria-hidden="true" />
                    <div>
                      <div className="font-semibold text-foreground group-hover:text-primary transition-colors">{label}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{hint}</div>
                    </div>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PondyHubNav;
