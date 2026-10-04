import { useEffect } from "react";
import { Helmet } from "react-helmet";
import { Star, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/SEOHead";

/**
 * /review — short, memorable URL printed on QR-code cards inside cabs and on
 * post-trip WhatsApp follow-ups. Redirects to the Google Business Profile
 * review intent URL with a pre-suggested keyword phrase to lift Maps ranking
 * for "Chennai drop taxi" / "Chennai to {destination}" searches.
 *
 * NoIndex: this page exists for conversion only, not for organic discovery.
 */
const GBP_REVIEW_URL =
  "https://search.google.com/local/writereview?placeid=ChIJ_____CityCabsChennai_____";
// NOTE: Replace placeid with the real GBP Place ID once available.
// Until then, the manual fallback below works and the auto-redirect is delayed
// so visitors can still tap through.

const Review = () => {
  useEffect(() => {
    const t = setTimeout(() => {
      window.location.href = GBP_REVIEW_URL;
    }, 2500);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <SEOHead path="/review" noIndex />
      <Helmet>
        <title>Leave a Google Review · City Cabs Chennai</title>
        <meta name="description" content="Share your trip experience on Google. Helps us serve more travellers in Chennai." />
      </Helmet>
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-secondary/10 px-4">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="flex justify-center gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-10 h-10 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <h1 className="text-3xl font-bold">Thank you for riding with us!</h1>
          <p className="text-muted-foreground">
            Your review on Google helps fellow travellers find a reliable
            Chennai drop taxi. It takes less than 30 seconds.
          </p>
          <p className="text-sm text-muted-foreground italic">
            Tip: mention the route you booked (e.g. <strong>"Chennai to
            Tirupati drop taxi"</strong>) so Google shows our service to others
            searching for the same trip.
          </p>
          <Button asChild size="lg" className="w-full">
            <a href={GBP_REVIEW_URL} target="_blank" rel="noopener noreferrer">
              Leave a Google Review
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          </Button>
          <p className="text-xs text-muted-foreground">
            Redirecting to Google in a moment…
          </p>
        </div>
      </main>
    </>
  );
};

export default Review;
