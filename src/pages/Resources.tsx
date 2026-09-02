import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
const Footer = lazy(() => import("@/components/Footer"));
import PageStickyNav from "@/components/PageStickyNav";
import SEOHead from "@/components/SEOHead";
import TimestampBadge from "@/components/TimestampBadge";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen } from "lucide-react";
import { ENTITY_IDS, SITE_ORIGIN } from "@/lib/entityGraph";
import { serializeGraph } from "@/lib/schemaSerializer";

const CANONICAL = `${SITE_ORIGIN}/resources`;

interface ResourceLink {
  title: string;
  path: string;
  summary: string;
}

interface ResourceTopic {
  slug: string;
  title: string;
  description: string;
  items: ResourceLink[];
}

const topics: ResourceTopic[] = [
  {
    slug: "airport",
    title: "Chennai Airport (MAA) travel",
    description:
      "Pickup logistics, terminal locations, night arrivals and how our flight-tracking dispatch works.",
    items: [
      { title: "Chennai airport transfer guide", path: "/blog/chennai-airport-transfer-guide", summary: "Terminals, pillars, meet-and-greet, night arrival tips." },
      { title: "Chennai airport → OMR cab fare guide", path: "/blog/chennai-airport-to-omr-cab-fare-guide", summary: "Distance, typical fares and IT-park drop-off spots." },
      { title: "Airport transfers service", path: "/airport-transfers", summary: "24/7 airport pickup and drop with fixed transparent fares." },
      { title: "Chennai airport drop taxi", path: "/chennai-airport-drop-taxi", summary: "One-way airport drop from anywhere in Chennai metro." },
    ],
  },
  {
    slug: "outstation",
    title: "Outstation route guides",
    description:
      "Route explainers written by our operations desk — driving time, tolls, halts and what to book.",
    items: [
      { title: "Chennai → Tirupati one-day trip", path: "/blog/chennai-to-tirupati-one-day-trip-guide-2026", summary: "Darshan planning, timing, road route." },
      { title: "Best time to visit Pondicherry", path: "/blog/best-time-to-visit-pondicherry-from-chennai", summary: "Season, weather and traffic considerations." },
      { title: "Essential outstation travel tips", path: "/blog/essential-tips-outstation-travel-from-chennai", summary: "Documents, luggage, halts, driver etiquette." },
      { title: "Top 10 tourist destinations near Chennai", path: "/blog/top-10-tourist-destinations-near-chennai", summary: "Curated shortlist with distance and drive-time." },
    ],
  },
  {
    slug: "sri-city",
    title: "Sri City & industrial corridor",
    description:
      "For visitors and employees travelling to the Sri City SEZ, Krea University and Sullurupeta belt.",
    items: [
      { title: "Chennai → Sri City cab guide (Krea)", path: "/blog/chennai-to-sri-city-cab-guide-krea-university", summary: "Airport pickup, campus drop, corporate policies." },
      { title: "Sri City service hub", path: "/sri-city", summary: "Full Sri City coverage." },
      { title: "Chennai airport → Sri City", path: "/chennai-airport-to-sri-city", summary: "Airport-first routing." },
    ],
  },
  {
    slug: "corporate",
    title: "Corporate & employee transport",
    description:
      "Monthly invoicing, employee transport contracts and executive cab options.",
    items: [
      { title: "Corporate cab Chennai", path: "/corporate-cab-chennai", summary: "GST invoicing and corporate accounts." },
      { title: "Sri City employee transport", path: "/sri-city-employee-transport", summary: "Shuttle and shift transport for Sri City units." },
      { title: "Sri City executive cab", path: "/sri-city-executive-cab", summary: "Airport pickup for visiting executives." },
    ],
  },
  {
    slug: "travel-guide",
    title: "Travel guides & planning",
    description:
      "Longer-form travel planning content, checklists and destination overviews.",
    items: [
      { title: "Travel guide index", path: "/travel-guide", summary: "All destination guides in one place." },
      { title: "Hotels near Chennai", path: "/hotel-comparison", summary: "Compare hotels for airport, business and leisure stays." },
      { title: "Chennai locality index", path: "/locations", summary: "Pickup notes for 30+ Chennai zones." },
    ],
  },
];

export default function Resources() {
  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${CANONICAL}#webpage`,
        url: CANONICAL,
        name: "Chennai Cab Travel Resources & Guides",
        description:
          "Topical index of travel guides, route explainers and planning resources published by City Cabs Chennai.",
        isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        about: { "@id": ENTITY_IDS.organization },
        inLanguage: "en-IN",
        breadcrumb: { "@id": `${CANONICAL}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${CANONICAL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: "Resources", item: CANONICAL },
        ],
      },
      ...topics.map((t) => ({
        "@type": "ItemList",
        "@id": `${CANONICAL}#${t.slug}`,
        name: t.title,
        description: t.description,
        numberOfItems: t.items.length,
        itemListElement: t.items.map((it, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE_ORIGIN}${it.path}`,
          name: it.title,
        })),
      })),
    ],
  };

  return (
    <>
      <SEOHead path="/resources" />
      <Helmet>
        <title>Chennai Cab Travel Resources & Guides</title>
        <meta
          name="description"
          content="Topical index of travel guides, route explainers and planning resources for Chennai cab travellers — airport, outstation, Sri City, corporate and more."
        />
        <link rel="canonical" href={CANONICAL} />
        <script type="application/ld+json">{serializeGraph(schemaGraph)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <PageStickyNav
          breadcrumbs={[{ label: "Resources" }]}
          shareUrl={CANONICAL}
          shareTitle="Chennai Cab Travel Resources & Guides"
          shareDescription="Topical index of travel guides and route explainers."
        />

        <main className="flex-1">
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-10 md:py-12">
            <div className="container mx-auto px-4 max-w-5xl">
              <div className="flex items-center gap-3 mb-3">
                <BookOpen className="w-8 h-8 text-primary" aria-hidden="true" />
                <TimestampBadge pageId="page:/resources" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-3">Chennai Cab Travel Resources</h1>
              <p className="text-base md:text-lg text-muted-foreground text-justify">
                A single index of the travel guides, route explainers and planning content we publish
                — grouped by the way most travellers actually search. Every article is written or
                reviewed by our operations desk. See our{" "}
                <Link to="/about#editorial" className="text-primary hover:underline">
                  editorial &amp; content governance
                </Link>{" "}
                for how these pages are maintained.
              </p>
            </div>
          </section>

          <section className="py-8 md:py-10">
            <div className="container mx-auto px-4 max-w-5xl grid gap-5 md:grid-cols-2">
              {topics.map((t) => (
                <Card key={t.slug} id={t.slug}>
                  <CardContent className="p-5">
                    <h2 className="text-xl font-semibold mb-1">{t.title}</h2>
                    <p className="text-sm text-muted-foreground mb-3">{t.description}</p>
                    <ul className="space-y-2 text-sm">
                      {t.items.map((it) => (
                        <li key={it.path}>
                          <Link to={it.path} className="text-primary hover:underline font-medium">
                            {it.title}
                          </Link>
                          <div className="text-xs text-muted-foreground">{it.summary}</div>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </main>

        <Suspense fallback={<div className="h-40" />}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
}
