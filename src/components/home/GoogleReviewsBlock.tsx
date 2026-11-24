import { useState } from "react";
import { Star, ExternalLink } from "lucide-react";
import { GOOGLE_REVIEWS } from "@/data/googleReviews";
import { GOOGLE_RATING_LABEL } from "@/config/ratingConfig";
import { GBP_CID_URL } from "@/lib/gbpLocalBusiness";

/**
 * Verbatim Google reviews — visible HTML only. Deliberately emits NO JSON-LD
 * (self-serving review markup is against Google's guidelines).
 */
const GoogleLogo = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z" />
    <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
  </svg>
);

const Stars = ({ n }: { n: number }) => (
  <div className="flex gap-0.5" role="img" aria-label={`${n} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((i) => (
      <Star key={i} className={`w-4 h-4 ${i <= n ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/40"}`} />
    ))}
  </div>
);

const initials = (name: string) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]!.toUpperCase()).join("");

/** Profile photo with an initial-letter fallback when missing or failing to load. */
const Avatar = ({ name, src }: { name: string; src?: string }) => {
  const [failed, setFailed] = useState(!src);
  if (failed) {
    return (
      <span
        aria-hidden="true"
        className="w-10 h-10 shrink-0 rounded-full bg-primary/10 text-primary font-semibold text-sm flex items-center justify-center"
      >
        {initials(name)}
      </span>
    );
  }
  return (
    <img
      src={src}
      alt={`Photo of ${name}`}
      width={40}
      height={40}
      loading="lazy"
      onError={() => setFailed(true)}
      className="w-10 h-10 shrink-0 rounded-full object-cover"
    />
  );
};

const GoogleReviewsBlock = () => (
  <section aria-labelledby="google-reviews-heading" className="py-8">
    <div className="container">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2">
          <GoogleLogo className="w-7 h-7" />
          <h2 id="google-reviews-heading" className="text-2xl font-bold">What customers say on Google</h2>
        </div>
        <span className="text-sm text-muted-foreground">{GOOGLE_RATING_LABEL}</span>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GOOGLE_REVIEWS.map((r) => (
          <li key={r.name} className="rounded-lg border bg-card p-4 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <Avatar name={r.name} src={r.avatar} />
              <div className="flex-1 min-w-0">
                <p className="font-semibold truncate">{r.name}</p>
                <p className="text-xs text-muted-foreground">{r.localGuide ? "Local Guide · " : ""}{r.month}</p>
              </div>
              <GoogleLogo />
            </div>
            <Stars n={r.stars} />
            <blockquote className="text-sm text-muted-foreground space-y-1">
              {r.text.map((t, i) => <p key={i}>{t}</p>)}
            </blockquote>
          </li>
        ))}
      </ul>
      <a
        href={GBP_CID_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex min-h-12 items-center gap-2 font-medium text-primary hover:underline"
      >
        Read all reviews on Google <ExternalLink className="w-4 h-4" />
      </a>
    </div>
  </section>
);

export default GoogleReviewsBlock;
