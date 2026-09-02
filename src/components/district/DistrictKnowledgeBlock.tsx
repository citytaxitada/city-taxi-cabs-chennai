import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Landmark,
  Utensils,
  Mountain,
  Factory,
  Train,
  Bus,
  Plane,
  Building2,
  Car,
} from "lucide-react";
import type { DistrictKnowledge } from "@/data/districtKnowledge";
import { serializeGraph } from "@/lib/schemaSerializer";

/**
 * District Knowledge Block — Phase 1 SEO/AEO v3 (Section H).
 *
 * Renders authority-grade factual data for a Tamil Nadu district page.
 * Adds AdministrativeArea JSON-LD linked via @id to the sitewide
 * LocalBusiness service area.
 */
export default function DistrictKnowledgeBlock({ data }: { data: DistrictKnowledge }) {
  const pathId = `/tamil-nadu/${data.slug}`;
  const adminAreaJsonLd = {
    "@context": "https://schema.org",
    "@type": "AdministrativeArea",
    "@id": `https://cabschennai.in${pathId}#area`,
    name: data.name,
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: "Tamil Nadu",
    },
  };

  return (
    <section
      aria-labelledby={`district-${data.slug}-heading`}
      className="container px-4 py-8 md:py-12 border-t"
    >
      <Helmet>
        <script type="application/ld+json">{serializeGraph(adminAreaJsonLd)}</script>
      </Helmet>

      <div className="flex items-center gap-2 mb-3">
        <Landmark className="w-5 h-5 text-primary" aria-hidden />
        <h2 id={`district-${data.slug}-heading`} className="text-2xl md:text-3xl font-bold">
          {data.name} District — Travel &amp; Cab Guide
        </h2>
      </div>
      <p className="text-sm md:text-base mb-4 leading-relaxed">{data.introduction}</p>

      <div className="grid md:grid-cols-2 gap-3 mb-4">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base">Geography</CardTitle></CardHeader>
          <CardContent className="text-sm">{data.geography}</CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><Factory className="w-4 h-4" aria-hidden />Economy &amp; Industries</CardTitle></CardHeader>
          <CardContent className="text-sm">
            <p>{data.economy}</p>
            <div className="flex flex-wrap gap-1 mt-2">
              {data.industries.map((i) => <Badge key={i} variant="secondary">{i}</Badge>)}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-3 gap-3 mb-4">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><Mountain className="w-4 h-4" aria-hidden />Tourism</CardTitle></CardHeader>
          <CardContent className="text-sm"><ul className="list-disc pl-5 space-y-0.5">{data.tourism.map((t) => <li key={t}>{t}</li>)}</ul></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><Utensils className="w-4 h-4" aria-hidden />Famous Food</CardTitle></CardHeader>
          <CardContent className="text-sm"><ul className="list-disc pl-5 space-y-0.5">{data.famousFood.map((f) => <li key={f}>{f}</li>)}</ul></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><Building2 className="w-4 h-4" aria-hidden />Famous Temples</CardTitle></CardHeader>
          <CardContent className="text-sm"><ul className="list-disc pl-5 space-y-0.5">{data.famousTemples.map((t) => <li key={t}>{t}</li>)}</ul></CardContent>
        </Card>
      </div>

      <Card className="mb-4">
        <CardHeader className="pb-2"><CardTitle className="text-base">Connectivity</CardTitle></CardHeader>
        <CardContent className="grid sm:grid-cols-2 md:grid-cols-4 gap-3 text-sm">
          <div className="flex items-start gap-2"><Plane className="w-4 h-4 text-primary mt-0.5" aria-hidden /><div><div className="text-xs text-muted-foreground">Airports</div><ul className="list-disc pl-4">{data.airports.map((a) => <li key={a}>{a}</li>)}</ul></div></div>
          <div className="flex items-start gap-2"><Train className="w-4 h-4 text-primary mt-0.5" aria-hidden /><div><div className="text-xs text-muted-foreground">Railway</div><ul className="list-disc pl-4">{data.railwayStations.map((r) => <li key={r}>{r}</li>)}</ul></div></div>
          <div className="flex items-start gap-2"><Bus className="w-4 h-4 text-primary mt-0.5" aria-hidden /><div><div className="text-xs text-muted-foreground">Bus Terminals</div><ul className="list-disc pl-4">{data.busTerminals.map((b) => <li key={b}>{b}</li>)}</ul></div></div>
          <div className="flex items-start gap-2"><Car className="w-4 h-4 text-primary mt-0.5" aria-hidden /><div><div className="text-xs text-muted-foreground">Highways</div><ul className="list-disc pl-4">{data.nationalHighways.map((h) => <li key={h}>{h}</li>)}</ul></div></div>
        </CardContent>
      </Card>

      <Card className="mb-4">
        <CardHeader className="pb-2"><CardTitle className="text-base">Popular Chennai Routes &amp; Nearby Districts</CardTitle></CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 mb-3">
            {data.popularChennaiRoutes.map((r) => (
              <Link key={r.slug} to={`/${r.slug}`}>
                <Badge variant="default" className="hover:opacity-80">{r.label}</Badge>
              </Link>
            ))}
          </div>
          <p className="text-sm"><strong>Nearby districts:</strong> {data.nearbyDistricts.join(" · ")}</p>
          <p className="text-xs text-muted-foreground mt-2">{data.outstationNote}</p>
        </CardContent>
      </Card>

      {(data.pilgrimageTravel || data.businessTravel || data.medicalTravel || data.recommendedVehicles || (data.travelTips && data.travelTips.length > 0)) && (
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base">Travel &amp; Transportation Guide</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm">
            {data.pilgrimageTravel && (
              <div><div className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Pilgrimage Travel</div><p>{data.pilgrimageTravel}</p></div>
            )}
            {data.businessTravel && (
              <div><div className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Business Travel</div><p>{data.businessTravel}</p></div>
            )}
            {data.medicalTravel && (
              <div><div className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Medical Travel</div><p>{data.medicalTravel}</p></div>
            )}
            {data.recommendedVehicles && (
              <div><div className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Recommended Vehicles</div><p>{data.recommendedVehicles}</p></div>
            )}
            {data.travelTips && data.travelTips.length > 0 && (
              <div>
                <div className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Travel Tips</div>
                <ul className="list-disc pl-5 space-y-1">
                  {data.travelTips.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </section>
  );
}
