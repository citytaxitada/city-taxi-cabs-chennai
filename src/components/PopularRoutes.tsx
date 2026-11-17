import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MapPin, ArrowRight, Info, Sparkles, TrendingUp, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import RouteDetailModal from "@/components/RouteDetailModal";
import { getRouteByDestination, RouteDetail } from "@/data/routeDetails";

// Priority routes — featured at the top with crawlable anchor links so Google
// passes link equity from the homepage directly to these high-intent pages.
const priorityRoutes = [
  {
    from: "Chennai",
    to: "Tirupati",
    slug: "/chennai-to-tirupati-taxi",
    distance: "160 km",
    duration: "~3 hours",
    fareFrom: "₹3,500",
    badge: "Most Booked",
    badgeIcon: TrendingUp,
    contextLabel: "Popular",
    tagline: "Daily darshan trips · Pre-paid temple drop",
  },
  {
    from: "Chennai",
    to: "Pondicherry",
    slug: "/chennai-to-pondicherry-taxi",
    distance: "150 km",
    duration: "3 hours",
    fareFrom: "₹3,200",
    badge: "Popular Weekend",
    badgeIcon: Sparkles,
    contextLabel: "Weekend",
    tagline: "ECR scenic route · Beach & French quarter",
  },
  {
    from: "Chennai",
    to: "Bangalore",
    slug: "/chennai-to-bangalore-taxi",
    distance: "330 km",
    duration: "6 hours",
    fareFrom: "₹6,500",
    badge: "Premium Route",
    badgeIcon: Star,
    contextLabel: "Corporate",
    tagline: "NH48 expressway · Corporate one-way drop",
  },
  {
    from: "Chennai",
    to: "Sri City Tada",
    slug: "/sri-city-corporate-cab",
    distance: "90 km",
    duration: "about 2 hours",
    fareFrom: "₹3,000",
    badge: "Corporate Hub",
    badgeIcon: Sparkles,
    contextLabel: "Corporate",
    tagline: "SEZ employee transport & corporate drop",
  },
];

// Secondary popular routes — link to the destination page when the slug exists,
// otherwise open the existing modal preview.
const routes: Array<{
  from: string;
  to: string;
  distance: string;
  duration: string;
  slug?: string;
}> = [
  { from: "Chennai", to: "Pondicherry", distance: "150 km", duration: "3 hours", slug: "/chennai-to-pondicherry-taxi" },
  { from: "Chennai", to: "Tirupati", distance: "160 km", duration: "3 hours", slug: "/chennai-to-tirupati-taxi" },
  { from: "Chennai", to: "Nellore", distance: "180 km", duration: "3.5 hours", slug: "/chennai-to-nellore-taxi" },
  { from: "Chennai", to: "Gummidipoondi", distance: "60 km", duration: "1.5 hours", slug: "/gummidipoondi" },
  { from: "Chennai", to: "Bangalore", distance: "330 km", duration: "6 hours", slug: "/chennai-to-bangalore-taxi" },
  { from: "Chennai", to: "Sullurupeta", distance: "85 km", duration: "3 hours", slug: "/sullurupeta" },
  { from: "Chennai", to: "Sri City", distance: "90 km", duration: "about 2 hours", slug: "/sri-city" },
  { from: "Chennai", to: "Kanchipuram", distance: "75 km", duration: "1.5 hours", slug: "/chennai-to-kanchipuram-taxi" },
  { from: "Chennai", to: "Vellore", distance: "140 km", duration: "3 hours", slug: "/chennai-to-vellore-taxi" },
];

