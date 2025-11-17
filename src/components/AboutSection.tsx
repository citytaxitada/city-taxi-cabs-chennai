import { Car, Shield, Clock, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const AboutSection = () => {
  return (
    <section id="about" className="py-16 bg-background">
      <div className="container px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
            Chennai's Premier Outstation Cab Service Provider
          </h2>
          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-muted-foreground text-justify mb-8">
              Welcome to City Cabs Chennai, your trusted partner for reliable and comfortable outstation cab services in Chennai. 
              With years of experience in the transportation industry, we have established ourselves as one of the most dependable 
              cab service providers in Tamil Nadu. Our commitment to customer satisfaction and safety has made us the preferred 
              choice for thousands of travelers across Chennai and beyond.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div>
                <h3 className="text-xl font-semibold mb-3">Why Choose Our Cab Service?</h3>
                <p className="text-muted-foreground text-justify">
                  Our outstation cab booking service is designed to provide you with a seamless travel experience. Whether you're 
                  planning a trip from Chennai to Pondicherry, Bangalore, Tirupati, or any other destination, we offer competitive 
                  rates and well-maintained vehicles. Our professional drivers are experienced, courteous, and familiar with all 
                  major routes in South India, ensuring your journey is safe and comfortable.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3">Comprehensive Cab Solutions</h3>
                <p className="text-muted-foreground text-justify">
                  We specialize in various cab services including one-way taxi service, round-trip bookings, airport transfers, 
                  corporate travel solutions, and wedding car rentals. Our fleet includes sedans, SUVs, and luxury vehicles to 
                  suit every budget and requirement. With transparent pricing, no hidden charges, and 24/7 customer support, 
                  we make your travel planning hassle-free.
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <Card className="border-primary/20">
                <CardContent className="pt-6 text-center">
                  <Car className="h-10 w-10 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Modern Fleet</h4>
                  <p className="text-sm text-muted-foreground">
                    Well-maintained vehicles with GPS tracking
                  </p>
                </CardContent>
              </Card>
              
              <Card className="border-primary/20">
                <CardContent className="pt-6 text-center">
                  <Shield className="h-10 w-10 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Safe Travel</h4>
                  <p className="text-sm text-muted-foreground">
                    Verified drivers and comprehensive insurance
                  </p>
                </CardContent>
              </Card>
              
              <Card className="border-primary/20">
                <CardContent className="pt-6 text-center">
                  <Clock className="h-10 w-10 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">24/7 Availability</h4>
                  <p className="text-sm text-muted-foreground">
                    Round-the-clock booking and support
                  </p>
                </CardContent>
              </Card>
              
              <Card className="border-primary/20">
                <CardContent className="pt-6 text-center">
                  <Award className="h-10 w-10 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Best Rates</h4>
                  <p className="text-sm text-muted-foreground">
                    Competitive pricing with no hidden costs
                  </p>
                </CardContent>
              </Card>
            </div>

            <p className="text-muted-foreground text-justify">
              Book your Chennai outstation cab today and experience the difference of traveling with a professional cab service. 
              Our easy online booking system allows you to reserve your cab in just a few clicks, or you can call us directly 
              at +91 84282 97982 for instant booking assistance. We serve all major cities and tourist destinations from Chennai, 
              making us your one-stop solution for all your travel needs in South India.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;