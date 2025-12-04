import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Copy } from "lucide-react";
import { toast } from "sonner";
import cityCabsLogo from "@/assets/city-cabs-logo-optimized.webp";

interface ConfirmationModalProps {
  open: boolean;
  onClose: () => void;
  bookingReference: string;
  bookingDate?: string;
  bookingTime?: string;
  quotedPrice?: number;
}

export const ConfirmationModal = ({ 
  open, 
  onClose, 
  bookingReference, 
  bookingDate, 
  bookingTime,
  quotedPrice 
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
          <div className="flex flex-col items-center mb-4">
            <img 
              src={cityCabsLogo} 
              alt="City Cabs Chennai" 
              className="w-20 h-20 rounded-full object-contain bg-white border-2 border-primary/20 shadow-md mb-2"
            />
            <p className="text-sm text-muted-foreground italic">Urban Rides, Seamless Journeys</p>
          </div>
          
          <div className="flex justify-center mb-2">
            <CheckCircle2 className="h-14 w-14 text-green-600" />
          </div>
          <DialogTitle className="text-2xl font-bold text-center bg-gradient-to-r from-[#4285F4] to-[#EA4335] bg-clip-text text-transparent">
            Booking Submitted Successfully!
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-5 py-4">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-2">Your Booking Reference</p>
            <div className="flex items-center justify-center gap-2">
              <div className="text-2xl font-bold text-[#4285F4]">{bookingReference}</div>
              <Button
                variant="ghost"
                size="icon"
                onClick={copyToClipboard}
                className="h-8 w-8"
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
            
            {/* Quoted Price Display */}
            {quotedPrice && quotedPrice > 0 && (
              <div className="mt-3 p-3 bg-gradient-to-r from-[#4285F4]/10 to-[#EA4335]/10 rounded-lg border border-primary/20">
                <p className="text-sm text-muted-foreground">Estimated Fare</p>
                <p className="text-2xl font-bold text-[#EA4335]">₹{quotedPrice.toLocaleString('en-IN')}</p>
              </div>
            )}
            
            {bookingDate && bookingTime && (
              <div className="mt-4 text-sm">
                <p className="text-muted-foreground">Pickup Date & Time</p>
                <p className="font-semibold text-base mt-1">
                  {formatDate(bookingDate)} at {formatTime(bookingTime)}
                </p>
              </div>
            )}
          </div>

          <div className="bg-gradient-to-r from-[#4285F4]/5 to-[#EA4335]/5 p-4 rounded-lg border border-primary/10 space-y-2">
            <p className="text-sm font-semibold text-[#4285F4]">What happens next?</p>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>✓ You'll receive a confirmation email shortly</li>
              <li>✓ Our team will call/email within 1 hour</li>
              <li>✓ Driver details will be shared before pickup</li>
              <li>✓ Keep your booking reference handy</li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold text-[#EA4335]">Contact Us</p>
            <div className="text-sm space-y-1">
              <p>Email: booking@cabschennai.in</p>
              <p>Phone: +91-84282-97982</p>
              <p>
                WhatsApp:{" "}
                <a
                  href={`https://wa.me/918428297982?text=${encodeURIComponent(`Hi! I have a booking with reference ${bookingReference}. Pickup on ${formatDate(bookingDate)} at ${formatTime(bookingTime)}. I need assistance.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#4285F4] hover:underline font-semibold"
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
