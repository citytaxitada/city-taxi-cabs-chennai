import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Info, Clock, Ticket, MapPin, Mountain, Landmark, ShieldAlert } from "lucide-react";
import {
  darshanTypes,
  tokenCounters,
  bookingOptions,
  templeDaySchedule,
  hillLogistics,
  nearbyTemples,
  hillPlaces,
  TTD_DISCLAIMER,
  TTD_SOURCES,
  TTD_VERIFIED_ON,
  TOKEN_COUNTER_CAVEAT,
  SCHEDULE_CAVEAT,
  ttdSourcesUsed,
  type TtdSourceKey,
} from "@/data/ttdKnowledge";

/**
 * Tirumala pilgrim knowledge block — renders the verified TTD fact layer
 * (src/data/ttdKnowledge.ts) on the Chennai → Tirupati route page.
 *
 * Every fact shown here comes from that file, which carries the source and
 * the verification date for each record. Nothing is hardcoded in this
 * component, and the TTD disclaimer + source list always render with it.
 */

const SourceTag = ({ source }: { source: TtdSourceKey }) => {
  const s = TTD_SOURCES[source];
  return (
    <a
      href={s.url}
      target="_blank"
      rel="noopener"
      className="text-xs text-muted-foreground underline underline-offset-2 hover:text-primary"
    >
      {s.kind === "TTD_OFFICIAL" ? "Source: TTD" : s.kind === "OPERATOR" ? "Source: City Cabs" : "Source: pilgrim guide"}
    </a>
  );
};

