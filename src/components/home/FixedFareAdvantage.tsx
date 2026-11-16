import { CheckCircle2, XCircle } from "lucide-react";
import FixedFareTrustSeal from "./FixedFareTrustSeal";

/**
 * "Why Fixed Fare?" — City Cabs vs typical app/aggregator cabs.
 * Wording only; no fare numbers here so nothing can drift from pricing modules.
 */
const ROWS: Array<{ issue: string; others: string; us: string }> = [
  { issue: "Surge pricing", others: "Fares jump in rain, peak hours and at the airport.", us: "No surge pricing — the same published rate day and night." },
  { issue: "Bill shock at drop", others: "Extra bata, return km or waiting added at the end.", us: "Your fare is confirmed in writing on WhatsApp or email before the trip." },
  { issue: "Tolls & extras", others: "Cash demanded on the road for tolls or parking.", us: "All-inclusive fixed fares on popular corridors; any other charge is listed upfront." },
  { issue: "Last-minute cancellations", others: "Drivers ask “where to, cash or UPI?” and cancel.", us: "Pre-booked trip with driver and vehicle details shared before pickup." },
  { issue: "Verbal promises", others: "Nothing in writing — disputes become your word vs theirs.", us: "Written itinerary and fare you can show at any time." },
  { issue: "Billing proof", others: "No proper receipt for office claims.", us: "Booking reference and GST invoice on request." },
];

const PROMISES = ["No surge", "No hidden charges", "No bill shock", "No bargaining", "No calculations", "No tension"];

const FixedFareAdvantage = () => (
  <section id="fixed-fare-advantage" aria-labelledby="fixed-fare-title" className="py-10 bg-muted/30">
    <div className="container px-4">
      <div className="grid gap-6 lg:grid-cols-[1fr_220px] items-center mb-6">
        <div>
          <h2 id="fixed-fare-title" className="text-2xl md:text-3xl font-bold mb-2">
            Before You Book, Fix Your Fare. No Surprises, No Arguments.
          </h2>
          <p className="text-muted-foreground max-w-3xl">
            With City Cabs Chennai the written fare is your final fare. Share your itinerary, get the exact price on
            WhatsApp or email, and travel knowing nothing will be added on the road.
          </p>
          <ul className="flex flex-wrap gap-2 mt-4">
            {PROMISES.map((p) => (
              <li key={p} className="rounded-full border bg-background px-3 py-1 text-sm font-medium text-foreground">✓ {p}</li>
            ))}
          </ul>
        </div>
        <FixedFareTrustSeal className="w-40 h-40 lg:w-[200px] lg:h-[200px] mx-auto" />
      </div>

      <div className="overflow-x-auto rounded-lg border bg-card">
        <table className="w-full text-sm">
          <caption className="sr-only">City Cabs Chennai fixed fare compared with typical app and local cabs</caption>
          <thead className="bg-muted/50 text-left">
            <tr>
              <th scope="col" className="p-3 font-semibold">Common problem</th>
              <th scope="col" className="p-3 font-semibold">Typical app &amp; local cabs</th>
              <th scope="col" className="p-3 font-semibold text-primary">City Cabs Chennai</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.issue} className="border-t align-top">
                <th scope="row" className="p-3 font-semibold text-foreground">{r.issue}</th>
                <td className="p-3 text-muted-foreground"><XCircle className="inline h-4 w-4 mr-1 text-destructive" aria-hidden="true" />{r.others}</td>
                <td className="p-3 text-foreground"><CheckCircle2 className="inline h-4 w-4 mr-1 text-primary" aria-hidden="true" />{r.us}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted-foreground mt-2">
        Long multi-day or interstate trips get a written itemised quote (distance, driver allowance, permits) before departure.
      </p>
    </div>
  </section>
);

export default FixedFareAdvantage;
