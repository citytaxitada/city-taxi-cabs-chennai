import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { Resend } from "https://esm.sh/resend@4.0.0";
import { getFrom } from "../_shared/email-sender.ts";
import { checkFareFloor, isFareConsistent } from "../_shared/fareFloor.ts";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));
const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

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

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Verify JWT token
    const authHeader = req.headers.get('authorization');
    if (!authHeader) {
      throw new Error('Missing authorization header');
    }

    const { bookingId } = await req.json();
    
    if (!validateUUID(bookingId)) {
      throw new Error('Invalid booking ID format');
    }
    
    const token = authHeader.replace('Bearer ', '');
    
    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      global: { headers: { Authorization: `Bearer ${token}` } }
    });

    // Verify user has admin/manager role
    const { data: { user } } = await supabase.auth.getUser(token);
    if (!user) {
      throw new Error('Unauthorized');
    }

    const { data: userRole } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id)
      .maybeSingle();

    if (!userRole || !['admin', 'manager'].includes(userRole.role)) {
      throw new Error('Insufficient permissions');
    }

    // Fetch booking details
    const { data: booking, error: bookingError } = await supabase
      .from("bookings")
      .select("*, vehicles(vehicle_type)")
      .eq("id", bookingId)
      .single();

    if (bookingError) throw bookingError;

    // The stored fare was typed into the public booking form. Invoice it only
    // once staff have saved the booking (fare_confirmed_at) or it matches the
    // published tariff for the trip.
    if (!booking.fare_confirmed_at) {
      const veh = booking.vehicles;
      const verified = isFareConsistent(booking) && (await checkFareFloor({
        service_type: booking.service_type,
        vehicle_type: Array.isArray(veh) ? veh[0]?.vehicle_type : veh?.vehicle_type,
        pickup_locations: booking.pickup_locations,
        dropoff_locations: booking.dropoff_locations,
        total_fare: Number(booking.total_fare) || 0,
        pickup_date: booking.pickup_date,
        special_notes: booking.special_notes,
      })).ok;
      if (!verified) {
        return new Response(
          JSON.stringify({ error: "The fare on this booking is not confirmed. Open the booking, check the fare and save it before sending the invoice." }),
          { status: 422, headers: { ...corsHeaders, "Content-Type": "application/json" } },
        );
      }
    }

    // Generate invoice HTML
    const invoiceHtml = generateInvoiceHTML(booking);

    // Send email with invoice
    const { data, error } = await resend.emails.send({
      from: getFrom("City Cabs Chennai"),
      to: [booking.customer_email],
      subject: `Tax Invoice - Booking ${booking.booking_reference}`,
      html: invoiceHtml,
    });

    if (error) throw error;

    // Mark invoice as sent
    await supabase
      .from("bookings")
      .update({ 
        invoice_sent: true,
        invoice_sent_at: new Date().toISOString()
      })
      .eq("id", bookingId);

    return new Response(JSON.stringify({ success: true, data }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error: any) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: error.message.includes('Unauthorized') || error.message.includes('permissions') ? 403 : 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});

