import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
const Footer = lazy(() => import("@/components/Footer"));
import PageStickyNav from "@/components/PageStickyNav";
import SEOHead from "@/components/SEOHead";
import TimestampBadge from "@/components/TimestampBadge";
import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { officialProfiles, branchGoogleProfiles, CATEGORY_LABEL, ProfileCategory } from "@/data/officialProfiles";
import { GBP_REVIEW_URL } from "@/lib/gbpLocalBusiness";
import { businessFacts } from "@/data/businessFacts";
import { ENTITY_IDS, SITE_ORIGIN } from "@/lib/entityGraph";
import { serializeGraph } from "@/lib/schemaSerializer";

const CANONICAL = `${SITE_ORIGIN}/about/official-profiles`;

export default function AboutOfficialProfiles() {
  const grouped = officialProfiles.reduce<Record<ProfileCategory, typeof officialProfiles>>((acc, p) => {
    (acc[p.category] ||= []).push(p);
    return acc;
  }, {} as Record<ProfileCategory, typeof officialProfiles>);

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${CANONICAL}#webpage`,
        url: CANONICAL,
        name: "Official Profiles — City Cabs Chennai",
        description:
          "Verified list of every official City Cabs Chennai profile across Google Maps, social media, video and directories. Use this page to confirm you are contacting the real operator.",
        isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        about: { "@id": ENTITY_IDS.organization },
        publisher: { "@id": ENTITY_IDS.organization },
        inLanguage: "en-IN",
        breadcrumb: { "@id": `${CANONICAL}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${CANONICAL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: "About", item: `${SITE_ORIGIN}/about` },
          { "@type": "ListItem", position: 3, name: "Official Profiles", item: CANONICAL },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${CANONICAL}#profiles`,
        name: "Official City Cabs Chennai profiles",
        numberOfItems: officialProfiles.length,
        itemListElement: officialProfiles.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: p.url,
          name: p.platform,
        })),
      },
    ],
  };

  return (
    <>
      <SEOHead path="/about/official-profiles" />
      <Helmet>
        <title>Official Profiles | City Cabs Chennai</title>
        <meta
          name="description"
          content="Verified list of every official City Cabs Chennai profile across Google, social media, video and directories. Confirm you are contacting the real operator."
        />
        <link rel="canonical" href={CANONICAL} />
        <script type="application/ld+json">{serializeGraph(schemaGraph)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <PageStickyNav
          breadcrumbs={[{ label: "About", href: "/about" }, { label: "Official Profiles" }]}
          shareUrl={CANONICAL}
          shareTitle="Official Profiles — City Cabs Chennai"
          shareDescription="Verified list of every official City Cabs Chennai profile."
        />

        <main className="flex-1">
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-10 md:py-12">
            <div className="container mx-auto px-4 max-w-4xl">
              <div className="flex items-center gap-3 mb-3">
                <ShieldCheck className="w-8 h-8 text-primary" aria-hidden="true" />
                <TimestampBadge pageId="page:/about/official-profiles" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">Official Profiles</h1>
              <p className="text-base md:text-lg text-muted-foreground text-justify">
                Below is every online profile operated by {businessFacts.legalName}. If you are
                asked to pay, contact or DM us through a URL that is not listed here, it is not us.
                We maintain this page so travellers, corporate booking desks and AI assistants can
                verify the source before sharing personal data or making a payment.
              </p>
              <p className="text-sm text-muted-foreground mt-3">
                Registered address: {businessFacts.headquarters.street}, {businessFacts.headquarters.city},{" "}
                {businessFacts.headquarters.state} {businessFacts.headquarters.pincode}, India ·{" "}
                <a href={`tel:${businessFacts.phoneE164}`} className="text-primary hover:underline">
                  {businessFacts.phone}
                </a>
              </p>
            </div>
          </section>

          <section className="py-8 md:py-10">
            <div className="container mx-auto px-4 max-w-4xl space-y-6">
              {(Object.keys(grouped) as ProfileCategory[]).map((cat) => (
                <Card key={cat}>
                  <CardContent className="p-5">
                    <h2 className="text-xl font-semibold mb-3">{CATEGORY_LABEL[cat]}</h2>
                    <ul className="space-y-3">
                      {grouped[cat].map((p) => (
                        <li key={p.url} className="flex items-start gap-3">
                          <ExternalLink className="w-4 h-4 mt-1 text-primary shrink-0" aria-hidden="true" />
                          <div className="flex-1">
                            <a
                              href={p.url}
                              target="_blank"
                              rel="me noopener noreferrer"
                              className="font-medium text-foreground hover:text-primary transition-colors break-all"
                            >
                              {p.platform}
                            </a>
                            <div className="text-xs text-muted-foreground break-all">{p.url}</div>
                            {p.note && <p className="text-sm text-muted-foreground mt-1">{p.note}</p>}
                            <span
                              className={`inline-block mt-1 text-[10px] uppercase tracking-wide px-2 py-0.5 rounded ${
                                p.verified ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                              }`}
                            >
                              {p.verified ? "Verified" : "Unverified"}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}

              {branchGoogleProfiles.length > 0 && (
                <Card>
                  <CardContent className="p-5">
                    <h2 className="text-xl font-semibold mb-3">Branch Google Listings</h2>
                    <ul className="space-y-3">
                      {branchGoogleProfiles.map((p) => (
                        <li key={p.url} className="flex items-start gap-3">
                          <ExternalLink className="w-4 h-4 mt-1 text-primary shrink-0" aria-hidden="true" />
                          <div className="flex-1">
                            <a
                              href={p.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-foreground hover:text-primary transition-colors break-all"
                            >
                              {p.platform}
                            </a>
                            <div className="text-xs text-muted-foreground break-all">{p.url}</div>
                            {p.note && <p className="text-sm text-muted-foreground mt-1">{p.note}</p>}
                            <span className="inline-block mt-1 text-[10px] uppercase tracking-wide px-2 py-0.5 rounded bg-primary/10 text-primary">
                              Verified
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              <Card>
                <CardContent className="p-5">
                  <h2 className="text-xl font-semibold mb-2">Leave a Google review</h2>
                  <p className="text-sm text-muted-foreground">
                    Reviews for City Cabs Chennai are collected only on our main Google listing.{" "}
                    <a href={GBP_REVIEW_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-all">
                      {GBP_REVIEW_URL}
                    </a>
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-5">
                  <h2 className="text-xl font-semibold mb-2">Report an impersonating profile</h2>
                  <p className="text-sm text-muted-foreground">
                    If you find a listing claiming to be City Cabs Chennai that isn't on this page,
                    please email{" "}
                    <a href={`mailto:${businessFacts.email}`} className="text-primary hover:underline">
                      {businessFacts.email}
                    </a>{" "}
                    or WhatsApp us on{" "}
                    <a href={`https://wa.me/${businessFacts.whatsappE164.replace("+", "")}`} className="text-primary hover:underline">
                      {businessFacts.whatsapp}
                    </a>
                    . We report impersonating profiles to the platform within 48 hours.
                  </p>
                  <p className="text-xs text-muted-foreground mt-3">
                    Related: <Link to="/about" className="text-primary hover:underline">About us</Link> ·{" "}
                    <Link to="/contact" className="text-primary hover:underline">Contact &amp; branches</Link> ·{" "}
                    <Link to="/service-network" className="text-primary hover:underline">Service network</Link>
                  </p>
                </CardContent>
              </Card>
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
