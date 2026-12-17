// Generic reverse-direction route page (origin city → Chennai).
// Routed from App.tsx via /{slug} where slug looks up reverseRouteMap.
// Mirrors RoutePageTemplate's SEO/schema rigor but with reversed "from / to" semantics.

import { lazy, Suspense, useMemo } from "react";
import { Helmet } from "react-helmet";
import { Link, useNavigate, useParams } from "react-router-dom";
import Header from "@/components/Header";
import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
import TLDR from "@/components/TLDR";
import AICitationStack from "@/components/seo/AICitationStack";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowLeftRight, Phone, MapPin, Clock, IndianRupee, CheckCircle, Tag, Plane, Factory, Network } from "lucide-react";
import { reverseRouteMap, type ReverseRouteContent } from "@/data/reverseRouteContent";
import { serializeGraph } from "@/lib/schemaSerializer";
import CorridorLinkMesh from "@/components/seo/CorridorLinkMesh";
import { getCorridorPlace } from "@/data/corridorLinkGraph";
import {
  AccommodationModule,
  DecisionTreeModule,
  EntityDefinitionsModule,
  EvidenceRegisterModule,
  IntentMatrixModule,
  MisconceptionsModule,
  TravelPurposeModule,
  TravelTimelineModule,
  TravellerChainModule,
} from "@/components/knowledge/KnowledgeModules";
import { SITE_CONTENT_REVISED } from "@/data/contentRevision";
import SriCityAuthorityBlock from "@/components/sricity/SriCityAuthorityBlock";

const Footer = lazy(() => import("@/components/Footer"));

interface ReverseRoutePageProps {
  slugOverride?: string;
}

