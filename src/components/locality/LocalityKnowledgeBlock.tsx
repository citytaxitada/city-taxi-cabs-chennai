import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Building2,
  Hospital,
  GraduationCap,
  ShoppingBag,
  Train,
  Bus,
  Plane,
  Clock,
  MapPin,
  Car,
} from "lucide-react";
import type { LocalityKnowledge } from "@/data/localityKnowledge";
import { serializeGraph } from "@/lib/schemaSerializer";

/**
 * Locality Knowledge Block — Phase 1 SEO/AEO v3 (Section G).
 *
 * Renders curated factual data for a Chennai locality. Includes
 * Place + PostalAddress JSON-LD linked via @id to the sitewide
 * LocalBusiness graph for entity reinforcement.
 */
export default function LocalityKnowledgeBlock({ data }: { data: LocalityKnowledge }) {
  const pathId = `/locality/${data.slug}`;
  const placeJsonLd = {
    "@context": "https://schema.org",
    "@type": "Place",
    "@id": `https://cabschennai.in${pathId}#place`,
    name: data.name,
    address: {
      "@type": "PostalAddress",
      addressLocality: data.name,
      addressRegion: "Tamil Nadu",
      postalCode: data.pincode,
      addressCountry: "IN",
    },
    containedInPlace: { "@id": "https://cabschennai.in/#localbusiness" },
  };

  return (
    <section
      aria-labelledby={`locality-${data.slug}-heading`}
      className="container px-4 py-8 md:py-12 border-t"
    >
      <Helmet>
        <script type="application/ld+json">{serializeGraph(placeJsonLd)}</script>
      </Helmet>

      <div className="flex items-center gap-2 mb-3">
        <MapPin className="w-5 h-5 text-primary" aria-hidden />
        <h2
          id={`locality-${data.slug}-heading`}
          className="text-2xl md:text-3xl font-bold"
        >
          About {data.name} — Cab Pickup Guide
        </h2>
      </div>
      <p className="text-sm md:text-base mb-4 leading-relaxed">{data.intro}</p>

      <div className="grid md:grid-cols-2 gap-3 mb-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Building2 className="w-4 h-4 text-primary" aria-hidden />
              Residential &amp; Commercial Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm space-y-2">
            <p><strong>Residential:</strong> {data.residentialProfile}</p>
            <p><strong>Commercial:</strong> {data.commercialProfile}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" aria-hidden />
              Peak Hours &amp; Pickup Points
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm space-y-2">
            <p><strong>Peak hours:</strong> {data.peakHours}</p>
            <p><strong>Recommended pickup:</strong></p>
            <ul className="list-disc pl-5 space-y-0.5">
              {data.recommendedPickupPoints.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <p className="text-xs text-muted-foreground"><strong>Parking:</strong> {data.parking}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-3 gap-3 mb-4">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><Hospital className="w-4 h-4" aria-hidden />Hospitals</CardTitle></CardHeader>
          <CardContent className="text-sm"><ul className="list-disc pl-5 space-y-0.5">{data.hospitals.map((h) => <li key={h}>{h}</li>)}</ul></CardContent>
        </Card>
        {data.schools.length > 0 && <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><GraduationCap className="w-4 h-4" aria-hidden />Schools &amp; Colleges</CardTitle></CardHeader>
          <CardContent className="text-sm"><ul className="list-disc pl-5 space-y-0.5">{data.schools.map((s) => <li key={s}>{s}</li>)}</ul></CardContent>
        </Card>}
        {(data.malls.length > 0 || data.itParks.length > 0) && <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><ShoppingBag className="w-4 h-4" aria-hidden />Malls &amp; IT Parks</CardTitle></CardHeader>
          <CardContent className="text-sm">
            <ul className="list-disc pl-5 space-y-0.5">{data.malls.map((m) => <li key={m}>{m}</li>)}</ul>
            <p className="mt-2 text-xs text-muted-foreground"><strong>IT parks:</strong> {data.itParks.join("; ")}</p>
          </CardContent>
        </Card>}
      </div>

      <Card className="mb-4">
        <CardHeader className="pb-2"><CardTitle className="text-base">Connectivity</CardTitle></CardHeader>
        <CardContent className="grid sm:grid-cols-2 md:grid-cols-4 gap-3 text-sm">
          {data.metroStation && <div className="flex items-start gap-2"><Train className="w-4 h-4 text-primary mt-0.5" aria-hidden /><div><div className="text-xs text-muted-foreground">Metro</div><div>{data.metroStation}</div></div></div>}
          {data.railwayStation && <div className="flex items-start gap-2"><Train className="w-4 h-4 text-primary mt-0.5" aria-hidden /><div><div className="text-xs text-muted-foreground">Railway</div><div>{data.railwayStation}</div></div></div>}
          {data.busStand && <div className="flex items-start gap-2"><Bus className="w-4 h-4 text-primary mt-0.5" aria-hidden /><div><div className="text-xs text-muted-foreground">Bus Stand</div><div>{data.busStand}</div></div></div>}
          <div className="flex items-start gap-2"><Plane className="w-4 h-4 text-primary mt-0.5" aria-hidden /><div><div className="text-xs text-muted-foreground">MAA Airport</div><div>{data.airportDistanceKm} km{data.airportDriveMin ? ` · ${data.airportDriveMin} min` : " by road"}</div></div></div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2"><CardTitle className="text-base flex items-center gap-2"><Car className="w-4 h-4 text-primary" aria-hidden />Popular Routes from {data.name}</CardTitle></CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 mb-2">
            {data.popularRoutes.map((r) => (
              <Link key={r.slug} to={`/${r.slug}`} className="text-sm">
                <Badge variant={r.demand === "very-high" ? "default" : "secondary"} className="hover:opacity-80">
                  {data.name} → {r.to}
                </Badge>
              </Link>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">{data.businessTravelNote}</p>
        </CardContent>
      </Card>
    </section>
  );
}
