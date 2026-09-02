import { useMemo, useEffect, useRef } from "react";
import { Helmet } from "react-helmet";
import { Car, Plane, ArrowRight, Clock, MapPin, Package, CheckCircle2, Crown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { serializeGraph } from "@/lib/schemaSerializer";
const services = [{
  icon: Car,
  title: "Outstation Cab Services Chennai",
  slug: "outstation-cabs",
  shortDescription: "Premium inter-city cab services connecting Chennai to major destinations across South India with professional chauffeurs and well-maintained vehicles.",
  fullDescription: "Experience comfortable and safe outstation cab travel from Chennai with City Cabs. Our outstation taxi service covers popular routes including Chennai to Pondicherry, Chennai to Tirupati, Chennai to Bangalore, Chennai to Coimbatore, and many more destinations across Tamil Nadu, Karnataka, Andhra Pradesh and Puducherry (Kerala is served as a one-way drop-off destination only). Whether you're planning a family vacation, business trip, or pilgrimage, our fleet of sedan, SUV, and maxi cab options ensures you travel in comfort and style. Each vehicle undergoes regular maintenance and safety checks, while our experienced drivers possess extensive knowledge of inter-state routes, ensuring smooth highway driving and timely arrivals. We offer flexible booking options with both round-trip and one-way cab services, competitive pricing with no hidden charges, and 24/7 customer support throughout your journey.",
  features: ["24/7 Availability for Instant Booking", "GPS-Tracked Vehicles for Safety", "Experienced Highway Drivers", "Well-Maintained Fleet (Sedan/SUV/Maxi Cab)", "Flexible Payment Options", "Transparent Pricing Structure"],
  keywords: "outstation cabs Chennai, inter-city taxi Chennai, Chennai to Bangalore cab, Chennai to Pondicherry taxi"
}, {
  icon: Plane,
  title: "Chennai Airport Taxi Service (MAA)",
  slug: "airport-transfer",
  shortDescription: "Reliable 24/7 airport cab service for Chennai International Airport with flight tracking, meet & greet service, and punctual pickups for domestic and international terminals.",
  fullDescription: "Book hassle-free Chennai Airport cab services with City Cabs for seamless transfers to and from Chennai International Airport (MAA). Our dedicated airport taxi service operates round-the-clock, serving both domestic and international terminals with flight monitoring on applicable pre-booked bookings. Whether you're arriving at Chennai Airport or need a reliable pickup for your departure, our chauffeurs provide name-board meet-and-greet at the current airport pickup point, assist with luggage handling, and ensure comfortable transportation to any destination within Chennai or outstation locations. We understand the importance of punctuality for airport transfers, which is why our drivers arrive ahead of schedule and, where flight details are provided on a pre-booked trip, pickup times are revised for confirmed delays or early arrivals. Our airport transfer service includes complimentary waiting time, clean and air-conditioned vehicles, and fixed pricing with no surge charges during peak hours or late-night travel.",
  features: ["Flight Monitoring on Pre-Booked Airport Trips", "Meet & Greet at Arrivals", "Complimentary 30-Minute Waiting", "Fixed Rates - No Surge Pricing", "24/7 Airport Pickup & Drop", "Multiple Vehicle Options Available"],
  keywords: "Chennai airport taxi, MAA airport cab, Chennai airport pickup, airport transfer Chennai"
}, {
  icon: ArrowRight,
  title: "One Way Cab Booking Chennai",
  slug: "one-way-cabs",
  shortDescription: "Cost-effective one-way taxi service from Chennai without return charges. Pay only for your actual travel distance with transparent pricing and no hidden costs.",
  fullDescription: "Save money with our affordable one-way cab service from Chennai to any destination across South India. Unlike traditional cab services that charge return fare, City Cabs offers genuine one-way taxi booking where you pay only for the distance you travel. This service is perfect for single-trip requirements such as relocation, business visits, or one-time travel needs to cities like Bangalore, Pondicherry, Tirupati, Coimbatore, or Madurai. Our one-way cab pricing is transparent with per-kilometer rates clearly mentioned, eliminating the burden of paying for empty return journeys. Choose from our diverse fleet including economical sedans for solo travelers or small groups, spacious SUVs for families, or maxi cabs for larger groups with luggage. All vehicles come with professional drivers who ensure safe and comfortable travel throughout your journey. We also offer flexible pickup locations anywhere in Chennai and drop-off at your exact destination address, making door-to-door travel convenient and hassle-free.",
  features: ["No Return Fare Charges", "Pay Only for Distance Traveled", "Transparent Per-KM Pricing", "All Vehicle Types Available", "Door-to-Door Service", "Flexible Pickup Locations"],
  keywords: "one way cab Chennai, one way taxi booking, Chennai to Bangalore one way, affordable cab service"
}, {
  icon: Clock,
  title: "Full Day Cab Rental Chennai",
  slug: "full-day-rental",
  shortDescription: "Hire full day cabs in Chennai for 8-12 hours with unlimited stops. Ideal for local sightseeing, business meetings, shopping trips, and family outings across the city.",
  fullDescription: "Make the most of your day in Chennai with our comprehensive full day cab rental service designed for local travel, sightseeing tours, business meetings, or shopping expeditions. Our full day package typically covers 8 to 12 hours with a generous distance limit of 80-120 kilometers, providing you the flexibility to plan multiple stops without worrying about additional charges. This service is ideal for tourists wanting to explore Chennai's rich cultural heritage including Marina Beach, Kapaleeshwarar Temple, Fort St. George, and Government Museum, or for business professionals attending multiple meetings across different parts of the city. Families can use our full day rental for shopping at T Nagar, visiting amusement parks, or attending social events with the convenience of having a dedicated vehicle and driver at their disposal throughout the day. Our experienced local drivers possess excellent knowledge of Chennai's roads and can suggest efficient routes to avoid traffic congestion, recommend popular restaurants and attractions, and ensure you maximize your time in the city.",
  features: ["8-12 Hour Flexible Packages", "80-120 KM Distance Included", "Unlimited Stops Within City", "Experienced Local Drivers", "AC Vehicles with Fuel", "Customizable Itinerary"],
  keywords: "full day cab Chennai, Chennai local taxi, city tour cab, full day rental Chennai"
}, {
  icon: Clock,
  title: "Hourly Cab Rental Chennai",
  slug: "hourly-rental",
  shortDescription: "Flexible hourly cab rental starting from 4 hours for short-duration local trips. Perfect for business meetings, medical appointments, or quick city errands.",
  fullDescription: "Enjoy maximum flexibility with our hourly cab rental service in Chennai, starting from a minimum of 4 hours and extending as per your requirements. This service is specifically designed for travelers who need a cab for short durations but require the convenience of having a vehicle readily available for multiple destinations. Our hourly rental is perfect for various scenarios including business executives attending back-to-back meetings across different office locations, individuals with medical appointments at multiple hospitals or diagnostic centers, shoppers visiting various markets and malls, or anyone running multiple errands across Chennai. The transparent hourly pricing structure ensures you know exactly what you're paying, with clearly defined per-hour rates and reasonable per-kilometer charges. Unlike metered taxis where rates can vary unpredictably, our fixed hourly rates provide cost certainty. You have the freedom to direct the driver to any location within Chennai city limits, make as many stops as needed, and extend your rental duration if required with advance notice. Each rental includes a well-maintained air-conditioned vehicle, professional driver, fuel charges, and all applicable taxes.",
  features: ["Minimum 4 Hour Booking", "Pay Per Hour Usage", "Transparent Pricing Model", "Multiple Stops Allowed", "Extend Hours if Needed", "Suitable for Local Chennai Travel"],
  keywords: "hourly cab rental Chennai, rent car by hour, Chennai taxi hourly basis, short term cab hire"
}, {
  icon: Package,
  title: "Customized Tour Packages from Chennai",
  slug: "tour-packages",
  shortDescription: "Multi-day tour packages from Chennai to popular hill stations, pilgrimage sites, and tourist destinations with experienced drivers and complete itinerary planning.",
  fullDescription: "Discover the beauty of South India with our meticulously crafted multi-day tour packages starting from Chennai. City Cabs offers customized tour cab packages to popular destinations including the hill stations of Ooty, Kodaikanal, Munnar, and Coorg, spiritual centers like Tirupati, Rameshwaram, and Madurai, beach destinations such as Pondicherry and Kanyakumari, and wildlife sanctuaries like Mudumalai and Bandipur. Our tour packages are fully customizable based on your interests, budget, and duration preferences, ranging from 2-day weekend getaways to extensive 7-10 day exploration trips. Each package includes a dedicated vehicle for your entire journey, experienced drivers familiar with tourist routes and local attractions, comfortable accommodation suggestions (booking assistance available), and detailed itinerary planning that covers major attractions, optimal travel times, and recommended dining spots. Our tour cab service allows you to travel at your own pace without the constraints of group tours or public transportation schedules. The driver acts as your guide, sharing local knowledge about historical significance, best photo spots, and hidden gems not found in guidebooks. We offer various vehicle options depending on group size, ensuring everyone travels comfortably with adequate luggage space.",
  features: ["Fully Customizable Itineraries", "2-10 Day Package Options", "Experienced Tourist Route Drivers", "Accommodation Assistance", "Hill Station & Pilgrimage Tours", "All-Inclusive Transparent Pricing"],
  keywords: "Chennai tour packages, Ooty tour from Chennai, Kodaikanal cab package, multi-day taxi tour"
}, {
  icon: Crown,
  title: "Luxury Car Rental Chennai",
  slug: "luxury-car-rental",
  shortDescription: "Premium chauffeur-driven luxury vehicles including Toyota Innova Crysta, Hycross, Fortuner, Mercedes-Benz C-Class and E-Class, Vellfire, and Luxury Tempo Traveller for discerning travelers.",
  fullDescription: "Elevate your travel experience with City Cabs Chennai's premium luxury car rental service. Our handpicked fleet features the Toyota Innova Crysta and Innova Hycross for spacious family comfort, the commanding Toyota Fortuner for VIP travel and hill station tours, the elegant Mercedes-Benz C-Class and E-Class for corporate executives and wedding car hire, the ultra-premium Toyota Vellfire with Ottoman executive seats, and the Luxury Tempo Traveller for group pilgrimages, weddings, and corporate outings. Every vehicle is chauffeur-driven by professionally trained, background-verified drivers who ensure executive-level service throughout your journey. Whether you need a luxury drop taxi service from Chennai airport, a one way cab booking to Bangalore or Tirupati in a premium vehicle, or a multi-day outstation tour across Tamil Nadu in style, our fleet is ready 24/7. International travelers and NRIs can pre-book via WhatsApp with flight tracking, meet-and-greet service, and multilingual driver support. Corporate clients benefit from GST invoicing, monthly billing, and dedicated account management.",
  features: ["Innova Crysta & Hycross", "Toyota Fortuner & Vellfire", "Mercedes C-Class & E-Class", "Luxury Tempo Traveller", "Chauffeur-Driven Service", "Corporate & Wedding Bookings"],
  keywords: "luxury car rental Chennai, Innova Crysta hire, premium cab booking, Mercedes rental Chennai, Toyota Vellfire booking"
}];
const Services = () => {
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('is-visible');
      }),
      { threshold: 0.1, rootMargin: '-50px' }
    );
    const el = servicesRef.current;
    if (el) {
      el.querySelectorAll('.animate-on-scroll').forEach(child => observer.observe(child));
    }
    return () => observer.disconnect();
  }, []);

  const scrollToBooking = () => {
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };

  // JSON-LD structured data for services
  const servicesSchema = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Chennai Cab Services",
    "description": "Professional taxi and cab rental services in Chennai for outstation travel, airport transfers, and local trips.",
    "numberOfItems": services.length,
    "itemListElement": services.map((service, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Service",
        "@id": `https://cabschennai.in/services#${service.slug}`,
        "name": service.title,
        "description": service.shortDescription,
        "provider": {
          "@type": "LocalBusiness",
          "name": "City Cabs Chennai",
          "telephone": "+918428297982",
          "email": "booking@cabschennai.in",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
            "addressLocality": "Chennai",
            "addressRegion": "Tamil Nadu",
            "postalCode": "600101",
            "addressCountry": "IN"
          },
          "areaServed": {
            "@type": "State",
            "name": "Tamil Nadu"
          }
        },
        "serviceType": "Taxi Service",
        "offers": {
          "@type": "Offer",
          "availability": "https://schema.org/InStock",
          "priceCurrency": "INR",
          "priceSpecification": {
            "@type": "PriceSpecification",
            "priceCurrency": "INR"
          }
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": service.title,
          "itemListElement": service.features.map((feature, idx) => ({
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": feature
            }
          }))
        }
      }
    }))
  }), []);
  return <>
      <Helmet>
        <script type="application/ld+json">
          {serializeGraph(servicesSchema)}
        </script>
      </Helmet>
    <section id="services" className="relative z-0 bg-background py-16 md:py-24 scroll-mt-[calc(var(--header-h,80px)+16px)]">
      <div className="container px-4 max-w-7xl mx-auto">
        {/* SEO Header Section */}
        <header className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Professional Cab Services in Chennai
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">Comprehensive drop taxi and cab rental solutions for all your travel needs in Chennai and beyond. From airport transfers to outstation journeys, experience reliable transportation with City Cabs Chennai.</p>
        </header>

        {/* Services Grid */}
        <div className="space-y-12" ref={servicesRef}>
          {services.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 === 0;
            return <article key={service.slug} id={service.slug} className="scroll-mt-[calc(var(--header-h,80px)+16px)] animate-on-scroll" style={{ animationDelay: `${index * 0.1}s` }}>
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50">
                  <div className={`grid md:grid-cols-2 gap-0 ${isEven ? '' : 'md:grid-flow-dense'}`}>
                    {/* Content Section */}
                    <div className={`p-6 md:p-8 lg:p-10 ${isEven ? '' : 'md:col-start-2'}`}>
                      <CardHeader className="p-0 mb-6">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Icon className="h-7 w-7 text-primary" />
                          </div>
                          <div>
                            <h3 className="text-2xl md:text-3xl mb-2 text-foreground font-bold">
                              {service.title}
                            </h3>
                            <p className="text-muted-foreground font-medium">
                              {service.shortDescription}
                            </p>
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent className="p-0 space-y-6">
                        {/* Full Description */}
                        <div className="prose prose-sm max-w-none">
                          <p className="text-foreground/90 leading-relaxed text-justify">
                            {service.fullDescription}
                          </p>
                        </div>

                        {/* Features List */}
                        <div>
                          {/* Label, not a section heading — kept as <p> so the
                              page heading tree stays proportional to body text. */}
                          <p className="font-semibold text-lg mb-3 text-foreground">{service.title}: Key Features &amp; Benefits</p>

                          <ul className="grid sm:grid-cols-2 gap-3">
                            {service.features.map((feature, idx) => <li key={idx} className="flex items-start gap-2 text-sm text-foreground/80">
                                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                <span>{feature}</span>
                              </li>)}
                          </ul>
                        </div>

                        {/* CTA Button */}
                        <div className="pt-4">
                          <Button onClick={scrollToBooking} size="lg" className="w-full sm:w-auto min-w-[200px] font-semibold">
                            Book {service.title.split(' ')[0]} Now
                            <ArrowRight className="ml-2 h-5 w-5" />
                          </Button>
                        </div>
                      </CardContent>
                    </div>

                    {/* Visual/Stats Section */}
                    <div className={`bg-muted/50 p-6 md:p-8 lg:p-10 flex items-center justify-center ${isEven ? '' : 'md:col-start-1 md:row-start-1'}`}>
                      <div className="text-center space-y-4 w-full">
                        <div className="w-24 h-24 mx-auto rounded-2xl bg-primary/20 flex items-center justify-center mb-6">
                          <Icon className="h-12 w-12 text-primary" />
                        </div>
                        <div className="space-y-3">
                          <div className="p-4 bg-background rounded-lg">
                            <div className="text-3xl font-bold text-primary">24/7</div>
                            <div className="text-sm text-muted-foreground">Available</div>
                          </div>
                          <div className="p-4 bg-background rounded-lg">
                            <div className="text-3xl font-bold text-primary">100%</div>
                            <div className="text-sm text-muted-foreground">Transparent Pricing</div>
                          </div>
                          <div className="p-4 bg-background rounded-lg">
                            <div className="text-3xl font-bold text-primary">500+</div>
                            <div className="text-sm text-muted-foreground">Happy Customers</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </article>;
          })}
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-16 text-center p-8 bg-muted/30 rounded-2xl">
          {/* CTA banner — styled like a heading but not part of the outline. */}
          <p className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
            Ready to Book Your Ride?
          </p>

          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Experience premium cab services in Chennai with transparent pricing, professional drivers, and 24/7 customer support. Book now for instant confirmation.
          </p>
          <Button onClick={scrollToBooking} size="lg" className="font-semibold">
            Get Instant Quote
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
    </>;
};
export default Services;