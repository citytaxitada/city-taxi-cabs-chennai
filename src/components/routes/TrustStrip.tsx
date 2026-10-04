import { Star, Users, ShieldCheck, BadgeCheck } from "lucide-react";
import { GOOGLE_RATING_LABEL } from "@/config/ratingConfig";

/**
 * Compact trust signal strip displayed under route hero.
 * E-E-A-T signals: tenure + verified rides + Google rating + GST/TN permit
 * proof. The Google rating is display-only (see ratingConfig.ts).
 */
const TrustStrip = () => {
  const items = [
    { icon: Users, label: "Chennai office · Anna Nagar" },
    { icon: Star, label: GOOGLE_RATING_LABEL },
    { icon: ShieldCheck, label: "TN Tourist Permit · Since 2015" },
    { icon: BadgeCheck, label: "GST-Registered · GPS Tracked" },
  ];

  return (
    <div className="bg-muted/40 border-y">
      <div className="container mx-auto px-4 py-3">
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
          {items.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2 text-muted-foreground">
              <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
              <span className="font-medium text-foreground">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TrustStrip;
