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
}

export const ConfirmationModal = ({ open, onClose, bookingReference, bookingDate, bookingTime }: ConfirmationModalProps) => {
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
          <div className="flex justify-center mb-4">
            <CheckCircle2 className="h-16 w-16 text-green-600" />
          </div>
          <DialogTitle className="text-2xl font-bold text-center">
            Booking Submitted Successfully!
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-2">Your Booking Reference</p>
            <div className="flex items-center justify-center gap-2">
              <div className="text-2xl font-bold text-primary">{bookingReference}</div>
              <Button
                variant="ghost"
                size="icon"
                onClick={copyToClipboard}
                className="h-8 w-8"
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
            {bookingDate && bookingTime && (
              <div className="mt-4 text-sm">
                <p className="text-muted-foreground">Pickup Date & Time</p>
                <p className="font-semibold text-base mt-1">
                  {formatDate(bookingDate)} at {formatTime(bookingTime)}
                </p>
              </div>
            )}
          </div>

          <div className="bg-muted/50 p-4 rounded-lg space-y-2">
            <p className="text-sm font-semibold">What happens next?</p>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>✓ You'll receive a confirmation email shortly</li>
              <li>✓ Our team will call/email within 1 hour</li>
              <li>✓ Driver details will be shared before pickup</li>
              <li>✓ Keep your booking reference handy</li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold">Contact Us</p>
            <div className="text-sm space-y-1">
              <p>Email: booking@citycabs.in</p>
              <p>Phone: +91-84282-97982</p>
              <p>
                WhatsApp:{" "}
                <a
                  href={`https://wa.me/918428297982?text=${encodeURIComponent(`Hi! I have a booking with reference ${bookingReference}. Pickup on ${formatDate(bookingDate)} at ${formatTime(bookingTime)}. I need assistance.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline font-semibold"
                >
                  Chat Now
                </a>
              </p>
            </div>
          </div>
        </div>

        <Button onClick={onClose} className="w-full">
          Close
        </Button>
      </DialogContent>
    </Dialog>
  );
};
