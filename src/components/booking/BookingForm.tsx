import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";

import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface BookingFormProps {
  open: boolean;
  onClose: () => void;
  onSubmitSuccess: (bookingRef: string) => void;
  tripDetails: any;
  selectedVehicle: any;
  quotedPrice: number;
}

export const BookingForm = ({
  open,
  onClose,
  onSubmitSuccess,
  tripDetails,
  selectedVehicle,
  quotedPrice
}: BookingFormProps) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  
  // Form state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  
  // Price adjustments
  const [finalPrice, setFinalPrice] = useState(quotedPrice);
  const [priceBreakdown, setPriceBreakdown] = useState({
    baseFare: quotedPrice,
    nightSurcharge: 0,
    extraBaggage: 0,
    childSeat: 0
  });

  const validateStep2 = () => {
    if (!name.trim()) {
      toast.error("Please enter your name");
      return false;
    }
    if (!phone.trim() || !/^\+?[\d\s-]{10,}$/.test(phone)) {
      toast.error("Please enter a valid phone number");
      return false;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address");
      return false;
    }
    return true;
  };

  const getTimeOfDay = (time: string) => {
    const hour = parseInt(time.split(':')[0]);
    if (hour >= 5 && hour < 12) return 'Morning';
    if (hour >= 12 && hour < 17) return 'Noon';
    if (hour >= 17 && hour < 21) return 'Evening';
    return 'Night';
  };

  const handleNext = () => {
    if (step === 1 && !validateStep2()) {
      return;
    }
    handleSubmit();
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    
    try {
      // Create booking record with proper type mapping
      const serviceTypeMap: Record<string, string> = {
        "outstation-oneway": "outstation_oneway",
        "airport-transfer": "airport_transfer",
        "fullday": "fullday",
        "halfday": "halfday"
      };

      const bookingPayload = {
        service_type: (serviceTypeMap[tripDetails.serviceType] || tripDetails.serviceType),
        vehicle_id: selectedVehicle.id,
        pickup_locations: tripDetails.pickupLocations,
        dropoff_locations: tripDetails.dropoffLocations,
        pickup_date: tripDetails.pickupDate,
        pickup_time: tripDetails.pickupTime,
        customer_name: name.trim(),
        customer_phone: phone.trim(),
        customer_email: email.trim(),
        customer_address: address.trim() || undefined,
        adults: tripDetails.adults,
        kids: tripDetails.kids,
        bags_23kg: tripDetails.bags23kg,
        bags_15kg: tripDetails.bags15kg,
        distance_km: tripDetails.distance,
        base_fare: priceBreakdown.baseFare,
        night_surcharge: priceBreakdown.nightSurcharge,
        extra_baggage_charge: priceBreakdown.extraBaggage,
        child_seat_charge: priceBreakdown.childSeat,
        total_fare: finalPrice,
        special_notes: notes.trim() || undefined
      };

      console.log('📝 [BOOKING] Creating booking with payload:', JSON.stringify(bookingPayload, null, 2));
      console.log('📝 [BOOKING] Trip details:', tripDetails);
      console.log('📝 [BOOKING] Selected vehicle:', selectedVehicle);
      console.log('📝 [BOOKING] Price breakdown:', priceBreakdown);

      const { data: booking, error: bookingError } = await supabase
        .from('bookings')
        .insert(bookingPayload as any)
        .select()
        .single();

      if (bookingError) {
        console.error('❌ [BOOKING] Database error creating booking:', bookingError);
        console.error('❌ [BOOKING] Error code:', bookingError.code);
        console.error('❌ [BOOKING] Error message:', bookingError.message);
        console.error('❌ [BOOKING] Error details:', bookingError.details);
        console.error('❌ [BOOKING] Error hint:', bookingError.hint);
        
        // User-friendly error messages based on error code
        if (bookingError.code === '42501') {
          toast.error('Permission denied. Please refresh the page and try again. If the issue persists, contact support.');
        } else if (bookingError.code === '23505') {
          toast.error('This booking already exists. Please try again with different details.');
        } else if (bookingError.code === '23503') {
          toast.error('Invalid vehicle selected. Please refresh the page and try again.');
        } else if (bookingError.code === '23502') {
          toast.error('Missing required information. Please fill in all fields.');
        } else {
          toast.error(`Booking failed: ${bookingError.message}. Please try again or contact support.`);
        }
        throw bookingError;
      }

      if (!booking) {
        console.error('❌ [BOOKING] No booking data returned from database');
        toast.error('Booking failed: No data returned. Please try again.');
        throw new Error('No booking data returned');
      }

      console.log('✅ [BOOKING] Booking created successfully:', booking.booking_reference);
      console.log('✅ [BOOKING] Booking data:', booking);

      // Call edge function to send email and WhatsApp
      console.log('📧 [NOTIFICATION] Sending booking notification for booking ID:', booking.id);
      
      const { data: notificationData, error: notificationError } = await supabase.functions.invoke('send-booking-notification', {
        body: { bookingId: booking.id }
      });

      if (notificationError) {
        console.error('❌ [NOTIFICATION] Error sending notification:', notificationError);
        console.error('❌ [NOTIFICATION] Full error:', JSON.stringify(notificationError, null, 2));
        toast.warning('Booking created but notification may not have been sent. Please contact support with your booking reference.');
        // Don't fail the booking if notification fails
      } else {
        console.log('✅ [NOTIFICATION] Notification sent successfully:', notificationData);
      }

      toast.success(`Booking confirmed! Reference: ${booking.booking_reference}`);
      console.log('✅ [BOOKING] Complete booking flow finished. Reference:', booking.booking_reference);
      
      onSubmitSuccess(booking.booking_reference);
    } catch (error: any) {
      console.error('❌ [BOOKING] Booking submission error:', error);
      console.error('❌ [BOOKING] Error stack:', error.stack);
      console.error('❌ [BOOKING] Error details:', JSON.stringify(error, null, 2));
      
      // Only show error toast if we haven't already shown one (avoid double errors)
      if (!error.code || error.code === 'PGRST116') {
        const errorMessage = error?.message || 'Unknown error occurred';
        toast.error(`Failed to create booking: ${errorMessage}. Please try again or contact support.`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            Complete Your Booking
          </DialogTitle>
          <div className="flex items-center gap-2 mt-2">
            <div className={`h-2 flex-1 rounded ${step >= 1 ? 'bg-primary' : 'bg-muted'}`} />
            <div className={`h-2 flex-1 rounded ${step >= 2 ? 'bg-primary' : 'bg-muted'}`} />
          </div>
        </DialogHeader>

        <div className="mt-6">
          {step === 1 && selectedVehicle && tripDetails && (
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Trip Summary</h3>
              <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Vehicle:</span>
                  <span className="font-medium">{selectedVehicle.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Service:</span>
                  <span className="font-medium">{tripDetails.serviceType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Distance:</span>
                  <span className="font-medium">{tripDetails.distance.toFixed(1)} km</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date & Time:</span>
                  <span className="font-medium">{tripDetails.pickupDate} at {tripDetails.pickupTime} ({getTimeOfDay(tripDetails.pickupTime)})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Passengers:</span>
                  <span className="font-medium">{tripDetails.adults} Adults, {tripDetails.kids} Kids</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Baggage:</span>
                  <span className="font-medium">{tripDetails.bags23kg} x 23kg, {tripDetails.bags15kg} x 15kg</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t pt-2 mt-2">
                  <span>Quoted Price:</span>
                  <span className="text-primary">₹{quotedPrice}</span>
                </div>
                <div className="text-xs text-muted-foreground mt-2 pt-2 border-t">
                  Note: Airport Parking/Toll Plaza fee if any will be charged extra
                </div>
              </div>
              
              <h3 className="font-semibold text-lg mt-6">Your Details</h3>
              
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  maxLength={100}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91-XXXXXXXXXX"
                  maxLength={20}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  maxLength={255}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Pickup Address (Optional)</Label>
                <Textarea
                  id="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter detailed pickup address"
                  maxLength={500}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Special Requests (Optional)</Label>
                <Textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any special requirements or notes"
                  maxLength={1000}
                  rows={3}
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-between mt-6">
          <Button onClick={handleNext} disabled={loading} className="w-full">
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Booking...
              </>
            ) : (
              'Confirm Booking'
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
