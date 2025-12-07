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
        vehicles (name, vehicle_type)
      `)
      .eq("id", bookingId)
      .single();

    if (bookingError || !booking) {
      throw new Error(`Failed to fetch booking: ${bookingError?.message || 'Not found'}`);
    }

    const bookingData = booking as unknown as BookingData;

    // SECURITY: Prevent abuse by checking booking age and notification status
    const createdAt = new Date(bookingData.created_at);
    const now = new Date();
    const bookingAgeMinutes = (now.getTime() - createdAt.getTime()) / (1000 * 60);
    const maxAgeMinutes = 10; // Only allow notifications for bookings created within 10 minutes

    // Check if notification was already sent
    if (booking.email_sent_at) {
      console.log("Notification already sent for booking:", bookingId);
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: "Notification already sent for this booking" 
        }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Check booking age to prevent abuse on old bookings
    if (bookingAgeMinutes > maxAgeMinutes) {
      console.warn("Rejected notification request for old booking:", bookingId, "Age:", bookingAgeMinutes, "minutes");
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: "Notification window expired" 
        }),
        { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } }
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

    // City Cabs new logo URL (hosted on live site)
    const logoUrl = "https://cabschennai.in/city-cabs-logo-new.webp";
    
    // Calculate total fare - use total_fare or fallback to base_fare
    const displayFare = bookingData.total_fare > 0 ? bookingData.total_fare : bookingData.base_fare;
    const formattedFare = formatCurrency(displayFare);

    // Service type display name
    const serviceTypeNames: Record<string, string> = {
      'outstation_oneway': 'Outstation One-Way',
      'airport_transfer': 'Airport Transfer',
      'fullday': 'Full Day Rental',
      'halfday': 'Half Day Rental'
    };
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
      from: "City Cabs Chennai <booking@cabschennai.in>",
      to: ["booking@cabschennai.in"],
      subject: `🚨 New Booking #${bookingData.booking_reference} - ${bookingData.customer_name} - ${formattedFare}`,
      html: adminEmailHtml,
    });

    if (adminEmailError) {
      console.error('Admin email error:', adminEmailError);
    }

    // Professional Customer Confirmation Email
    const customerEmailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Arial, sans-serif; background-color: #f0f4f8;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
          
          <!-- Header with Logo -->
          <div style="background: linear-gradient(135deg, #1a365d 0%, #2563eb 50%, #f59e0b 100%); padding: 20px; text-align: center;">
            <img src="${logoUrl}" alt="City Cabs Chennai" style="width: 60px; height: 60px; margin-bottom: 5px; border-radius: 8px; background: white; padding: 5px;">
            <p style="margin: 0; font-size: 12px; color: white; font-weight: 600;">CITY CABS CHENNAI</p>
          </div>
          
          <!-- Confirmation Banner -->
          <div style="background: #16a34a; color: white; padding: 12px; text-align: center;">
            <p style="margin: 0; font-size: 20px; font-weight: 600;">✓ Booking Confirmed!</p>
          </div>
          
          <!-- Booking Reference -->
          <div style="background: #1e40af; color: white; padding: 15px; text-align: center;">
            <p style="margin: 0 0 3px 0; font-size: 11px; opacity: 0.9;">Your Booking Reference</p>
            <p style="margin: 0; font-size: 26px; font-weight: bold; letter-spacing: 2px;">${escapeHtml(bookingData.booking_reference)}</p>
          </div>
          
          <!-- Greeting -->
          <div style="padding: 25px 25px 15px 25px;">
            <p style="margin: 0; font-size: 18px; color: #1e293b;">Dear <strong>${escapeHtml(bookingData.customer_name)}</strong>,</p>
            <p style="margin: 10px 0 0 0; color: #64748b; line-height: 1.6;">Thank you for choosing City Cabs Chennai! Your booking has been confirmed. Please find your trip details below.</p>
          </div>
          
          <!-- Trip Details Card -->
          <div style="margin: 0 25px 20px 25px; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
            <div style="background: #f8fafc; padding: 15px; border-bottom: 1px solid #e2e8f0;">
              <h3 style="margin: 0; color: #1a365d; font-size: 16px;">🚗 Trip Details</h3>
            </div>
            <div style="padding: 20px;">
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 12px 0; color: #64748b; border-bottom: 1px solid #f1f5f9;">Service</td>
                  <td style="padding: 12px 0; font-weight: 600; color: #1e293b; text-align: right; border-bottom: 1px solid #f1f5f9;">${escapeHtml(serviceTypeName)}</td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; color: #64748b; border-bottom: 1px solid #f1f5f9;">Vehicle</td>
                  <td style="padding: 12px 0; font-weight: 600; color: #1e293b; text-align: right; border-bottom: 1px solid #f1f5f9;">${escapeHtml(bookingData.vehicles?.name || 'Will be assigned')}</td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; color: #64748b; border-bottom: 1px solid #f1f5f9;">📍 Pickup</td>
                  <td style="padding: 12px 0; font-weight: 600; color: #1e293b; text-align: right; border-bottom: 1px solid #f1f5f9;">${escapeHtml(pickupText)}</td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; color: #64748b; border-bottom: 1px solid #f1f5f9;">📍 Drop-off</td>
                  <td style="padding: 12px 0; font-weight: 600; color: #1e293b; text-align: right; border-bottom: 1px solid #f1f5f9;">${escapeHtml(dropoffText)}</td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; color: #64748b; border-bottom: 1px solid #f1f5f9;">📅 Date</td>
                  <td style="padding: 12px 0; font-weight: 600; color: #1e293b; text-align: right; border-bottom: 1px solid #f1f5f9;">${formatDisplayDate(bookingData.pickup_date)}</td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; color: #64748b; border-bottom: 1px solid #f1f5f9;">⏰ Time</td>
                  <td style="padding: 12px 0; font-weight: 600; color: #1e293b; text-align: right; border-bottom: 1px solid #f1f5f9;">${formatDisplayTime(bookingData.pickup_time)}</td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; color: #64748b;">👥 Passengers</td>
                  <td style="padding: 12px 0; font-weight: 600; color: #1e293b; text-align: right;">${bookingData.adults} Adults, ${bookingData.kids} Kids</td>
                </tr>
              </table>
            </div>
          </div>
          
          <!-- Fare Box -->
          <div style="margin: 0 25px 20px 25px; background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); border-radius: 10px; padding: 18px; text-align: center;">
            <p style="margin: 0 0 5px 0; color: rgba(255,255,255,0.9); font-size: 12px;">Estimated Fare</p>
            <p style="margin: 0; color: white; font-size: 32px; font-weight: bold;">${formattedFare}</p>
            <p style="margin: 8px 0 0 0; color: rgba(255,255,255,0.75); font-size: 10px; line-height: 1.4;">*Toll, Parking, Interstate Permit, Heavy Luggage, Rooftop Carrier & Waiting Charges are not included in the estimated fare.</p>
          </div>
          
          <!-- What's Next -->
          <div style="margin: 0 25px 25px 25px; background: #f0f9ff; border-radius: 12px; padding: 20px; border-left: 4px solid #2563eb;">
            <h4 style="margin: 0 0 15px 0; color: #1e40af;">📋 What Happens Next?</h4>
            <ul style="margin: 0; padding-left: 20px; color: #334155; line-height: 1.8;">
              <li>Our team will contact you within 1 hour to confirm</li>
              <li>Driver details will be shared 2 hours before pickup</li>
              <li>Please keep your booking reference handy</li>
              <li>You can reach us anytime for any queries</li>
            </ul>
          </div>
          
          <!-- Contact Box -->
          <div style="margin: 0 25px 15px 25px; background: #fef3c7; border-radius: 10px; padding: 15px; text-align: center;">
            <h4 style="margin: 0 0 10px 0; color: #92400e; font-size: 13px;">📞 Need Help?</h4>
            <p style="margin: 0 0 8px 0;">
              <a href="tel:+918428297982" style="color: #1e40af; font-size: 16px; font-weight: bold; text-decoration: none;">+91-84282-97982</a>
            </p>
            <p style="margin: 0;">
              <a href="https://wa.me/918428297982?text=Hi!%20I%20have%20a%20booking%20query." style="background: #25D366; color: white; padding: 8px 16px; border-radius: 20px; text-decoration: none; display: inline-block; font-weight: 600; font-size: 12px;">💬 WhatsApp Us</a>
            </p>
          </div>
          
          <!-- Footer -->
          <div style="background: linear-gradient(135deg, #1a365d 0%, #0f172a 100%); color: white; padding: 20px; text-align: center;">
            <img src="${logoUrl}" alt="City Cabs Chennai" style="width: 50px; height: 50px; margin-bottom: 10px; border-radius: 8px; background: white; padding: 5px;">
            <p style="margin: 0 0 3px 0; font-weight: 700; font-size: 14px; color: #f59e0b;">City Cabs Chennai</p>
            <p style="margin: 0 0 8px 0; font-size: 11px; color: #94a3b8; font-style: italic;">Urban Rides, Seamless Journeys</p>
            <p style="margin: 0; font-size: 10px; color: #cbd5e1;">#W 303, 20th St, C-Sector, Anna Nagar West Extension, Chennai 600101</p>
            <p style="margin: 6px 0 0 0; font-size: 10px; color: #60a5fa;">📧 booking@cabschennai.in | 🌐 cabschennai.in</p>
          </div>
        </div>
      </body>
      </html>
    `;

    const { error: customerEmailError } = await resend.emails.send({
      from: "City Cabs Chennai <booking@cabschennai.in>",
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
    console.error('Error in send-booking-notification:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
});
