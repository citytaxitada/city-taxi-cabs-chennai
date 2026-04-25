import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, ArrowRight, Info } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import RouteDetailModal from "@/components/RouteDetailModal";
import { routeDetails, getRouteByDestination, RouteDetail } from "@/data/routeDetails";

const routes = [
  { from: "Chennai", to: "Pondicherry", distance: "150 km", duration: "3 hours" },
  { from: "Chennai", to: "Tirupati", distance: "135 km", duration: "2.5 hours" },
  { from: "Chennai", to: "Nellore", distance: "180 km", duration: "3.5 hours" },
  { from: "Chennai", to: "Gummidipoondi", distance: "60 km", duration: "1.5 hours" },
  { from: "Chennai", to: "Bangalore", distance: "350 km", duration: "6 hours" },
  { from: "Chennai", to: "Sullurupeta", distance: "80 km", duration: "2 hours" },
  { from: "Chennai", to: "Sri City", distance: "100 km", duration: "2 hours" },
  { from: "Chennai", to: "Kanchipuram", distance: "75 km", duration: "1.5 hours" },
  { from: "Chennai", to: "Vellore", distance: "140 km", duration: "3 hours" }
];

const PopularRoutes = () => {
  const navigate = useNavigate();
  const [selectedRoute, setSelectedRoute] = useState<RouteDetail | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleRouteClick = (destination: string) => {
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
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Popular Outstation Routes</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
            Book outstation cabs for these frequently traveled routes from Chennai
          </p>
          <div className="max-w-3xl mx-auto text-left">
            <p className="text-sm text-muted-foreground leading-relaxed mb-3 text-justify">
              City Cabs Chennai offers reliable <strong>drop taxi service</strong> and <strong>one way cab booking</strong> across South India's most popular intercity corridors. Whether you're an international traveler landing at Chennai Airport or a local resident heading outstation, our transparent per-kilometre pricing means you pay only for the distance traveled — no return fare, no hidden charges.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed text-justify">
              Each route below is served by our fleet of sanitized sedans (from ₹14/km), spacious SUVs (from ₹20/km), and group-friendly Tempo Travellers. NRI visitors can <strong>pre-book their outstation cab from Chennai</strong> before arriving in India, with flight tracking and meet-and-greet service at the airport. All vehicles are GPS-tracked with 24/7 WhatsApp support — accessible from any time zone worldwide.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {routes.map((route, index) => (
            <Card 
              key={index} 
              className="hover:shadow-lg transition-all hover:scale-105 border-2 hover:border-primary/50 cursor-pointer group"
              onClick={() => handleRouteClick(route.to)}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span className="font-semibold">{route.from}</span>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground" />
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-secondary" />
                    <span className="font-semibold">{route.to}</span>
                  </div>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground mb-3">
                  <span>📍 {route.distance}</span>
                  <span>⏱️ {route.duration}</span>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                >
                  <Info className="h-4 w-4 mr-2" />
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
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
