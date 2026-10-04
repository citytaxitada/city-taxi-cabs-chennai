import { PhoneCall, CheckCircle2, UserCheck, MessageSquare, LifeBuoy, FileText } from "lucide-react";

/**
 * BookingFlowStrip — 6-step operational transparency strip.
 * Step 5 is "Trip Support" per reviewer refinement (reassurance during trip).
 * Pure CSS, no motion library, no images.
 */

export const BOOKING_FLOW_STEPS = [
  { icon: PhoneCall,      label: "Booking",              detail: "Phone · WhatsApp · Web" },
  { icon: CheckCircle2,   label: "Confirmation",         detail: "Within minutes" },
  { icon: UserCheck,      label: "Driver Assigned",      detail: "Before pickup" },
  { icon: MessageSquare,  label: "Driver Details Shared",detail: "Name · Photo · Vehicle No." },
  { icon: LifeBuoy,       label: "Trip Support",         detail: "Human 05:00–22:00 · AI overnight" },
  { icon: FileText,       label: "Invoice Delivered",    detail: "GST invoice by email" },
] as const;

const BookingFlowStrip = () => (
  <section id="booking-flow" className="py-14 md:py-20 bg-muted/30">
    <div className="container px-4">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">What happens after you book</h2>
        <p className="text-base text-muted-foreground max-w-2xl mx-auto">
          Six operational checkpoints from booking to invoice — designed so you always know what happens next.
        </p>
      </div>

      <ol
        className="relative grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-6xl mx-auto"
        aria-label="City Cabs Chennai booking flow"
      >
        {BOOKING_FLOW_STEPS.map(({ icon: Icon, label, detail }, i) => (
          <li
            key={label}
            className="relative flex flex-col items-center text-center rounded-xl border bg-card p-4 shadow-sm"
          >
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 h-6 w-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
              {i + 1}
            </span>
            <Icon className="h-7 w-7 text-primary mt-2 mb-2" aria-hidden="true" />
            <p className="text-sm font-semibold text-foreground">{label}</p>
            <p className="text-[11px] text-muted-foreground mt-1 leading-tight">{detail}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default BookingFlowStrip;
