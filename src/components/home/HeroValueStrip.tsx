import { Check } from "lucide-react";

/**
 * Homepage hero value strip — reviewer-ordered by customer priority:
 * Fixed Fare → Verified Drivers → WhatsApp Confirmation → Flight Monitoring
 * → 24×7 Dispatch → Instant Booking.
 *
 * Every pill maps to a claim already published in a single source of truth:
 * - Fixed Fare / No Hidden Charges → src/lib/pricing.ts (transparent per-km + fixed operational margin)
 * - Verified Drivers               → src/data/eeatFacts.ts (safetySops)
 * - WhatsApp Confirmation          → src/data/businessFacts.ts (whatsappE164)
 * - Flight Monitoring              → src/data/eeatFacts.ts (airportPickupSops)
 * - 24×7 Dispatch                  → src/data/businessFacts.ts (hoursOfOperation)
 * - Instant Booking                → HeroBookingPanel (booking widget)
 *
 * Pure CSS pills, no JS, no images. Rendered above the booking panel so it
 * doesn't push the LCP element further down the page.
 */

export const HERO_VALUE_PILLS = [
  "Fixed Fare",
  "Verified Drivers",
  "WhatsApp Confirmation",
  "Flight Monitoring",
  "24×7 Dispatch",
  "Instant Booking",
] as const;

const HeroValueStrip = () => (
  <ul
    aria-label="Why choose City Cabs Chennai"
    className="flex flex-wrap justify-center gap-1.5 mb-4 not-prose"
  >
    {HERO_VALUE_PILLS.map((label) => (
      <li key={label}>
        <span className="inline-flex items-center gap-1 rounded-full border border-primary/25 bg-background/80 px-2.5 py-1 text-[11px] sm:text-xs font-medium text-foreground shadow-sm">
          <Check className="h-3 w-3 text-primary" aria-hidden="true" />
          {label}
        </span>
      </li>
    ))}
  </ul>
);

export default HeroValueStrip;
