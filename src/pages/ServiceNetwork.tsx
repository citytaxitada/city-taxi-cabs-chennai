import { lazy, Suspense, useMemo } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { Network, Building2, Plane, TrainFront, HeartPulse, Landmark, Palmtree, Briefcase, ArrowRight, MapPin } from "lucide-react";
import Header from "@/components/Header";
import SEOHead from "@/components/SEOHead";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import AICitationStack from "@/components/seo/AICitationStack";
import TopicGraphBlock from "@/components/seo/TopicGraphBlock";
import EEATBlock from "@/components/seo/EEATBlock";
import { serviceNetworkContent as sn } from "@/data/serviceNetworkContent";
import { chennaiLocalities } from "@/data/chennaiLocalities";
import { REGIONAL_HUBS } from "@/data/internalLinksMap";
import { districtKnowledge } from "@/data/districtKnowledge";
import { serializeGraph } from "@/lib/schemaSerializer";

const Footer = lazy(() => import("@/components/Footer"));

const CANONICAL = "https://cabschennai.in/service-network";

/**
 * Phase 2.5 — Enterprise Service Network Knowledge Hub.
 *
 * Parent, non-transactional authority page. Links out to every existing
 * route / locality / district / service page without duplicating their
 * content. Schema is a single linked @graph that references the global
 * LocalBusiness / Organization / WebSite entities by @id — no duplicates.
 */
