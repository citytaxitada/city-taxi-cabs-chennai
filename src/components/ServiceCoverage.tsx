import { MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getTopLocalities } from "@/data/chennaiLocalities";

const ServiceCoverage = () => {
  const topLocalities = getTopLocalities().slice(0, 8);

  return (
    <section className="py-12 bg-muted/30" aria-labelledby="service-coverage-title">
      <div className="container px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 id="service-coverage-title" className="text-2xl md:text-3xl font-bold mb-3">
            <span className="text-primary">Chennai</span> Service Coverage
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We serve all major neighborhoods across Chennai and surrounding regions. 
            Book reliable outstation cabs from your locality with doorstep pickup.
          </p>
        </div>

        {/* Localities Grid — stretched-link pattern: the anchor wraps only the
            locality name so the anchor text stays short and descriptive, while
            the ::after overlay keeps the whole card clickable. */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-8">
          {topLocalities.map((locality) => (
            <Card
              key={locality.slug}
              className="group relative h-full hover:border-primary/50 hover:shadow-md transition-all duration-200 bg-card"
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-sm group-hover:text-primary transition-colors">
                      <Link
                        to={`/chennai/${locality.slug}`}
                        className="after:absolute after:inset-0 after:content-[''] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                      >
                        {locality.name} cabs
                      </Link>
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {locality.zone === 'north' ? 'North Chennai' :
                       locality.zone === 'south' ? 'South Chennai' :
                       locality.zone === 'central' ? 'Central Chennai' : 'West Chennai'}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {locality.pickupPoints.slice(0, 2).join(', ')}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>


        {/* CTA */}
        <div className="text-center">
          <Link to="/locations">
            <Button 
              variant="outline" 
              size="lg"
              className="group hover:bg-primary hover:text-primary-foreground"
            >
              View all Chennai locations
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServiceCoverage;
