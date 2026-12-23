import { Link } from "react-router-dom";
import { Plane, Clock, IndianRupee, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  getLocalityAirportFacts,
  CORRIDOR_REFERENCE_POINTS,
} from "@/data/localityAirportFacts";

interface Props {
  localityName: string;
  latitude: number;
  longitude: number;
  slug?: string;
}

// Server-renderable distance block.
// Static, no client state — works for crawlers on first paint.
// Distance geometry and fares both come from the canonical fact source
// (src/data/localityAirportFacts.ts → AIRPORT_SLABS). Never compute a fare here.
const LocalityAirportDistance = ({ localityName, latitude, longitude, slug }: Props) => {
  const facts = getLocalityAirportFacts(localityName, latitude, longitude, slug);
  const { driveKm, sedanFare, suvFare } = facts;
  const reference = slug ? CORRIDOR_REFERENCE_POINTS[slug] : undefined;
  const fmtTime = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m} min`);
  const offPeakMin = facts.offPeakMin;
  const peakMin = facts.peakMin;

  return (
    <section
      className="py-6 border-b bg-muted/20"
      aria-label={`Distance from ${localityName} to Chennai Airport`}
    >
      <div className="container px-4 max-w-4xl mx-auto">
        <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-2">
          <Plane className="w-5 h-5 text-primary" aria-hidden="true" />
          {reference
            ? `Distance from ${reference} to Chennai Airport (MAA)`
            : `Distance from ${localityName} to Chennai Airport (MAA)`}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Card>
            <CardContent className="p-3">
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" /> Distance
              </div>
              <p className="font-semibold text-base">{driveKm} km</p>
            </CardContent>
          </Card>
          {facts.showTime && (<>
          <Card>
            <CardContent className="p-3">
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" /> Off-peak Drive
              </div>
              <p className="font-semibold text-base">{fmtTime(offPeakMin)}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3">
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" /> Peak Hours
              </div>
              <p className="font-semibold text-base">{fmtTime(peakMin)}</p>
            </CardContent>
          </Card>
          </>)}
          <Card>
            <CardContent className="p-3">
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                <IndianRupee className="w-3.5 h-3.5" aria-hidden="true" /> Sedan / SUV
              </div>
              <p className="font-semibold text-base">
                ₹{sedanFare.toLocaleString("en-IN")} / ₹{suvFare.toLocaleString("en-IN")}
              </p>
            </CardContent>
          </Card>
        </div>
        <p className="text-xs text-muted-foreground mt-3">
          {reference
            ? `Published airport transfer fare for ${localityName} pickups, measured from ${reference}; pickups further along the corridor are quoted from your chosen pickup point. `
            : `Published airport transfer fare from ${localityName} to Chennai International Airport (MAA). `}
          24/7 doorstep pickup on advance booking, flight-tracking, complimentary waiting of 30 minutes on domestic arrivals and 60 minutes on international arrivals.{" "}
          <Link to="/chennai-airport-drop-taxi" className="text-primary hover:underline">
            View airport drop taxi details
          </Link>{" "}
          ·{" "}
          <Link to="/airport-transfers" className="text-primary hover:underline">
            All airport transfer packages
          </Link>
          .
        </p>
      </div>
    </section>
  );
};

export default LocalityAirportDistance;
