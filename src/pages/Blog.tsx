import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
const Footer = lazy(() => import("@/components/Footer"));
import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, User } from "lucide-react";

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Top 10 Tourist Destinations Near Chennai",
      excerpt: "Explore the best tourist spots within 300 km from Chennai. From historic temples to pristine beaches, discover your next weekend getaway.",
      date: "2024-01-15",
      author: "City Cabs Team",
      image: "https://images.unsplash.com/photo-1624138784614-87fd1b6528f8?w=800&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "Essential Tips for Outstation Travel from Chennai",
      excerpt: "Planning an outstation trip? Read our comprehensive guide on what to pack, best routes, and how to make your journey comfortable.",
      date: "2024-01-10",
      author: "City Cabs Team",
      image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "Chennai Airport Transfer Guide",
      excerpt: "Everything you need to know about airport transfers in Chennai - timing, routes, pricing, and tips for a hassle-free journey.",
      date: "2024-01-05",
      author: "City Cabs Team",
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&auto=format&fit=crop"
    }
  ];

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": "https://cabschennai.in/blog#blog",
        "url": "https://cabschennai.in/blog",
        "name": "City Cabs Chennai Blog",
        "description": "Travel tips, destination guides, and expert advice for journeys across Tamil Nadu",
        "publisher": { "@id": "https://cabschennai.in/blog#organization" }
      },
      {
        "@type": "BlogPosting",
        "@id": "https://cabschennai.in/blog#post1",
        "headline": "Top 10 Tourist Destinations Near Chennai",
        "datePublished": "2024-01-15",
        "author": { "@type": "Person", "name": "City Cabs Team" },
        "publisher": { "@id": "https://cabschennai.in/blog#organization" },
        "image": "https://images.unsplash.com/photo-1624138784614-87fd1b6528f8",
        "description": "Explore the best tourist spots within 300 km from Chennai. From historic temples to pristine beaches, discover your next weekend getaway.",
        "url": "https://cabschennai.in/blog/top-10-tourist-destinations-near-chennai"
      },
      {
        "@type": "BlogPosting",
        "@id": "https://cabschennai.in/blog#post2",
        "headline": "Essential Tips for Outstation Travel from Chennai",
        "datePublished": "2024-01-10",
        "author": { "@type": "Person", "name": "City Cabs Team" },
        "publisher": { "@id": "https://cabschennai.in/blog#organization" },
        "image": "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800",
        "description": "Planning an outstation trip? Read our comprehensive guide on what to pack, best routes, and how to make your journey comfortable.",
        "url": "https://cabschennai.in/blog/essential-tips-outstation-travel"
      },
      {
        "@type": "BlogPosting",
        "@id": "https://cabschennai.in/blog#post3",
        "headline": "Chennai Airport Transfer Guide",
        "datePublished": "2024-01-05",
        "author": { "@type": "Person", "name": "City Cabs Team" },
        "publisher": { "@id": "https://cabschennai.in/blog#organization" },
        "image": "https://images.unsplash.com/photo-1436491865332-7a61a109cc05",
        "description": "Everything you need to know about airport transfers in Chennai - timing, routes, pricing, and tips for a hassle-free journey.",
        "url": "https://cabschennai.in/blog/chennai-airport-transfer-guide"
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/blog#localbusiness",
        "name": "City Cabs Chennai",
        "image": "https://cabschennai.in/og-image.jpg",
        "url": "https://cabschennai.in",
        "telephone": "+91-8428297982",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
          "addressLocality": "Chennai",
          "addressRegion": "Tamil Nadu",
          "postalCode": "600101",
          "addressCountry": "IN"
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "00:00",
          "closes": "23:59"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "bestRating": "5",
          "worstRating": "1",
          "ratingCount": "2450",
          "reviewCount": "1850"
        },
        "review": [
          {
            "@type": "Review",
            "author": { "@type": "Person", "name": "Suresh M" },
            "datePublished": "2024-12-10",
            "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
            "reviewBody": "The travel guides on City Cabs blog helped me plan my Chennai to Pondicherry trip perfectly. Great tips and reliable cab service!"
          },
          {
            "@type": "Review",
            "author": { "@type": "Person", "name": "Divya R" },
            "datePublished": "2024-11-05",
            "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
            "reviewBody": "Found excellent airport transfer tips on this blog. Booked through City Cabs and the experience matched the guide. Highly recommended."
          }
        ]
      },
      {
        "@type": "Organization",
        "@id": "https://cabschennai.in/blog#organization",
        "name": "City Cabs Chennai",
        "url": "https://cabschennai.in",
        "logo": {
          "@type": "ImageObject",
          "url": "https://cabschennai.in/logo.png",
          "width": "250",
          "height": "60"
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+91-8428297982",
          "contactType": "Customer Service"
        }
      },
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/blog#webpage",
        "url": "https://cabschennai.in/blog",
        "name": "Travel Blog - City Cabs Chennai",
        "description": "Travel tips, destination guides, and expert advice for journeys across Tamil Nadu",
        "isPartOf": { "@id": "https://cabschennai.in/blog#website" },
        "datePublished": "2024-01-15",
        "dateModified": "2025-12-18"
      },
      {
        "@type": "WebSite",
        "@id": "https://cabschennai.in/blog#website",
        "url": "https://cabschennai.in",
        "name": "City Cabs Chennai",
        "publisher": { "@id": "https://cabschennai.in/blog#organization" }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://cabschennai.in/blog#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://cabschennai.in/blog" }
        ]
      },
      {
        "@type": "CollectionPage",
        "@id": "https://cabschennai.in/blog#collectionpage",
        "url": "https://cabschennai.in/blog",
        "name": "Travel Blog Articles",
        "description": "Collection of travel guides and tips for Chennai and Tamil Nadu",
        "isPartOf": { "@id": "https://cabschennai.in/blog#website" }
      }
    ]
  };

  return (
    <>
      <SEOHead path="/blog" />
      <Helmet>
        <title>Blog - Travel Tips & Guides | City Cabs Chennai</title>
        <meta name="description" content="Read our latest blog posts about travel destinations, tips for outstation trips, airport transfers, and more from City Cabs Chennai." />
        <meta name="keywords" content="chennai travel blog, outstation travel tips, chennai tourist destinations, airport transfer guide" />
        
        <meta property="og:title" content="Travel Blog - City Cabs Chennai" />
        <meta property="og:description" content="Travel tips, destination guides, and expert advice for journeys across Tamil Nadu and South India." />
        <meta property="og:url" content="https://cabschennai.in/blog" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Travel Blog - City Cabs Chennai" />
        <meta name="twitter:description" content="Travel tips, destination guides, and expert advice for journeys across Tamil Nadu." />
        <meta name="twitter:image" content="https://cabschennai.in/og-image.jpg" />
        
        <script type="application/ld+json">
          {JSON.stringify(schemaGraph)}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        <PageStickyNav 
          breadcrumbs={[{ label: "Blog" }]}
          shareUrl="https://cabschennai.in/blog"
          shareTitle="Travel Blog - City Cabs Chennai"
          shareDescription="Travel tips, destination guides, and expert advice for journeys across Tamil Nadu and South India."
        />
        
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-primary">
              Travel Blog
            </h1>
            <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto text-justify">
              Discover travel tips, destination guides, and expert advice for your journeys across Tamil Nadu
            </p>

            <div className="space-y-8">
              {blogPosts.map((post) => (
                <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <img 
                        src={post.image} 
                        alt={post.title}
                        className="w-full h-48 md:h-full object-cover"
                        loading="lazy"
                        decoding="async"
                        width={400}
                        height={300}
                      />
                    </div>
                    <div className="md:w-2/3">
                      <CardHeader>
                        <CardTitle className="text-2xl text-primary hover:text-secondary transition-colors cursor-pointer">
                          {post.title}
                        </CardTitle>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" aria-hidden="true" />
                            {new Date(post.date).toLocaleDateString('en-US', { 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                          </span>
                          <span className="flex items-center gap-1">
                            <User className="h-4 w-4" aria-hidden="true" />
                            {post.author}
                          </span>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground mb-4 text-justify">
                          {post.excerpt}
                        </p>
                        <button className="text-primary hover:text-secondary font-medium transition-colors">
                          Read More →
                        </button>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-muted-foreground">
                More articles coming soon! Stay tuned for travel tips and destination guides.
              </p>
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
