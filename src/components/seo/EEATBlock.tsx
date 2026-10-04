import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Users, Car, Clock, FileBadge, Award } from "lucide-react";
import { eeatFacts } from "@/data/eeatFacts";
import { MAA_WAITING_POLICY } from "@/data/airportFacts";

/**
 * EEAT Block — Phase 1 SEO/AEO v3 (Section L).
 *
 * Renders verifiable trust signals — years in business, fleet size, driver
 * experience, safety SOPs — sourced from a single factual data file
 * (src/data/eeatFacts.ts). Awards/memberships ship empty until earned and
 * are reported by audit-entity.mjs as "optional gap" not "missing entity".
 */
export default function EEATBlock() {
  const stats = [
    { icon: Clock, label: `${eeatFacts.yearsInBusiness}+ years`, sub: `Since ${eeatFacts.yearFounded}` },
    { icon: Car, label: `${eeatFacts.fleetSize} vehicles`, sub: "Sedan • SUV • Maxi" },
    { icon: Users, label: `${eeatFacts.numberOfDrivers} drivers`, sub: `Avg ${eeatFacts.driverAverageExperienceYears} yrs exp` },
    { icon: ShieldCheck, label: `${MAA_WAITING_POLICY.domesticFreeWaitMin}/${MAA_WAITING_POLICY.internationalFreeWaitMin} min free wait`, sub: "Domestic / international arrivals" },
  ];

  return (
    <section
      aria-labelledby="eeat-heading"
      className="container px-4 py-8 md:py-12 border-t"
    >
      <div className="flex items-center gap-2 mb-4">
        <ShieldCheck className="w-5 h-5 text-primary" aria-hidden />
        <h2 id="eeat-heading" className="text-2xl md:text-3xl font-bold">
          Why Customers Trust City Cabs Chennai
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4">
              <s.icon className="w-5 h-5 text-primary mb-2" aria-hidden />
              <div className="font-bold text-lg">{s.label}</div>
              <div className="text-xs text-muted-foreground">{s.sub}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-primary" aria-hidden />
              Safety Standards
            </h3>
            <ul className="space-y-1 text-sm list-disc pl-5">
              {eeatFacts.safetySops.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <Car className="w-4 h-4 text-primary" aria-hidden />
              Airport Pickup Protocol
            </h3>
            <ul className="space-y-1 text-sm list-disc pl-5">
              {eeatFacts.airportPickupSops.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {(eeatFacts.commercialPermits.length > 0 ||
        eeatFacts.awards.length > 0 ||
        eeatFacts.memberships.length > 0) && (
        <Card className="mt-4">
          <CardContent className="p-4">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <FileBadge className="w-4 h-4 text-primary" aria-hidden />
              Verified Credentials
            </h3>
            <div className="flex flex-wrap gap-2">
              {eeatFacts.commercialPermits.map((p) => (
                <Badge key={p} variant="secondary">{p}</Badge>
              ))}
              {eeatFacts.awards.map((a) => (
                <Badge key={a.name} variant="default">
                  <Award className="w-3 h-3 mr-1" aria-hidden />
                  {a.name} ({a.year})
                </Badge>
              ))}
              {eeatFacts.memberships.map((m) => (
                <Badge key={m.name} variant="outline">{m.name}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </section>
  );
}
