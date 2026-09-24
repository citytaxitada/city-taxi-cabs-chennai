import { Link } from "react-router-dom";
import { Plane, Clock, IndianRupee, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

// Chennai International Airport (MAA) coordinates
const MAA_LAT = 12.9941;
const MAA_LNG = 80.1709;

const haversineKm = (lat1: number, lng1: number, lat2: number, lng2: number) => {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
};

interface Props {
  localityName: string;
  latitude: number;
  longitude: number;
}

// Patch 4: Server-renderable distance block.
// Static, no client state — works for crawlers on first paint.
const LocalityAirportDistance = ({ localityName, latitude, longitude }: Props) => {
  // Round-trip drive distance estimate (urban routing factor 1.25)
  const straightKm = haversineKm(latitude, longitude, MAA_LAT, MAA_LNG);
  const driveKm = Math.max(8, Math.round(straightKm * 1.25));

  // Drive time: ~2.5 min/km off-peak, ~3.5 min/km peak
  const offPeakMin = Math.round(driveKm * 2.5);
  const peakMin = Math.round(driveKm * 3.5);
  const fmtTime = (m: number) =>
    m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m} min`;

  // Fare: sedan ₹15/km min ₹500; SUV ₹18/km min ₹700
  const sedanFare = Math.max(500, Math.round((driveKm * 14) / 10) * 10);
  const suvFare = Math.max(700, Math.round((driveKm * 18) / 10) * 10);

  return (
    <section
      className="py-6 border-b bg-muted/20"
      aria-label={`Distance from ${localityName} to Chennai Airport`}
    >
      <div className="container px-4 max-w-4xl mx-auto">
        <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-2">
          <Plane className="w-5 h-5 text-primary" aria-hidden="true" />
          Distance from {localityName} to Chennai Airport (MAA)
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
          Estimated drop fare from {localityName} to Chennai International Airport (MAA).
          24/7 doorstep pickup, flight-tracking, complimentary waiting of 30 minutes on domestic arrivals and 60 minutes on international arrivals.{" "}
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
