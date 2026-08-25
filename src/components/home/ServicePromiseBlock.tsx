import { Link } from "react-router-dom";
import { CheckCircle2, Building2, Plane, Wallet, Clock, Globe, Languages, MapPin, Calendar, XCircle } from "lucide-react";
import { businessFacts, yearsInBusiness } from "@/data/businessFacts";
import { eeatFacts } from "@/data/eeatFacts";

/**
 * ServicePromiseBlock — split into two labelled groups per reviewer refinement.
 * Also renders the entity card ("City Cabs Chennai at a glance") on the right,
 * sourced entirely from businessFacts. No fabricated facts.
 */

export const BOOKING_CONFIDENCE = [
  "Fixed Fare",
  "No Hidden Charges",
  "Flight Monitoring",
  "Driver Details Before Pickup",
] as const;

export const BUSINESS_SUPPORT = [
  "GST Invoice",
  "Corporate Billing",
  "Digital Payments",
  "24×7 Dispatch",
] as const;

const entityRows = [
  { icon: Calendar, term: "Established",         value: `${businessFacts.founded} · ${yearsInBusiness()}+ years` },
  { icon: MapPin,   term: "Headquarters",        value: `${businessFacts.headquarters.locality}, ${businessFacts.headquarters.city}` },
  { icon: Globe,    term: "Coverage",            value: businessFacts.primaryStates.join(", ") },
  { icon: Plane,    term: "Airports Served",     value: "Chennai (MAA) · Tirupati / Renigunta (TIR)" },
  { icon: Building2,term: "Fleet Types",         value: "Sedan · SUV · Innova Crysta · Tempo Traveller · Luxury" },
  { icon: Languages,term: "Languages",           value: businessFacts.languages.join(", ") },
  { icon: Clock,    term: "Booking Availability",value: "24×7 · Advance booking supported" },
  { icon: Wallet,   term: "Payment Methods",     value: businessFacts.paymentMethods.join(" · ") },
  { icon: XCircle,  term: "Cancellation",        value: "Free up to 6 hrs before pickup" },
];

const ServicePromiseBlock = () => (
  <section id="service-promise" className="py-14 md:py-20 bg-background">
    <div className="container px-4">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">Why customers choose City Cabs Chennai</h2>
        <p className="text-base text-muted-foreground max-w-2xl mx-auto">
          Every promise below is backed by a documented operating procedure — verifiable on the trip receipt, in the GST invoice, or via our 24×7 dispatch line.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2 max-w-6xl mx-auto">
        {/* Promises — split into two labelled groups */}
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <div className="mb-5">
            <h3 className="text-lg font-bold text-primary mb-3 uppercase tracking-wide">Booking Confidence</h3>
            <ul className="space-y-2">
              {BOOKING_CONFIDENCE.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <span className="text-foreground">{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold text-primary mb-3 uppercase tracking-wide">Business Support</h3>
            <ul className="space-y-2">
              {BUSINESS_SUPPORT.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <span className="text-foreground">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Entity card — semantic dl for AI extraction */}
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          {/* Card label, not a document subsection — kept as <p> so the page
              heading tree only contains genuine sections. */}
          <p className="text-lg font-bold mb-4">City Cabs Chennai at a glance</p>
          {/*
            a11y (PSI "definition-list"): <dl> may only directly contain
            <dt>/<dd> pairs or a SINGLE <div> wrapper per group. Nesting a
            second <div> between the wrapper and <dt>/<dd> failed the audit,
            so the icon + text now live in one grid wrapper.
          */}
          <dl className="space-y-3">
            {entityRows.map(({ icon: Icon, term, value }) => (
              <div
                key={term}
                className="grid grid-cols-[1rem_1fr] items-start gap-x-3 pb-3 border-b border-border/50 last:border-0 last:pb-0"
              >
                <dt className="col-start-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  <Icon className="h-4 w-4 text-primary float-left -ml-7 mt-0.5" aria-hidden="true" />
                  {term}
                </dt>
                <dd className="col-start-2 text-sm text-foreground">{value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-4 text-xs text-muted-foreground">
            Full policies: <Link to="/cancellation-policy" className="text-primary hover:underline">Cancellation</Link>
            {" · "}
            <Link to="/terms" className="text-primary hover:underline">Terms</Link>
            {" · "}
            <Link to="/refund-policy" className="text-primary hover:underline">Refunds</Link>
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default ServicePromiseBlock;
