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

    console.log("WhatsApp message sent to:", cleanPhone);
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
    
    if (!validateUUID(bookingId)) {
      throw new Error('Invalid booking ID format');
    }

    // Initialize Supabase client with service role key
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    
    const supabase = createClient(supabaseUrl, supabaseKey);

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

    // City Cabs logo URL (hosted)
    const logoUrl = "https://cabschennai.in/city-cabs-logo.webp";

    // Send email to admin with City Cabs branding
    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
          <!-- Header with Logo -->
          <div style="background: linear-gradient(90deg, #4285F4 50%, #EA4335 50%); padding: 20px; text-align: center;">
            <img src="${logoUrl}" alt="City Cabs Chennai" style="width: 80px; height: 80px; border-radius: 50%; background: white; padding: 5px;">
            <h1 style="color: white; margin: 10px 0 5px 0; font-size: 24px;">City Cabs Chennai</h1>
            <p style="color: white; margin: 0; font-style: italic; font-size: 14px;">Urban Rides, Seamless Journeys</p>
          </div>
          
          <!-- Booking Reference Banner -->
          <div style="background: #4285F4; color: white; padding: 15px; text-align: center;">
            <h2 style="margin: 0; font-size: 20px;">New Booking Request</h2>
            <p style="margin: 5px 0 0 0; font-size: 24px; font-weight: bold;">${escapeHtml(bookingData.booking_reference)}</p>
          </div>
          
          <!-- Booking Details -->
          <div style="padding: 20px;">
            <table style="border-collapse: collapse; width: 100%;">
              <tr style="background: #f8f9fa;">
                <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold; color: #4285F4;">Customer Name</td>
                <td style="padding: 12px; border: 1px solid #dee2e6;">${escapeHtml(bookingData.customer_name)}</td>
              </tr>
              <tr>
                <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold; color: #4285F4;">Phone</td>
                <td style="padding: 12px; border: 1px solid #dee2e6;">${escapeHtml(bookingData.customer_phone)}</td>
              </tr>
              <tr style="background: #f8f9fa;">
                <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold; color: #4285F4;">Email</td>
                <td style="padding: 12px; border: 1px solid #dee2e6;">${escapeHtml(bookingData.customer_email)}</td>
              </tr>
              <tr>
                <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold; color: #4285F4;">Service Type</td>
                <td style="padding: 12px; border: 1px solid #dee2e6;">${escapeHtml(bookingData.service_type.replace(/_/g, ' '))}</td>
              </tr>
              <tr style="background: #f8f9fa;">
                <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold; color: #4285F4;">Vehicle</td>
                <td style="padding: 12px; border: 1px solid #dee2e6;">${escapeHtml(bookingData.vehicles?.name || 'Not specified')}</td>
              </tr>
              <tr>
                <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold; color: #4285F4;">Pickup</td>
                <td style="padding: 12px; border: 1px solid #dee2e6;">${escapeHtml(pickupText)}</td>
              </tr>
              <tr style="background: #f8f9fa;">
                <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold; color: #4285F4;">Drop-off</td>
                <td style="padding: 12px; border: 1px solid #dee2e6;">${escapeHtml(dropoffText)}</td>
              </tr>
              <tr>
                <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold; color: #4285F4;">Date & Time</td>
                <td style="padding: 12px; border: 1px solid #dee2e6;">${escapeHtml(bookingData.pickup_date)} at ${escapeHtml(bookingData.pickup_time)}</td>
              </tr>
              <tr style="background: #f8f9fa;">
                <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold; color: #4285F4;">Passengers</td>
                <td style="padding: 12px; border: 1px solid #dee2e6;">${bookingData.adults} Adults, ${bookingData.kids} Kids</td>
              </tr>
              <tr>
                <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold; color: #4285F4;">Baggage</td>
                <td style="padding: 12px; border: 1px solid #dee2e6;">${bookingData.bags_23kg} x 23kg, ${bookingData.bags_15kg} x 15kg</td>
              </tr>
              <tr style="background: linear-gradient(90deg, #4285F4 0%, #EA4335 100%);">
                <td style="padding: 15px; border: 1px solid #dee2e6; font-weight: bold; color: white;">Total Quote</td>
                <td style="padding: 15px; border: 1px solid #dee2e6; font-size: 24px; font-weight: bold; color: white;">₹${bookingData.total_fare}</td>
              </tr>
              ${bookingData.special_notes ? `
              <tr style="background: #fff3cd;">
                <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold; color: #856404;">Special Notes</td>
                <td style="padding: 12px; border: 1px solid #dee2e6; color: #856404;">${escapeHtml(bookingData.special_notes)}</td>
              </tr>
              ` : ''}
            </table>
          </div>
          
          <!-- Action Required -->
          <div style="background: #EA4335; color: white; padding: 15px; text-align: center;">
            <p style="margin: 0; font-weight: bold;">⚡ Action Required: Contact customer within 1 hour!</p>
          </div>
          
          <!-- Footer -->
          <div style="background: #f8f9fa; padding: 15px; text-align: center; font-size: 12px; color: #666;">
            <p style="margin: 0;">City Cabs Chennai | +91-84282-97982 | booking@cabschennai.in</p>
            <p style="margin: 5px 0 0 0;">https://cabschennai.in</p>
          </div>
        </div>
      </body>
      </html>
    `;

    // Send to admin
    const { error: adminEmailError } = await resend.emails.send({
      from: "City Cabs Chennai <booking@cabschennai.in>",
      to: ["booking@cabschennai.in"],
      subject: `New Booking #${bookingData.booking_reference} - ${bookingData.customer_name}`,
      html: emailHtml,
    });

    if (adminEmailError) {
      console.error('Admin email error:', adminEmailError);
    }

    // Send confirmation to customer with City Cabs branding
    const customerEmailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
          <!-- Header with Logo -->
          <div style="background: linear-gradient(90deg, #4285F4 50%, #EA4335 50%); padding: 20px; text-align: center;">
            <img src="${logoUrl}" alt="City Cabs Chennai" style="width: 80px; height: 80px; border-radius: 50%; background: white; padding: 5px;">
            <h1 style="color: white; margin: 10px 0 5px 0; font-size: 24px;">City Cabs Chennai</h1>
            <p style="color: white; margin: 0; font-style: italic; font-size: 14px;">Urban Rides, Seamless Journeys</p>
          </div>
          
          <!-- Confirmation Banner -->
          <div style="background: #34A853; color: white; padding: 20px; text-align: center;">
            <h2 style="margin: 0; font-size: 24px;">✓ Booking Confirmed!</h2>
            <p style="margin: 10px 0 0 0; font-size: 28px; font-weight: bold;">${escapeHtml(bookingData.booking_reference)}</p>
          </div>
          
          <!-- Greeting -->
          <div style="padding: 20px 20px 10px 20px;">
            <p style="margin: 0; font-size: 16px;">Dear <strong>${escapeHtml(bookingData.customer_name)}</strong>,</p>
            <p style="margin: 10px 0; color: #666;">Thank you for booking with City Cabs Chennai! Your booking has been confirmed.</p>
          </div>
          
          <!-- Booking Details -->
          <div style="padding: 0 20px 20px 20px;">
            <table style="border-collapse: collapse; width: 100%;">
              <tr style="background: #4285F4; color: white;">
                <td colspan="2" style="padding: 10px; font-weight: bold;">Trip Details</td>
              </tr>
              <tr style="background: #f8f9fa;">
                <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold;">Service Type</td>
                <td style="padding: 12px; border: 1px solid #dee2e6;">${escapeHtml(bookingData.service_type.replace(/_/g, ' '))}</td>
              </tr>
              <tr>
                <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold;">Vehicle</td>
                <td style="padding: 12px; border: 1px solid #dee2e6;">${escapeHtml(bookingData.vehicles?.name || 'Will be assigned')}</td>
              </tr>
              <tr style="background: #f8f9fa;">
                <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold;">Pickup</td>
                <td style="padding: 12px; border: 1px solid #dee2e6;">${escapeHtml(pickupText)}</td>
              </tr>
              <tr>
                <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold;">Drop-off</td>
                <td style="padding: 12px; border: 1px solid #dee2e6;">${escapeHtml(dropoffText)}</td>
              </tr>
              <tr style="background: #f8f9fa;">
                <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold;">Date & Time</td>
                <td style="padding: 12px; border: 1px solid #dee2e6;">${escapeHtml(bookingData.pickup_date)} at ${escapeHtml(bookingData.pickup_time)}</td>
              </tr>
              <tr>
                <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold;">Passengers</td>
                <td style="padding: 12px; border: 1px solid #dee2e6;">${bookingData.adults} Adults, ${bookingData.kids} Kids</td>
              </tr>
              <tr style="background: linear-gradient(90deg, #4285F4, #EA4335); color: white;">
                <td style="padding: 15px; border: 1px solid #dee2e6; font-weight: bold;">Estimated Fare</td>
                <td style="padding: 15px; border: 1px solid #dee2e6; font-size: 24px; font-weight: bold;">₹${bookingData.total_fare}</td>
              </tr>
            </table>
          </div>

          <!-- What's Next -->
          <div style="background: #f8f9fa; padding: 20px; margin: 0 20px 20px 20px; border-radius: 8px; border-left: 4px solid #4285F4;">
            <h3 style="margin: 0 0 10px 0; color: #4285F4;">What's Next?</h3>
            <ul style="margin: 0; padding-left: 20px; color: #666;">
              <li>Our team will contact you within 1 hour to confirm</li>
              <li>Driver details will be shared before your pickup</li>
              <li>Keep your booking reference handy</li>
            </ul>
          </div>

          <!-- Contact Us -->
          <div style="background: #EA4335; color: white; padding: 20px; text-align: center;">
            <h3 style="margin: 0 0 10px 0;">Need Help?</h3>
            <p style="margin: 5px 0;">📧 booking@cabschennai.in</p>
            <p style="margin: 5px 0;">📞 +91-84282-97982</p>
            <p style="margin: 10px 0 0 0;">
              <a href="https://wa.me/918428297982" style="color: white; text-decoration: underline;">💬 WhatsApp Us</a>
            </p>
          </div>
          
          <!-- Footer -->
          <div style="padding: 20px; text-align: center; font-size: 12px; color: #666;">
            <p style="margin: 0;">Thank you for choosing City Cabs Chennai!</p>
            <p style="margin: 5px 0;">🌐 <a href="https://cabschennai.in" style="color: #4285F4;">cabschennai.in</a></p>
          </div>
        </div>
      </body>
      </html>
    `;

    const { error: customerEmailError } = await resend.emails.send({
      from: "City Cabs Chennai <booking@cabschennai.in>",
      to: [bookingData.customer_email],
      subject: `Booking Confirmed - ${bookingData.booking_reference}`,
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
Date: ${bookingData.pickup_date}
Time: ${bookingData.pickup_time}

🚗 Vehicle: ${bookingData.vehicles?.name || 'Will be assigned'}
👥 Passengers: ${bookingData.adults} Adults, ${bookingData.kids} Kids
💰 Estimated Fare: ₹${bookingData.total_fare}

📞 We'll contact you within 1 hour to confirm.

Need help? Reply to this message!

🌐 https://cabschennai.in`;

    const whatsappSent = await sendWhatsAppMessage(bookingData.customer_phone, customerWhatsappMessage);

    // Format WhatsApp message for admin (fallback wa.me link)
    const adminWhatsappMessage = `🚖 *New Booking Request*

📋 *Booking Details*
━━━━━━━━━━━━━━━━
Reference: *${bookingData.booking_reference}*
Service: ${bookingData.service_type.replace(/_/g, ' ')}
Vehicle: ${bookingData.vehicles?.name || 'Not specified'}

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

    // Generate WhatsApp URLs (fallback)
    const customerWhatsappUrl = `https://wa.me/${bookingData.customer_phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi ${bookingData.customer_name}, your booking ${bookingData.booking_reference} is confirmed!`)}`;
    
    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Notifications sent successfully",
        bookingReference: bookingData.booking_reference,
        whatsappMessage: adminWhatsappMessage,
        customerWhatsappUrl,
        whatsappApiSent: whatsappSent
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error: any) {
    console.error("Notification error:", error);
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
