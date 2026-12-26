import EkamHubBlock from "./EkamHubBlock";
/**
 * CorridorLinkMesh — town ↔ town internal link block for the north corridor.
 *
 * Renders (a) the local services truthfully offered in a town where vehicles
 * are stationed, and (b) links to every other corridor town in both
 * directions, so link authority flows between towns instead of pooling on the
 * Chennai pages.
 *
 * Data only from src/data/corridorLinkGraph.ts. No fare, address or geo point
 * is rendered here, and every link points at a registered route.
 */
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Car } from "lucide-react";
import {
  corridorLinksFor,
  getCorridorPlace,
  CORRIDOR_LOCAL_SERVICES,
  STATIONED_FLEET_NOTE,
} from "@/data/corridorLinkGraph";

interface Props {
  /** Town name as it appears in corridorPlaces. */
  place: string;
  anchorId?: string;
}

const CorridorLinkMesh = ({ place, anchorId = "corridor-network" }: Props) => {
  const origin = getCorridorPlace(place);
  const links = corridorLinksFor(place);
  if (!origin || links.length === 0) return null;

  const served = links.filter((l) => l.to.role === "SERVICE_AREA" || l.to.role === "HUB");
  const destinations = links.filter((l) => l.to.role === "DESTINATION");

  return (
    <section
      id={anchorId}
      className="py-10 md:py-12"
      aria-labelledby={`${anchorId}-heading`}
    >
      <div className="container max-w-6xl">
        <h2
          id={`${anchorId}-heading`}
          className="text-2xl md:text-3xl font-bold mb-3 text-foreground"
        >
          Taxi service in {origin.name} — local trips and corridor connections
        </h2>

        {origin.stationedFleet && (
          <p className="text-muted-foreground mb-6 leading-relaxed">
            {STATIONED_FLEET_NOTE} From {origin.name} we run local hourly
            packages, Chennai airport transfers, railway station transfers,
            fixed one-way drops and outstation trips, 24 hours a day.
          </p>
        )}

        {origin.stationedFleet && (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 mb-8">
            {CORRIDOR_LOCAL_SERVICES.map((s) => (
              <Card key={s.label}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Car className="h-4 w-4 text-primary" aria-hidden="true" />
                    {s.label} in {origin.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  {s.detail}
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <h3 className="text-xl font-semibold mb-3 text-foreground">
          {origin.name} taxi connections
        </h3>
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 mb-6">
          {served.map((l) => (
            <li key={`s-${l.to.name}`}>
              <Link
                to={l.to.path}
                className="flex min-h-[48px] items-center gap-2 rounded-md border border-border px-3 py-2 text-sm hover:bg-accent"
              >
                <MapPin className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                <span>
                  {origin.name} to {l.to.name} taxi
                  {l.distance && l.drive ? (
                    <span className="text-muted-foreground"> · {l.distance} · {l.drive}</span>
                  ) : null}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <h3 className="text-xl font-semibold mb-3 text-foreground">
          Outstation drops from {origin.name}
        </h3>
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((l) => (
            <li key={`d-${l.to.name}`}>
              <Link
                to={l.to.path}
                className="flex min-h-[48px] items-center gap-2 rounded-md border border-border px-3 py-2 text-sm hover:bg-accent"
              >
                <MapPin className="h-4 w-4 text-secondary shrink-0" aria-hidden="true" />
                <span>
                  {origin.name} to {l.to.name} cab
                  {l.distance && l.drive ? (
                    <span className="text-muted-foreground"> · {l.distance} · {l.drive}</span>
                  ) : null}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      {["Tada", "Sri City", "Sullurupeta"].includes(place) && <EkamHubBlock />}
    </section>
  );
};

export default CorridorLinkMesh;
