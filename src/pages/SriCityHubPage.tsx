import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import { Link, useLocation, useNavigate, Navigate } from "react-router-dom";
import { Phone, MapPin, ChevronRight, ShieldCheck, Building2, Briefcase } from "lucide-react";
import Header from "@/components/Header";
import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { sriCityHubPages, sriCityHubPagesList } from "@/data/sriCityHubPages";
import { sriCityEmployeeQuoteUrl, sriCityEmployeeSchemaNodes } from "@/data/sriCityEmployeeContent";
import { companyNAP } from "@/config/seoConfig";
import { serializeGraph } from "@/lib/schemaSerializer";

const Footer = lazy(() => import("@/components/Footer"));

// Patch 3: Sri City authority hub template
// One component renders all 6 sri-city-* spoke pages and interlinks to
// /sri-city (parent) + /sri-city-corporate-cab (existing sibling).
const SriCityHubPage = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\//, "").replace(/\/$/, "");
  const data = sriCityHubPages[slug];

  if (!data) return <Navigate to="/sri-city" replace />;

  const isEmployee = data.slug === "sri-city-employee-transport";
  const quoteUrl = sriCityEmployeeQuoteUrl();
  const canonical = `https://cabschennai.in/${data.slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: data.title,
        description: data.description,
        isPartOf: { "@id": "https://cabschennai.in/#website" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://cabschennai.in/" },
          { "@type": "ListItem", position: 2, name: "Sri City Cab", item: "https://cabschennai.in/sri-city" },
          { "@type": "ListItem", position: 3, name: data.h1, item: canonical },
        ],
      },
      {
        "@type": "TaxiService",
        "@id": `${canonical}#taxiservice`,
        name: data.h1,
        provider: { "@id": "https://cabschennai.in/#organization" },
        areaServed: [
          { "@type": "City", name: "Sri City" },
          { "@type": "City", name: "Chennai" },
          { "@type": "Place", name: "Tada, Naidupet, Sullurupeta" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${canonical}#faq`,
        mainEntity: data.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "ReserveAction",
        target: "https://cabschennai.in/#booking",
        result: { "@type": "Reservation", name: data.h1 },
      },
    ],
  };

  if (isEmployee) {
    schema["@graph"] = schema["@graph"].filter(n => !["WebPage", "TaxiService", "ReserveAction"].includes(n["@type"])) as typeof schema["@graph"];
    schema["@graph"].push(...sriCityEmployeeSchemaNodes() as unknown as typeof schema["@graph"]);
  }

  const otherHubs = sriCityHubPagesList.filter((p) => p.slug !== data.slug);

  return (
    <>
      <SEOHead path={`/${data.slug}`} originCity="Chennai / Sri City" />
      <Helmet>
        <title>{data.title}</title>
        <meta name="description" content={data.description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={data.title} />
        <meta property="og:description" content={data.description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={data.title} />
        <meta name="twitter:description" content={data.description} />
        <script type="application/ld+json">{serializeGraph(schema)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <PageStickyNav
          breadcrumbs={[
            { label: "Sri City Cab", href: "/sri-city" },
            { label: data.h1 },
          ]}
          shareUrl={canonical}
          shareTitle={data.title}
          shareDescription={data.description}
        />

        <main className="flex-1">
          {/* Hero */}
          <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-8 md:py-12">
            <div className="container px-4 max-w-4xl mx-auto">
              <div className="flex flex-wrap gap-2 mb-4">
                {data.badges.map((b) => (
                  <Badge key={b} variant="secondary">{b}</Badge>
                ))}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-3">{data.h1}</h1>
              <p id={isEmployee ? "sri-city-employee-answer" : undefined} className="text-lg text-muted-foreground mb-6">{data.intro}</p>
              <div className="flex flex-wrap gap-3">
                {isEmployee ? (
                  <Button size="lg" asChild><a href={quoteUrl} target="_blank" rel="noopener noreferrer">{data.ctaLabel}</a></Button>
                ) : (
                <Button size="lg" onClick={() => navigate("/?service=outstation&drop=Sri%20City#booking")}>
                  <Briefcase className="w-4 h-4 mr-2" /> {data.ctaLabel}
                </Button>
                )}
                <a href={`tel:${companyNAP.telephone}`}>
                  <Button size="lg" variant="outline">
                    <Phone className="w-4 h-4 mr-2" /> Call 84282 97982
                  </Button>
                </a>
                <a href={isEmployee ? quoteUrl : "https://wa.me/918428297982"} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline">WhatsApp Quote</Button>
                </a>
              </div>
            </div>
          </section>

          {/* Highlights */}
          <section className="py-6 border-b">
            <div className="container px-4 max-w-4xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {data.highlights.map((h) => (
                  <Card key={h.label}>
                    <CardContent className="p-3">
                      <p className="text-xs text-muted-foreground">{h.label}</p>
                      <p className="font-semibold text-sm md:text-base">{h.value}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* Sections */}
          <section className="py-8">
            <div className="container px-4 max-w-4xl mx-auto space-y-6">
              {data.sections.map((s) => (
                <div key={s.heading}>
                  <h2 className="text-xl md:text-2xl font-bold mb-2">{s.heading}</h2>
                  <p className="text-muted-foreground leading-relaxed">{s.body}</p>
                  {isEmployee && s.quoteTopic && (
                    <a href={sriCityEmployeeQuoteUrl(s.quoteTopic)} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center min-h-12 text-primary underline text-sm"
                      aria-label={`WhatsApp quote: ${s.heading}`}>
                      Check this trip’s instant quote on WhatsApp
                    </a>
                  )}
                  {isEmployee && s.heading === "Wimco Nagar railway and Blue Line Metro connections" && (
                    <a href="https://chennaimetrorail.org/station-information/wimco-nagar-depot-metro/" target="_blank" rel="noopener noreferrer"
                      className="flex items-center min-h-12 text-primary underline text-sm">Official Chennai Metro station information</a>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Fare Table: employee transport is quote-only. */}
          {!isEmployee && <section className="py-8 bg-muted/30 border-y">
            <div className="container px-4 max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-4">Fare & Package Summary</h2>
              <div className="overflow-x-auto rounded-lg border bg-card">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50">
                    <tr className="text-left">
                      <th className="p-3">Vehicle / Package</th>
                      <th className="p-3">Route / Use Case</th>
                      <th className="p-3">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.fares.map((f, i) => (
                      <tr key={i} className="border-t">
                        <td className="p-3 font-medium">{f.vehicle}</td>
                        <td className="p-3 text-muted-foreground">{f.route}</td>
                        <td className="p-3 font-semibold">{f.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                Fixed airport and Chennai-terminal fares shown as all-inclusive remain all-inclusive. Other charges are stated with the relevant package before booking.
              </p>
            </div>
          </section>}

          {/* FAQs */}
          <section className="py-8">
            <div className="container px-4 max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
              <Accordion type="single" collapsible>
                {data.faqs.map((f, i) => (
                  <AccordionItem key={i} value={`faq-${i}`}>
                    <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                    <AccordionContent>{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>

          {/* Hub interlinks */}
          <section className="py-8 bg-muted/20 border-t">
            <div className="container px-4 max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-4">More Sri City Cab Services</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <Link
                  to="/sri-city"
                  className="flex items-center justify-between gap-2 p-3 rounded-md border bg-card hover:border-primary hover:text-primary transition-colors text-sm"
                >
                  <span className="flex items-center gap-2">
                    <Building2 className="w-4 h-4" /> Chennai to Sri City Taxi (main)
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/sri-city-corporate-cab"
                  className="flex items-center justify-between gap-2 p-3 rounded-md border bg-card hover:border-primary hover:text-primary transition-colors text-sm"
                >
                  <span className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4" /> Sri City Corporate Cab
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
                {otherHubs.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/${p.slug}`}
                    className="flex items-center justify-between gap-2 p-3 rounded-md border bg-card hover:border-primary hover:text-primary transition-colors text-sm"
                  >
                    <span className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" /> {p.h1}
                    </span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                ))}
                <Link
                  to="/chennai-to-sricity-taxi"
                  className="flex items-center justify-between gap-2 p-3 rounded-md border bg-card hover:border-primary hover:text-primary transition-colors text-sm"
                >
                  <span className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" /> Chennai to Sri City Taxi
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/sricity-to-chennai-taxi"
                  className="flex items-center justify-between gap-2 p-3 rounded-md border bg-card hover:border-primary hover:text-primary transition-colors text-sm"
                >
                  <span className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" /> Sri City to Chennai Taxi
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/sullurupeta"
                  className="flex items-center justify-between gap-2 p-3 rounded-md border bg-card hover:border-primary hover:text-primary transition-colors text-sm"
                >
                  <span className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" /> Sullurupeta Taxi (adjacent)
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>

          {/* Trust strip */}
          <section className="py-6">
            <div className="container px-4 max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 text-center text-sm">
              <div className="p-3 rounded-lg border">
                <ShieldCheck className="w-5 h-5 mx-auto text-primary mb-1" />
                <p className="font-medium">Documents on request</p>
                <p className="text-xs text-muted-foreground">Vehicle RC &amp; driver licence</p>
              </div>
              <div className="p-3 rounded-lg border">
                <Briefcase className="w-5 h-5 mx-auto text-primary mb-1" />
                <p className="font-medium">GST Invoice</p>
                <p className="text-xs text-muted-foreground">Available on request</p>
              </div>
              <div className="p-3 rounded-lg border">
                <Building2 className="w-5 h-5 mx-auto text-primary mb-1" />
                <p className="font-medium">Corporate Billing</p>
                <p className="text-xs text-muted-foreground">{isEmployee ? "Terms confirmed before service" : "Kimberly-Clark, Daikin, LG, Krea"}</p>
              </div>
              <div className="p-3 rounded-lg border">
                <Phone className="w-5 h-5 mx-auto text-primary mb-1" />
                <p className="font-medium">Advance Booking</p>
                <p className="text-xs text-muted-foreground">24/7 service on advance booking</p>
              </div>
            </div>
          </section>

          {/* Final CTA */}
          <section className="py-10 bg-gradient-to-r from-primary/10 to-secondary/10">
            <div className="container px-4 text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-3">{data.ctaLabel}</h2>
              <p className="text-muted-foreground mb-5 max-w-xl mx-auto">
                24/7 service on advance booking. 05:00–22:00 human dispatch/support. 22:01–04:59 AI support. GST invoicing is available.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                {isEmployee ? (
                  <Button size="lg" asChild><a href={quoteUrl} target="_blank" rel="noopener noreferrer">WhatsApp Quote</a></Button>
                ) : (
                  <Button size="lg" onClick={() => navigate("/?service=outstation&drop=Sri%20City#booking")}>Book Online</Button>
                )}
                <a href={`tel:${companyNAP.telephone}`}>
                  <Button size="lg" variant="outline">
                    <Phone className="w-4 h-4 mr-2" /> +91 84282 97982
                  </Button>
                </a>
              </div>
            </div>
          </section>
        </main>

        <Suspense fallback={<div className="h-64 bg-card" />}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
};

export default SriCityHubPage;
