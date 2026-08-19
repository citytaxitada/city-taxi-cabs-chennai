import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { Resend } from "https://esm.sh/resend@4.0.0";
import { getFrom } from "../_shared/email-sender.ts";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));
const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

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

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  // Verify webhook signature for security
  const signature = req.headers.get('x-webhook-signature');
  const secret = Deno.env.get('WEBHOOK_SECRET');
  
  if (!secret) {
    console.error('WEBHOOK_SECRET not configured');
    return new Response(
      JSON.stringify({ error: 'Server configuration error' }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
  
  if (signature !== secret) {
    console.error('Invalid webhook signature');
    return new Response(
      JSON.stringify({ error: 'Invalid signature' }),
      {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }

  try {

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Get current time + 3 hours
    const now = new Date();
    const threeHoursLater = new Date(now.getTime() + 3 * 60 * 60 * 1000);
    
    const targetDate = threeHoursLater.toISOString().split('T')[0];
    const targetTime = threeHoursLater.toTimeString().split(' ')[0];

    // Find bookings that are 3 hours away and haven't had reminders sent
    const { data: upcomingBookings, error: fetchError } = await supabase
      .from("bookings")
      .select("*")
      .eq("pickup_date", targetDate)
      .gte("pickup_time", targetTime.substring(0, 5))
      .eq("reminder_sent", false)
      .in("status", ["confirmed", "pending"]);

    if (fetchError) {
      throw fetchError;
    }

    const results = [];

    for (const booking of upcomingBookings || []) {
      try {
        const pickupLoc = typeof booking.pickup_locations === 'string' 
          ? booking.pickup_locations 
          : booking.pickup_locations?.name || 'N/A';
        const dropoffLoc = typeof booking.dropoff_locations === 'string' 
          ? booking.dropoff_locations 
          : booking.dropoff_locations?.name || 'N/A';

        // Send reminder to admin
        const { data: emailData, error: emailError } = await resend.emails.send({
          from: getFrom("City Cabs Reminder"),
          to: ["booking@cabschennai.in"],
          subject: `Reminder: Booking ${booking.booking_reference} in 3 hours`,
          html: `
            <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px;">
              <h2 style="color: #2563eb;">🚕 Booking Reminder</h2>
              <p>This is a reminder for an upcoming booking in 3 hours:</p>
              
              <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <h3 style="margin-top: 0;">Booking Details</h3>
                <p><strong>Reference:</strong> ${escapeHtml(booking.booking_reference)}</p>
                <p><strong>Customer:</strong> ${escapeHtml(booking.customer_name)}</p>
                <p><strong>Phone:</strong> ${escapeHtml(booking.customer_phone)}</p>
                <p><strong>Email:</strong> ${escapeHtml(booking.customer_email)}</p>
                <p><strong>Pickup Date & Time:</strong> ${escapeHtml(booking.pickup_date)} at ${escapeHtml(booking.pickup_time)}</p>
                <p><strong>Pickup Location:</strong> ${escapeHtml(pickupLoc)}</p>
                <p><strong>Drop-off Location:</strong> ${escapeHtml(dropoffLoc)}</p>
                <p><strong>Service Type:</strong> ${escapeHtml(booking.service_type?.replace(/_/g, ' '))}</p>
                <p><strong>Total Fare:</strong> ₹${escapeHtml(booking.total_fare?.toString())}</p>
                ${booking.driver_name ? `<p><strong>Driver:</strong> ${escapeHtml(booking.driver_name)} (${escapeHtml(booking.driver_phone)})</p>` : '<p style="color: #ef4444;"><strong>⚠️ No driver assigned yet!</strong></p>'}
              </div>
              
              <p style="color: #6b7280; font-size: 12px;">
                This is an automated reminder sent 3 hours before the scheduled pickup time.
              </p>
            </div>
          `,
        });

        if (emailError) {
          throw emailError;
        }

        // Mark reminder as sent
        await supabase
          .from("bookings")
          .update({ reminder_sent: true })
          .eq("id", booking.id);

        results.push({
          bookingId: booking.id,
          reference: booking.booking_reference,
          success: true,
        });
      } catch (error: any) {
        console.error("Reminder send error:", error?.message ?? error);
        results.push({
          bookingId: booking.id,
          reference: booking.booking_reference,
          success: false,
          error: "Failed to send reminder",
        });
      }
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        processedCount: results.length,
        results 
      }), 
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error: any) {
    console.error("Error in send-booking-reminder function:", error?.message ?? error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
