import { Car, Plane, ArrowRight, Clock, MapPin, Package } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    icon: Car,
    title: "Outstation Cabs",
    description: "Comfortable inter-city cab travel to Pondicherry, Tirupati, Bangalore and more destinations across Tamil Nadu. Professional drivers and well-maintained vehicles ensure safe journeys.",
    features: ["24/7 Availability", "Clean Vehicles", "Experienced Drivers"]
  },
  {
    icon: Plane,
    title: "Airport Transfers (MAA)",
    description: "Reliable Chennai Airport cab pickup and drop services with flight tracking, meet & greet, and on-time guarantee. Available 24/7 for all domestic and international flights.",
    features: ["Flight Tracking", "Meet & Greet", "On-Time Guarantee"]
  },
  {
    icon: ArrowRight,
    title: "One Way Cabs",
    description: "Cost-effective one-way cab booking without return charges. Pay only for the distance you travel to your destination. Ideal for single trip requirements.",
    features: ["No Return Charges", "Transparent Pricing", "Flexible Booking"]
  },
  {
    icon: Clock,
    title: "Full Day Cabs",
    description: "Hire cabs for full day local sightseeing, business meetings, or shopping trips with flexible 8-12 hour packages. Unlimited stops within city limits.",
    features: ["8-12 Hour Package", "100km Limit", "Multiple Stops"]
  },
  {
    icon: Clock,
    title: "Hourly Rentals",
    description: "Flexible hourly cab rental packages starting from 4 hours. Perfect for multiple stops and short duration trips with transparent per-hour pricing.",
    features: ["Minimum 4 Hours", "Pay Per Hour", "Local Use"]
  },
  {
    icon: Package,
    title: "Tour Packages",
    description: "Customized multi-day tour cab packages to popular destinations like Kodaikanal, Ooty, and Kerala with experienced drivers. Complete itinerary planning available.",
    features: ["Custom Itineraries", "Tourist Guides", "All-Inclusive Packages"]
  }
];

const Services = () => {
  return (
    <section id="services" className="py-16 md:py-24 bg-muted/30">
      <div className="container px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Cab Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Premium outstation and airport cab booking services tailored to your travel needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow border-2 hover:border-primary/50">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-base text-justify">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-secondary mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
