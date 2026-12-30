import { PONDY_TEMPO_ROUNDTRIP, isPondyTempoCorridor } from "../_shared/pondyTempo.ts";
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { Resend } from "https://esm.sh/resend@4.0.0";
import { getFrom } from "../_shared/email-sender.ts";
import { checkFareFloor, isFareConsistent } from "../_shared/fareFloor.ts";
import { isAllInclusiveTrip } from "../_shared/inclusion.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
import { buildReservationMarkup } from "./reservationMarkup.ts";

interface BookingData {
  id: string;
  booking_reference: string;
  service_type: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  pickup_date: string;
  pickup_time: string;
  adults: number;
  kids: number;
  bags_23kg: number;
  bags_15kg: number;
  total_fare: number;
  base_fare: number;
  night_surcharge: number;
  extra_baggage_charge: number;
  child_seat_charge: number;
  special_notes: string;
  pickup_locations: any[];
  dropoff_locations: any[];
  created_at: string;
  email_sent_at: string | null;
  vehicles: {
    name: string;
    vehicle_type: string;
  };
}

const validateUUID = (id: string): boolean => {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(id);
};

const escapeHtml = (text: string | null | undefined): string => {
  if (!text) return '';
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return String(text).replace(/[&<>"']/g, (m) => map[m]);
};

// Format currency
const formatCurrency = (amount: number): string => {
  return `₹${amount.toLocaleString('en-IN')}`;
};

// Format date for display
const formatDisplayDate = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
};

// Format time for display
const formatDisplayTime = (timeStr: string): string => {
  const [hours, minutes] = timeStr.split(':');
  const h = parseInt(hours);
  const period = h >= 12 ? 'PM' : 'AM';
  const displayHour = h % 12 || 12;
  return `${displayHour}:${minutes} ${period}`;
};

// Send WhatsApp message using Cloud API
async function sendWhatsAppMessage(to: string, message: string): Promise<boolean> {
  try {
    const accessToken = Deno.env.get("WHATSAPP_ACCESS_TOKEN");
    const phoneNumberId = Deno.env.get("WHATSAPP_PHONE_NUMBER_ID");

    if (!accessToken || !phoneNumberId) {
      console.log("WhatsApp credentials not configured, skipping WhatsApp notification");
      return false;
    }

    // Clean phone number
    let cleanPhone = to.replace(/\D/g, "");
    if (cleanPhone.startsWith("0")) {
      cleanPhone = "91" + cleanPhone.substring(1);
    } else if (!cleanPhone.startsWith("91") && cleanPhone.length === 10) {
      cleanPhone = "91" + cleanPhone;
    }

    const response = await fetch(
      `https://graph.facebook.com/v18.0/${phoneNumberId}/messages`,
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          recipient_type: "individual",
          to: cleanPhone,
          type: "text",
          text: { 
            preview_url: true,
            body: message 
          }
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      console.error("WhatsApp API error:", result);
      return false;
    }

    console.log("WhatsApp message sent to: ***" + cleanPhone.slice(-4));
    return true;
  } catch (error) {
    console.error("WhatsApp send error:", error);
    return false;
  }
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const requestBody = await req.json();
    const bookingId = requestBody.booking?.id || requestBody.bookingId;
    const notificationToken: string | undefined = requestBody.notificationToken;

    if (!validateUUID(bookingId)) {
      throw new Error('Invalid booking ID format');
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // SECURITY: Authorize the caller before fetching/sending.
    // Allowed:
    //   1) Authenticated admin (verified via JWT + has_role check)
    //   2) Anonymous booking client with the one-time notification_token
    //      issued by create_public_booking RPC (consumed atomically)
    let authorized = false;
    let isAdminCall = false;

    const authHeader = req.headers.get("Authorization") || req.headers.get("authorization");
    const bearer = authHeader?.toLowerCase().startsWith("bearer ")
      ? authHeader.slice(7).trim()
      : null;

    if (bearer) {
      const { data: userData } = await supabase.auth.getUser(bearer);
      if (userData?.user?.id) {
        const { data: isAdmin } = await supabase.rpc("has_role", {
          _user_id: userData.user.id,
          _role: "admin",
        });
        if (isAdmin === true) {
          authorized = true;
          isAdminCall = true;
        }
      }
    }

    if (!authorized && notificationToken && validateUUID(notificationToken)) {
      const { data: consumed, error: consumeErr } = await supabase.rpc(
        "consume_booking_notification_token",
        { _booking_id: bookingId, _token: notificationToken },
      );
      if (!consumeErr && consumed === true) {
        authorized = true;
      }
    }

    if (!authorized) {
      console.warn("Rejected unauthorized notification request for booking:", bookingId);
      return new Response(
        JSON.stringify({ success: false, error: "Unauthorized" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { data: booking, error: bookingError } = await supabase
      .from("bookings")
      .select(`
        *,
        vehicles (name, vehicle_type)
      `)
      .eq("id", bookingId)
      .single();

    if (bookingError || !booking) {
      throw new Error(`Failed to fetch booking`);
    }

    const bookingData = booking as unknown as BookingData;

    // Idempotency guard for the public booker flow.
    if (!isAdminCall && booking.email_sent_at) {
      console.log("Notification already sent for booking:", bookingId);
      return new Response(
        JSON.stringify({ success: false, error: "Notification already sent for this booking" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    console.log("Processing notification for booking:", bookingData.booking_reference);

    // Initialize Resend
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    const resend = new Resend(resendApiKey);

    // Format pickup locations
    const pickupText = bookingData.pickup_locations
      .map((loc: any) => loc.value)
      .join(" → ");
    const dropoffText = bookingData.dropoff_locations
      .map((loc: any) => loc.value)
      .join(" → ");

    // City Cabs high-resolution PNG logo URL (hosted on live site) - crisp at 80-90px display
    const logoUrl = "https://cabschennai.in/city-cabs-logo-512.png?v=2";
    
    // Calculate total fare - use total_fare or fallback to base_fare
    const displayFare = bookingData.total_fare > 0 ? bookingData.total_fare : bookingData.base_fare;
    // Server-side fare check: the public form supplies the fare, so a fare that
    // is inconsistent or below our published tariff is never shown as a price.
    let fareVerified = true;
    if (!isAdminCall) {
      const b = booking as any;
      if (!isFareConsistent(b)) fareVerified = false;
      else {
        const res = await checkFareFloor({
          service_type: b.service_type,
          vehicle_type: b.vehicles?.vehicle_type || b.vehicles?.name || '',
          pickup_locations: b.pickup_locations,
          dropoff_locations: b.dropoff_locations,
          total_fare: displayFare,
          pickup_date: b.pickup_date,
          special_notes: b.special_notes,
        });
        fareVerified = res.ok;
      }
      if (!fareVerified) console.warn("Fare not verified for booking:", bookingData.booking_reference);
    }
    const formattedFare = fareVerified ? formatCurrency(displayFare) : "To be confirmed by City Cabs";

    // Service type display name
    const serviceTypeNames: Record<string, string> = {
      'outstation_oneway': 'Outstation One-Way',
      'airport_transfer': 'Airport Transfer',
      'fullday': 'Full Day Rental',
      'halfday': 'Half Day Rental'
    };
    const allInclusive = isAllInclusiveTrip(pickupText, dropoffText, bookingData.service_type,
      `${bookingData.vehicles?.vehicle_type || ''} ${bookingData.vehicles?.name || ''} ${/Vehicle chosen:[^|;]*/i.exec(bookingData.special_notes || '')?.[0] || ''}`);
    const pondyTempoRound = bookingData.service_type === 'outstation_roundtrip' && isPondyTempoCorridor(pickupText, dropoffText)
      && /tempo|maxi|travell?er/i.test(`${bookingData.vehicles?.vehicle_type || ''} ${bookingData.special_notes || ''}`);
    const fareNoteHtml = pondyTempoRound ? PONDY_TEMPO_ROUNDTRIP : allInclusive
      ? `✓ All-inclusive fare: toll, interstate permit, parking, GST and driver charges are included.`
      : `*Toll, Parking, Interstate Permit, Heavy Luggage, Rooftop Carrier &amp; Waiting Charges are not included in the estimated fare.`;
    const adminCrmUrl = `https://cabschennai.in/admin?ref=${encodeURIComponent(bookingData.booking_reference)}`;
    const returnBookingUrl = "https://cabschennai.in/#booking";
    const returnWhatsappUrl = `https://wa.me/918428297982?text=${encodeURIComponent(`Hi City Cabs, I would like to book a return ride for booking ${bookingData.booking_reference}.`)}`;
    const serviceTypeName = serviceTypeNames[bookingData.service_type] || bookingData.service_type.replace(/_/g, ' ');

    // Professional Admin Email Template
    const adminEmailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Arial, sans-serif; background-color: #f0f4f8;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
          
          <!-- Header with Logo -->
          <div style="background: linear-gradient(135deg, #1a365d 0%, #2563eb 50%, #f59e0b 100%); padding: 30px; text-align: center;">
            <img src="${logoUrl}" alt="City Cabs Chennai" style="width: 120px; height: auto; margin-bottom: 10px;">
          </div>
          
          <!-- New Booking Alert Banner -->
          <div style="background: #dc2626; color: white; padding: 15px; text-align: center;">
            <h2 style="margin: 0; font-size: 20px; font-weight: 600;">🚨 NEW BOOKING REQUEST</h2>
          </div>
          
          <!-- Booking Reference -->
          <div style="background: #1e40af; color: white; padding: 20px; text-align: center;">
            <p style="margin: 0 0 5px 0; font-size: 14px; opacity: 0.9;">Booking Reference</p>
            <p style="margin: 0; font-size: 32px; font-weight: bold; letter-spacing: 2px;">${escapeHtml(bookingData.booking_reference)}</p>
          </div>
          
          <!-- Customer Details -->
          <div style="padding: 25px;">
            <h3 style="color: #1a365d; border-bottom: 2px solid #f59e0b; padding-bottom: 10px; margin-top: 0;">👤 Customer Information</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; color: #64748b; width: 40%;">Name</td>
                <td style="padding: 10px 0; font-weight: 600; color: #1e293b;">${escapeHtml(bookingData.customer_name)}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #64748b;">Phone</td>
                <td style="padding: 10px 0; font-weight: 600; color: #1e293b;">
                  <a href="tel:${escapeHtml(bookingData.customer_phone)}" style="color: #2563eb; text-decoration: none;">${escapeHtml(bookingData.customer_phone)}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #64748b;">Email</td>
                <td style="padding: 10px 0; font-weight: 600; color: #1e293b;">${escapeHtml(bookingData.customer_email)}</td>
              </tr>
            </table>
          </div>
          
          <!-- Trip Details -->
          <div style="padding: 0 25px 25px 25px;">
            <h3 style="color: #1a365d; border-bottom: 2px solid #f59e0b; padding-bottom: 10px; margin-top: 0;">🚗 Trip Details</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; color: #64748b; width: 40%;">Service Type</td>
                <td style="padding: 10px 0; font-weight: 600; color: #1e293b;">${escapeHtml(serviceTypeName)}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #64748b;">Vehicle</td>
                <td style="padding: 10px 0; font-weight: 600; color: #1e293b;">${escapeHtml(bookingData.vehicles?.name || 'To be assigned')}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #64748b;">📍 Pickup</td>
                <td style="padding: 10px 0; font-weight: 600; color: #1e293b;">${escapeHtml(pickupText)}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #64748b;">📍 Drop-off</td>
                <td style="padding: 10px 0; font-weight: 600; color: #1e293b;">${escapeHtml(dropoffText)}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #64748b;">📅 Date</td>
                <td style="padding: 10px 0; font-weight: 600; color: #1e293b;">${formatDisplayDate(bookingData.pickup_date)}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #64748b;">⏰ Time</td>
                <td style="padding: 10px 0; font-weight: 600; color: #1e293b;">${formatDisplayTime(bookingData.pickup_time)}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #64748b;">👥 Passengers</td>
                <td style="padding: 10px 0; font-weight: 600; color: #1e293b;">${bookingData.adults} Adults, ${bookingData.kids} Kids</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; color: #64748b;">🧳 Baggage</td>
                <td style="padding: 10px 0; font-weight: 600; color: #1e293b;">${bookingData.bags_23kg} × 23kg, ${bookingData.bags_15kg} × 15kg</td>
              </tr>
            </table>
          </div>
          
          <!-- Fare Box -->
          <div style="margin: 0 25px 25px 25px; background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); border-radius: 12px; padding: 20px; text-align: center;">
            <p style="margin: 0 0 5px 0; color: rgba(255,255,255,0.9); font-size: 14px;">Quoted Fare</p>
            <p style="margin: 0; color: white; font-size: 36px; font-weight: bold;">${formattedFare}</p>
          </div>
          
          ${bookingData.special_notes ? `
          <!-- Special Notes -->
          <div style="margin: 0 25px 25px 25px; background: #fef3c7; border-left: 4px solid #f59e0b; padding: 15px; border-radius: 0 8px 8px 0;">
            <p style="margin: 0 0 5px 0; color: #92400e; font-weight: 600;">📝 Special Notes</p>
            <p style="margin: 0; color: #78350f;">${escapeHtml(bookingData.special_notes)}</p>
          </div>
          ` : ''}
          
          <!-- Action Required -->
          <div style="background: #fef2f2; border: 2px solid #dc2626; margin: 0 25px 25px 25px; border-radius: 8px; padding: 15px; text-align: center;">
            <p style="margin: 0; color: #dc2626; font-weight: bold;">⚡ ACTION REQUIRED: Contact customer within 1 hour!</p>
          </div>
          <div style="margin: 0 25px 25px 25px; text-align: center;">
            <a href="${adminCrmUrl}" style="display: inline-block; background: #1e40af; color: #ffffff; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: 700;">👉 Open in Admin CRM</a>
          </div>
          
          <!-- Footer -->
          <div style="background: #1a365d; color: white; padding: 20px; text-align: center;">
            <p style="margin: 0 0 5px 0; font-weight: 600;">City Cabs Chennai</p>
            <p style="margin: 0; font-size: 14px; opacity: 0.9;">#W 303, 20th St, C-Sector, Anna Nagar West Extension, Chennai 600101</p>
            <p style="margin: 10px 0 0 0; font-size: 14px;">📞 +91-84282-97982 | 📧 booking@cabschennai.in</p>
          </div>
        </div>
      </body>
      </html>
    `;

    // Send to admin
    const { error: adminEmailError } = await resend.emails.send({
      from: getFrom("City Cabs Chennai"),
      to: ["booking@cabschennai.in"],
      subject: `🚨 New Booking #${bookingData.booking_reference} - ${bookingData.customer_name} - ${formattedFare}`,
      html: adminEmailHtml,
    });

    if (adminEmailError) {
      console.error('Admin email error:', adminEmailError);
    }

    // Get vehicle type display name
    const vehicleTypeName = bookingData.vehicles?.name || 'Vehicle will be assigned';

    // Machine-readable summary of this booking for mail clients that read it.
    const reservationMarkup = buildReservationMarkup({
      reference: bookingData.booking_reference,
      customerName: bookingData.customer_name,
      pickupDate: bookingData.pickup_date,
      pickupTime: bookingData.pickup_time,
      pickup: pickupText,
      dropoff: dropoffText,
      fare: fareVerified ? displayFare : null,
    });

    // Professional Customer Confirmation Email - Enhanced Design
    const customerEmailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Booking Confirmed - City Cabs Chennai</title>
        ${reservationMarkup}
      </head>
      <body style="margin: 0; padding: 0; font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif; background-color: #f8fafc;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
          
          <!-- Clean Header with Crystal Clear Logo -->
          <div style="background: #ffffff; padding: 28px 24px; text-align: center; border-bottom: 3px solid #4285F4;">
            <img src="${logoUrl}" alt="City Cabs Chennai" style="width: 80px; height: 80px; object-fit: contain;">
            <p style="margin: 12px 0 0 0; font-size: 18px; font-weight: 700; color: #1a365d; letter-spacing: 1px;">CITY CABS CHENNAI</p>
            <p style="margin: 4px 0 0 0; font-size: 11px; color: #64748b; font-style: italic;">Urban Rides, Seamless Journeys</p>
          </div>
          
          <!-- Success Banner -->
          <div style="background: linear-gradient(135deg, #16a34a 0%, #22c55e 100%); color: white; padding: 16px; text-align: center;">
            <p style="margin: 0; font-size: 22px; font-weight: 700;">✓ Booking Confirmed!</p>
          </div>
          
          <!-- PROMINENT Booking Reference Card -->
          <div style="margin: 24px; background: linear-gradient(135deg, #1e40af 0%, #4285F4 100%); border-radius: 16px; padding: 24px; text-align: center; box-shadow: 0 8px 24px rgba(30, 64, 175, 0.25);">
            <p style="margin: 0 0 8px 0; font-size: 12px; color: rgba(255,255,255,0.9); text-transform: uppercase; letter-spacing: 1px;">Your Booking Reference</p>
            <p style="margin: 0; font-size: 36px; font-weight: 800; color: #ffffff; letter-spacing: 3px; text-shadow: 0 2px 4px rgba(0,0,0,0.2);">${escapeHtml(bookingData.booking_reference)}</p>
            <p style="margin: 8px 0 0 0; font-size: 11px; color: rgba(255,255,255,0.75);">Please save this reference for future communication</p>
          </div>
          
          <!-- Greeting -->
          <div style="padding: 0 24px 16px 24px;">
            <p style="margin: 0; font-size: 18px; color: #1e293b;">Dear <strong>${escapeHtml(bookingData.customer_name)}</strong>,</p>
            <p style="margin: 12px 0 0 0; color: #64748b; line-height: 1.6; font-size: 14px;">Thank you for choosing City Cabs Chennai! Your booking has been confirmed and we're excited to serve you.</p>
          </div>
          
          <!-- PROMINENT Pickup Date & Time -->
          <div style="margin: 0 24px 20px 24px; background: linear-gradient(135deg, #f59e0b 0%, #F5A623 100%); border-radius: 12px; padding: 18px; text-align: center;">
            <p style="margin: 0 0 6px 0; font-size: 12px; color: rgba(0,0,0,0.6); text-transform: uppercase; letter-spacing: 1px;">📅 Pickup Date & Time</p>
            <p style="margin: 0; font-size: 22px; font-weight: 700; color: #1a365d;">${formatDisplayDate(bookingData.pickup_date)} at ${formatDisplayTime(bookingData.pickup_time)}</p>
          </div>
          
          <!-- Trip Details Card with Better Hierarchy -->
          <div style="margin: 0 24px 20px 24px; border: 2px solid #e2e8f0; border-radius: 16px; overflow: hidden;">
            <div style="background: #f8fafc; padding: 14px 18px; border-bottom: 2px solid #e2e8f0;">
              <h3 style="margin: 0; color: #1a365d; font-size: 16px; font-weight: 700;">🚗 Trip Details</h3>
            </div>
            <table style="width: 100%; border-collapse: collapse;">
              <tr style="background: #ffffff;">
                <td style="padding: 14px 18px; color: #64748b; border-bottom: 1px solid #f1f5f9; font-size: 13px;">Service Type</td>
                <td style="padding: 14px 18px; font-weight: 600; color: #1e293b; text-align: right; border-bottom: 1px solid #f1f5f9; font-size: 13px;">${escapeHtml(serviceTypeName)}</td>
              </tr>
              <tr style="background: #fafafa;">
                <td style="padding: 14px 18px; color: #64748b; border-bottom: 1px solid #f1f5f9; font-size: 13px;">Vehicle</td>
                <td style="padding: 14px 18px; font-weight: 600; color: #1e293b; text-align: right; border-bottom: 1px solid #f1f5f9; font-size: 13px;">${escapeHtml(vehicleTypeName)}</td>
              </tr>
              <tr style="background: #ffffff;">
                <td style="padding: 14px 18px; color: #64748b; border-bottom: 1px solid #f1f5f9; font-size: 13px;">📍 Pickup</td>
                <td style="padding: 14px 18px; font-weight: 700; color: #1a365d; text-align: right; border-bottom: 1px solid #f1f5f9; font-size: 13px;">${escapeHtml(pickupText)}</td>
              </tr>
              <tr style="background: #fafafa;">
                <td style="padding: 14px 18px; color: #64748b; border-bottom: 1px solid #f1f5f9; font-size: 13px;">📍 Drop-off</td>
                <td style="padding: 14px 18px; font-weight: 700; color: #1a365d; text-align: right; border-bottom: 1px solid #f1f5f9; font-size: 13px;">${escapeHtml(dropoffText)}</td>
              </tr>
              <tr style="background: #ffffff;">
                <td style="padding: 14px 18px; color: #64748b; font-size: 13px;">👥 Passengers</td>
                <td style="padding: 14px 18px; font-weight: 600; color: #1e293b; text-align: right; font-size: 13px;">${bookingData.adults} Adults${bookingData.kids > 0 ? `, ${bookingData.kids} Kids` : ''}</td>
              </tr>
            </table>
          </div>
          
          <!-- PROMINENT Estimated Fare Box -->
          <div style="margin: 0 24px 24px 24px; background: linear-gradient(135deg, #1e40af 0%, #4285F4 50%, #F5A623 100%); border-radius: 16px; padding: 24px; text-align: center; box-shadow: 0 6px 20px rgba(30, 64, 175, 0.2);">
            <p style="margin: 0 0 6px 0; color: rgba(255,255,255,0.9); font-size: 13px; text-transform: uppercase; letter-spacing: 1px;">Estimated Fare</p>
            <p style="margin: 0; color: white; font-size: 42px; font-weight: 800; text-shadow: 0 2px 4px rgba(0,0,0,0.2);">${formattedFare}</p>
            <p style="margin: 6px 0 0 0; color: rgba(255,255,255,0.85); font-size: 13px; font-weight: 500;">${escapeHtml(vehicleTypeName)}</p>
            <p style="margin: 14px 0 0 0; color: rgba(255,255,255,0.85); font-size: 11px; line-height: 1.5; max-width: 400px; margin-left: auto; margin-right: auto;">${fareNoteHtml}</p>
          </div>
          
          <!-- What Happens Next - Enhanced -->
          <div style="margin: 0 24px 24px 24px; background: #f0f9ff; border-radius: 16px; padding: 20px; border-left: 5px solid #4285F4;">
            <h4 style="margin: 0 0 16px 0; color: #1e40af; font-size: 15px; font-weight: 700;">📋 What Happens Next?</h4>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; vertical-align: top; width: 28px;"><span style="display: inline-block; width: 22px; height: 22px; background: #16a34a; color: white; border-radius: 50%; text-align: center; line-height: 22px; font-size: 12px; font-weight: 600;">✓</span></td>
                <td style="padding: 8px 0; color: #334155; font-size: 13px; line-height: 1.5;">You'll receive a confirmation call/email within <strong>1 hour</strong></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; vertical-align: top;"><span style="display: inline-block; width: 22px; height: 22px; background: #16a34a; color: white; border-radius: 50%; text-align: center; line-height: 22px; font-size: 12px; font-weight: 600;">✓</span></td>
                <td style="padding: 8px 0; color: #334155; font-size: 13px; line-height: 1.5;">Driver details shared <strong>2 hours before pickup</strong></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; vertical-align: top;"><span style="display: inline-block; width: 22px; height: 22px; background: #16a34a; color: white; border-radius: 50%; text-align: center; line-height: 22px; font-size: 12px; font-weight: 600;">✓</span></td>
                <td style="padding: 8px 0; color: #334155; font-size: 13px; line-height: 1.5;">Keep your booking reference <strong>${escapeHtml(bookingData.booking_reference)}</strong> handy</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; vertical-align: top;"><span style="display: inline-block; width: 22px; height: 22px; background: #16a34a; color: white; border-radius: 50%; text-align: center; line-height: 22px; font-size: 12px; font-weight: 600;">✓</span></td>
                <td style="padding: 8px 0; color: #334155; font-size: 13px; line-height: 1.5;">Reach us anytime for any queries</td>
              </tr>
            </table>
          </div>
          
          <!-- Contact Box with WhatsApp CTA -->
          <div style="margin: 0 24px 24px 24px; background: #ffffff; border: 2px solid #e2e8f0; border-radius: 16px; padding: 20px; text-align: center;">
            <h4 style="margin: 0 0 14px 0; color: #1a365d; font-size: 15px; font-weight: 700;">📞 Need Assistance?</h4>
            <p style="margin: 0 0 12px 0;">
              <a href="tel:+918428297982" style="color: #1e40af; font-size: 20px; font-weight: 700; text-decoration: none;">+91-84282-97982</a>
            </p>
            <a href="https://wa.me/918428297982?text=Hi!%20I%20have%20a%20booking%20with%20reference%20${encodeURIComponent(bookingData.booking_reference)}.%20I%20need%20assistance." style="display: inline-block; background: linear-gradient(135deg, #25D366 0%, #128C7E 100%); color: white; padding: 12px 28px; border-radius: 30px; text-decoration: none; font-weight: 700; font-size: 14px; box-shadow: 0 4px 12px rgba(37, 211, 102, 0.3);">💬 Chat on WhatsApp</a>
            <p style="margin: 12px 0 0 0; font-size: 12px; color: #64748b;">📧 booking@cabschennai.in</p>
          </div>

          <!-- Return booking CTA -->
          <div style="margin: 0 24px 24px 24px; background: #f0f9ff; border-radius: 16px; padding: 20px; text-align: center;">
            <h4 style="margin: 0 0 12px 0; color: #1a365d; font-size: 15px; font-weight: 700;">🔁 Need a return ride?</h4>
            <a href="${returnBookingUrl}" style="display: inline-block; background: #4285F4; color: #ffffff; padding: 12px 24px; border-radius: 30px; text-decoration: none; font-weight: 700; font-size: 14px; margin: 4px;">Book Return Ride</a>
            <a href="${returnWhatsappUrl}" style="display: inline-block; background: #25D366; color: #ffffff; padding: 12px 24px; border-radius: 30px; text-decoration: none; font-weight: 700; font-size: 14px; margin: 4px;">Book Return on WhatsApp</a>
          </div>
          
          <!-- Compact Professional Footer -->
          <div style="background: #1a365d; color: white; padding: 24px; text-align: center;">
            <img src="${logoUrl}" alt="City Cabs Chennai" style="width: 48px; height: 48px; margin-bottom: 10px; object-fit: contain;">
            <p style="margin: 0 0 4px 0; font-weight: 700; font-size: 14px; color: #F5A623;">CITY CABS CHENNAI</p>
            <p style="margin: 0 0 10px 0; font-size: 11px; color: #94a3b8; font-style: italic;">Urban Rides, Seamless Journeys</p>
            <p style="margin: 0 0 6px 0; font-size: 11px; color: #cbd5e1;">#W 303, 20th St, C-Sector, Anna Nagar West Extension, Chennai 600101</p>
            <p style="margin: 0; font-size: 11px; color: #60a5fa;">📧 booking@cabschennai.in | 🌐 cabschennai.in</p>
          </div>
        </div>
      </body>
      </html>
    `;

    const { error: customerEmailError } = await resend.emails.send({
      from: getFrom("City Cabs Chennai"),
      to: [bookingData.customer_email],
      subject: `✓ Booking Confirmed - ${bookingData.booking_reference} | City Cabs Chennai`,
      html: customerEmailHtml,
    });

    if (customerEmailError) {
      console.error('Customer email error:', customerEmailError);
    }

    // Update email_sent_at timestamp
    await supabase
      .from("bookings")
      .update({ email_sent_at: new Date().toISOString() })
      .eq("id", bookingId);

    // Send WhatsApp message to customer
    const customerWhatsappMessage = `🚖 *Booking Confirmed!*

Dear ${bookingData.customer_name},

Thank you for booking with City Cabs Chennai!

📋 *Booking Reference:* ${bookingData.booking_reference}

📍 *Trip Details:*
From: ${pickupText}
To: ${dropoffText}
Date: ${formatDisplayDate(bookingData.pickup_date)}
Time: ${formatDisplayTime(bookingData.pickup_time)}

🚗 Vehicle: ${bookingData.vehicles?.name || 'Will be assigned'}
👥 Passengers: ${bookingData.adults} Adults, ${bookingData.kids} Kids
💰 Estimated Fare: ${formattedFare}

📞 We'll contact you within 1 hour to confirm.

Need help? Reply to this message!

🌐 https://cabschennai.in`;

    const whatsappSent = await sendWhatsAppMessage(bookingData.customer_phone, customerWhatsappMessage);

    // Format WhatsApp message for admin (fallback wa.me link)
    const adminWhatsappMessage = `🚖 *New Booking Request*

📋 *Booking Details*
━━━━━━━━━━━━━━━━
Reference: *${bookingData.booking_reference}*
Service: ${serviceTypeName}
Vehicle: ${bookingData.vehicles?.name || 'Not specified'}

👤 *Customer:*
Name: ${bookingData.customer_name}
Phone: ${bookingData.customer_phone}
Email: ${bookingData.customer_email}

📍 *Route:*
From: ${pickupText}
To: ${dropoffText}

📅 *Schedule:*
Date: ${formatDisplayDate(bookingData.pickup_date)}
Time: ${formatDisplayTime(bookingData.pickup_time)}

👥 *Passengers:*
${bookingData.adults} Adults, ${bookingData.kids} Kids
Bags: ${bookingData.bags_23kg}×23kg, ${bookingData.bags_15kg}×15kg

💰 *Quoted Fare:* ${formattedFare}
${bookingData.special_notes ? `\n📝 *Notes:* ${bookingData.special_notes}` : ''}

⚡ *Action Required*
Contact customer within 1 hour!`;

    // Generate admin wa.me link
    const adminPhone = "918428297982";
    const adminWaLink = `https://wa.me/${adminPhone}?text=${encodeURIComponent(adminWhatsappMessage)}`;

    return new Response(
      JSON.stringify({ 
        success: true,
        bookingReference: bookingData.booking_reference,
        emailSent: !adminEmailError && !customerEmailError,
        whatsappSent,
        adminWhatsappUrl: adminWaLink,
        totalFare: displayFare
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      }
    );
  } catch (error: any) {
    console.error('Error in send-booking-notification:', error?.message ?? error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
});
