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

    // Send email to admin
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
          <td style="padding: 10px; border: 1px solid #ddd;">${escapeHtml(bookingData.vehicles?.name || 'Not specified')}</td>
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

    // Send to admin - UPDATED EMAIL ADDRESS
    const { error: adminEmailError } = await resend.emails.send({
      from: "City Cabs Chennai <booking@cabschennai.in>",
      to: ["booking@cabschennai.in"],
      subject: `New Booking #${bookingData.booking_reference} - ${bookingData.customer_name}`,
      html: emailHtml,
    });

    if (adminEmailError) {
      console.error('Admin email error:', adminEmailError);
    }

    // Send confirmation to customer
    const customerEmailHtml = `
      <h2>Booking Confirmation - ${escapeHtml(bookingData.booking_reference)}</h2>
      <p>Dear ${escapeHtml(bookingData.customer_name)},</p>
      <p>Thank you for booking with City Cabs Chennai! Your booking has been confirmed.</p>
      
      <table style="border-collapse: collapse; width: 100%; max-width: 600px; margin: 20px 0;">
        <tr style="background: #f5f5f5;">
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Booking Reference</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${escapeHtml(bookingData.booking_reference)}</td>
        </tr>
        <tr>
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Service Type</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${escapeHtml(bookingData.service_type.replace(/_/g, ' '))}</td>
        </tr>
        <tr style="background: #f5f5f5;">
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Vehicle</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${escapeHtml(bookingData.vehicles?.name || 'Not specified')}</td>
        </tr>
        <tr>
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Pickup</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${escapeHtml(pickupText)}</td>
        </tr>
        <tr style="background: #f5f5f5;">
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Drop-off</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${escapeHtml(dropoffText)}</td>
        </tr>
        <tr>
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Date & Time</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${escapeHtml(bookingData.pickup_date)} at ${escapeHtml(bookingData.pickup_time)}</td>
        </tr>
        <tr style="background: #f5f5f5;">
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Passengers</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${bookingData.adults} Adults, ${bookingData.kids} Kids</td>
        </tr>
        <tr>
          <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Estimated Fare</td>
          <td style="padding: 10px; border: 1px solid #ddd; font-size: 18px; font-weight: bold; color: #0066cc;">₹${bookingData.total_fare}</td>
        </tr>
      </table>

      <p style="margin-top: 20px;">
        <strong>What's Next?</strong><br>
        • Our team will contact you within 1 hour to confirm<br>
        • Driver details will be shared before your pickup<br>
        • Keep your booking reference handy
      </p>

      <p style="margin-top: 20px;">
        <strong>Contact Us:</strong><br>
        Email: booking@cabschennai.in<br>
        Phone: +91-84282-97982<br>
        WhatsApp: <a href="https://wa.me/918428297982">Click to Chat</a>
      </p>

      <p style="margin-top: 20px; color: #666;">
        Thank you for choosing City Cabs Chennai!
      </p>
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
