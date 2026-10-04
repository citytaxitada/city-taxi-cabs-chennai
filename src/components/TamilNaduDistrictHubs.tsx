import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import { TN_INDEXABLE_DISTRICTS } from "@/data/tnIndexableDistricts";

// Display metadata per indexable district. Keyword-rich anchors for SEO equity.
const DISTRICT_META: Record<string, { name: string; tagline: string }> = {
  coimbatore: { name: "Coimbatore", tagline: "Manchester of South India" },
  madurai: { name: "Madurai", tagline: "Temple city · Meenakshi" },
  tiruchirappalli: { name: "Trichy", tagline: "Rockfort · Srirangam" },
  salem: { name: "Salem", tagline: "Steel city · Yercaud gateway" },
  vellore: { name: "Vellore", tagline: "Golden Temple · CMC" },
  tirunelveli: { name: "Tirunelveli", tagline: "Halwa town · Courtallam" },
  erode: { name: "Erode", tagline: "Turmeric city" },
  tirupur: { name: "Tirupur", tagline: "Knitwear capital" },
  thanjavur: { name: "Thanjavur", tagline: "Brihadeeswarar Temple" },
  kanchipuram: { name: "Kanchipuram", tagline: "Silk city · Temples" },
  thiruvallur: { name: "Thiruvallur", tagline: "North Chennai gateway" },
  cuddalore: { name: "Cuddalore", tagline: "ECR coastal route" },
  dindigul: { name: "Dindigul", tagline: "Kodaikanal gateway" },
  kanniyakumari: { name: "Kanyakumari", tagline: "Land's end · Sunrise" },
  krishnagiri: { name: "Krishnagiri", tagline: "Hosur · Mango country" },
};

const TamilNaduDistrictHubs = () => {
  const districts = Array.from(TN_INDEXABLE_DISTRICTS);

  return (
    <section className="py-12 md:py-16 bg-muted/20" aria-labelledby="tn-hubs-heading">
      <div className="container px-4">
        <div className="text-center mb-8">
          <h2 id="tn-hubs-heading" className="text-2xl md:text-3xl font-bold mb-3">
            Cab Service Across Tamil Nadu
          </h2>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
            City Cabs Chennai serves all major Tamil Nadu districts with one-way drops,
            round trips, and airport transfers. Tap any city below for local pickup details
            and fare information.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {districts.map((slug) => {
            const meta = DISTRICT_META[slug] || { name: slug, tagline: "" };
            return (
              <Link
                key={slug}
                to={`/tamil-nadu/${slug}`}
                className="group flex flex-col p-4 min-h-12 rounded-lg bg-background border hover:border-primary hover:shadow-md transition-all"
                aria-label={`Cabs in ${meta.name} — Tamil Nadu district hub`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="flex items-center gap-1.5 font-semibold text-sm">
                    <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    Cabs in {meta.name}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
                </div>
                {meta.tagline && (
                  <span className="text-[11px] text-muted-foreground line-clamp-1">
                    {meta.tagline}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-6">
          <Link
            to="/tamil-nadu"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline min-h-12 px-4 py-3"
          >
            View all Tamil Nadu locations
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TamilNaduDistrictHubs;