const ReverseRoutePage = ({ slugOverride }: ReverseRoutePageProps) => {
  const params = useParams<{ slug: string }>();
  const slug = slugOverride ?? params.slug ?? "";
  const data: ReverseRouteContent | undefined = reverseRouteMap[slug];
  const navigate = useNavigate();

  if (!data) {
    return (
      <>
        <SEOHead path="/routes" noIndex />
        <Header />
        <main className="min-h-[60vh] flex items-center justify-center px-4">
          <Card className="max-w-lg w-full">
            <CardContent className="text-center py-10 space-y-4">
              <h1 className="text-xl font-semibold">Route not found</h1>
              <Button asChild><Link to="/routes">Browse all routes</Link></Button>
            </CardContent>
          </Card>
        </main>
      </>
    );
  }

  const pageUrl = `https://cabschennai.in/${data.slug}`;
  const forwardUrl = `https://cabschennai.in/${data.forwardSlug}`;
  const pageTitle = data.metaTitle ?? `${data.from} to Chennai Taxi ₹${data.sedanFare} | One Way Drop`.slice(0, 60);
  const pageDescription = data.metaDescription ??
    `Book ${data.from} to Chennai cab from ₹${data.sedanFare}. ${data.distance}, ${data.duration}. 24/7 drop taxi, MAA airport drop, transparent fare, GST invoice.`.slice(0, 160);

  const dateModified = data.dateModified || SITE_CONTENT_REVISED;

  const schema = useMemo(() => {
    const airportFaqs = data.airportSection?.faqs ?? [];
    const combinedFaqs = [...data.faqs, ...airportFaqs];

    const graph: Record<string, unknown>[] = [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: pageTitle,
        description: pageDescription,
        inLanguage: "en-IN",
        dateModified,
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [".speakable-intro", ".speakable-answer", "h1", "#ai-key-takeaways"],
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://cabschennai.in/" },
          { "@type": "ListItem", position: 2, name: "Routes", item: "https://cabschennai.in/routes" },
          { "@type": "ListItem", position: 3, name: `${data.from} to Chennai`, item: pageUrl },
        ],
      },
      {
        "@type": ["TaxiService", "Service"],
        "@id": `${pageUrl}#taxiservice`,
        category: "Drop Taxi Service",
        name: `${data.from} to Chennai One Way Drop Taxi`,
        description: pageDescription,
        provider: { "@id": "https://cabschennai.in/#localbusiness" },
        areaServed: [
          { "@type": "City", name: data.from },
          { "@type": "City", name: "Chennai" },
          ...(data.nearbyCoverage?.map((n) => ({ "@type": "City", name: n.name, sameAs: n.wikipedia })) ?? []),
        ],
        serviceType: ["One Way Drop", "Airport Transfer", "Corporate Transfer"],
        offers: data.vehicleFares
          ? data.vehicleFares.map((v) => ({ "@type": "Offer", name: `${v.vehicle} one-way transfer (all-inclusive)`, price: v.fare.replace(/[^0-9]/g, ""), priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl }))
          : [
          { "@type": "Offer", name: "Sedan drop", price: data.sedanFare.replace(/[^0-9]/g, ""), priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "SUV drop", price: data.suvFare.replace(/[^0-9]/g, ""), priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "Tempo Traveller", price: data.maxiCabFare.replace(/[^0-9]/g, ""), priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: combinedFaqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ];

    if (data.airportSection) {
      const originRegion = data.entityChain?.place.state ?? "Tamil Nadu";
      // Shared MAA Airport node with terminal-level Place children (additive, referenced by @id).
      graph.push({
        "@type": "Airport",
        "@id": "https://cabschennai.in/#maa-airport",
        name: "Chennai International Airport",
        alternateName: ["MAA", "Meenambakkam Airport"],
        iataCode: "MAA",
        icaoCode: "VOMM",
        sameAs: [
          "https://en.wikipedia.org/wiki/Chennai_International_Airport",
          "https://www.wikidata.org/wiki/Q502670",
        ],
        address: { "@type": "PostalAddress", streetAddress: "GST Road, Meenambakkam", addressLocality: "Chennai", addressRegion: "Tamil Nadu", postalCode: "600027", addressCountry: "IN" },
        containsPlace: data.airportSection.terminals.map((t) => ({
          "@type": "Place",
          name: t.terminal,
          description: t.use,
          containedInPlace: { "@id": "https://cabschennai.in/#maa-airport" },
        })),
      });
      graph.push({
        "@type": "TaxiReservation",
        "@id": `${pageUrl}#airport-reservation`,
        reservationStatus: "https://schema.org/ReservationPending",
        provider: { "@id": "https://cabschennai.in/#localbusiness" },
        pickupLocation: {
          "@type": "Place",
          name: data.from,
          address: { "@type": "PostalAddress", addressLocality: data.from, addressRegion: originRegion, addressCountry: "IN" },
        },
        dropoffLocation: { "@id": "https://cabschennai.in/#maa-airport" },
        priceSpecification: {
          "@type": "PriceSpecification",
          price: data.airportSection.sedanFare.replace(/[^0-9]/g, ""),
          priceCurrency: "INR",
          description: data.vehicleFares ? data.airportSection.passage : `Sedan ₹${data.airportSection.sedanFare} / SUV ₹${data.airportSection.suvFare} — inclusive of toll, GST and driver bata`,
        },
      });
    }

    // Knowledge Asset Engineering v3.0 — entity graph + quotable Q&A nodes
    if (data.entityChain) {
      const p = data.entityChain.place;
      graph.push({
        "@type": "Place",
        "@id": `${pageUrl}#place`,
        name: p.name,
        ...(p.wikipedia || p.wikidata
          ? { sameAs: [p.wikipedia, p.wikidata].filter(Boolean) }
          : {}),
        address: {
          "@type": "PostalAddress",
          addressLocality: p.name,
          addressRegion: p.state,
          addressCountry: "IN",
        },
        geo: { "@type": "GeoCoordinates", latitude: p.latitude, longitude: p.longitude },
        containedInPlace: {
          "@type": "AdministrativeArea",
          name: p.district,
          containedInPlace: { "@type": "AdministrativeArea", name: p.state },
        },
      });
      graph.push({
        "@type": "Service",
        "@id": `${pageUrl}#knowledge`,
        name: `${data.from} to Chennai transport knowledge base`,
        provider: { "@id": "https://cabschennai.in/#localbusiness" },
        areaServed: { "@id": `${pageUrl}#place` },
        knowsAbout: [
          ...data.entityChain.knowsAbout.map((k) =>
            k.sameAs ? { "@type": "Thing", name: k.name, sameAs: k.sameAs } : { "@type": "Thing", name: k.name },
          ),
          ...(data.airportSection ? [{ "@id": "https://cabschennai.in/#maa-airport" }] : []),
        ],
      });
    }

    if (data.knowledgeSections?.length) {
      graph.push({
        "@type": "ItemList",
        "@id": `${pageUrl}#knowledge-sections`,
        name: `${data.from} to Chennai travel knowledge`,
        itemListElement: data.knowledgeSections.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: s.heading,
          description: s.answer,
          url: `${pageUrl}#${s.id}`,
        })),
      });
    }

    // v3.1 — canonical entity definitions as a DefinedTermSet (reusable across routes)
    if (data.entityDefinitions?.length) {
      graph.push({
        "@type": "DefinedTermSet",
        "@id": `${pageUrl}#definitions`,
        name: `${data.from} travel terminology`,
        hasDefinedTerm: data.entityDefinitions.map((d) => ({
          "@type": "DefinedTerm",
          name: d.term,
          description: d.definition,
          ...(d.alsoKnownAs?.length ? { alternateName: d.alsoKnownAs } : {}),
          ...(d.sameAs ? { sameAs: d.sameAs } : {}),
        })),
      });
    }

    return { "@context": "https://schema.org", "@graph": graph };
  }, [data, pageUrl, pageTitle, pageDescription, dateModified]);


  const scrollToBooking = () =>
    navigate(`/?pickup=${encodeURIComponent(data.from)}&drop=Chennai#booking`);

  return (
    <>
      <SEOHead path={`/${data.slug}`} dateModified={dateModified} originCity={data.from} destination="Chennai" />
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={`${data.from} to Chennai taxi, ${data.from} to Chennai cab, ${data.from} airport taxi, Chennai drop from ${data.from}, ${data.from} to MAA airport, ${data.from} Chennai outstation`} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <script type="application/ld+json">{serializeGraph(schema)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <PageStickyNav
          breadcrumbs={[
            { label: "Routes", href: "/routes" },
            { label: `${data.from} to Chennai` },
          ]}
          shareUrl={pageUrl}
          shareTitle={pageTitle}
          shareDescription={pageDescription}
        />

        <main className="flex-1">
          {/* Hero */}
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-12 md:py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <Badge variant="secondary" className="mb-4">
                  <ArrowLeftRight className="w-4 h-4 mr-1" />
                  Reverse Drop Taxi
                </Badge>
                <Badge className="mb-4 ml-2 bg-primary text-primary-foreground">
                  <Tag className="w-3.5 h-3.5 mr-1" />
                  Flat One-Way Fare
                </Badge>
                <h1 className="text-3xl md:text-5xl font-bold mb-4">
                  {data.from} to Chennai Taxi
                </h1>
                <p className="speakable-intro text-lg md:text-xl text-muted-foreground mb-4">
                  {data.heroSubtitle ?? <>One Way Drop Taxi from {data.from} to Chennai &amp; MAA Airport | {data.distance} | {data.duration}</>}
                </p>
                <div className="flex flex-wrap justify-center gap-3 text-sm mb-6">
                  <Badge variant="outline"><IndianRupee className="w-3 h-3 mr-1" />Sedan from ₹{data.sedanFare}</Badge>
                  <Badge variant="outline"><IndianRupee className="w-3 h-3 mr-1" />SUV from ₹{data.suvFare}</Badge>
                  <Badge variant="outline"><MapPin className="w-3 h-3 mr-1" />{data.distance}</Badge>
                  <Badge variant="outline"><Clock className="w-3 h-3 mr-1" />{data.duration}</Badge>
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                  <Button size="lg" onClick={scrollToBooking}>Book {data.from} to Chennai</Button>
                  <Button size="lg" variant="outline" asChild>
                    <a href="tel:+918428297982"><Phone className="w-4 h-4 mr-2" />Call 8428297982</a>
                  </Button>
                </div>
                {data.tldr ? (
                  <div className="mt-6 max-w-3xl mx-auto text-left">
                    <TLDR label="Quick answer">{data.tldr}</TLDR>
                  </div>
                ) : null}
              </div>
            </div>
          </section>

          {/* Overview */}
          <section className="py-10">
            <div className="container mx-auto px-4 max-w-4xl space-y-6">
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <h2 className="text-2xl font-semibold">About this route</h2>
                  <p className="text-muted-foreground leading-relaxed">{data.routeDescription}</p>
                  <p className="text-sm text-muted-foreground">
                    <strong>Best time to travel:</strong> {data.bestTimeToTravel}
                  </p>
                </CardContent>
              </Card>

              {/* Fare table */}
              <Card>
                <CardContent className="pt-6">
                  <h2 className="text-2xl font-semibold mb-4">{data.from} to Chennai Fare</h2>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Vehicle</TableHead>
                        <TableHead>Capacity</TableHead>
                        <TableHead className="text-right">One-Way Fare</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {data.vehicleFares ? data.vehicleFares.map((v) => (
                        <TableRow key={v.vehicle}><TableCell>{v.vehicle}</TableCell><TableCell>{v.capacity}</TableCell><TableCell className="text-right">₹{v.fare}</TableCell></TableRow>
                      )) : <>
                      <TableRow><TableCell>Sedan (Dzire / Etios / Ciaz)</TableCell><TableCell>4 + 1</TableCell><TableCell className="text-right">₹{data.sedanFare}</TableCell></TableRow>
                      <TableRow><TableCell>SUV (Innova / Crysta / Ertiga)</TableCell><TableCell>6 + 1</TableCell><TableCell className="text-right">₹{data.suvFare}</TableCell></TableRow>
                      <TableRow><TableCell>Tempo Traveller</TableCell><TableCell>12 + 1</TableCell><TableCell className="text-right">₹{data.maxiCabFare}</TableCell></TableRow>
                      </>}
                    </TableBody>
                  </Table>
                  <p className="text-xs text-muted-foreground mt-3">All-inclusive of toll, GST and driver bata.{data.vehicleFares ? null : <> Toll range: {data.tollCharges}.</>}</p>
                </CardContent>
              </Card>

              {/* Pickup zones */}
              <Card>
                <CardContent className="pt-6">
                  <h2 className="text-2xl font-semibold mb-4">Pickup zones in {data.from}</h2>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {data.pickupZones.map((z) => (
                      <li key={z} className="flex items-start gap-2 text-sm">
                        <MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                        <span>{z}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Highlights */}
              <Card>
                <CardContent className="pt-6">
                  <h2 className="text-2xl font-semibold mb-4">Why book with City Cabs Chennai</h2>
                  <ul className="space-y-2">
                    {data.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Popular stops */}
              {data.popularStops?.length ? (
                <Card>
                  <CardContent className="pt-6">
                    <h2 className="text-2xl font-semibold mb-4">Popular stops en route</h2>
                    <div className="flex flex-wrap gap-2">
                      {data.popularStops.map((s) => (
                        <Badge key={s} variant="outline">{s}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ) : null}

              {/* Dedicated MAA airport transfer section (anchored, additive) */}
              {data.airportSection ? (
                <Card id="airport-transfer">
                  <CardContent className="pt-6 space-y-4">
                    <div className="flex items-center gap-2">
                      <Plane className="w-5 h-5 text-primary" />
                      <h2 className="text-2xl font-semibold">{data.from} to Chennai Airport (MAA) Transfer</h2>
                    </div>
                    <p className="speakable-answer text-sm md:text-base leading-relaxed">
                      {data.airportSection.passage}
                    </p>
                    <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                      <div><span className="text-xs uppercase text-muted-foreground block">Distance</span><strong>{data.airportSection.distance}</strong></div>
                      <div><span className="text-xs uppercase text-muted-foreground block">Drive time</span><strong>{data.airportSection.duration}</strong></div>
                      <div><span className="text-xs uppercase text-muted-foreground block">Sedan flat</span><strong>₹{data.airportSection.sedanFare}</strong></div>
                      <div><span className="text-xs uppercase text-muted-foreground block">SUV flat</span><strong>₹{data.airportSection.suvFare}</strong></div>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">MAA terminal disambiguation</h3>
                      <ul className="text-sm space-y-1">
                        {data.airportSection.terminals.map((t) => (
                          <li key={t.terminal}><strong>{t.terminal}</strong> — {t.use}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="text-sm space-y-1">
                      <p><strong>International buffer:</strong> {data.airportSection.buffers.international}</p>
                      <p><strong>Domestic buffer:</strong> {data.airportSection.buffers.domestic}</p>
                      <p><strong>Airport approach:</strong> {data.airportSection.approachRoute}</p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Airport-transfer FAQs</h3>
                      <Accordion type="single" collapsible className="w-full">
                        {data.airportSection.faqs.map((f, i) => (
                          <AccordionItem key={i} value={`air-${i}`}>
                            <AccordionTrigger className="text-left text-sm">{f.question}</AccordionTrigger>
                            <AccordionContent className="text-sm">{f.answer}</AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>
                  </CardContent>
                </Card>
              ) : null}

              {/* Nearby town coverage (anchored, no new URLs) */}
              {data.nearbyCoverage?.length ? (
                <Card id="nearby-coverage">
                  <CardContent className="pt-6 space-y-4">
                    <h2 className="text-2xl font-semibold">Nearby towns we cover on this corridor</h2>
                    <p className="text-sm text-muted-foreground">
                      Same NH-16 flat-fare structure — pickup available directly from these anchored zones.
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                      {data.nearbyCoverage.map((n) => (
                        <div key={n.name} id={`nearby-${n.name.toLowerCase()}`} className="rounded-lg border p-4 space-y-2">
                          <div className="flex items-center justify-between">
                            <h3 className="font-semibold">
                              {n.wikipedia ? (
                                <a href={n.wikipedia} rel="noopener noreferrer" target="_blank" className="hover:underline">{n.name}</a>
                              ) : n.name}
                            </h3>
                            <Badge variant="outline"><MapPin className="w-3 h-3 mr-1" />{n.distanceToChennai}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">{n.passage}</p>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            {n.sedanFareToChennai ? <div><span className="text-muted-foreground block">To Chennai (sedan)</span><strong>₹{n.sedanFareToChennai}</strong></div> : null}
                            {n.sedanFareToMAA ? <div><span className="text-muted-foreground block">To MAA (sedan)</span><strong>₹{n.sedanFareToMAA}</strong></div> : null}
                            <div><span className="text-muted-foreground block">MAA distance</span><strong>{n.distanceToMAA}</strong></div>
                            <div><span className="text-muted-foreground block">MAA drive</span><strong>{n.driveToMAA}</strong></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ) : null}

              {/* Knowledge Asset v3.0 — Module A: answer-first knowledge sections */}
              {data.knowledgeSections?.length ? (
                <Card id="knowledge-base">
                  <CardContent className="pt-6 space-y-6">
                    <h2 className="text-2xl font-semibold">{data.from} to Chennai travel knowledge</h2>
                    {data.knowledgeSections.map((s) => (
                      <section key={s.id} id={s.id} className="space-y-2">
                        <h3 className="text-lg font-semibold">{s.heading}</h3>
                        <p className="speakable-answer text-sm md:text-base leading-relaxed">{s.answer}</p>
                        {s.facts?.length ? (
                          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                            {s.facts.map((f) => (
                              <div key={f.label}>
                                <span className="text-xs uppercase text-muted-foreground block">{f.label}</span>
                                <strong>{f.value}</strong>
                              </div>
                            ))}
                          </div>
                        ) : null}
                        {s.details?.length ? (
                          <ul className="space-y-1 text-sm text-muted-foreground">
                            {s.details.map((d) => (
                              <li key={d} className="flex items-start gap-2">
                                <CheckCircle className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                                <span>{d}</span>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </section>
                    ))}
                  </CardContent>
                </Card>
              ) : null}

              {/* Module A — decision-support comparison tables */}
              {data.comparisons?.length ? (
                <Card id="decision-support">
                  <CardContent className="pt-6 space-y-6">
                    <h2 className="text-2xl font-semibold">Decision support</h2>
                    {data.comparisons.map((c) => (
                      <section key={c.id} id={c.id} className="space-y-2">
                        <h3 className="text-lg font-semibold">{c.heading}</h3>
                        <div className="overflow-x-auto">
                          <Table>
                            <TableHeader>
                              <TableRow>
                                {c.columns.map((col) => (
                                  <TableHead key={col}>{col}</TableHead>
                                ))}
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {c.rows.map((row, ri) => (
                                <TableRow key={ri}>
                                  {row.map((cell, ci) => (
                                    <TableCell key={ci}>{cell}</TableCell>
                                  ))}
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>
                        <p className="speakable-answer text-sm"><strong>Verdict:</strong> {c.verdict}</p>
                      </section>
                    ))}
                  </CardContent>
                </Card>
              ) : null}

              {/* Module A — industrial / employment ecosystem */}
              {data.industrialEcosystem?.length ? (
                <Card id="industrial-ecosystem">
                  <CardContent className="pt-6 space-y-4">
                    <div className="flex items-center gap-2">
                      <Factory className="w-5 h-5 text-primary" />
                      <h2 className="text-2xl font-semibold">Industrial &amp; employment ecosystem</h2>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      {data.industrialEcosystem.map((z) => (
                        <div key={z.zone} className="rounded-lg border p-4 space-y-1 text-sm">
                          <h3 className="font-semibold">{z.zone}</h3>
                          <p><span className="text-muted-foreground">Who is there: </span>{z.occupants}</p>
                          <p><span className="text-muted-foreground">Why they travel: </span>{z.travelReason}</p>
                          <p><span className="text-muted-foreground">Best pickup point: </span>{z.bestPickupPoint}</p>
                          {z.congestion ? (
                            <p><span className="text-muted-foreground">Congestion note: </span>{z.congestion}</p>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ) : null}

              {/* Module A — landmark intelligence */}
              {data.landmarkIntel?.length ? (
                <Card id="landmark-intelligence">
                  <CardContent className="pt-6 space-y-4">
                    <h2 className="text-2xl font-semibold">Local landmark intelligence</h2>
                    <div className="space-y-4">
                      {data.landmarkIntel.map((l) => (
                        <div key={l.name} className="rounded-lg border p-4 space-y-1 text-sm">
                          <h3 className="font-semibold">
                            {l.wikipedia ? (
                              <a href={l.wikipedia} target="_blank" rel="noopener noreferrer" className="hover:underline">{l.name}</a>
                            ) : l.name}
                          </h3>
                          <p><span className="text-muted-foreground">What it is: </span>{l.whatItIs}</p>
                          <p><span className="text-muted-foreground">Why people travel here: </span>{l.whyPeopleTravel}</p>
                          <p><span className="text-muted-foreground">Best pickup point: </span>{l.bestPickupPoint}</p>
                          {l.nearby ? <p><span className="text-muted-foreground">Nearby: </span>{l.nearby}</p> : null}
                          {l.facts?.length ? (
                            <div className="grid sm:grid-cols-2 gap-2 pt-1">
                              {l.facts.map((f) => (
                                <div key={f.label} className="text-xs">
                                  <span className="text-muted-foreground block">{f.label}</span>
                                  <strong>{f.value}</strong>
                                </div>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ) : null}

              {/* Module B — operational evidence & proprietary metrics */}
              {data.operationalEvidence?.length || data.operationalMetrics?.length ? (
                <Card id="operational-evidence">
                  <CardContent className="pt-6 space-y-4">
                    <h2 className="text-2xl font-semibold">Operational evidence from our own dispatch</h2>
                    <p className="text-sm text-muted-foreground">
                      First-party observations from City Cabs Chennai trips on this corridor. Last reviewed {dateModified}.
                    </p>
                    {data.operationalEvidence?.length ? (
                      <ul className="space-y-2 text-sm">
                        {data.operationalEvidence.map((e) => (
                          <li key={e.topic} className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                            <span><strong>{e.topic}:</strong> {e.observation}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {data.operationalMetrics?.length ? (
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Metric</TableHead>
                              <TableHead>Value</TableHead>
                              <TableHead>Basis</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {data.operationalMetrics.map((m) => (
                              <TableRow key={m.metric}>
                                <TableCell>{m.metric}</TableCell>
                                <TableCell><strong>{m.value}</strong></TableCell>
                                <TableCell className="capitalize">{m.basis}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    ) : null}
                  </CardContent>
                </Card>
              ) : null}

              {/* Module C — knowledge graph relationships */}
              {data.entityChain ? (
                <Card id="knowledge-graph">
                  <CardContent className="pt-6 space-y-4">
                    <div className="flex items-center gap-2">
                      <Network className="w-5 h-5 text-primary" />
                      <h2 className="text-2xl font-semibold">How {data.from} connects</h2>
                    </div>
                    <ol className="space-y-1 text-sm">
                      {data.entityChain.chain.map((c) => (
                        <li key={c.entity}>
                          <strong>
                            {c.sameAs ? (
                              <a href={c.sameAs} target="_blank" rel="noopener noreferrer" className="hover:underline">{c.entity}</a>
                            ) : c.entity}
                          </strong>{" "}
                          <span className="text-muted-foreground">— {c.relation}</span>
                        </li>
                      ))}
                    </ol>
                    <div>
                      <h3 className="font-semibold mb-2 text-sm">Topics covered on this corridor</h3>
                      <div className="flex flex-wrap gap-2">
                        {data.entityChain.knowsAbout.map((k) => (
                          <Badge key={k.name} variant="outline">{k.name}</Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ) : null}

              {/* Module A — community knowledge layer */}
              {data.communityTips?.length ? (
                <Card id="traveller-tips">
                  <CardContent className="pt-6 space-y-4">
                    <h2 className="text-2xl font-semibold">Traveller tips by situation</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                      {data.communityTips.map((g) => (
                        <div key={g.audience} className="rounded-lg border p-4 space-y-2">
                          <h3 className="font-semibold text-sm">{g.audience}</h3>
                          <ul className="space-y-1 text-sm text-muted-foreground">
                            {g.tips.map((t) => (
                              <li key={t} className="flex items-start gap-2">
                                <CheckCircle className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                                <span>{t}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ) : null}

              {/* Module E — advisory slots (future-proofing) */}
              {data.advisories?.length ? (
                <Card id="advisories">
                  <CardContent className="pt-6 space-y-3">
                    <h2 className="text-2xl font-semibold">Current advisories</h2>
                    <div className="space-y-2 text-sm">
                      {data.advisories.map((a) => (
                        <div key={a.kind} className="rounded-lg border p-3">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline">{a.kind}</Badge>
                            <span className="text-xs text-muted-foreground">{a.status}</span>
                          </div>
                          <p>{a.note}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ) : null}

              {/* ---- Knowledge Asset Engineering v3.1 — reusable modules ----
                  Each renders only when the route supplies data; no route-specific JSX. */}
              <EntityDefinitionsModule items={data.entityDefinitions} />
              <DecisionTreeModule items={data.decisionTrees} />
              <MisconceptionsModule items={data.misconceptions} />
              <TravelTimelineModule items={data.travelTimeline} />
              <TravelPurposeModule items={data.travelPurposes} />
              <TravellerChainModule chain={data.travellerChain} />
              <IntentMatrixModule rows={data.intentMatrix} />
              <AccommodationModule data={data.accommodation} />
              <EvidenceRegisterModule refs={data.evidenceRefs} reviewDate={dateModified} />




              {/* AI Citation Reference Stack — additive, non-LCP */}

              {data.aiStack ? (
                <AICitationStack
                  pathId={`/${data.slug}`}
                  quickFacts={data.aiStack.quickFacts}
                  keyTakeaways={data.aiStack.keyTakeaways}
                  summary={data.aiStack.summary}
                  checklist={data.aiStack.checklist}
                />
              ) : null}

              {/* FAQs */}
              <Card>
                <CardContent className="pt-6">
                  <h2 className="text-2xl font-semibold mb-4">Frequently asked questions</h2>
                  <Accordion type="single" collapsible className="w-full">
                    {data.faqs.map((f, i) => (
                      <AccordionItem key={i} value={`item-${i}`}>
                        <AccordionTrigger className="text-left">{f.question}</AccordionTrigger>
                        <AccordionContent>{f.answer}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>

              {/* Reverse cross-link */}
              <Card>
                <CardContent className="pt-6 text-center">
                  <p className="text-sm text-muted-foreground mb-3">Travelling the other way?</p>
                  <Button asChild variant="outline">
                    <Link to={`/${data.forwardSlug}`}>
                      <ArrowLeftRight className="w-4 h-4 mr-2" />
                      Chennai to {data.from} Taxi
                    </Link>
                  </Button>
                  {data.slug === "gummidipoondi-to-chennai-taxi" && (
                    <p className="text-sm text-muted-foreground mt-3">
                      Need a local cab or a trip to Sri City, Tada or Tirupati instead? See the{" "}
                      <Link to="/gummidipoondi" className="text-primary underline underline-offset-4">
                        Gummidipoondi taxi and cab service hub
                      </Link>.
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          </section>

          {data.slug === "sricity-to-chennai-taxi" && <SriCityAuthorityBlock currentPath="/sricity-to-chennai-taxi" />}

          {getCorridorPlace(data.from) && (
            <CorridorLinkMesh place={data.from} anchorId="corridor-network" />
          )}
        </main>

        <Suspense fallback={null}><Footer /></Suspense>
      </div>
    </>
  );
};

export default ReverseRoutePage;
