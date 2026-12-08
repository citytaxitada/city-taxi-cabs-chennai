import { useMemo, useEffect, useRef } from "react";
import { Helmet } from "react-helmet";
import { Car, Plane, ArrowRight, Clock, MapPin, Package, CheckCircle2, Crown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { serializeGraph } from "@/lib/schemaSerializer";
import { SERVICES_SECTION_INTRO } from "@/data/staticPageHeroes";
import { SERVICES_CATALOG } from "@/data/servicesCatalog";
const SERVICE_ICONS = [Car, Plane, ArrowRight, Clock, Clock, Package, Crown];
const services = SERVICES_CATALOG.map((svc, i) => ({ icon: SERVICE_ICONS[i], ...svc }));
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
        "provider": { "@id": "https://cabschennai.in/#organization" },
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
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Professional Cab Services in Chennai
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">{SERVICES_SECTION_INTRO}</p>
        </div>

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
                            <div className="text-sm text-muted-foreground">On advance booking</div>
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
            Experience premium cab services in Chennai with transparent pricing and advance booking. Book now for instant confirmation.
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