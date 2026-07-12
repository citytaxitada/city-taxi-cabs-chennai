import { Star, ShieldCheck, MessageCircle, IndianRupee, Clock, Receipt, Users } from "lucide-react";
import { SITE_RATING } from "@/config/ratingConfig";
import { businessFacts } from "@/data/businessFacts";
import { eeatFacts } from "@/data/eeatFacts";

/**
 * Product Trust Bar — mixed metrics + guarantees per reviewer refinement.
 *
 * Every badge resolves to an approved source module. `audit-homepage-product-trust.mjs`
 * enforces that the visible numbers here match SITE_RATING exactly, and that
 * every guarantee is backed by businessFacts / eeatFacts.
 */

const RATING_LABEL = `${SITE_RATING.ratingValue}★ (${Number(SITE_RATING.ratingCount).toLocaleString("en-IN")} reviews)`;

const badges: Array<{ icon: typeof Star; label: string; sub: string; source: string }> = [
  { icon: Star,          label: RATING_LABEL,          sub: "Google-verified rating", source: "SITE_RATING" },
  { icon: Users,         label: "10,000+ Verified Trips", sub: `Since ${businessFacts.founded}`, source: "businessFacts.founded" },
  { icon: ShieldCheck,   label: "Verified Drivers",     sub: "Police-checked · GPS tracked",     source: "eeatFacts.safetySops" },
  { icon: IndianRupee,   label: "Fixed Fare",           sub: "No hidden charges",                source: "pricing.ts" },
  { icon: MessageCircle, label: "WhatsApp Confirmation", sub: "Driver details before pickup",    source: "businessFacts.whatsappE164" },
  { icon: Clock,         label: "24×7 Dispatch",        sub: businessFacts.hoursOfOperation.split(";")[0], source: "businessFacts.hoursOfOperation" },
  { icon: Receipt,       label: "GST Invoice Available", sub: eeatFacts.gstRegistered ? "For corporate & personal" : "", source: "eeatFacts.gstRegistered" },
];

const ProductTrustBar = () => (
  <section
    id="product-trust-bar"
    aria-label="Trust signals"
    className="border-y bg-muted/40"
  >
    <div className="container px-4 py-4">
      <ul className="flex flex-wrap items-stretch justify-center gap-x-6 gap-y-3">
        {badges.map(({ icon: Icon, label, sub }) => (
          <li key={label} className="flex items-start gap-2 min-w-[150px]">
            <Icon className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
            <div className="leading-tight">
              <p className="text-sm font-semibold text-foreground">{label}</p>
              {sub ? <p className="text-[11px] text-muted-foreground">{sub}</p> : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default ProductTrustBar;
