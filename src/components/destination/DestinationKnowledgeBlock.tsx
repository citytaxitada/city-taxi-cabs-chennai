import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";
import {
  Navigation,
  Fuel,
  Zap,
  Coffee,
  UtensilsCrossed,
  CloudRain,
  Hospital,
  TrainFront,
  Plane,
  Bus,
  Users,
  Sparkles,
  Building2,
} from "lucide-react";
import { type DestinationKnowledge } from "@/data/destinationKnowledge";

interface Props {
  destinationName: string;
  knowledge: DestinationKnowledge;
}

/**
 * Renders destination-specific factual content (history, road condition,
 * fuel stops, attractions, temple timings, connectivity) below the standard
 * route page sections. Purely additive — only renders when a knowledge
 * entry exists for the destination.
 *
 * Semantic H2/H3 hierarchy + comparison tables + bullet summaries optimize
 * for AI search engines (Google AI Overviews, ChatGPT, Perplexity) and
 * traditional SEO Helpful-Content scoring.
 */
const DestinationKnowledgeBlock = ({ destinationName, knowledge }: Props) => {
  const { quickFacts, overview, attractions, templeInfo, connectivity, travelTips, emergency, nearbyDestinations, suggestedDuration } = knowledge;

  return (
    <>
      {/* Quick Facts Table — AI-citation friendly structured data */}
      <section className="py-12 bg-muted/30" aria-labelledby={`quickfacts-${destinationName}`}>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2
              id={`quickfacts-${destinationName}`}
              className="text-2xl md:text-3xl font-bold mb-6 destination-quick-facts"
            >
              Chennai to {destinationName} — Quick Travel Facts
            </h2>
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-semibold w-1/3">Highway</TableCell>
                      <TableCell>{quickFacts.highway}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-semibold">Driving distance</TableCell>
                      <TableCell>{quickFacts.drivingDistance}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-semibold">Driving time</TableCell>
                      <TableCell>{quickFacts.drivingTime}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-semibold">Toll plazas</TableCell>
                      <TableCell>{quickFacts.tollPlazas.join(", ")}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-semibold">Best departure time</TableCell>
                      <TableCell>{quickFacts.bestDepartureTime}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-semibold">Suggested trip duration</TableCell>
                      <TableCell>{suggestedDuration}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Destination Overview */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">About {destinationName}</h2>
            <div className="space-y-4 text-muted-foreground text-base leading-relaxed">
              <p className="text-justify">{overview.summary}</p>
              {overview.history && (
                <div>
                  <h3 className="text-lg font-semibold text-foreground mt-4 mb-2">Local history</h3>
                  <p className="text-justify">{overview.history}</p>
                </div>
              )}
              <div>
                <h3 className="text-lg font-semibold text-foreground mt-4 mb-2 flex items-center gap-2">
                  <CloudRain className="h-5 w-5 text-primary" />Weather &amp; best season
                </h3>
                <p className="text-justify">{overview.weatherGuide}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mt-4 mb-2">Road condition &amp; highway</h3>
                <p className="text-justify">{overview.roadCondition}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mt-4 mb-2">Weekend traffic pattern</h3>
                <p className="text-justify">{overview.weekendTrafficPattern}</p>
              </div>
              {overview.festivalTrafficAdvisory && (
                <div>
                  <h3 className="text-lg font-semibold text-foreground mt-4 mb-2">Festival traffic advisory</h3>
                  <p className="text-justify">{overview.festivalTrafficAdvisory}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Fuel + EV + Food + Tea stops */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">En-route stops &amp; refuelling</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Fuel className="h-5 w-5 text-primary" />Fuel stations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {quickFacts.fuelStops.map((s, i) => <li key={i}>• {s}</li>)}
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Zap className="h-5 w-5 text-primary" />EV charging stations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {quickFacts.evCharging.map((s, i) => <li key={i}>• {s}</li>)}
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <UtensilsCrossed className="h-5 w-5 text-primary" />Food stops
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {quickFacts.foodStops.map((s, i) => <li key={i}>• {s}</li>)}
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Coffee className="h-5 w-5 text-primary" />Tea / coffee stops
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {quickFacts.teaStops.map((s, i) => <li key={i}>• {s}</li>)}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Tourist Attractions */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Tourist attractions in {destinationName}</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {attractions.map((a, i) => (
                <Card key={i}>
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-1">{a.name}</h3>
                    <p className="text-sm text-muted-foreground">{a.note}</p>
                    {a.type && (
                      <Badge variant="outline" className="mt-2 text-xs capitalize">{a.type}</Badge>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Temple Info (only if applicable) */}
      {templeInfo && (
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">
                <Sparkles className="inline-block h-7 w-7 mr-2 text-primary" />
                Temple visit information — {templeInfo.name}
              </h2>
              <Card>
                <CardContent className="p-0">
                  <Table>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-semibold w-1/3">Darshan timings</TableCell>
                        <TableCell>{templeInfo.timings}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-semibold">Dress code</TableCell>
                        <TableCell>{templeInfo.dressCode}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-semibold">Entry tickets</TableCell>
                        <TableCell>{templeInfo.entryTickets}</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* Connectivity */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">{destinationName} connectivity</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <TrainFront className="h-5 w-5 text-primary" />Railway
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{connectivity.nearestRailway}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Plane className="h-5 w-5 text-primary" />Airport
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{connectivity.nearestAirport}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Bus className="h-5 w-5 text-primary" />Bus terminal
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{connectivity.busTerminal}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Travel Tips */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">
              <Users className="inline-block h-7 w-7 mr-2 text-primary" />
              Travel tips for {destinationName}
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-base">Family travel</CardTitle></CardHeader>
                <CardContent><p className="text-sm text-muted-foreground">{travelTips.family}</p></CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-base">Senior citizens</CardTitle></CardHeader>
                <CardContent><p className="text-sm text-muted-foreground">{travelTips.seniorCitizens}</p></CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-base">Children</CardTitle></CardHeader>
                <CardContent><p className="text-sm text-muted-foreground">{travelTips.children}</p></CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3"><CardTitle className="text-base">Night driving</CardTitle></CardHeader>
                <CardContent><p className="text-sm text-muted-foreground">{travelTips.nightDriving}</p></CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency contacts */}
      <section className="py-8 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-destructive/20">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Hospital className="h-5 w-5 text-destructive" />
                  Emergency contacts at {destinationName}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="font-semibold mb-1">Hospitals</p>
                    <ul className="text-muted-foreground space-y-1">
                      {emergency.hospitals.map((h, i) => <li key={i}>• {h}</li>)}
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Police</p>
                    <p className="text-muted-foreground">{emergency.policeHelpline}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Nearby destinations */}
      <section className="py-8 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-2">
              <Building2 className="h-5 w-5 text-primary" />
              Nearby destinations from {destinationName}
            </h2>
            <div className="flex flex-wrap gap-2">
              {nearbyDestinations.map((d, i) => (
                <Badge key={i} variant="outline" className="text-sm py-2 px-3">
                  <Navigation className="h-3.5 w-3.5 mr-1.5" />
                  {d}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default DestinationKnowledgeBlock;
