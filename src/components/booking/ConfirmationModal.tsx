import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Copy } from "lucide-react";
import { toast } from "sonner";

interface ConfirmationModalProps {
  open: boolean;
  onClose: () => void;
  bookingReference: string;
}

export const ConfirmationModal = ({ open, onClose, bookingReference }: ConfirmationModalProps) => {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(bookingReference);
    toast.success("Booking reference copied to clipboard!");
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
                  href="https://api.whatsapp.com/send/?phone=918428297982"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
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