const PopularRoutes = () => {
  const navigate = useNavigate();
  const [selectedRoute, setSelectedRoute] = useState<RouteDetail | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (destination: string) => {
    const routeDetail = getRouteByDestination(destination);
    if (routeDetail) {
      setSelectedRoute(routeDetail);
      setIsModalOpen(true);
    }
  };

  return (
    <>
    <section id="routes" className="py-16 md:py-24">
      <div className="container px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Popular Outstation Routes</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
            Book outstation cabs for these frequently traveled routes from Chennai
          </p>
          <div className="max-w-3xl mx-auto text-left">
            <p className="text-sm text-muted-foreground leading-relaxed mb-3 text-justify">
              Our most-booked outstation services are{" "}
              <Link to="/chennai-to-tirupati-taxi" className="text-primary font-medium hover:underline">
                Chennai to Tirupati taxi
              </Link>
              ,{" "}
              <Link to="/chennai-to-pondicherry-taxi" className="text-primary font-medium hover:underline">
                Chennai to Pondicherry taxi
              </Link>
              , and{" "}
              <Link to="/chennai-to-bangalore-taxi" className="text-primary font-medium hover:underline">
                Chennai to Bangalore taxi
              </Link>
              {" "}— our most requested corridors. Each is served by sedans (from ₹15/km), spacious SUVs (from ₹22/km), and group-friendly Tempo Travellers with transparent per-kilometre pricing. WhatsApp enquiries are accepted 24/7 (human dispatch 05:00–22:00, automated assistance overnight).
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed text-justify">
              City Cabs Chennai offers reliable <strong>drop taxi service</strong> and <strong>one way cab booking</strong> across South India's most popular intercity corridors. NRI visitors can <strong>pre-book their outstation cab from Chennai</strong> before arriving in India, with flight monitoring on applicable pre-booked airport bookings and meet-and-greet service at the airport — accessible from any time zone worldwide.
            </p>
          </div>
        </div>

        {/* Priority routes — crawlable anchor cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {priorityRoutes.map((route) => {
            const BadgeIcon = route.badgeIcon;
            return (
              <Card
                key={route.slug}
                className="relative overflow-hidden border-2 border-primary/40 hover:border-primary hover:shadow-xl transition-all hover:-translate-y-1 bg-gradient-to-br from-primary/5 via-background to-secondary/5 group"
              >
                {/* Stretched-link pattern: the anchor wraps only the route title,
                    keeping anchor text short ("Chennai to Tirupati taxi") instead of
                    swallowing every badge, fare and CTA string in the card. The
                    ::after overlay keeps the full card clickable. */}
                <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-3 flex-wrap">
                      <Badge className="gap-1 bg-primary/10 text-primary border-primary/20 hover:bg-primary/15">
                        <BadgeIcon className="h-3 w-3" aria-hidden="true" />
                        {route.badge}
                      </Badge>
                      <span className="inline-flex items-center rounded-full border border-secondary/40 bg-secondary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-secondary">
                        {route.contextLabel}
                      </span>
                    </div>


                    <div className="flex items-center justify-between mb-3">
                      <Link
                        to={route.slug}
                        className="flex items-center justify-between w-full min-h-12 rounded-lg after:absolute after:inset-0 after:content-[''] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      >
                        <span className="flex items-center gap-2">
                          <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
                          <span className="font-bold text-lg">{route.from}</span>
                        </span>
                        <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                        <span className="flex items-center gap-2">
                          <MapPin className="h-5 w-5 text-secondary" aria-hidden="true" />
                          <span className="font-bold text-lg">{route.to}</span>
                        </span>
                        <span className="sr-only">taxi</span>
                      </Link>
                    </div>

                    <p className="text-xs text-muted-foreground mb-3 italic">{route.tagline}</p>

                    <div className="flex justify-between items-center text-sm mb-4 pb-3 border-b">
                      <span className="text-muted-foreground">📍 {route.distance}</span>
                      <span className="text-muted-foreground">⏱️ {route.duration}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[11px] text-muted-foreground uppercase tracking-wide">Fare from</p>
                        <p className="text-xl font-bold text-primary">{route.fareFrom}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                        Book Now
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </CardContent>

              </Card>
            );
          })}
        </div>

        {/* Secondary popular routes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {routes.map((route, index) => {
            const CardInner = (
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
                    <span className="font-semibold">{route.from}</span>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-secondary" aria-hidden="true" />
                    <span className="font-semibold">{route.to}</span>
                  </div>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground mb-3">
                  {route.distance ? <span>📍 {route.distance}</span> : <span />}
                  <span>⏱️ {route.duration}</span>
                </div>
                <div className="flex gap-2">
                  {route.slug ? (
                    <Button
                      variant="default"
                      size="sm"
                      className="flex-1"
                      asChild
                    >
                      <Link to={route.slug} aria-label={`Open ${route.from} to ${route.to} taxi booking page`}>
                        Book {route.to}
                      </Link>
                    </Button>
                  ) : null}
                  <Button
                    variant="outline"
                    size="sm"
                    className={route.slug ? "" : "w-full"}
                    onClick={(e) => {
                      e.preventDefault();
                      openModal(route.to);
                    }}
                    aria-label={`Quick preview of ${route.from} to ${route.to} route details`}
                  >
                    <Info className="h-4 w-4 mr-1" aria-hidden="true" />
                    Preview
                  </Button>
                </div>
              </CardContent>
            );

            return (
              <Card
                key={index}
                className="hover:shadow-lg transition-all hover:-translate-y-1 group"
              >
                {CardInner}
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            className="bg-gradient-to-r from-primary to-secondary hover:opacity-90"
            onClick={() => navigate("/routes")}
          >
            View All Routes
          </Button>
        </div>
      </div>

      <RouteDetailModal
        route={selectedRoute}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
    </>
  );
};

export default PopularRoutes;
