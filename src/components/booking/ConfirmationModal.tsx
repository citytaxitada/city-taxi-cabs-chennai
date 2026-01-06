import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Copy } from "lucide-react";
import { toast } from "sonner";

interface ConfirmationModalProps {
  open: boolean;
  onClose: () => void;
  bookingReference: string;
  bookingDate?: string;
  bookingTime?: string;
  quotedPrice?: number;
  vehicleType?: string;
}

export const ConfirmationModal = ({ 
  open, 
  onClose, 
  bookingReference, 
  bookingDate, 
  bookingTime,
  quotedPrice,
  vehicleType
}: ConfirmationModalProps) => {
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

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          {/* City Cabs Logo and Branding */}
          <div className="flex flex-col items-center mb-3">
            <img 
              src="/city-cabs-logo-new.webp" 
              alt="City Cabs Chennai" 
              width={64}
              height={64}
              loading="eager"
              className="w-16 h-16 object-contain"
            />
            <span className="text-[10px] font-semibold text-primary">CITY CABS</span>
          </div>
          
          <div className="flex justify-center mb-1">
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          </div>
          <DialogTitle className="text-xl font-bold text-center bg-gradient-to-r from-[#4285F4] to-[#F5A623] bg-clip-text text-transparent">
            Booking Confirmed!
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-3">
          <div className="text-center">
            <p className="text-xs text-muted-foreground mb-1">Your Booking Reference</p>
            <div className="flex items-center justify-center gap-2">
              <div className="text-xl font-bold text-[#4285F4]">{bookingReference}</div>
              <Button
                variant="ghost"
                size="icon"
                onClick={copyToClipboard}
                className="h-8 w-8"
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
            
            {/* Quoted Price Display with Vehicle Type */}
            {quotedPrice && quotedPrice > 0 && (
              <div className="mt-3 p-3 bg-gradient-to-r from-[#4285F4]/10 to-[#F5A623]/10 rounded-lg border border-primary/20">
                <p className="text-xs text-muted-foreground">Estimated Fare</p>
                <p className="text-2xl font-bold text-[#1a365d]">
                  ₹{quotedPrice.toLocaleString('en-IN')}
                  {vehicleType && <span className="text-sm font-normal text-muted-foreground ml-2">- {vehicleType}</span>}
                </p>
                <p className="text-[10px] text-muted-foreground mt-2 leading-tight">
                  *Toll, Parking, Interstate Permit, Heavy Luggage, Rooftop Carrier & Waiting Charges are not included in the estimated fare.
                </p>
              </div>
            )}
            
            {bookingDate && bookingTime && (
              <div className="mt-3 text-xs">
                <p className="text-muted-foreground">Pickup Date & Time</p>
                <p className="font-semibold text-sm mt-0.5">
                  {formatDate(bookingDate)} at {formatTime(bookingTime)}
                </p>
              </div>
            )}
          </div>

          <div className="bg-gradient-to-r from-[#4285F4]/5 to-[#EA4335]/5 p-3 rounded-lg border border-primary/10">
            <p className="text-xs font-semibold text-[#4285F4] mb-1">What happens next?</p>
            <ul className="text-xs space-y-0.5 text-muted-foreground">
              <li>✓ Confirmation email shortly</li>
              <li>✓ Team call/email within 1 hour</li>
              <li>✓ Driver details before pickup</li>
              <li>✓ Keep booking reference handy</li>
            </ul>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#EA4335]">Contact Us</p>
            <div className="text-xs space-y-0.5">
              <p>Email: booking@cabschennai.in</p>
              <p>Phone: +91-84282-97982</p>
              <p>
                WhatsApp:{" "}
                <a
                  href={`https://wa.me/918428297982?text=${encodeURIComponent(`Hi! I have a booking with reference ${bookingReference}. Pickup on ${formatDate(bookingDate)} at ${formatTime(bookingTime)}. I need assistance.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#25D366] hover:underline font-semibold"
                  onClick={(e) => {
                    e.preventDefault();
                    window.open(`https://wa.me/918428297982?text=${encodeURIComponent(`Hi! I have a booking with reference ${bookingReference}. Pickup on ${formatDate(bookingDate)} at ${formatTime(bookingTime)}. I need assistance.`)}`, '_blank');
                  }}
                >
                  Chat Now
                </a>
              </p>
            </div>
          </div>
        </div>

        <Button 
          onClick={onClose} 
          className="w-full bg-gradient-to-r from-[#4285F4] to-[#EA4335] hover:from-[#4285F4]/90 hover:to-[#EA4335]/90 text-white"
        >
          Close
        </Button>
      </DialogContent>
    </Dialog>
  );
};
