import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { Resend } from "https://esm.sh/resend@4.0.0";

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
      .select("*")
      .eq("id", bookingId)
      .single();

    if (bookingError) throw bookingError;

    // Generate invoice HTML
    const invoiceHtml = generateInvoiceHTML(booking);

    // Send email with invoice
    const { data, error } = await resend.emails.send({
      from: "City Cabs Chennai <booking@cabschennai.in>",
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
  const currentDate = new Date().toLocaleDateString("en-IN");
  const gstAmount = (booking.total_fare * 0.05).toFixed(2);
  const totalWithGST = (booking.total_fare * 1.05).toFixed(2);
  
  // Generate static map URL
  const pickupLoc = typeof booking.pickup_locations === 'string' 
    ? booking.pickup_locations 
    : booking.pickup_locations?.name || '';
  const dropoffLoc = typeof booking.dropoff_locations === 'string' 
    ? booking.dropoff_locations 
    : booking.dropoff_locations?.name || '';
  
  const googleMapsKey = Deno.env.get("GOOGLE_MAPS_API_KEY");
  const mapUrl = googleMapsKey 
    ? `https://maps.googleapis.com/maps/api/staticmap?size=600x300&markers=color:green|label:A|${encodeURIComponent(pickupLoc)}&markers=color:red|label:B|${encodeURIComponent(dropoffLoc)}&path=color:0x0000ff|weight:5|${encodeURIComponent(pickupLoc)}|${encodeURIComponent(dropoffLoc)}&key=${googleMapsKey}`
    : '';

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    @page { 
      size: A4; 
      margin: 20mm; 
    }
    body {
      font-family: Arial, sans-serif;
      font-size: 12pt;
      line-height: 1.6;
      color: #333;
      max-width: 210mm;
      margin: 0 auto;
      padding: 20px;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 3px solid #2563eb;
      padding-bottom: 20px;
      margin-bottom: 30px;
    }
    .logo {
      font-size: 24pt;
      font-weight: bold;
      color: #2563eb;
    }
    .invoice-title {
      font-size: 28pt;
      font-weight: bold;
      color: #1e40af;
    }
    .company-details, .customer-details {
      margin-bottom: 20px;
    }
    .company-details h3, .customer-details h3 {
      color: #2563eb;
      margin-bottom: 10px;
      font-size: 14pt;
    }
    .details-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-bottom: 30px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
    }
    th {
      background-color: #2563eb;
      color: white;
      padding: 12px;
      text-align: left;
      font-weight: bold;
    }
    td {
      padding: 10px 12px;
      border-bottom: 1px solid #e5e7eb;
    }
    .total-row {
      font-weight: bold;
      background-color: #f3f4f6;
    }
    .grand-total {
      background-color: #2563eb;
      color: white;
      font-size: 14pt;
    }
    .map-section {
      margin: 30px 0;
      text-align: center;
    }
    .map-section img {
      max-width: 100%;
      border: 2px solid #e5e7eb;
      border-radius: 8px;
    }
    .footer {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 2px solid #e5e7eb;
      text-align: center;
      font-size: 10pt;
      color: #6b7280;
    }
    .info-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 5px;
    }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="logo">🚕 CITY CABS</div>
      <div style="color: #6b7280; font-size: 10pt;">Chennai's Premium Cab Service</div>
    </div>
      <div style="text-align: right;">
      <div class="invoice-title">TAX INVOICE</div>
      <div style="font-size: 12pt; color: #6b7280;">
        Invoice #: ${escapeHtml(booking.booking_reference)}
      </div>
      <div style="font-size: 10pt; color: #6b7280;">
        Date: ${currentDate}
      </div>
    </div>
  </div>

  <div class="details-grid">
    <div class="company-details">
      <h3>From:</h3>
      <strong>City Cabs Chennai</strong><br>
      Chennai, Tamil Nadu<br>
      Email: booking@cabschennai.in<br>
      Phone: +91 XXXX XXXXXX<br>
      <strong>GSTIN:</strong> XXXXXXXXXXXX
    </div>

    <div class="customer-details">
      <h3>Bill To:</h3>
      <strong>${escapeHtml(booking.customer_name)}</strong><br>
      ${escapeHtml(booking.customer_address) || 'N/A'}<br>
      Email: ${escapeHtml(booking.customer_email)}<br>
      Phone: ${escapeHtml(booking.customer_phone)}
    </div>
  </div>

  <h3 style="color: #2563eb; margin-top: 30px;">Booking Details</h3>
  <table>
    <tr>
      <td><strong>Booking Reference:</strong></td>
      <td>${escapeHtml(booking.booking_reference)}</td>
      <td><strong>Service Type:</strong></td>
      <td style="text-transform: capitalize;">${escapeHtml(booking.service_type?.replace(/_/g, ' '))}</td>
    </tr>
    <tr>
      <td><strong>Pickup Date & Time:</strong></td>
      <td>${escapeHtml(booking.pickup_date)} ${escapeHtml(booking.pickup_time)}</td>
      <td><strong>Distance:</strong></td>
      <td>${escapeHtml(booking.distance_km) || 'N/A'} km</td>
    </tr>
    <tr>
      <td><strong>Pickup Location:</strong></td>
      <td colspan="3">${escapeHtml(pickupLoc)}</td>
    </tr>
    <tr>
      <td><strong>Drop-off Location:</strong></td>
      <td colspan="3">${escapeHtml(dropoffLoc)}</td>
    </tr>
    ${booking.driver_name ? `
    <tr>
      <td><strong>Driver Name:</strong></td>
      <td>${escapeHtml(booking.driver_name)}</td>
      <td><strong>Driver Phone:</strong></td>
      <td>${escapeHtml(booking.driver_phone)}</td>
    </tr>
    ` : ''}
  </table>

  ${mapUrl ? `<div class="map-section">
    <h3 style="color: #2563eb;">Route Map</h3>
    <img src="${mapUrl}" alt="Route Map" />
  </div>` : ''}

  <h3 style="color: #2563eb; margin-top: 30px;">Fare Breakdown</h3>
  <table>
    <thead>
      <tr>
        <th>Description</th>
        <th style="text-align: right;">Amount (₹)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Base Fare</td>
        <td style="text-align: right;">₹${booking.base_fare?.toFixed(2) || '0.00'}</td>
      </tr>
      ${booking.night_surcharge > 0 ? `
      <tr>
        <td>Night Surcharge</td>
        <td style="text-align: right;">₹${booking.night_surcharge.toFixed(2)}</td>
      </tr>
      ` : ''}
      ${booking.extra_baggage_charge > 0 ? `
      <tr>
        <td>Extra Baggage Charge</td>
        <td style="text-align: right;">₹${booking.extra_baggage_charge.toFixed(2)}</td>
      </tr>
      ` : ''}
      ${booking.child_seat_charge > 0 ? `
      <tr>
        <td>Child Seat Charge</td>
        <td style="text-align: right;">₹${booking.child_seat_charge.toFixed(2)}</td>
      </tr>
      ` : ''}
      <tr class="total-row">
        <td>Subtotal</td>
        <td style="text-align: right;">₹${booking.total_fare.toFixed(2)}</td>
      </tr>
      <tr>
        <td>GST (5%)</td>
        <td style="text-align: right;">₹${gstAmount}</td>
      </tr>
      <tr class="grand-total">
        <td><strong>GRAND TOTAL</strong></td>
        <td style="text-align: right;"><strong>₹${totalWithGST}</strong></td>
      </tr>
    </tbody>
  </table>

  <div style="margin-top: 30px; padding: 15px; background-color: #f3f4f6; border-radius: 8px;">
    <strong>Payment Method:</strong> ${booking.payment_method?.toUpperCase() || 'N/A'}<br>
    <strong>Payment Status:</strong> <span style="color: ${booking.payment_status === 'paid' ? '#10b981' : '#f59e0b'}; font-weight: bold;">${booking.payment_status?.toUpperCase() || 'PENDING'}</span>
  </div>

  ${booking.special_notes ? `
  <div style="margin-top: 20px;">
    <strong>Special Notes:</strong><br>
    ${escapeHtml(booking.special_notes)}
  </div>
  ` : ''}

  <div class="footer">
    <strong>Terms & Conditions</strong><br>
    This is a computer-generated invoice and does not require a signature.<br>
    Payment is due within 7 days from the date of invoice.<br>
    For queries, contact: booking@cabschennai.in<br><br>
    <strong>Thank you for choosing City Cabs Chennai!</strong>
  </div>
</body>
</html>
  `;
}
