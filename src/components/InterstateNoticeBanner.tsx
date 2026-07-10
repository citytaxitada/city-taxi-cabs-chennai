import { AlertTriangle } from "lucide-react";
import { INTERSTATE_NOTICE } from "@/lib/pricing";

/**
 * Amber caution banner rendered whenever a booking crosses Tamil Nadu into
 * another state. Copies the operator's mandate: verify permit + border tax
 * charges before confirming.
 */
export const InterstateNoticeBanner = ({ className = "" }: { className?: string }) => (
  <div
    role="note"
    aria-label="Interstate travel notice"
    className={`flex items-start gap-2 rounded-md border border-amber-300 bg-amber-50 dark:bg-amber-950/30 dark:border-amber-800 p-3 text-xs sm:text-sm text-amber-900 dark:text-amber-100 ${className}`}
  >
    <AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
    <p className="leading-snug">{INTERSTATE_NOTICE}</p>
  </div>
);

export default InterstateNoticeBanner;
