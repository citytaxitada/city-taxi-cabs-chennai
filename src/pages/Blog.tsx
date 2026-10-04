import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
const Footer = lazy(() => import("@/components/Footer"));
import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, User, Clock } from "lucide-react";
import { blogPosts } from "@/data/blogPosts";
import { serializeGraph } from "@/lib/schemaSerializer";

const SITE = "https://cabschennai.in";

const Blog = () => {
  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${SITE}/blog#blog`,
        url: `${SITE}/blog`,
        name: "City Cabs Chennai Blog",
        description: "Travel tips, destination guides, and expert advice for journeys across Tamil Nadu",
        publisher: { "@id": `${SITE}/blog#organization` },
        blogPost: blogPosts.map((p) => ({ "@id": `${SITE}/blog/${p.slug}#article` })),
      },
      ...blogPosts.map((p) => ({
        "@type": "BlogPosting",
        "@id": `${SITE}/blog/${p.slug}#article`,
        headline: p.title,
        description: p.description,
        datePublished: `${p.datePublished}T00:00:00+05:30`,
        dateModified: `${p.dateModified}T00:00:00+05:30`,
        author: { "@type": "Organization", name: p.author },
        publisher: { "@id": `${SITE}/blog#organization` },
        image: p.image,
        url: `${SITE}/blog/${p.slug}`,
        keywords: p.keywords.join(", "),
        articleSection: p.category,
        mainEntityOfPage: `${SITE}/blog/${p.slug}`,
      })),
      {
        "@type": "Organization",
        "@id": `${SITE}/blog#organization`,
        name: "City Cabs Chennai",
        url: SITE,
        logo: { "@type": "ImageObject", url: `${SITE}/logo.png`, width: 250, height: 60 },
        contactPoint: { "@type": "ContactPoint", telephone: "+91-8428297982", contactType: "Customer Service" },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE}/blog#website`,
        url: SITE,
        name: "City Cabs Chennai",
        publisher: { "@id": `${SITE}/blog#organization` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE}/blog#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
        ],
      },
    ],
  };

  return (
    <>
      <SEOHead path="/blog" />
      <Helmet>
        <title>Travel Blog - Chennai Cab Tips, Routes & Guides | City Cabs</title>
        <meta name="description" content="Expert cab travel guides from Chennai: Tirupati one-day trips, airport transfer fares, Pondicherry timing, outstation packing tips and OMR ride costs." />
        <meta name="keywords" content="chennai travel blog, outstation travel tips, chennai tourist destinations, airport transfer guide, tirupati one day trip, pondicherry guide" />

        <meta property="og:title" content="Travel Blog - City Cabs Chennai" />
        <meta property="og:description" content="Travel tips, destination guides, and expert advice for journeys across Tamil Nadu and South India." />
        <meta property="og:url" content={`${SITE}/blog`} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={`${SITE}/og-image.jpg`} />
        <meta property="og:site_name" content="City Cabs Chennai" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Travel Blog - City Cabs Chennai" />
        <meta name="twitter:description" content="Travel tips, destination guides, and expert advice for journeys across Tamil Nadu." />
        <meta name="twitter:image" content={`${SITE}/og-image.jpg`} />

        <script type="application/ld+json">{serializeGraph(schemaGraph)}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <PageStickyNav
          breadcrumbs={[{ label: "Blog" }]}
          shareUrl={`${SITE}/blog`}
          shareTitle="Travel Blog - City Cabs Chennai"
          shareDescription="Travel tips, destination guides, and expert advice for journeys across Tamil Nadu and South India."
        />

        <main className="container mx-auto px-4 py-8">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-3 text-primary">Travel Blog</h1>
            <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
              In-depth, hand-written guides on cab fares, routes, airport transfers and weekend trips from Chennai.
            </p>

            <div className="grid gap-6">
              {blogPosts.map((post) => (
                <Card key={post.slug} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <Link to={`/blog/${post.slug}`} className="md:flex">
                    <div className="md:w-1/3">
                      <img
                        src={post.image}
                        alt={post.imageAlt}
                        className="w-full h-48 md:h-full object-cover"
                        loading="lazy"
                        decoding="async"
                        width={400}
                        height={300}
                      />
                    </div>
                    <div className="md:w-2/3">
                      <CardHeader>
                        <div className="text-xs uppercase tracking-wide text-primary font-medium mb-1">{post.category}</div>
                        <CardTitle className="text-2xl text-foreground hover:text-primary transition-colors">
                          {post.h1}
                        </CardTitle>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" aria-hidden="true" />
                            {new Date(post.datePublished).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}
                          </span>
                          <span className="flex items-center gap-1">
                            <User className="h-4 w-4" aria-hidden="true" />
                            {post.author}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" aria-hidden="true" />
                            {post.readMinutes} min read
                          </span>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                        <span className="text-primary font-medium">Read full article →</span>
                      </CardContent>
                    </div>
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        </main>

        <Suspense fallback={<div className="h-64 bg-card"></div>}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
};

export default Blog;
