import { Car, Plane, ArrowRight, Clock, MapPin, Package } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    icon: Car,
    title: "Outstation Cabs",
    description: "Comfortable and reliable cab service for outstation travel across Tamil Nadu. Professional drivers, well-maintained vehicles, and competitive pricing.",
    features: ["24/7 Availability", "Clean Vehicles", "Experienced Drivers"]
  },
  {
    icon: Plane,
    title: "Airport Transfers (MAA)",
    description: "Hassle-free Chennai Airport pickup and drop services. On-time arrivals, flight tracking, and meet & greet services for a smooth journey.",
    features: ["Flight Tracking", "Meet & Greet", "On-Time Guarantee"]
  },
  {
    icon: ArrowRight,
    title: "One Way Cabs",
    description: "Save up to 50% with our one-way cab service. Pay only for the distance traveled without worrying about return charges.",
    features: ["No Return Charges", "Transparent Pricing", "Flexible Booking"]
  },
  {
    icon: Clock,
    title: "Full Day Cabs",
    description: "Book our full day cab packages for local Chennai travel. Perfect for business meetings, shopping, or sightseeing with 8-10 hours of service.",
    features: ["8-10 Hour Package", "80-100 km Limit", "Multiple Stops"]
  },
  {
    icon: Clock,
    title: "Hourly Rentals",
    description: "Flexible hourly car rental service for your convenience. Ideal for quick errands, meetings, or short trips around Chennai.",
    features: ["Minimum 4 Hours", "Pay Per Hour", "Local Use"]
  },
  {
    icon: Package,
    title: "Tour Packages",
    description: "Customized tour packages for popular destinations. Explore South India with our well-planned itineraries and experienced drivers.",
    features: ["Custom Itineraries", "Tourist Guides", "All-Inclusive Packages"]
  }
];

const Services = () => {
  return (
    <section id="services" className="py-16 md:py-24 bg-muted/30">
      <div className="container px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Premium Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive cab booking solutions for all your travel needs across Chennai and beyond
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
                  <CardDescription className="text-base">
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
