import { AlertTriangle } from "lucide-react";
import { INTERSTATE_NOTICE } from "@/lib/pricing";
import { pinnedFareFor } from "@/lib/pinnedFare";

/** True when the published fare for this corridor is all-inclusive (permits included). */
export const isAllInclusiveCorridor = (pickup: unknown, drop: unknown): boolean => {
  if (!pickup || !drop) return false;
  try {
    return (["outstation_oneway", "airport_transfer"] as const).some(
      (s) => !!pinnedFareFor(pickup, drop, "sedan", s)?.allInclusive,
    );
  } catch {
    return false;
  }
};

/**
 * Amber caution banner rendered whenever a booking crosses Tamil Nadu into
 * another state. Suppressed on corridors whose published fare is all-inclusive,
 * because "charges extra" would contradict the offer.
 */
export const InterstateNoticeBanner = ({
  className = "",
  pickup,
  drop,
}: { className?: string; pickup?: unknown; drop?: unknown }) => {
  if (isAllInclusiveCorridor(pickup, drop)) return null;
  return (
    <div
      role="note"
      aria-label="Interstate travel notice"
      className={`flex items-start gap-2 rounded-md border border-amber-300 bg-amber-50 dark:bg-amber-950/30 dark:border-amber-800 p-3 text-xs sm:text-sm text-amber-900 dark:text-amber-100 ${className}`}
    >
      <AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
      <p className="leading-snug">{INTERSTATE_NOTICE}</p>
    </div>
  );
};

export default InterstateNoticeBanner;