export default function ServiceNetwork() {
  // Group Chennai localities by zone for the coverage matrix.
  const zonesByKey = useMemo(() => {
    const map: Record<string, typeof chennaiLocalities> = {
      "airport-corridor": [],
      omr: [],
      gst: [],
      central: [],
      north: [],
      west: [],
      south: [],
    };
    for (const loc of chennaiLocalities) {
      // Zone bucketing: prefer landmark/pinCode hints for corridor pages,
      // fall back to the loc.zone field.
      const name = loc.name.toLowerCase();
      if (["chromepet", "pallavaram", "meenambakkam", "tambaram", "guindy"].some((n) => name.includes(n))) map["airport-corridor"].push(loc);
      else if (["sholinganallur", "perungudi", "thoraipakkam", "navalur", "siruseri", "omr"].some((n) => name.includes(n))) map.omr.push(loc);
      else if (loc.zone === "north") map.north.push(loc);
      else if (loc.zone === "central") map.central.push(loc);
      else if (loc.zone === "west") map.west.push(loc);
      else map.south.push(loc);
    }
    return map;
  }, []);

  const districts = useMemo(
    () => Object.entries(districtKnowledge).map(([slug, d]) => ({ slug, name: (d as { name: string }).name || slug })),
    [],
  );

  // Single linked @graph — references global entities by @id (no duplicates).
  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${CANONICAL}#webpage`,
        url: CANONICAL,
        name: "Service Network — Cabs Chennai",
        description:
          "Enterprise transportation knowledge hub covering 30+ Chennai localities, 23 Tamil Nadu districts, six regional airports, railway junctions, industrial corridors, pilgrimage, medical and corporate travel networks.",
        isPartOf: { "@id": "https://cabschennai.in/#website" },
        about: { "@id": "https://cabschennai.in/#localbusiness" },
        publisher: { "@id": "https://cabschennai.in/#organization" },
        inLanguage: "en-IN",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["#service-network-summary", "#ai-key-takeaways"],
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${CANONICAL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://cabschennai.in/" },
          { "@type": "ListItem", position: 2, name: "Service Network", item: CANONICAL },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${CANONICAL}#coverage-list`,
        name: "Cabs Chennai coverage areas",
        numberOfItems: sn.coverageHierarchy.length,
        itemListElement: sn.coverageHierarchy.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.level,
          description: c.detail,
        })),
      },
      {
        "@type": "ItemList",
        "@id": `${CANONICAL}#airport-list`,
        name: "Airports served",
        numberOfItems: sn.airports.items.length,
        itemListElement: sn.airports.items.map((a, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: a.name,
          ...(a.href ? { url: `https://cabschennai.in${a.href}` } : {}),
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${CANONICAL}#faq`,
        about: { "@id": "https://cabschennai.in/#localbusiness" },
        mainEntity: sn.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead path="/service-network" />
      <Helmet>
        <title>Cabs Chennai Service Network | 30+ Areas · 23 Districts</title>
        <meta
          name="description"
          content="Cabs Chennai service network — 30+ Chennai localities, 23 Tamil Nadu districts, 6 regional airports, railway hubs, industrial corridors, pilgrimage, medical & corporate travel from one dispatch."
        />
        <meta property="og:title" content="Cabs Chennai — Enterprise Service Network" />
        <meta property="og:description" content="Knowledge hub for the entire Cabs Chennai transportation network across Tamil Nadu." />
        <meta property="og:url" content={CANONICAL} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{serializeGraph(jsonLdGraph)}</script>
      </Helmet>

      <Header />

      <main>
        {/* Hero */}
        <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 border-b">
          <div className="container px-4 py-10 md:py-16">
            <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground mb-3">
              <Link to="/" className="hover:text-primary">Home</Link>
              <span className="mx-1.5">/</span>
              <span className="text-foreground">Service Network</span>
            </nav>
            <Badge variant="secondary" className="mb-3">{sn.hero.kicker}</Badge>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              {sn.hero.h1}
            </h1>
            <p id="service-network-summary" className="text-base md:text-lg text-muted-foreground max-w-3xl leading-relaxed">
              {sn.hero.lede}
            </p>
          </div>
        </section>

        {/* AI Citation Stack (Quick Facts, Key Takeaways, Summary, Checklist) */}
        <AICitationStack
          pathId="/service-network"
          quickFacts={sn.quickFacts}
          keyTakeaways={sn.keyTakeaways}
          summary={sn.summary}
          checklist={sn.checklist}
        />

        {/* Coverage Hierarchy */}
        <section aria-labelledby="hierarchy-heading" className="container px-4 py-8 md:py-12 border-t">
          <div className="flex items-center gap-2 mb-4">
            <Network className="w-5 h-5 text-primary" aria-hidden />
            <h2 id="hierarchy-heading" className="text-2xl md:text-3xl font-bold">Coverage Hierarchy</h2>
          </div>
          <ol className="space-y-2 max-w-3xl">
            {sn.coverageHierarchy.map((c, i) => (
              <li key={c.level} className="flex gap-3">
                <Badge className="shrink-0 mt-0.5">{i + 1}</Badge>
                <div>
                  <div className="font-semibold">{c.level}</div>
                  <div className="text-sm text-muted-foreground">{c.detail}</div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Chennai Coverage — grouped localities */}
        <section aria-labelledby="chennai-heading" className="container px-4 py-8 md:py-12 border-t">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="w-5 h-5 text-primary" aria-hidden />
            <h2 id="chennai-heading" className="text-2xl md:text-3xl font-bold">Chennai Coverage</h2>
          </div>
          <p className="text-sm text-muted-foreground mb-6 max-w-3xl">
            Curated pickup zones grouped by corridor. Every locality below has its own dedicated cab-service page.
          </p>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {sn.chennaiZones.map((z) => {
              const localities = zonesByKey[z.key] || [];
              if (localities.length === 0) return null;
              return (
                <Card key={z.key}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">{z.label}</CardTitle>
                    <p className="text-xs text-muted-foreground">{z.note}</p>
                  </CardHeader>
                  <CardContent>
                    <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm">
                      {localities.slice(0, 10).map((l) => (
                        <li key={l.slug}>
                          <Link to={`/chennai/${l.slug}`} className="text-primary hover:underline">{l.name}</Link>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Tamil Nadu Districts */}
        <section aria-labelledby="tn-heading" className="container px-4 py-8 md:py-12 border-t">
          <div className="flex items-center gap-2 mb-4">
            <Building2 className="w-5 h-5 text-primary" aria-hidden />
            <h2 id="tn-heading" className="text-2xl md:text-3xl font-bold">Tamil Nadu Coverage</h2>
          </div>
          <p className="text-sm text-muted-foreground mb-6 max-w-3xl">
            {districts.length} indexable district authority hubs. Each links to its Chennai origin route, nearest airport and district-specific travel guide.
          </p>
          <ul className="grid gap-x-6 gap-y-1 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 text-sm">
            {districts
              .slice()
              .sort((a, b) => a.name.localeCompare(b.name))
              .map((d) => (
                <li key={d.slug}>
                  <Link to={`/tamil-nadu/${d.slug}`} className="text-primary hover:underline">
                    {d.name}
                  </Link>
                </li>
              ))}
          </ul>
        </section>

        {/* Airport Network */}
        <CoverageSection icon={Plane} data={sn.airports} />

        {/* Railway Network */}
        <CoverageSection icon={TrainFront} data={sn.railways} />

        {/* Industrial Network */}
        <CoverageSection icon={Briefcase} data={sn.industrial} />

        {/* Pilgrimage Network */}
        <CoverageSection icon={Landmark} data={sn.pilgrimage} />

        {/* Tourism Network */}
        <CoverageSection icon={Palmtree} data={sn.tourism} />

        {/* Medical Travel */}
        <CoverageSection icon={HeartPulse} data={sn.medical} />

        {/* Corporate Travel */}
        <CoverageSection icon={Briefcase} data={sn.corporate} />

        {/* Route Network */}
        <section aria-labelledby="route-network-heading" className="container px-4 py-8 md:py-12 border-t">
          <div className="flex items-center gap-2 mb-4">
            <ArrowRight className="w-5 h-5 text-primary" aria-hidden />
            <h2 id="route-network-heading" className="text-2xl md:text-3xl font-bold">Route Network</h2>
          </div>
          <p className="text-sm text-muted-foreground mb-6 max-w-3xl">{sn.routeNetwork.intro}</p>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {sn.routeNetwork.groups.map((g) => (
              <Card key={g.heading}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">{g.heading}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1 text-sm">
                    {g.links.map((l) => (
                      <li key={l.href}>
                        <Link to={l.href} className="text-primary hover:underline">{l.name}</Link>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Operational Workflow */}
        <section aria-labelledby="workflow-heading" className="container px-4 py-8 md:py-12 border-t">
          <h2 id="workflow-heading" className="text-2xl md:text-3xl font-bold mb-4">Operational Workflow</h2>
          <ol className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {sn.workflow.map((w) => (
              <li key={w.step} className="rounded-lg border p-4">
                <div className="font-semibold text-sm mb-1">{w.step}</div>
                <div className="text-sm text-muted-foreground">{w.detail}</div>
              </li>
            ))}
          </ol>
        </section>

        {/* Timeline */}
        <section aria-labelledby="timeline-heading" className="container px-4 py-8 md:py-12 border-t">
          <h2 id="timeline-heading" className="text-2xl md:text-3xl font-bold mb-4">Timeline</h2>
          <ul className="space-y-2 max-w-2xl">
            {sn.timeline.map((t) => (
              <li key={t.year} className="flex gap-4">
                <span className="font-mono font-semibold text-primary shrink-0 w-14">{t.year}</span>
                <span className="text-sm">{t.event}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Glossary */}
        <section aria-labelledby="glossary-heading" className="container px-4 py-8 md:py-12 border-t">
          <h2 id="glossary-heading" className="text-2xl md:text-3xl font-bold mb-4">Glossary</h2>
          <dl className="grid gap-4 md:grid-cols-2">
            {sn.glossary.map((g) => (
              <div key={g.term}>
                <dt className="font-semibold text-sm">{g.term}</dt>
                <dd className="text-sm text-muted-foreground">{g.definition}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* FAQs (visible → matches FAQPage schema) */}
        <section aria-labelledby="faq-heading" className="container px-4 py-8 md:py-12 border-t">
          <h2 id="faq-heading" className="text-2xl md:text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="max-w-3xl">
            {sn.faqs.map((f, i) => (
              <AccordionItem key={i} value={`f-${i}`}>
                <AccordionTrigger className="text-left">{f.question}</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">{f.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* Topic graph — related hubs */}
        <nav aria-label="Regional district hubs" className="container px-4 py-6 border-t">
          <h2 className="text-xl font-bold mb-3">Explore Regional District Cab Guides</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            {REGIONAL_HUBS.map(hub => (
              <Link key={hub.slug} to={hub.href} className="flex items-center min-h-12 p-3 rounded-lg bg-muted/50 text-sm hover:text-primary">
                {hub.label} district cab guide
              </Link>
            ))}
          </div>
        </nav>

        <TopicGraphBlock
          graph={{
            parent: { label: "Home", href: "/" },
            siblings: [],
            nearbyRoutes: [
              { label: "All Outstation Routes", href: "/routes" },
              { label: "Chennai → Pondicherry", href: "/chennai-to-pondicherry-taxi" },
              { label: "Chennai → Tirupati", href: "/chennai-to-tirupati-taxi" },
              { label: "Chennai → Bangalore", href: "/chennai-to-bangalore-taxi" },
            ],
            nearbyDistricts: [
              { label: "All Tamil Nadu Districts", href: "/tamil-nadu" },
              { label: "Coimbatore", href: "/tamil-nadu/coimbatore" },
              { label: "Madurai", href: "/tamil-nadu/madurai" },
              { label: "Trichy", href: "/tamil-nadu/tiruchirappalli" },
            ],
            nearbyAirports: [{ label: "Chennai Airport (MAA)", href: "/airport-transfers" }],
            popularRoundTrips: [{ label: "Round Trip Taxi Chennai", href: "/round-trip-taxi-chennai" }],
            recentGuides: [{ label: "Chennai Travel Blog", href: "/blog" }],
          }}
          title="Explore the Network"
        />

        <EEATBlock />
      </main>

      <Suspense fallback={<div className="h-32" />}>
        <Footer />
      </Suspense>
    </div>
  );
}

function CoverageSection({
  icon: Icon,
  data,
}: {
  icon: React.ElementType;
  data: { label: string; intro: string; items: Array<{ name: string; href?: string; note?: string }> };
}) {
  const id = data.label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <section aria-labelledby={`${id}-heading`} className="container px-4 py-8 md:py-12 border-t">
      <div className="flex items-center gap-2 mb-3">
        <Icon className="w-5 h-5 text-primary" aria-hidden />
        <h2 id={`${id}-heading`} className="text-2xl md:text-3xl font-bold">{data.label}</h2>
      </div>
      <p className="text-sm text-muted-foreground mb-5 max-w-3xl">{data.intro}</p>
      <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {data.items.map((it) => (
          <li key={it.name} className="rounded-lg border p-3">
            {it.href ? (
              <Link to={it.href} className="font-medium text-sm text-primary hover:underline">{it.name}</Link>
            ) : (
              <span className="font-medium text-sm">{it.name}</span>
            )}
            {it.note && <p className="text-xs text-muted-foreground mt-1">{it.note}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
