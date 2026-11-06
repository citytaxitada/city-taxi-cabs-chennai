import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plane, ArrowRight } from "lucide-react";
import { MAA_WAITING_POLICY, MAA_PRM_EXCEPTION } from "@/data/airportFacts";

/**
 * Chennai Airport (MAA) ↔ Pondicherry connectivity block.
 *
 * Additive, presentation-only section mounted across the 6-page Pondicherry
 * cluster. Two jobs:
 *  1. AI-search: gives answer engines a structured, quotable terminal-level
 *     passage (T1 / T2 / T4, waiting time, fare) instead of prose-only facts.
 *  2. CTR: funnels Pondicherry demand into the Chennai Airport transfer pages
 *     with descriptive, keyword-bearing internal anchors.
 */

const DOM_WAIT = `${MAA_WAITING_POLICY.domesticFreeWaitMin} min free`;
const INTL_WAIT = `${MAA_WAITING_POLICY.internationalFreeWaitMin} min free`;

const TERMINALS = [
  {
    terminal: "T1 · Domestic",
    pickup: "Current airport pickup point (West MLCP) — driver with name board on request",
    waiting: DOM_WAIT,
    fare: "₹3,200 Sedan · ₹4,500 SUV · ₹5,500 Crysta",
  },
  {
    terminal: "T2 · International (Anna International Terminal)",
    pickup: "Current airport pickup point (West MLCP) — meet & greet after customs",
    waiting: INTL_WAIT,
    fare: "₹3,200 Sedan · ₹4,500 SUV · ₹5,500 Crysta",
  },
  {
    terminal: "T4 · Domestic",
    pickup: "Current airport pickup point (West MLCP) — driver contacts you after landing",
    waiting: DOM_WAIT,
    fare: "₹3,200 Sedan · ₹4,500 SUV · ₹5,500 Crysta",
  },
];

interface Props {
  /** Optional heading override. */
  title?: string;
  /** Hide the MAA → Pondicherry deep link when already on that page. */
  hideSelfLink?: boolean;
}

const PondyAirportConnectivity = ({
  title = "Chennai Airport (MAA) ↔ Pondicherry — Terminal-Wise Pickup",
  hideSelfLink = false,
}: Props) => (
  <section
    id="airport-connectivity"
    aria-labelledby="airport-connectivity-heading"
    className="py-10 bg-background border-y border-border scroll-mt-24"
  >
    <div className="container mx-auto px-4">
      <div className="max-w-4xl mx-auto">
        <h2
          id="airport-connectivity-heading"
          className="text-2xl md:text-3xl font-bold mb-3 flex items-center gap-2"
        >
          <Plane className="h-6 w-6 text-primary" aria-hidden="true" /> {title}
        </h2>
        <p className="speakable-answer text-sm md:text-base text-muted-foreground mb-5 text-justify">
          Chennai International Airport (MAA) is <strong>150 km from Pondicherry</strong> via ECR and the
          transfer takes <strong>3 to 3.5 hours</strong>.
          The all-inclusive fare for this airport transfer is{" "}
          <strong>₹3,200 for a sedan, ₹4,500 for an SUV and ₹5,500 for an Innova Crysta</strong>,
          including airport parking, toll and interstate permit — no extra charge for them. Flight tracking is complimentary and
          a ₹250 night surcharge applies for pickups between 22:00 and 06:00.
        </p>

        <Card>
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>MAA Terminal</TableHead>
                  <TableHead>Pickup Point</TableHead>
                  <TableHead className="hidden md:table-cell">Free Waiting</TableHead>
                  <TableHead className="hidden md:table-cell">All-Inclusive Fare</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {TERMINALS.map((t) => (
                  <TableRow key={t.terminal}>
                    <TableCell className="font-medium">{t.terminal}</TableCell>
                    <TableCell className="text-sm">{t.pickup}</TableCell>
                    <TableCell className="hidden md:table-cell text-sm">{t.waiting}</TableCell>
                    <TableCell className="hidden md:table-cell text-sm font-semibold text-primary">
                      {t.fare}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="mt-5 grid sm:grid-cols-3 gap-3 text-sm">
          {!hideSelfLink && (
            <Link
              to="/chennai-airport-to-pondicherry-taxi"
              className="flex items-center gap-2 rounded-lg border border-border p-3 hover:border-primary/40 transition-colors"
            >
              <ArrowRight className="h-4 w-4 text-primary flex-shrink-0" aria-hidden="true" />
              <span>Chennai Airport to Pondicherry taxi — fares &amp; flight tracking</span>
            </Link>
          )}
          <Link
            to="/airport-transfers"
            className="flex items-center gap-2 rounded-lg border border-border p-3 hover:border-primary/40 transition-colors"
          >
            <ArrowRight className="h-4 w-4 text-primary flex-shrink-0" aria-hidden="true" />
            <span>All Chennai Airport transfer routes &amp; terminal guide</span>
          </Link>
          <Link
            to="/chennai-airport-drop-taxi"
            className="flex items-center gap-2 rounded-lg border border-border p-3 hover:border-primary/40 transition-colors"
          >
            <ArrowRight className="h-4 w-4 text-primary flex-shrink-0" aria-hidden="true" />
            <span>Pondicherry to Chennai Airport drop taxi — early-flight pickups</span>
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default PondyAirportConnectivity;
