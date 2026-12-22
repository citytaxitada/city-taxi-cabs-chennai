import { useState, useEffect, useRef } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, ArrowLeft } from "lucide-react";
import { z } from "zod";

import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { ReCaptcha, ReCaptchaHandle } from "@/components/ReCaptcha";
import { trackFunnel, trackEvent } from "@/lib/funnelTelemetry";
import { attributionPayload } from "@/lib/attribution";
import { quotedLocalPackageNote } from "@/lib/pricing";
import { contactPhoneSchema, normalizeContactPhone } from "@/lib/contactPhone";
import { bookingServiceEnum } from "@/lib/bookingRecovery";
import { rameswaramOption, RAMESWARAM_INCLUSION } from "@/data/rameswaramFacts";
import {
  startRazorpayPayment,
  advanceAmount,
  cardFee,
  type PaymentChannel,
  type PaymentMode,
  type PaymentState,
  type PaymentFailure,
} from "@/lib/razorpay";


/** Unguessable per-attempt token; always from the cryptographic RNG, never Math.random. */
export function newSubmissionToken(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const b = new Uint8Array(16);
  crypto.getRandomValues(b);
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

/** Non-PII validation telemetry: field names and issue codes only, never values. */
export function validationFailurePayload(issues: ReadonlyArray<{ path: ReadonlyArray<PropertyKey>; code: string }>, tripDetails?: { routeId?: string; serviceType?: string }) {
  return {
    step: "passenger_details",
    reason: issues.map((i) => `${String(i.path[0] ?? "form")}:${i.code}`).join(",").slice(0, 100),
    route_id: tripDetails?.routeId,
    service_type: tripDetails?.serviceType,
  };
}

export interface PaymentIssue {
  state: Exclude<PaymentState, "PAYMENT_SUCCESS">;
  reference: string;
  title: string;
  message: string;
}

/** Customer-facing copy per payment outcome. Only a gateway failure says "could not be completed". */
export function paymentIssueFor(
  state: PaymentIssue["state"],
  reference: string,
  failure?: PaymentFailure,
): PaymentIssue {
  if (state === "PAYMENT_FAILED") {
    return {
      state,
      reference,
      title: "Online payment could not be completed",
      message: `${failure ? failure.message + " " : ""}Your booking has been saved. You can retry payment or choose Pay to Driver.`,
    };
  }
  if (state === "PAYMENT_CANCELLED") {
    return {
      state,
      reference,
      title: "Payment not completed",
      message: "You closed the payment window. Your booking has been saved. You can pay now or choose Pay to Driver.",
    };
  }
  return {
    state,
    reference,
    title: "Checking your payment",
    message: "We are verifying your payment. Your booking has been saved — please do not pay again; our team will confirm shortly.",
  };
}


interface BookingFormProps {
  open: boolean;
  onClose: () => void;
  onBack?: () => void;
  onSubmitSuccess: (bookingRef: string, bookingDate: string, bookingTime: string) => void;
  tripDetails: any;
  selectedVehicle: any;
  quotedPrice: number;
}

export const BookingForm = ({
  open,
  onClose,
  onBack,
  onSubmitSuccess,
  tripDetails,
  selectedVehicle,
  quotedPrice
}: BookingFormProps) => {
  const [step, setStep] = useState(1);
  // One token per booking attempt: reused for retries/double-clicks,
  // regenerated after success or when a new booking form is opened.
  const submissionTokenRef = useRef<string>(newSubmissionToken());
  const succeededRef = useRef(false);
  useEffect(() => {
    if (open) {
      submissionTokenRef.current = newSubmissionToken();
      succeededRef.current = false;
    }
  }, [open]);
  const handleDialogChange = (next: boolean) => {
    if (!next && !succeededRef.current) {
      trackEvent("funnel_booking_form_abandoned", {
        step: "passenger_details",
        route_id: tripDetails?.routeId,
        service_type: tripDetails?.serviceType,
      });
    }
    if (!next) { setWhatsappFallback(null); onClose(); }
  };
  const [loading, setLoading] = useState(false);
  const submittingRef = useRef(false);
  
  // Form state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  
  // reCAPTCHA ref and state
  const recaptchaRef = useRef<ReCaptchaHandle>(null);
  const [verifyingCaptcha, setVerifyingCaptcha] = useState(false);
  const [recaptchaReady, setRecaptchaReady] = useState(false);

  // How the customer wants to pay
  const [paymentChoice, setPaymentChoice] = useState<"cash" | "advance" | "full">("cash");
  const [paymentChannel, setPaymentChannel] = useState<PaymentChannel>("upi");
  const [whatsappFallback, setWhatsappFallback] = useState<string | null>(null);

  // Saved booking + payment issue: lets the customer retry payment on the
  // same booking (never a second booking) or switch to Pay to Driver.
  const savedBookingRef = useRef<{ id: string; reference: string; submissionToken: string } | null>(null);
  const [paymentIssue, setPaymentIssue] = useState<PaymentIssue | null>(null);
  const [retrying, setRetrying] = useState(false);
  const retryingRef = useRef(false);
  useEffect(() => {
    if (open) {
      savedBookingRef.current = null;
      setPaymentIssue(null);
    }
  }, [open]);

  const finishBooking = (reference: string) =>
    onSubmitSuccess(reference, tripDetails.pickupDate, tripDetails.pickupTime);

  const runPayment = async (saved: { id: string; reference: string; submissionToken: string }) => {
    setPaymentIssue(null);
    try {
      await startRazorpayPayment({
        bookingId: saved.id,
        submissionToken: saved.submissionToken,
        customerPhone: normalizeContactPhone(phone),
        mode: paymentChoice as PaymentMode,
        channel: paymentChannel,
        onSuccess: () => {
          setPaymentIssue(null);
          toast.success("Payment received. Your ride is confirmed!");
          finishBooking(saved.reference);
        },
        onFailed: (failure) => setPaymentIssue(paymentIssueFor("PAYMENT_FAILED", saved.reference, failure)),
        onCancelled: () => setPaymentIssue(paymentIssueFor("PAYMENT_CANCELLED", saved.reference)),
        onPending: () => setPaymentIssue(paymentIssueFor("PAYMENT_PENDING", saved.reference)),
      });
    } catch (paymentError) {
      console.error("❌ [PAYMENT]", paymentError);
      setPaymentIssue(paymentIssueFor("PAYMENT_FAILED", saved.reference));
    }
  };

  const retryPayment = async () => {
    const saved = savedBookingRef.current;
    if (!saved || retryingRef.current) return;
    retryingRef.current = true;
    setRetrying(true);
    try {
      await runPayment(saved);
    } finally {
      retryingRef.current = false;
      setRetrying(false);
    }
  };

  const payDriverInstead = () => {
    const saved = savedBookingRef.current;
    if (!saved) return;
    setPaymentIssue(null);
    finishBooking(saved.reference);
  };


  
  // Price adjustments
  const [finalPrice, setFinalPrice] = useState(quotedPrice);
  const [priceBreakdown, setPriceBreakdown] = useState({
    baseFare: quotedPrice,
    nightSurcharge: 0,
    extraBaggage: 0,
    childSeat: 0
  });

  // Sync price when quotedPrice prop changes (fixes ₹0 bug)
  useEffect(() => {
    if (quotedPrice > 0) {
      setFinalPrice(quotedPrice);
      setPriceBreakdown(prev => ({
        ...prev,
        baseFare: quotedPrice
      }));
    }
  }, [quotedPrice]);

  // Zod validation schema — email is OPTIONAL (high abandonment driver on mobile).
  // If left blank we'll auto-fill a synthetic address so the RPC's non-empty
  // email check still passes.
  const bookingSchema = z.object({
    name: z.string().trim().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
    phone: contactPhoneSchema,
    email: z.union([z.literal(""), z.string().trim().email("Invalid email address").max(255)]).optional(),
    address: z.string().max(500, "Address must be less than 500 characters").optional(),
    notes: z.string().max(1000, "Notes must be less than 1000 characters").optional()
  });

  const validateStep2 = () => {
    try {
      bookingSchema.parse({
        name,
        phone,
        email,
        address: address || undefined,
        notes: notes || undefined
      });
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        trackEvent("funnel_validation_failed", validationFailurePayload(error.issues, tripDetails));
        toast.error(error.issues[0].message);
      }
      return false;
    }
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

  const verifyRecaptcha = async (): Promise<boolean> => {
    // If reCAPTCHA is not ready or not initialized, allow booking to proceed
    if (!recaptchaRef.current || !recaptchaReady) {
      console.log('🔓 [RECAPTCHA] Not ready, allowing booking to proceed');
      return true;
    }

    // Check if we're in bypass mode (dev domain + script failed)
    if (recaptchaRef.current.canBypass) {
      console.log('🔓 [BOOKING] Development mode - skipping server verification');
      return true;
    }

    setVerifyingCaptcha(true);
    try {
      // Execute reCAPTCHA v3 with a 5-second timeout
      const tokenPromise = recaptchaRef.current.executeAsync();
      const timeoutPromise = new Promise<string>((_, reject) => 
        setTimeout(() => reject(new Error('timeout')), 5000)
      );

      let token: string;
      try {
        token = await Promise.race([tokenPromise, timeoutPromise]);
      } catch {
        console.warn('⚠️ [RECAPTCHA] Token timeout, allowing booking');
        return true;
      }

      const { data, error } = await supabase.functions.invoke('verify-recaptcha', {
        body: { token, action: 'booking_submit' }
      });

      if (error || !data?.success) {
        console.warn('⚠️ [RECAPTCHA] Verification issue, allowing booking anyway:', error || data?.error);
        return true;
      }

      console.log('✅ [RECAPTCHA] Verified, score:', data.score);
      return true;
    } catch (error) {
      console.warn('⚠️ [RECAPTCHA] Error, allowing booking:', error);
      return true;
    } finally {
      setVerifyingCaptcha(false);
    }
  };

  const handleSubmit = async () => {
    if (submittingRef.current || loading || verifyingCaptcha || savedBookingRef.current) return;
    const serviceEnum = bookingServiceEnum(tripDetails?.serviceType ?? "", tripDetails?.rentalPackage);
    if (!serviceEnum || !selectedVehicle?.vehicle_type) {
      toast.error("Please choose a journey type and select a vehicle before booking.");
      return;
    }
    submittingRef.current = true;
    trackFunnel("booking_submitted", { service: tripDetails?.serviceType });
    // Verify reCAPTCHA first
    const isVerified = await verifyRecaptcha();
    if (!isVerified) { submittingRef.current = false; return; }

    setLoading(true);
    
    
    try {
      // Create booking record with proper type mapping
      // Catalogue ids (e.g. "cat-sedan") are not database ids: look up the
      // matching vehicles row by vehicle_type so the booking keeps the choice.
      const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      let resolvedVehicleId: string | null = null;
      if (selectedVehicle?.vehicle_type) {
        try {
          const { data: vRow } = await supabase
            .from('vehicles')
            .select('id')
            .eq('vehicle_type', selectedVehicle.vehicle_type)
            .limit(1)
            .maybeSingle();
          if (vRow?.id && UUID_RE.test(String(vRow.id))) resolvedVehicleId = vRow.id;
        } catch (e) {
          console.warn('⚠️ [BOOKING] Vehicle id lookup failed; recording choice in notes', e);
        }
      }
      const vehicleLabel = selectedVehicle
        ? `Vehicle chosen: ${selectedVehicle.name ?? selectedVehicle.vehicle_type}${selectedVehicle.vehicle_type ? ` (${selectedVehicle.vehicle_type})` : ''}${selectedVehicle.models ? `; models: ${selectedVehicle.models}` : ''}`
        : '';
      const tripNotes = [
        tripDetails.rameswaramRoute && `Rameswaram route: ${tripDetails.rameswaramRoute}; via ${rameswaramOption(tripDetails.rameswaramRoute).via}; ${tripDetails.distance} km. ${RAMESWARAM_INCLUSION}`,
        tripDetails.rentalPackage && `Package: ${tripDetails.rentalPackage}`,
        tripDetails.endDate && `Return: ${tripDetails.endDate} ${tripDetails.endTime || ''}`,
        tripDetails.preferredCategory && `Vehicle preference: ${tripDetails.preferredCategory}`,
        tripDetails.flightNumber && `Flight: ${tripDetails.flightNumber}`,
      ].filter(Boolean).join(' | ');
      const combinedNotes = [vehicleLabel, tripNotes, notes.trim()].filter(Boolean).join(' | ');
      if (combinedNotes.length > 1000) {
        toast.error("Please shorten your notes so the vehicle and journey details can be saved.");
        return;
      }

      const bookingPayload = {
        service_type: serviceEnum,
        vehicle_id: resolvedVehicleId,
        pickup_locations: tripDetails.pickupLocations,
        dropoff_locations: tripDetails.dropoffLocations,
        pickup_date: tripDetails.pickupDate,
        pickup_time: tripDetails.pickupTime,
        customer_name: name.trim(),
        customer_phone: contactPhoneSchema.parse(phone),
        customer_email: email.trim() ||
          `noemail+${phone.trim().replace(/\D/g, "")}@cabschennai.in`,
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
        payment_method: paymentChoice === "cash" ? "cash" : "online",
        special_notes: combinedNotes || undefined,
        attribution: { ...attributionPayload("web_booking"), ...(tripDetails?.routeId ? { route_id: String(tripDetails.routeId) } : {}) },
        client_submission_token: submissionTokenRef.current
      };


      console.log('📝 [BOOKING] Creating booking for service type:', serviceEnum);

      // SECURITY: route through SECURITY DEFINER RPC so we can return the
      // just-created id/reference WITHOUT a broad anonymous SELECT policy on
      // the bookings table (which would otherwise let any visitor scrape PII
      // from every booking created in the last N seconds).
      const { data: rpcRows, error: bookingError } = await supabase
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .rpc('create_public_booking' as any, { payload: bookingPayload as any });

      if (bookingError) {
        console.error('❌ [BOOKING] Database error:', bookingError.code);

        if (bookingError.message?.includes('Invalid') || bookingError.message?.includes('too long')) {
          toast.error('Booking failed: Invalid data provided. Please check your details.');
        } else {
          toast.error('Booking failed. Please try again or contact support.');
        }

        throw bookingError;
      }

      const booking = Array.isArray(rpcRows) ? rpcRows[0] : rpcRows;
      if (!booking?.id || !booking?.booking_reference) {
        console.error('❌ [BOOKING] No booking data returned');
        toast.error('Booking failed: No data returned. Please try again.');
        throw new Error('No booking data returned');
      }

      console.log('✅ [BOOKING] Booking created:', booking.booking_reference);
      const saved = { id: booking.id, reference: booking.booking_reference, submissionToken: submissionTokenRef.current };
      savedBookingRef.current = saved;
      // Standard GA4 lead event — only after the backend returned a real booking.
      trackEvent('generate_lead', {
        value: Math.round(finalPrice),
        currency: 'INR',
        lead_type: 'web_booking',
        service_type: bookingPayload.service_type,
        booking_reference: booking.booking_reference,
      });

      // Send notifications via edge function
      console.log('📧 [NOTIFICATION] Sending notification');
      
      // Duplicate submit of the same attempt returns the existing booking with
      // a null notification token — alerts were already sent, so skip.
      const { data: notificationData, error: notificationError } = (booking as any).notification_token
        ? await supabase.functions.invoke('send-booking-notification', {
            body: { bookingId: booking.id, notificationToken: (booking as any).notification_token }
          }).catch((error: unknown) => ({ data: null, error }))
        : { data: null, error: null };

      if (notificationError) {
        console.error('❌ [NOTIFICATION] Notification error:', notificationError);
        toast.warning('Booking created but notifications may be delayed. Your reference: ' + booking.booking_reference);
      } else {
        console.log('✅ [NOTIFICATION] Notification sent');
        toast.success(`Booking confirmed! Reference: ${booking.booking_reference}`);
      }
      
      // NOTE: removed auto window.open(wa.me) — mobile browsers block
      // popups not directly user-initiated, which made the booking feel
      // broken. The ConfirmationModal already shows a prominent WhatsApp
      // CTA button the customer can tap themselves.

      succeededRef.current = true;

      if (paymentChoice !== "cash") {
        await runPayment(saved);
        return;
      }

      finishBooking(booking.booking_reference);
    } catch (error: any) {

      trackFunnel("booking_failed", { reason: error?.code || "unknown" });
      console.error('❌ [BOOKING] Error:', error?.message || 'Unknown error');
      toast.dismiss();

      // Fallback: the booking server is unreachable — hand the full booking
      // to City Cabs on WhatsApp so the customer is never left with an error.
      const fmt = (locs: any[]) => (locs || []).map((l: any) => l?.value || l?.address || l).filter(Boolean).join(' → ');
      const lines = [
        'Hi City Cabs, I would like to book a cab:',
        '',
        `Name: ${name.trim()}`,
        `Phone: ${phone.trim()}`,
        email.trim() ? `Email: ${email.trim()}` : '',
        `Service: ${tripDetails?.serviceType ?? ''}`,
        `Vehicle: ${selectedVehicle?.name ?? selectedVehicle?.vehicle_type ?? ''}`,
        `Pickup: ${fmt(tripDetails?.pickupLocations)}`,
        `Drop: ${fmt(tripDetails?.dropoffLocations)}`,
        `Date & time: ${tripDetails?.pickupDate ?? ''} at ${tripDetails?.pickupTime ?? ''}`,
        `Passengers: ${tripDetails?.adults ?? 0} adults, ${tripDetails?.kids ?? 0} kids`,
        `Bags: ${tripDetails?.bags23kg ?? 0} large, ${tripDetails?.bags15kg ?? 0} medium`,
        tripDetails?.distance ? `Distance: ${Number(tripDetails.distance).toFixed(1)} km` : '',
        `Quoted fare: ₹${Math.round(finalPrice).toLocaleString('en-IN')}`,
        `Payment: ${paymentChoice === 'cash' ? 'Cash to driver' : paymentChoice === 'advance' ? 'Advance online' : 'Full online'}`,
        address.trim() ? `Address: ${address.trim()}` : '',
        notes.trim() ? `Notes: ${notes.trim()}` : '',
      ].filter(Boolean).join('\n');
      setWhatsappFallback(`https://wa.me/918428297982?text=${encodeURIComponent(lines)}`);
      try { localStorage.setItem('cc_pending_booking', JSON.stringify({ at: new Date().toISOString(), text: lines })); } catch { /* ignore */ }
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleDialogChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          {onBack && (
            <div className="flex items-center gap-2 mb-2">
              <Button variant="ghost" size="sm" onClick={onBack} className="h-8 px-2">
                <ArrowLeft className="h-4 w-4 mr-1" /> Back
              </Button>
            </div>
          )}
          <DialogTitle className="text-2xl font-bold">
            Complete Your Booking
          </DialogTitle>
          <div className="flex items-center gap-2 mt-2">
            <div className={`h-2 flex-1 rounded ${step >= 1 ? 'bg-primary' : 'bg-muted'}`} />
            <div className={`h-2 flex-1 rounded ${step >= 2 ? 'bg-primary' : 'bg-muted'}`} />
          </div>
        </DialogHeader>

        <div className="mt-6">
          {whatsappFallback ? (
            <div className="space-y-4 text-center py-4" role="status">
              <h3 className="text-xl font-bold text-primary">Booking not saved yet</h3>
              <p className="text-muted-foreground">
                Your booking details are ready. Tap below to send them to City Cabs on WhatsApp for instant confirmation.
              </p>
              <Button asChild size="lg" className="w-full min-h-[48px]">
                <a href={whatsappFallback} target="_blank" rel="noopener noreferrer">Confirm on WhatsApp now</a>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full min-h-[48px]">
                <a href="tel:+918428297982">Call +91 84282 97982</a>
              </Button>
            </div>
          ) : null}
          {!whatsappFallback && step === 1 && selectedVehicle && tripDetails && (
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
                {tripDetails.pickupLocations?.[0]?.value && (tripDetails.endLocation || tripDetails.estimatedEndTime) && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Pickup:</span>
                    <span className="font-medium text-right">{tripDetails.pickupLocations[0].value}</span>
                  </div>
                )}
                {(tripDetails.endLocation || tripDetails.estimatedEndTime) && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Trip End:</span>
                    <span className="font-medium text-right">
                      {tripDetails.endLocation}{tripDetails.estimatedEndTime ? ` · est. ${tripDetails.estimatedEndTime}` : ''}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Passengers:</span>
                  <span className="font-medium">{tripDetails.adults} Adults, {tripDetails.kids} Kids</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Baggage:</span>
                  <span className="font-medium">{tripDetails.bags23kg} x 23kg, {tripDetails.bags15kg} x 15kg</span>
                </div>
                {(() => {
                  const pkgNote = (tripDetails.serviceType === "local-cab" || tripDetails.serviceType === "local_cab")
                    ? quotedLocalPackageNote(selectedVehicle?.vehicle_type ?? "", tripDetails.rentalPackage)
                    : null;
                  return pkgNote ? (
                    <div className="flex flex-col gap-0.5" data-testid="summary-package-note">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Package:</span>
                        <span className="font-medium">{pkgNote.label}</span>
                      </div>
                      <p className="text-xs text-primary">{pkgNote.note}</p>
                    </div>
                  ) : null;
                })()}
                <div className="flex justify-between text-lg font-bold border-t pt-2 mt-2">
                  <span>Quoted Price:</span>
                  <span className="text-primary">₹{quotedPrice}</span>
                </div>
                <div className="text-xs text-muted-foreground mt-2 pt-2 border-t">
                  {tripDetails.rameswaramRoute ? RAMESWARAM_INCLUSION : "Note: Any applicable airport parking, entry or other access charge will be disclosed in the quotation where applicable."}
                </div>
              </div>
              
              <h3 className="font-semibold text-lg mt-4">Your Details</h3>
              
              {/* Row 1: Name + Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    maxLength={100}
                  />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91-XXXXXXXXXX"
                    maxLength={48}
                  />
                </div>
              </div>

              {/* Row 2: Email + Flight No */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label htmlFor="email">Email Address (Optional)</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com (optional)"
                    maxLength={255}
                  />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="flightNo">Flight No. (Optional)</Label>
                  <Input
                    id="flightNo"
                    value={notes.match(/Flight:\s*([A-Z0-9-]+)/i)?.[1] || ''}
                    onChange={(e) => {
                      const flightNo = e.target.value.toUpperCase();
                      // Extract existing notes without flight info
                      const existingNotes = notes.replace(/Flight:\s*[A-Z0-9-]+\s*/i, '').trim();
                      setNotes(flightNo ? `Flight: ${flightNo}${existingNotes ? ` | ${existingNotes}` : ''}` : existingNotes);
                    }}
                    placeholder="e.g., AI-123"
                    maxLength={20}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="address">Pickup Address (Optional)</Label>
                <Textarea
                  id="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter detailed pickup address"
                  maxLength={500}
                  rows={2}
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="notes">Customer remarks, special requests, feedback or suggestions</Label>
                <Textarea
                  id="notes"
                  value={notes.replace(/Flight:\s*[A-Z0-9-]+\s*\|?\s*/i, '')}
                  onChange={(e) => {
                    const flightMatch = notes.match(/Flight:\s*([A-Z0-9-]+)/i);
                    const flightPart = flightMatch ? `Flight: ${flightMatch[1]}` : '';
                    const newNotes = e.target.value;
                    setNotes(flightPart ? `${flightPart} | ${newNotes}` : newNotes);
                  }}
                  placeholder="Add any special requests, remarks, feedback or suggestions"
                  maxLength={1000}
                  rows={2}
                />
              </div>

              <div className="space-y-2 pt-2">
                <Label>Payment</Label>
                <div className="grid grid-cols-1 gap-2">
                  {([
                    {
                      key: "cash" as const,
                      title: "Pay the driver",
                      sub: "Cash or UPI at the end of your trip",
                    },
                    {
                      key: "advance" as const,
                      title: `Pay ₹${advanceAmount(finalPrice)} advance now`,
                      sub: `Balance ₹${Math.max(0, finalPrice - advanceAmount(finalPrice))} to the driver`,
                    },
                    {
                      key: "full" as const,
                      title: `Pay ₹${finalPrice} now`,
                      sub: "UPI, net banking or card",
                    },
                  ]).map((option) => (
                    <button
                      key={option.key}
                      type="button"
                      onClick={() => setPaymentChoice(option.key)}
                      aria-pressed={paymentChoice === option.key}
                      className={`min-h-12 text-left rounded-lg border px-4 py-3 transition-colors ${
                        paymentChoice === option.key
                          ? "border-primary bg-primary/5"
                          : "border-border hover:bg-muted/50"
                      }`}
                    >
                      <span className="block font-medium text-sm">{option.title}</span>
                      <span className="block text-xs text-muted-foreground">{option.sub}</span>
                    </button>
                  ))}
                </div>
                {paymentChoice !== "cash" && (() => {
                  const base = paymentChoice === "advance" ? advanceAmount(finalPrice) : finalPrice;
                  const fee = paymentChannel === "card" ? cardFee(base) : 0;
                  return (
                    <div className="space-y-2" data-testid="online-payment-channel">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {([
                          { key: "upi" as const, title: "UPI / Net Banking", sub: "No extra charge" },
                          { key: "card" as const, title: "Credit / Debit / International Card", sub: "+4% card fee" },
                        ]).map((c) => (
                          <button
                            key={c.key}
                            type="button"
                            onClick={() => setPaymentChannel(c.key)}
                            aria-pressed={paymentChannel === c.key}
                            className={`min-h-12 text-left rounded-lg border px-4 py-3 transition-colors ${
                              paymentChannel === c.key ? "border-primary bg-primary/5" : "border-border hover:bg-muted/50"
                            }`}
                          >
                            <span className="block font-medium text-sm">{c.title}</span>
                            <span className="block text-xs text-muted-foreground">{c.sub}</span>
                          </button>
                        ))}
                      </div>
                      <div className="rounded-lg bg-muted/50 p-3 text-sm space-y-1" data-testid="payment-breakdown">
                        <div className="flex justify-between"><span>{paymentChoice === "advance" ? "Advance amount" : "Trip fare"}</span><span>₹{base.toLocaleString("en-IN")}</span></div>
                        <div className="flex justify-between"><span>Card processing fee (4%)</span><span>{fee > 0 ? `+ ₹${fee.toLocaleString("en-IN")}` : "₹0"}</span></div>
                        <div className="flex justify-between font-semibold border-t pt-1"><span>Total to pay now</span><span>₹{(base + fee).toLocaleString("en-IN")}</span></div>
                      </div>
                    </div>
                  );
                })()}
                <p className="text-xs text-muted-foreground">
                  Online payments are processed securely by Razorpay.
                </p>
              </div>

              <div className="pt-4">

                <ReCaptcha 
                  ref={recaptchaRef} 
                  action="booking_submit" 
                  onReady={() => setRecaptchaReady(true)}
                />
              </div>
            </div>
          )}
        </div>

        {paymentIssue ? (
          <div role="alert" className="mt-6 rounded-lg border border-border bg-muted/50 p-4 space-y-3">
            <p className="font-semibold">{paymentIssue.title}</p>
            <p className="text-sm text-muted-foreground">{paymentIssue.message}</p>
            <p className="text-sm">
              Booking reference: <strong>{paymentIssue.reference}</strong>
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              {paymentIssue.state !== "PAYMENT_PENDING" && (
                <Button onClick={retryPayment} disabled={retrying} className="min-h-12 flex-1">
                  {retrying ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null}
                  {paymentIssue.state === "PAYMENT_CANCELLED" ? "Pay Now" : "Retry Payment"}
                </Button>
              )}
              <Button variant="outline" onClick={payDriverInstead} disabled={retrying} className="min-h-12 flex-1">
                {paymentIssue.state === "PAYMENT_PENDING" ? "Continue" : "Pay to Driver"}
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex justify-between mt-6">
            <Button 
              onClick={handleNext} 
              disabled={loading || verifyingCaptcha || !!savedBookingRef.current} 
              className="w-full"
            >
              {loading || verifyingCaptcha ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  {verifyingCaptcha ? 'Verifying...' : 'Booking...'}
                </>
              ) : (
                paymentChoice === "cash" ? 'Confirm Booking' : 'Confirm & Pay'
              )}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
