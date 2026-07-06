import { CalendarClock } from "lucide-react";
import logo from "@/assets/city-cabs-logo-64.webp";
import { getFreshness, getFreshnessByUrl } from "@/data/contentFreshness";

interface TimestampBadgeProps {
  className?: string;
  /** Optional stable id from contentFreshness registry, e.g. "page:/about". */
  pageId?: string;
  /** Alternative: canonical URL to look up in the registry. */
  pageUrl?: string;
}

/**
 * Displays a real "last reviewed" date pulled from the content freshness
 * registry (src/data/contentFreshness.ts). When no matching record is found
 * we fall back to the most recent 15-day milestone so pages that haven't
 * been registered yet still render a reasonable freshness signal.
 */
const TimestampBadge = ({ className = "", pageId, pageUrl }: TimestampBadgeProps) => {
  let dateIso: string | undefined;

  if (pageId) dateIso = getFreshness(pageId)?.lastReviewed;
  if (!dateIso && pageUrl) dateIso = getFreshnessByUrl(pageUrl)?.lastReviewed;

  let displayDate: Date;
  if (dateIso) {
    displayDate = new Date(dateIso + "T00:00:00");
  } else {
    // Fallback: most recent 15-day milestone (legacy behaviour).
    const now = new Date();
    const startOfYear = new Date(now.getFullYear(), 0, 1);
    const dayOfYear = Math.floor((now.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24));
    const milestone = Math.floor(dayOfYear / 15) * 15;
    displayDate = new Date(startOfYear);
    displayDate.setDate(displayDate.getDate() + milestone);
  }

  const formattedDate = displayDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 bg-card border border-border/50 rounded-full shadow-sm ${className}`}>
      <img
        src={logo}
        alt=""
        aria-hidden="true"
        className="w-5 h-5 object-contain"
        width="20"
        height="20"
        loading="lazy"
        decoding="async"
      />
      <CalendarClock className="w-3.5 h-3.5 text-primary" />
      <span className="text-xs font-medium text-foreground">
        Updated on: {formattedDate}
      </span>
    </div>
  );
};

export default TimestampBadge;
