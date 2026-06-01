import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import { useParams, Link, Navigate } from "react-router-dom";
import Header from "@/components/Header";
const Footer = lazy(() => import("@/components/Footer"));
import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Clock, User, ArrowRight, Phone } from "lucide-react";
import { getBlogPost, type BlogPost } from "@/data/blogPosts";
import { siteConfig } from "@/config/seoConfig";

const SITE = "https://cabschennai.in";

const buildSchemaGraph = (post: BlogPost) => {
  const url = `${SITE}/blog/${post.slug}`;
  const wordCount =
    post.intro.split(/\s+/).length +
    post.sections.reduce((acc, s) => acc + (s.body ?? []).join(" ").split(/\s+/).length + (s.list?.length ?? 0) * 8, 0) +
    post.faqs.reduce((acc, f) => acc + f.question.split(/\s+/).length + f.answer.split(/\s+/).length, 0);

  // Map BlogPlace → schema.org Place node with geo
  const toPlaceNode = (p: { name: string; lat: number; lng: number; type?: string }) => ({
    "@type": p.type || "Place",
    name: p.name,
    geo: { "@type": "GeoCoordinates", latitude: p.lat, longitude: p.lng },
  });

  const aboutNodes = (post.places ?? []).map(toPlaceNode);
  const mentionsNodes = (post.mentions ?? []).map(toPlaceNode);

  const articleNode: Record<string, unknown> = {
    "@type": post.travelGuide ? ["BlogPosting", "TravelGuide"] : "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    alternativeHeadline: post.h1,
    description: post.description,
    image: { "@type": "ImageObject", url: post.image, width: 1200, height: 630 },
    datePublished: `${post.datePublished}T00:00:00+05:30`,
    dateModified: `${post.dateModified}T00:00:00+05:30`,
    // Stable Person @id from siteConfig — E-E-A-T signal for AI crawlers
    // (GPTBot, PerplexityBot, ClaudeBot, Google-Extended) so every article
    // maps to the same author entity instead of a fresh string per post.
    author: siteConfig.author,
    publisher: { "@id": `${SITE}/#organization` },
    mainEntityOfPage: { "@id": `${url}#webpage` },
    articleSection: post.category,
    keywords: post.keywords.join(", "),
    wordCount,
    inLanguage: "en-IN",
    // Anchor the article to the sitewide TaxiService entity so AI
    // assistants can connect blog content → service offering when
    // grounding answers about cabschennai.in.
    isPartOf: { "@id": `${SITE}/#taxiservice` },
  };
  // Article.about uses any Place entities supplied by the post AND the
  // sitewide TaxiService — Perplexity uses this to map articles → entities.
  const aboutCombined: Record<string, unknown>[] = [
    ...aboutNodes,
    { "@id": `${SITE}/#taxiservice` },
  ];
  articleNode.about = aboutCombined;
  if (mentionsNodes.length) articleNode.mentions = mentionsNodes;
  if (post.audienceType) {
    articleNode.audience = { "@type": "Audience", audienceType: post.audienceType };
  }

  const webPageNode: Record<string, unknown> = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: post.title,
    description: post.description,
    isPartOf: { "@id": `${SITE}/blog#website` },
    primaryImageOfPage: { "@type": "ImageObject", url: post.image },
    datePublished: `${post.datePublished}T00:00:00+05:30`,
    dateModified: `${post.dateModified}T00:00:00+05:30`,
    breadcrumb: { "@id": `${url}#breadcrumb` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["#article-intro", "#article-tldr", ".faq-question"],
    },
  };
  if (aboutNodes.length) {
    webPageNode.contentLocation = aboutNodes[0];
    webPageNode.spatialCoverage = aboutNodes;
  }

  const graph: Record<string, unknown>[] = [
    articleNode,
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
        { "@type": "ListItem", position: 3, name: post.h1, item: url },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: post.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
    webPageNode,
    {
      // Re-declare with sitewide @id so publisher reference resolves and
      // the article participates in the same entity graph that the home
      // page emits (Organization, LocalBusiness, TaxiService all share
      // @ids across the site).
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "City Cabs Chennai",
      url: SITE,
      logo: { "@type": "ImageObject", url: `${SITE}/city-cabs-logo-512.png`, width: 250, height: 250 },
      sameAs: siteConfig.sameAs,
      contactPoint: { "@type": "ContactPoint", telephone: "+918428297982", contactType: "customer service", areaServed: "IN", availableLanguage: ["en", "ta", "hi"] },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${url}#localbusiness`,
      name: "City Cabs Chennai",
      image: `${SITE}/og-image.jpg`,
      telephone: "+91-8428297982",
      url: SITE,
      address: {
        "@type": "PostalAddress",
        streetAddress: "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
        addressLocality: "Chennai",
        addressRegion: "Tamil Nadu",
        postalCode: "600101",
        addressCountry: "IN",
      },
      geo: { "@type": "GeoCoordinates", latitude: 13.0827, longitude: 80.2707 },
      areaServed: { "@type": "State", name: "Tamil Nadu" },
      aggregateRating: { "@type": "AggregateRating", ratingValue: "4.8", reviewCount: "1850", ratingCount: "2450", bestRating: "5", worstRating: "1" },
      priceRange: "₹₹",
    },
  ];

  if (post.howTo) {
    graph.push({
      "@type": "HowTo",
      "@id": `${url}#howto`,
      name: post.howTo.name,
      description: post.howTo.description,
      inLanguage: "en-IN",
      step: post.howTo.steps.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.name,
        text: s.text,
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
};

const BlogArticle = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPost(slug) : undefined;

  if (!post) return <Navigate to="/blog" replace />;

  const url = `${SITE}/blog/${post.slug}`;
  const schemaGraph = buildSchemaGraph(post);
  const formattedPublished = new Date(post.datePublished).toLocaleDateString("en-IN", {
    year: "numeric", month: "long", day: "numeric",
  });
  const formattedUpdated = new Date(post.dateModified).toLocaleDateString("en-IN", {
    year: "numeric", month: "long", day: "numeric",
  });

  return (
    <>
      <SEOHead path={`/blog/${post.slug}`} dateModified={post.dateModified} />
      <Helmet>
        <title>{post.title}</title>
        <meta name="description" content={post.description} />
        <meta name="keywords" content={post.keywords.join(", ")} />
        <meta name="author" content={post.author} />
        <meta name="article:published_time" content={`${post.datePublished}T00:00:00+05:30`} />
        <meta name="article:modified_time" content={`${post.dateModified}T00:00:00+05:30`} />
        <meta name="article:section" content={post.category} />

        <meta property="og:type" content="article" />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={post.image} />
        <meta property="og:image:alt" content={post.imageAlt} />
        <meta property="og:site_name" content="City Cabs Chennai" />
        <meta property="article:author" content={post.author} />
        <meta property="article:published_time" content={`${post.datePublished}T00:00:00+05:30`} />
        <meta property="article:modified_time" content={`${post.dateModified}T00:00:00+05:30`} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.description} />
        <meta name="twitter:image" content={post.image} />

        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <PageStickyNav
          breadcrumbs={[{ label: "Blog", href: "/blog" }, { label: post.h1 }]}
          shareUrl={url}
          shareTitle={post.title}
          shareDescription={post.description}
        />

        <main className="container mx-auto px-4 py-6">
          <article className="max-w-4xl mx-auto">
            {/* Hero */}
            <header className="mb-6">
              <div className="text-sm text-primary font-medium uppercase tracking-wide mb-2">{post.category}</div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight mb-3">{post.h1}</h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                <span className="flex items-center gap-1.5"><User className="h-4 w-4" aria-hidden="true" />{post.author}</span>
                <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" aria-hidden="true" />Published {formattedPublished}</span>
                <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" aria-hidden="true" />{post.readMinutes} min read</span>
                <span className="text-muted-foreground/80">Last updated: <time dateTime={post.dateModified}>{formattedUpdated}</time></span>
              </div>
              <img
                src={post.image}
                alt={post.imageAlt}
                width={1200}
                height={500}
                className="w-full h-64 md:h-96 object-cover rounded-lg"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </header>

            {/* Intro (speakable) */}
            <p id="article-intro" className="text-lg leading-relaxed text-foreground mb-6">{post.intro}</p>

            {/* TL;DR (AEO / AI answer engines) */}
            <Card className="mb-6 bg-muted/30">
              <CardContent className="p-5">
                <h2 className="text-lg font-semibold mb-3 text-foreground">Quick answer (TL;DR)</h2>
                <ul id="article-tldr" className="space-y-2">
                  {post.tldr.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                      <ArrowRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Table of Contents */}
            <nav aria-label="Table of contents" className="mb-8 border rounded-lg p-4 bg-card">
              <h2 className="text-base font-semibold mb-2 text-foreground">In this guide</h2>
              <ol className="list-decimal list-inside space-y-1 text-sm">
                {post.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-primary hover:underline">{s.heading}</a>
                  </li>
                ))}
                <li><a href="#faqs" className="text-primary hover:underline">Frequently Asked Questions</a></li>
              </ol>
            </nav>

            {/* Sections */}
            <div className="prose prose-slate max-w-none">
              {post.sections.map((s) => (
                <section key={s.id} id={s.id} className="mb-6 scroll-mt-24">
                  <h2 className="text-2xl font-bold text-foreground mb-3">{s.heading}</h2>
                  {(s.body ?? []).map((p, i) => (
                    <p key={i} className="text-foreground/90 leading-relaxed mb-3">{p}</p>
                  ))}
                  {s.list && (
                    <ul className="list-disc list-inside space-y-1.5 text-foreground/90 mb-3 pl-2">
                      {s.list.map((item, i) => (<li key={i}>{item}</li>))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* CTA */}
            <Card className="my-8 bg-primary/5 border-primary/20">
              <CardContent className="p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">Ready to book your trip?</h3>
                  <p className="text-sm text-muted-foreground">24/7 booking. Verified drivers. Transparent fares.</p>
                </div>
                <div className="flex gap-3">
                  <a href="tel:+918428297982" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-md font-medium min-h-[48px] hover:bg-primary/90">
                    <Phone className="h-4 w-4" aria-hidden="true" />Call +91 84282 97982
                  </a>
                  <Link to="/cab-booking-chennai" className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-5 py-3 rounded-md font-medium min-h-[48px] hover:bg-secondary/90">
                    Book Online
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* FAQs */}
            <section id="faqs" className="mt-10 scroll-mt-24">
              <h2 className="text-2xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {post.faqs.map((f, i) => (
                  <details key={i} className="border rounded-lg p-4 bg-card group">
                    <summary className="faq-question font-semibold cursor-pointer text-foreground list-none flex items-start justify-between gap-2">
                      <span>{f.question}</span>
                      <span className="text-primary group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
                    </summary>
                    <p className="mt-3 text-foreground/90 leading-relaxed">{f.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            {/* Related routes */}
            {post.relatedRoutes.length > 0 && (
              <section className="mt-10">
                <h2 className="text-xl font-bold text-foreground mb-3">Related cab routes</h2>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {post.relatedRoutes.map((r) => (
                    <li key={r.href}>
                      <Link to={r.href} className="block p-3 border rounded-md text-sm font-medium text-primary hover:bg-muted/40 min-h-[48px] flex items-center">{r.label} →</Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Related reads */}
            {post.relatedReads.length > 0 && (
              <section className="mt-8">
                <h2 className="text-xl font-bold text-foreground mb-3">Continue reading</h2>
                <ul className="space-y-2">
                  {post.relatedReads.map((r) => (
                    <li key={r.href}>
                      <Link to={r.href} className="block p-3 border rounded-md text-sm font-medium text-primary hover:bg-muted/40 min-h-[48px] flex items-center">{r.label} →</Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Authoritative external links (SEO trust signal) */}
            <section className="mt-8 text-xs text-muted-foreground border-t pt-4">
              <p>Authoritative references: <a href="https://www.tirupatibalaji.ap.gov.in/" target="_blank" rel="noopener noreferrer nofollow" className="text-primary hover:underline">TTD official</a>, <a href="https://www.aai.aero/en/airports/chennai" target="_blank" rel="noopener noreferrer nofollow" className="text-primary hover:underline">AAI Chennai Airport</a>, <a href="https://mausam.imd.gov.in/" target="_blank" rel="noopener noreferrer nofollow" className="text-primary hover:underline">IMD weather</a>.</p>
            </section>
          </article>
        </main>

        <Suspense fallback={<div className="h-64 bg-card"></div>}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
};

export default BlogArticle;
