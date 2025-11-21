import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { Resend } from "https://esm.sh/resend@4.0.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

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
  special_notes: string;
  pickup_locations: any[];
  dropoff_locations: any[];
  vehicles: {
    name: string;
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

    const requestBody = await req.json();
    const bookingId = requestBody.booking?.id || requestBody.bookingId;
    
    if (!validateUUID(bookingId)) {
      throw new Error('Invalid booking ID format');
    }

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const token = authHeader.replace('Bearer ', '');
    
    const supabase = createClient(supabaseUrl, supabaseKey, {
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
      .select(`
        *,
        vehicles (name)
      `)
      .eq("id", bookingId)
      .single();

    if (bookingError || !booking) {
      throw new Error(`Failed to fetch booking: ${bookingError?.message || 'Not found'}`);
    }

    const bookingData = booking as unknown as BookingData;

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

    // Send email
    const emailHtml = `
      <h2>New Booking Request - ${escapeHtml(bookingData.booking_reference)}</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
        <tr style="background: #f5f5f5;">
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Booking Reference</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${escapeHtml(bookingData.booking_reference)}</td>
        </tr>
        <tr>
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Customer Name</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${escapeHtml(bookingData.customer_name)}</td>
        </tr>
        <tr style="background: #f5f5f5;">
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Phone</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${escapeHtml(bookingData.customer_phone)}</td>
        </tr>
        <tr>
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Email</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${escapeHtml(bookingData.customer_email)}</td>
        </tr>
        <tr style="background: #f5f5f5;">
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Service Type</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${escapeHtml(bookingData.service_type.replace(/_/g, ' '))}</td>
        </tr>
        <tr>
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Vehicle</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${escapeHtml(bookingData.vehicles.name)}</td>
        </tr>
        <tr style="background: #f5f5f5;">
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Pickup</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${escapeHtml(pickupText)}</td>
        </tr>
        <tr>
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Drop-off</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${escapeHtml(dropoffText)}</td>
        </tr>
        <tr style="background: #f5f5f5;">
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Date & Time</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${escapeHtml(bookingData.pickup_date)} at ${escapeHtml(bookingData.pickup_time)}</td>
        </tr>
        <tr>
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Passengers</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${bookingData.adults} Adults, ${bookingData.kids} Kids</td>
        </tr>
        <tr style="background: #f5f5f5;">
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Baggage</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${bookingData.bags_23kg} x 23kg, ${bookingData.bags_15kg} x 15kg</td>
        </tr>
        <tr>
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Total Quote</td>
          <td style="padding: 10px; border: 1px solid #ddd; font-size: 18px; font-weight: bold; color: #0066cc;">₹${bookingData.total_fare}</td>
        </tr>
        ${bookingData.special_notes ? `
        <tr style="background: #f5f5f5;">
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Special Notes</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${escapeHtml(bookingData.special_notes)}</td>
        </tr>
        ` : ''}
      </table>
      <p style="margin-top: 20px; color: #666;">
        <strong>Action Required:</strong> Contact the customer within 1 hour to confirm booking and assign driver.
      </p>
    `;

    const { error: emailError } = await resend.emails.send({
      from: "City Cabs Chennai <booking@citycabs.in>",
      to: ["booking@citycabs.in"],
      subject: `New Booking #${bookingData.booking_reference} - ${bookingData.customer_name}`,
      html: emailHtml,
    });

    if (emailError) {
      throw emailError;
    }

    // Format WhatsApp message
    const whatsappMessage = `🚖 *New Booking Request*

📋 *Booking Details*
━━━━━━━━━━━━━━━━
Reference: *${bookingData.booking_reference}*
Service: ${bookingData.service_type.replace(/_/g, ' ')}
Vehicle: ${bookingData.vehicles.name}

👤 *Customer*
━━━━━━━━━━━━━━━━
Name: ${bookingData.customer_name}
Phone: ${bookingData.customer_phone}
Email: ${bookingData.customer_email}

📍 *Trip*
━━━━━━━━━━━━━━━━
From: ${pickupText}
To: ${dropoffText}
Date: ${bookingData.pickup_date}
Time: ${bookingData.pickup_time}

👥 *Passengers*
━━━━━━━━━━━━━━━━
Adults: ${bookingData.adults} | Kids: ${bookingData.kids}
Baggage: ${bookingData.bags_23kg} x 23kg, ${bookingData.bags_15kg} x 15kg

💰 *Quote*: ₹${bookingData.total_fare}

${bookingData.special_notes ? `📝 *Notes*: ${bookingData.special_notes}\n` : ''}
⚡ *Action*: Confirm within 1 hour!`;

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Notifications sent successfully",
        bookingReference: bookingData.booking_reference,
        whatsappMessage
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({ 
        error: error.message || "Unknown error occurred"
      }),
      {
        status: error.message.includes('Unauthorized') || error.message.includes('permissions') ? 403 : 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
