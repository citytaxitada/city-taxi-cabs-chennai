/**
 * QueryIntentBlock — renders a distance/fare matrix + intro paragraph
 * + FAQ accordion. Drop-in section for hub pages
 * (SriCity, Sullurupeta, AirportTransfers) to capture high-impression
 * zero-click GSC queries. Patch B (June 2026 SEO Plan).
 *
 * NO JSON-LD IS EMITTED HERE — deliberately.
 * Google honours only one FAQPage per page, and all three consumers already
 * declare a page-level FAQPage (`<canonical>#faq`) in their own graph. This
 * block previously emitted a second, anonymous FAQPage, so /sri-city and
 * /airport-transfers each shipped two competing FAQ nodes. The questions below
 * stay fully machine-readable through the rendered accordion markup; if they
 * need to be in structured data, add them to the host page's `#faq` node so
 * there is exactly one FAQPage per URL.
 */
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { ClusterIntent } from "@/data/clusterQueryIntent";

interface Props {
  cluster: ClusterIntent;
  /** Optional id for in-page anchor links / sticky nav */
  anchorId?: string;
}

const QueryIntentBlock = ({ cluster, anchorId = "distance-fare" }: Props) => {
  return (
    <section
      id={anchorId}
      className="py-10 md:py-12 bg-card/50"
      aria-labelledby={`${anchorId}-heading`}
    >

      <div className="container max-w-6xl">
        <h2
          id={`${anchorId}-heading`}
          className="text-2xl md:text-3xl font-bold mb-3 text-foreground"
        >
          {cluster.heading}
        </h2>
        <p className="text-muted-foreground mb-6 leading-relaxed">
          {cluster.intro}
        </p>

        <Card className="mb-8 overflow-hidden">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Distance &amp; one-way fare</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>From</TableHead>
                    <TableHead>To</TableHead>
                    <TableHead>Distance</TableHead>
                    <TableHead>Drive time</TableHead>
                    <TableHead>Sedan</TableHead>
                    <TableHead>SUV</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cluster.distanceRows.map((r, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium">{r.from}</TableCell>
                      <TableCell>{r.to}</TableCell>
                      <TableCell>{r.distance}</TableCell>
                      <TableCell>{r.drive}</TableCell>
                      <TableCell className="font-semibold text-primary">{r.sedan}</TableCell>
                      <TableCell className="font-semibold">{r.suv}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <h3 className="text-xl md:text-2xl font-bold mb-3 text-foreground">
          Frequently asked questions
        </h3>
        <Accordion type="single" collapsible className="w-full">
          {cluster.faqs.map((f, i) => (
            <AccordionItem key={i} value={`q-${i}`}>
              <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default QueryIntentBlock;