function generateInvoiceHTML(booking: any): string {
  const currentDate = new Date().toLocaleDateString("en-IN", {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  const gstAmount = (booking.total_fare * 0.05).toFixed(2);
  const totalWithGST = (booking.total_fare * 1.05).toFixed(2);
  
  // Extract pickup and dropoff locations
  const pickupLoc = Array.isArray(booking.pickup_locations) 
    ? booking.pickup_locations[0]?.value || booking.pickup_locations[0]?.name || ''
    : typeof booking.pickup_locations === 'string' 
      ? booking.pickup_locations 
      : booking.pickup_locations?.name || '';
      
  const dropoffLoc = Array.isArray(booking.dropoff_locations) 
    ? booking.dropoff_locations[booking.dropoff_locations.length - 1]?.value || booking.dropoff_locations[0]?.name || ''
    : typeof booking.dropoff_locations === 'string' 
      ? booking.dropoff_locations 
      : booking.dropoff_locations?.name || '';
  
  // Generate static map URL with route
  const googleMapsKey = Deno.env.get("GOOGLE_MAPS_API_KEY");
  const mapUrl = googleMapsKey 
    ? `https://maps.googleapis.com/maps/api/staticmap?size=580x280&scale=2&maptype=roadmap&markers=color:0x4285F4|label:A|${encodeURIComponent(pickupLoc)}&markers=color:0xEA4335|label:B|${encodeURIComponent(dropoffLoc)}&path=color:0x4285F4|weight:4|${encodeURIComponent(pickupLoc)}|${encodeURIComponent(dropoffLoc)}&key=${googleMapsKey}`
    : '';

  // Format pickup date
  const pickupDateFormatted = booking.pickup_date 
    ? new Date(booking.pickup_date).toLocaleDateString('en-IN', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })
    : 'N/A';

  // Format time to 12-hour
  const formatTime = (time: string) => {
    if (!time) return '';
    const [hours, minutes] = time.split(':');
    const h = parseInt(hours);
    const period = h >= 12 ? 'PM' : 'AM';
    const displayHour = h % 12 || 12;
    return `${displayHour}:${minutes} ${period}`;
  };

  const paymentStatusColor = booking.payment_status === 'paid' ? '#10b981' : '#f59e0b';
  const paymentStatusBg = booking.payment_status === 'paid' ? '#d1fae5' : '#fef3c7';

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tax Invoice - ${escapeHtml(booking.booking_reference)}</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f3f4f6; line-height: 1.6;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f3f4f6; padding: 20px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
          
          <!-- Header with Gradient and Logo -->
          <tr>
            <td style="background: linear-gradient(135deg, #4285F4 0%, #EA4335 100%); padding: 30px; text-align: center;">
              <img src="https://cabschennai.in/city-cabs-logo-512.png" alt="City Cabs Chennai" width="80" height="80" style="border-radius: 12px; background: white; padding: 8px; box-shadow: 0 4px 15px rgba(0,0,0,0.2);" />
              <h1 style="color: white; margin: 15px 0 5px; font-size: 28px; font-weight: 700; text-shadow: 0 2px 4px rgba(0,0,0,0.2);">TAX INVOICE</h1>
              <p style="color: rgba(255,255,255,0.95); font-size: 14px; margin: 5px 0;">Invoice #: <strong>${escapeHtml(booking.booking_reference)}</strong></p>
              <p style="color: rgba(255,255,255,0.85); font-size: 12px; margin: 5px 0;">Generated on ${currentDate}</p>
            </td>
          </tr>

          <!-- Company & Customer Info Cards -->
          <tr>
            <td style="padding: 25px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <!-- From Card -->
                  <td width="48%" valign="top" style="background: linear-gradient(135deg, #eff6ff, #dbeafe); border-left: 4px solid #4285F4; padding: 18px; border-radius: 10px;">
                    <p style="margin: 0 0 8px; font-size: 11px; color: #4285F4; text-transform: uppercase; font-weight: 700; letter-spacing: 1px;">From</p>
                    <p style="margin: 0; font-size: 16px; font-weight: 700; color: #1e3a5f;">City Cabs Chennai</p>
                    <p style="margin: 5px 0 0; font-size: 12px; color: #64748b; line-height: 1.5;">
                      Chennai, Tamil Nadu<br>
                      📧 booking@cabschennai.in<br>
                      📞 +91-8428297982
                    </p>
                  </td>
                  <td width="4%"></td>
                  <!-- To Card -->
                  <td width="48%" valign="top" style="background: linear-gradient(135deg, #fef3f2, #fee2e2); border-left: 4px solid #EA4335; padding: 18px; border-radius: 10px;">
                    <p style="margin: 0 0 8px; font-size: 11px; color: #EA4335; text-transform: uppercase; font-weight: 700; letter-spacing: 1px;">Bill To</p>
                    <p style="margin: 0; font-size: 16px; font-weight: 700; color: #1e3a5f;">${escapeHtml(booking.customer_name)}</p>
                    <p style="margin: 5px 0 0; font-size: 12px; color: #64748b; line-height: 1.5;">
                      📧 ${escapeHtml(booking.customer_email)}<br>
                      📞 ${escapeHtml(booking.customer_phone)}
                      ${booking.customer_address ? `<br>📍 ${escapeHtml(booking.customer_address)}` : ''}
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Booking Details Card -->
          <tr>
            <td style="padding: 0 25px 25px;">
              <div style="background: linear-gradient(135deg, #f8fafc, #f1f5f9); border-radius: 12px; padding: 20px; border: 1px solid #e2e8f0;">
                <p style="margin: 0 0 15px; font-size: 16px; font-weight: 700; color: #4285F4;">📋 Booking Details</p>
                <table width="100%" cellpadding="8" cellspacing="0" style="font-size: 13px;">
                  <tr>
                    <td style="color: #64748b; border-bottom: 1px solid #e2e8f0;">Booking Reference</td>
                    <td style="font-weight: 600; color: #1e3a5f; border-bottom: 1px solid #e2e8f0;">${escapeHtml(booking.booking_reference)}</td>
                  </tr>
                  <tr>
                    <td style="color: #64748b; border-bottom: 1px solid #e2e8f0;">Service Type</td>
                    <td style="font-weight: 600; color: #1e3a5f; text-transform: capitalize; border-bottom: 1px solid #e2e8f0;">${escapeHtml(booking.service_type?.replace(/_/g, ' '))}</td>
                  </tr>
                  <tr>
                    <td style="color: #64748b; border-bottom: 1px solid #e2e8f0;">📅 Pickup Date</td>
                    <td style="font-weight: 600; color: #1e3a5f; border-bottom: 1px solid #e2e8f0;">${pickupDateFormatted} at ${formatTime(booking.pickup_time)}</td>
                  </tr>
                  <tr>
                    <td style="color: #64748b; border-bottom: 1px solid #e2e8f0;">📍 Pickup Location</td>
                    <td style="font-weight: 600; color: #1e3a5f; border-bottom: 1px solid #e2e8f0;">${escapeHtml(pickupLoc)}</td>
                  </tr>
                  <tr>
                    <td style="color: #64748b; border-bottom: 1px solid #e2e8f0;">📍 Drop Location</td>
                    <td style="font-weight: 600; color: #1e3a5f; border-bottom: 1px solid #e2e8f0;">${escapeHtml(dropoffLoc)}</td>
                  </tr>
                  ${booking.driver_name ? `
                  <tr>
                    <td style="color: #64748b; border-bottom: 1px solid #e2e8f0;">🚗 Driver</td>
                    <td style="font-weight: 600; color: #1e3a5f; border-bottom: 1px solid #e2e8f0;">${escapeHtml(booking.driver_name)} (${escapeHtml(booking.driver_phone)})</td>
                  </tr>
                  ` : ''}
                  <tr>
                    <td style="color: #64748b;">👥 Passengers</td>
                    <td style="font-weight: 600; color: #1e3a5f;">${booking.adults || 1} Adults, ${booking.kids || 0} Kids</td>
                  </tr>
                </table>
              </div>
            </td>
          </tr>

          ${mapUrl ? `
          <!-- Route Map Section -->
          <tr>
            <td style="padding: 0 25px 25px;">
              <div style="border: 3px solid #4285F4; border-radius: 12px; overflow: hidden;">
                <p style="margin: 0; padding: 12px 15px; background: linear-gradient(135deg, #4285F4, #3b82f6); color: white; font-size: 14px; font-weight: 700; text-align: center;">
                  📍 Route Map
                </p>
                <img src="${mapUrl}" alt="Route Map" style="width: 100%; display: block;" />
                <div style="background: linear-gradient(135deg, #eff6ff, #dbeafe); padding: 15px; text-align: center;">
                  <p style="margin: 0; font-size: 20px; font-weight: 700; color: #1e3a5f;">
                    📏 Distance: ${booking.distance_km || 'N/A'} km
                  </p>
                </div>
              </div>
            </td>
          </tr>
          ` : ''}

          <!-- Fare Breakdown Table -->
          <tr>
            <td style="padding: 0 25px 25px;">
              <table width="100%" cellpadding="0" cellspacing="0" style="border-radius: 12px; overflow: hidden; border: 1px solid #e2e8f0;">
                <thead>
                  <tr>
                    <th style="background: linear-gradient(135deg, #4285F4, #3b82f6); color: white; padding: 14px 18px; text-align: left; font-size: 14px; font-weight: 600;">Description</th>
                    <th style="background: linear-gradient(135deg, #4285F4, #3b82f6); color: white; padding: 14px 18px; text-align: right; font-size: 14px; font-weight: 600;">Amount (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style="padding: 12px 18px; border-bottom: 1px solid #e2e8f0; color: #374151;">Base Fare</td>
                    <td style="padding: 12px 18px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: 600; color: #1e3a5f;">₹${(booking.base_fare || 0).toFixed(2)}</td>
                  </tr>
                  ${booking.night_surcharge > 0 ? `
                  <tr>
                    <td style="padding: 12px 18px; border-bottom: 1px solid #e2e8f0; color: #374151;">Night Surcharge</td>
                    <td style="padding: 12px 18px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: 600; color: #1e3a5f;">₹${booking.night_surcharge.toFixed(2)}</td>
                  </tr>
                  ` : ''}
                  ${booking.extra_baggage_charge > 0 ? `
                  <tr>
                    <td style="padding: 12px 18px; border-bottom: 1px solid #e2e8f0; color: #374151;">Extra Baggage Charge</td>
                    <td style="padding: 12px 18px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: 600; color: #1e3a5f;">₹${booking.extra_baggage_charge.toFixed(2)}</td>
                  </tr>
                  ` : ''}
                  ${booking.child_seat_charge > 0 ? `
                  <tr>
                    <td style="padding: 12px 18px; border-bottom: 1px solid #e2e8f0; color: #374151;">Legacy Charge</td>
                    <td style="padding: 12px 18px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: 600; color: #1e3a5f;">₹${booking.child_seat_charge.toFixed(2)}</td>
                  </tr>
                  ` : ''}
                  <tr style="background: #f8fafc;">
                    <td style="padding: 12px 18px; border-bottom: 1px solid #e2e8f0; color: #374151; font-weight: 600;">Subtotal</td>
                    <td style="padding: 12px 18px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: 700; color: #1e3a5f;">₹${booking.total_fare.toFixed(2)}</td>
                  </tr>
                  <tr>
                    <td style="padding: 12px 18px; border-bottom: 1px solid #e2e8f0; color: #374151;">GST (5%)</td>
                    <td style="padding: 12px 18px; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: 600; color: #1e3a5f;">₹${gstAmount}</td>
                  </tr>
                  <tr style="background: linear-gradient(135deg, #4285F4, #EA4335);">
                    <td style="padding: 16px 18px; color: white; font-size: 16px; font-weight: 700;">GRAND TOTAL</td>
                    <td style="padding: 16px 18px; text-align: right; color: white; font-size: 20px; font-weight: 800;">₹${totalWithGST}</td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>

          <!-- Payment Status Badge -->
          <tr>
            <td style="padding: 0 25px 25px;">
              <div style="background: ${paymentStatusBg}; border-left: 4px solid ${paymentStatusColor}; border-radius: 10px; padding: 18px;">
                <table width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td>
                      <p style="margin: 0 0 5px; font-size: 12px; color: #64748b;">Payment Method</p>
                      <p style="margin: 0; font-size: 16px; font-weight: 700; color: #1e3a5f; text-transform: uppercase;">${escapeHtml(booking.payment_method || 'N/A')}</p>
                    </td>
                    <td style="text-align: right;">
                      <span style="display: inline-block; background: ${paymentStatusColor}; color: white; padding: 8px 20px; border-radius: 20px; font-size: 14px; font-weight: 700; text-transform: uppercase;">
                        ${escapeHtml(booking.payment_status || 'PENDING')}
                      </span>
                    </td>
                  </tr>
                </table>
              </div>
            </td>
          </tr>

          ${booking.special_notes ? `
          <!-- Special Notes -->
          <tr>
            <td style="padding: 0 25px 25px;">
              <div style="background: #fefce8; border-left: 4px solid #eab308; border-radius: 10px; padding: 15px;">
                <p style="margin: 0 0 5px; font-size: 12px; color: #854d0e; font-weight: 700;">📝 Special Notes</p>
                <p style="margin: 0; font-size: 13px; color: #713f12;">${escapeHtml(booking.special_notes)}</p>
              </div>
            </td>
          </tr>
          ` : ''}

          <!-- Footer -->
          <tr>
            <td style="background: linear-gradient(135deg, #1e3a5f, #1e40af); padding: 25px; text-align: center;">
              <p style="margin: 0 0 10px; font-size: 10px; color: rgba(255,255,255,0.8); line-height: 1.6;">
                <strong>Terms & Conditions:</strong> This is a computer-generated invoice. Payment is due within 7 days from the date of invoice.
              </p>
              <p style="margin: 0 0 15px; font-size: 11px; color: rgba(255,255,255,0.9);">
                For queries, contact: <a href="mailto:booking@cabschennai.in" style="color: #93c5fd; text-decoration: none;">booking@cabschennai.in</a> | 📞 +91-8428297982
              </p>
              <p style="margin: 0; font-size: 16px; font-weight: 700; color: white;">
                🙏 Thank you for choosing City Cabs Chennai!
              </p>
              <p style="margin: 10px 0 0; font-size: 11px; color: rgba(255,255,255,0.7);">
                Safe Travels • Pre-booked rides 24/7 • Human support 05:00–22:00 IST
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}