const TirupatiPilgrimBlock = () => {
  return (
    <section
      id="tirumala-darshan-guide"
      aria-labelledby="tirumala-darshan-heading"
      className="py-10 bg-background border-t"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto space-y-8">
          <header>
            <h2 id="tirumala-darshan-heading" className="text-2xl md:text-3xl font-bold mb-2">
              Tirumala darshan, tokens and booking — what a pilgrim needs to know
            </h2>
            <p className="text-sm text-muted-foreground">
              Verified on {TTD_VERIFIED_ON} against the official TTD websites. We run the cab;
              TTD runs the darshan.
            </p>
          </header>

          {/* Darshan types */}
          <div>
            <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
              <Ticket className="h-5 w-5 text-primary" aria-hidden /> Types of darshan available
            </h3>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Darshan</TableHead>
                    <TableHead>Cost</TableHead>
                    <TableHead>How to get it</TableHead>
                    <TableHead>Where</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {darshanTypes.map((d) => (
                    <TableRow key={d.name}>
                      <TableCell className="font-medium align-top">
                        {d.name}
                        <div className="text-xs text-muted-foreground font-normal mt-1">{d.who}</div>
                      </TableCell>
                      <TableCell className="align-top whitespace-nowrap">{d.cost}</TableCell>
                      <TableCell className="align-top text-sm">
                        {d.howToGet}
                        <div className="text-xs text-muted-foreground mt-1">{d.typicalWait}</div>
                      </TableCell>
                      <TableCell className="align-top text-sm">
                        {d.whereIssued}
                        <div className="mt-1"><SourceTag source={d.source} /></div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Token counters */}
          <div>
            <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" aria-hidden /> Free-darshan token counters in Tirupati
            </h3>
            <div className="grid gap-3 md:grid-cols-3">
              {tokenCounters.map((c) => (
                <Card key={c.name}>
                  <CardContent className="p-4">
                    <div className="font-semibold">{c.name}</div>
                    <div className="text-sm text-muted-foreground">{c.location}</div>
                    <div className="text-sm mt-2">Opens: {c.opens}</div>
                    <div className="text-sm">Valid for: {c.validFor}</div>
                    <div className="mt-2"><SourceTag source={c.source} /></div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-3 flex gap-2">
              <Info className="h-4 w-4 mt-0.5 flex-shrink-0" aria-hidden />
              {TOKEN_COUNTER_CAVEAT}
            </p>
          </div>

          {/* Booking options */}
          <div>
            <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-primary" aria-hidden /> Booking options
            </h3>
            <div className="grid gap-3 md:grid-cols-2">
              {bookingOptions.map((b) => (
                <Card key={b.title}>
                  <CardContent className="p-4">
                    <div className="font-semibold mb-1">{b.title}</div>
                    <p className="text-sm text-muted-foreground">{b.detail}</p>
                    {b.url && (
                      <a
                        href={b.url}
                        target="_blank"
                        rel="noopener"
                        className="text-sm text-primary underline underline-offset-2 mt-2 inline-block"
                      >
                        {b.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                      </a>
                    )}
                    <div className="mt-2"><SourceTag source={b.source} /></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Day schedule */}
          <div>
            <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" aria-hidden /> Temple day schedule at Tirumala
            </h3>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-40">Time</TableHead>
                    <TableHead>Ritual / darshan</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {templeDaySchedule.map((s) => (
                    <TableRow key={`${s.time}-${s.ritual}`}>
                      <TableCell className="whitespace-nowrap font-medium">{s.time}</TableCell>
                      <TableCell>{s.ritual}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <p className="text-sm text-muted-foreground mt-3 flex gap-2">
              <Info className="h-4 w-4 mt-0.5 flex-shrink-0" aria-hidden />
              {SCHEDULE_CAVEAT} <SourceTag source="tirumala" />
            </p>
          </div>

          {/* Directions + getting up the hill */}
          <div>
            <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
              <Mountain className="h-5 w-5 text-primary" aria-hidden /> Directions and getting up to Tirumala
            </h3>
            <div className="grid gap-3 md:grid-cols-2">
              {hillLogistics.map((l) => (
                <Card key={l.title}>
                  <CardContent className="p-4">
                    <div className="font-semibold mb-1">{l.title}</div>
                    <p className="text-sm text-muted-foreground">{l.detail}</p>
                    <div className="mt-2"><SourceTag source={l.source} /></div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-4 rounded-lg overflow-hidden border" style={{ minHeight: 300 }}>
              <iframe
                title="Chennai to Tirumala road route map"
                src="https://www.google.com/maps?output=embed&q=Sri+Venkateswara+Swamy+Temple+Tirumala&z=11"
                width="100%"
                height="300"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0, minHeight: 300 }}
              />
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              Road route: Chennai → Tiruvallur → Nagari → Puttur → Tirupati, then the Alipiri ghat road
              up to Tirumala and the second ghat road down.
            </p>
          </div>

          {/* Nearby temples */}
          <div>
            <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
              <Landmark className="h-5 w-5 text-primary" aria-hidden /> Temples to add around Tirupati
            </h3>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Temple</TableHead>
                    <TableHead className="whitespace-nowrap">From Tirupati</TableHead>
                    <TableHead>Timings</TableHead>
                    <TableHead>Note</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {nearbyTemples.map((t) => (
                    <TableRow key={t.name}>
                      <TableCell className="font-medium align-top">{t.name}</TableCell>
                      <TableCell className="align-top whitespace-nowrap">{t.distanceFromTirupati}</TableCell>
                      <TableCell className="align-top whitespace-nowrap text-sm">{t.timings}</TableCell>
                      <TableCell className="align-top text-sm">{t.note}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Places on the hill */}
          <div>
            <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" aria-hidden /> Places to see on Tirumala hill
            </h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {hillPlaces.map((p) => (
                <Card key={p.name}>
                  <CardContent className="p-4">
                    <div className="font-semibold text-sm">{p.name}</div>
                    <p className="text-sm text-muted-foreground mt-1">{p.note}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sources + disclaimer */}
          <Card className="bg-muted/40">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Info className="h-4 w-4 text-primary" aria-hidden />
                <span className="font-semibold">Sources and disclaimer</span>
                <Badge variant="secondary">Verified {TTD_VERIFIED_ON}</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{TTD_DISCLAIMER}</p>
              <ul className="text-sm space-y-1">
                {ttdSourcesUsed.map((s) => (
                  <li key={s.url}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener"
                      className="text-primary underline underline-offset-2"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default TirupatiPilgrimBlock;
