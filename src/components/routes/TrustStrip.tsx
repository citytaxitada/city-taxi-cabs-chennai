import { Star, Users, ShieldCheck, Clock } from "lucide-react";

/**
 * Compact trust signal strip displayed under route hero.
 * Numbers match the LocalBusiness JSON-LD schema for consistency.
 */
const TrustStrip = () => {
  const items = [
    { icon: Users, label: "10,000+ Trips" },
    { icon: Star, label: "4.8 ★ (2,450 reviews)" },
    { icon: ShieldCheck, label: "Since 2015" },
    { icon: Clock, label: "24/7 GPS Tracked" },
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
