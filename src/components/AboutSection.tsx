import { Car, Shield, Clock, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { aiRegistration } from "@/data/aiRegistration";
import registrationBadge from "@/assets/fgair-registration-badge.svg.asset.json";
const AboutSection = () => {
  return <section id="about" className="py-16 bg-background">
      <div className="container px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
            About City Cabs Chennai
          </h2>
          <div className="not-prose flex flex-col sm:flex-row items-center gap-4 rounded-lg border bg-card p-4 mb-4">
            <img
              src={registrationBadge.url}
              width={150}
              height={150}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-[150px] h-[150px] shrink-0"
              alt={`${aiRegistration.agentName}, Blue level on First Global AI Registry`}
            />
            <div className="min-w-0 text-center sm:text-left">
              <h3 className="text-lg font-semibold">AI-connected taxi information</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Our public, read-only MCP service shares taxi fares, airport guidance and booking policies with compatible AI assistants.
              </p>
              <p className="text-sm mt-2">FGAIR registration: {aiRegistration.registrationNumber} · {aiRegistration.level}</p>
              <p className="text-xs text-muted-foreground mt-1">{aiRegistration.assuranceNote}</p>
              <a
                href={aiRegistration.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center text-sm font-medium text-primary underline underline-offset-4"
              >Verify FGAIR registration (opens in a new tab)</a>
            </div>
          </div>
          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-muted-foreground text-justify mb-8">Welcome to City Cabs Chennai, your trusted partner for reliable and comfortable outstation cab services in Chennai. With years of experience in the transportation industry, we have established ourselves as one of the most dependable cab service providers in Tamil Nadu. Our Sri City branch serves the Sri City industrial area, and our Gummidipoondi branch (KAT Complex, GNT Rd) with its stationed fleet covers the northern corridor.</p>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div>
                <p className="text-xl font-semibold mb-3">Why Choose Our Cab Service?</p>
                <p className="text-muted-foreground text-justify">
                  Our outstation cab booking service is designed to provide you with a seamless travel experience. Whether you're 
                  planning a trip from Chennai to Pondicherry, Bangalore, Tirupati, or any other destination, we offer competitive 
                  rates and a range of vehicle options. Route and pickup details are confirmed before travel.
                </p>
              </div>
              <div>
                <p className="text-xl font-semibold mb-3">Comprehensive Cab Solutions</p>
                <p className="text-muted-foreground text-justify">
                  We specialize in various cab services including one-way taxi service, round-trip bookings, airport transfers, 
                  corporate travel solutions, and wedding car rentals. Our fleet includes sedans, SUVs, and luxury vehicles to 
                  suit every budget and requirement. With transparent pricing and advance booking, 
                  we make your travel planning hassle-free.
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <Card className="border-primary/20">
                <CardContent className="pt-6 text-center">
                  <Car className="h-10 w-10 text-primary mx-auto mb-3" />
                  <p className="font-semibold mb-2">Modern Fleet</p>
                  <p className="text-sm text-muted-foreground">
                    Sedan, SUV and group options
                  </p>
                </CardContent>
              </Card>
              
              <Card className="border-primary/20">
                <CardContent className="pt-6 text-center">
                  <Shield className="h-10 w-10 text-primary mx-auto mb-3" />
                  <p className="font-semibold mb-2">Booking Details</p>
                  <p className="text-sm text-muted-foreground">
                    Driver and vehicle details shared before pickup
                  </p>
                </CardContent>
              </Card>
              
              <Card className="border-primary/20">
                <CardContent className="pt-6 text-center">
                  <Clock className="h-10 w-10 text-primary mx-auto mb-3" />
                  <p className="font-semibold mb-2">Advance Booking</p>
                  <p className="text-sm text-muted-foreground">
                    24/7 service on advance booking
                  </p>
                </CardContent>
              </Card>
              
              <Card className="border-primary/20">
                <CardContent className="pt-6 text-center">
                  <Award className="h-10 w-10 text-primary mx-auto mb-3" />
                  <p className="font-semibold mb-2">Transparent Rates</p>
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
    </section>;
};
export default AboutSection;