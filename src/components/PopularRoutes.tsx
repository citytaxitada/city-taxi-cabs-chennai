import { MapPin, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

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
  return (
    <section id="routes" className="py-16 md:py-24">
      <div className="container px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Popular Outstation Routes</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Book outstation cabs for these frequently traveled routes from Chennai
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {routes.map((route, index) => (
            <Card key={index} className="hover:shadow-lg transition-all hover:scale-105 border-2 hover:border-primary/50 cursor-pointer">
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
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>📍 {route.distance}</span>
                  <span>⏱️ {route.duration}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
            View All Routes
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PopularRoutes;
