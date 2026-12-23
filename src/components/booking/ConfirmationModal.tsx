import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Copy, MessageCircle, X } from "lucide-react";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import { isAllInclusiveTrip, inclusionNoteFor } from "@/data/inclusionCopy";
import { DRIVER_DETAILS_POLICY } from "@/data/airportFacts";
import { isAirportText, departureTransferHref, arrivalTransferHref, localCabHref, tripPlannerHref } from "@/data/chennaiHotels";

interface ConfirmationModalProps {
  open: boolean;
  onClose: () => void;
  bookingReference: string;
  bookingDate?: string;
  bookingTime?: string;
  quotedPrice?: number;
  vehicleType?: string;
  /** Trip endpoints — used only to pick route-aware inclusion wording. */
  fromLocation?: string;
  toLocation?: string;
  serviceType?: string;
}

export const ConfirmationModal = ({ 
  open, 
  onClose, 
  bookingReference, 
  bookingDate, 
  bookingTime,
  quotedPrice,
  vehicleType,
  fromLocation,
  toLocation,
  serviceType
}: ConfirmationModalProps) => {
  const allInclusive = isAllInclusiveTrip(fromLocation, toLocation, serviceType, vehicleType);
  const inclusionNote = inclusionNoteFor(fromLocation, toLocation, serviceType, vehicleType);
  const copyToClipboard = () => {
    navigator.clipboard.writeText(bookingReference);
    toast.success("Booking reference copied to clipboard!");
  };

  const formatDate = (date?: string) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('en-IN', { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const formatTime = (time?: string) => {
    if (!time) return '';
    const [hours, minutes] = time.split(':');
    const h = parseInt(hours);
    const period = h >= 12 ? 'PM' : 'AM';
    const displayHour = h % 12 || 12;
    return `${displayHour}:${minutes} ${period}`;
  };

  const whatsappMessage = encodeURIComponent(
    `Hi! I have a booking with reference ${bookingReference}. Pickup on ${formatDate(bookingDate)} at ${formatTime(bookingTime)}. I need assistance.`
  );

  // Airport transfer → offer the guest's next journeys. Each one is its own
  // quote and booking; nothing is booked or charged automatically.
  const fromAirport = isAirportText(fromLocation);
  const toAirport = isAirportText(toLocation);
  const stay = fromAirport && !toAirport ? toLocation : toAirport && !fromAirport ? fromLocation : undefined;
  const journeyLinks = stay ? [
    { to: fromAirport ? departureTransferHref(stay) : arrivalTransferHref(stay), label: fromAirport ? "Book return ride to the airport" : "Book airport pickup" },
    { to: localCabHref(stay), label: "Book a local / full-day cab" },
    { to: tripPlannerHref(stay), label: "Plan Chennai sightseeing" },
  ] : [];

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/services", label: "Services" },
    { to: "/tariff", label: "Tariff" },
    { to: "/contact", label: "Contact" },
    { to: "/faq", label: "FAQ" }
  ];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md p-0 overflow-hidden [&>button]:hidden">
        {/* Close Button - High Visibility */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute right-3 top-3 z-20 h-10 w-10 rounded-full bg-gray-100 hover:bg-gray-200 border-2 border-gray-300 shadow-md"
        >
          <X className="h-5 w-5 text-gray-700" />
          <span className="sr-only">Close</span>
        </Button>

        {/* Clean Header with Crystal Clear Logo */}
        <div className="bg-background border-b-4 border-primary pt-6 pb-4 text-center">
          <img 
            src="/city-cabs-logo-512.png" 
            alt="City Cabs Chennai" 
            width={80}
            height={80}
            loading="eager"
            className="w-20 h-20 object-contain mx-auto"
          />
          <p className="text-sm font-bold text-primary mt-2 tracking-wide">CITY CABS CHENNAI</p>
        </div>
        
        <DialogHeader className="px-6 pt-4 pb-2">
          {/* Success Icon */}
          <div className="flex justify-center mb-2">
            <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <DialogTitle className="text-2xl font-bold text-center text-green-600">
            Booking Confirmed!
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 px-6 pb-4">
          {/* PROMINENT Booking Reference Card */}
          <div className="bg-gradient-to-r from-primary to-primary/80 rounded-xl p-5 text-center shadow-lg">
            <p className="text-[11px] text-white/80 uppercase tracking-wider mb-1">Your Booking Reference</p>
            <div className="flex items-center justify-center gap-2">
              <span className="text-3xl font-extrabold text-white tracking-widest">{bookingReference}</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={copyToClipboard}
                className="h-8 w-8 text-white/80 hover:text-white hover:bg-white/20"
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-[10px] text-white/70 mt-2">Please save this reference for future communication</p>
          </div>
          
          {/* Pickup Date & Time Highlight */}
          {bookingDate && bookingTime && (
            <div className="bg-gradient-to-r from-amber-400 to-amber-500 rounded-xl p-4 text-center">
              <p className="text-[11px] text-amber-900/70 uppercase tracking-wider mb-1">📅 Pickup Date & Time</p>
              <p className="text-lg font-bold text-amber-900">
                {formatDate(bookingDate)} at {formatTime(bookingTime)}
              </p>
            </div>
          )}
          
          {/* PROMINENT Estimated Fare with Vehicle Type */}
          {quotedPrice && quotedPrice > 0 && (
            <div className="bg-gradient-to-r from-primary via-primary/90 to-secondary/80 rounded-xl p-5 text-center shadow-lg">
              <p className="text-[11px] text-white/80 uppercase tracking-wider mb-1">
                {allInclusive ? 'All-Inclusive Fare' : 'Estimated Fare'}
              </p>
              <p className="text-4xl font-extrabold text-white">
                ₹{quotedPrice.toLocaleString('en-IN')}
              </p>
              {vehicleType && (
                <p className="text-sm text-white/90 font-medium mt-1">{vehicleType}</p>
              )}
              <p className="text-[9px] text-white/60 mt-3 leading-tight max-w-[280px] mx-auto">
                {inclusionNote}
              </p>
            </div>
          )}

          {/* What happens next - Enhanced with checkmarks */}
          <div className="bg-primary/5 border-l-4 border-primary rounded-r-xl p-4">
            <p className="text-sm font-bold text-primary mb-3">📋 What Happens Next?</p>
            <ul className="text-xs space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="flex-shrink-0 w-5 h-5 bg-green-500 text-white rounded-full flex items-center justify-center text-[10px] font-bold">✓</span>
                <span>Confirmation call/email within <strong className="text-foreground">1 hour</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="flex-shrink-0 w-5 h-5 bg-green-500 text-white rounded-full flex items-center justify-center text-[10px] font-bold">✓</span>
                <span>Driver details shared <strong className="text-foreground">{DRIVER_DETAILS_POLICY.leadTimeMinFrom}–{DRIVER_DETAILS_POLICY.leadTimeMinTo} minutes before pickup</strong> (by {DRIVER_DETAILS_POLICY.earlyMorningCutoffIST} IST the previous evening for early-morning trips)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="flex-shrink-0 w-5 h-5 bg-green-500 text-white rounded-full flex items-center justify-center text-[10px] font-bold">✓</span>
                <span>Keep booking reference <strong className="text-foreground">{bookingReference}</strong> handy</span>
              </li>
            </ul>
          </div>

          {journeyLinks.length > 0 && (
            <div className="border border-border rounded-xl p-4 space-y-2">
              <p className="text-sm font-bold text-foreground">Continue your Chennai journey</p>
              <p className="text-xs text-muted-foreground">Each trip is quoted and confirmed separately. Mention reference {bookingReference} in the remarks.</p>
              {journeyLinks.map((l) => (
                <Button key={l.label} asChild variant="outline" className="w-full min-h-12 justify-start">
                  <Link to={l.to} onClick={onClose}>{l.label}</Link>
                </Button>
              ))}
            </div>
          )}

          {/* Contact Section with WhatsApp CTA Button */}
          <div className="border border-border rounded-xl p-4 text-center space-y-3">
            <p className="text-sm font-bold text-foreground">📞 Need Assistance?</p>
            <p className="text-lg font-bold text-primary">+91-84282-97982</p>
            
            {/* WhatsApp CTA Button - Fixed link */}
            <a
              href={`https://wa.me/918428297982?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white px-6 py-2.5 rounded-full font-semibold text-sm shadow-md hover:shadow-lg transition-shadow"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
            
            <p className="text-xs text-muted-foreground">📧 booking@cabschennai.in</p>
          </div>

          {/* Internal Navigation Links - Enhanced Visibility */}
          <div className="flex flex-wrap justify-center gap-2 pt-3 border-t border-border/50 bg-muted/30 -mx-6 px-6 py-3 rounded-b-lg">
            {navLinks.map((link) => (
              <Link 
                key={link.to}
                to={link.to} 
                onClick={onClose}
                className="text-sm text-primary hover:text-primary/80 font-semibold px-3 py-1.5 bg-primary/10 hover:bg-primary/20 rounded-full transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Close Button */}
        <div className="px-6 pb-6">
          <Button 
            onClick={onClose} 
            className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold py-3"
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
