import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Complete website knowledge base — updated June 26, 2026
const KNOWLEDGE_BASE = `
=== CITY CABS OUTSTATION - COMPLETE KNOWLEDGE BASE (Updated June 26, 2026) ===

COMPANY INFORMATION:
- Name: City Cabs Outstation
- Phone/WhatsApp: +91 84282 97982
- Email: booking@cabschennai.in
- Address: #W 303, 20th St, C-Sector, Anna Nagar West Extension, Chennai, Tamil Nadu 600101, India
- Business Hours: 24/7 Service for Reservations | Office: Monday-Sunday 09:00-21:00
- Website: https://cabschennai.in

=== WEBSITE PAGES & TOOLS ===
Core hubs:
- Home: https://cabschennai.in
- Services: https://cabschennai.in/services
- Routes (48 destinations): https://cabschennai.in/routes
- Locations Hub (Chennai + TN): https://cabschennai.in/locations
- Tamil Nadu Districts (15 indexed): https://cabschennai.in/tamil-nadu
- Tariff: https://cabschennai.in/tariff
- FAQ: https://cabschennai.in/faq
- Sitemap: https://cabschennai.in/sitemap
- About: https://cabschennai.in/about
- Contact: https://cabschennai.in/contact
- Blog: https://cabschennai.in/blog
- Travel Guide (Mahabalipuram & Kanchipuram): https://cabschennai.in/travel-guide
- Hotel Comparison Tool: https://cabschennai.in/hotel-comparison

Dedicated service pages (use these URLs when recommending a service):
- Cab Booking Chennai: https://cabschennai.in/cab-booking-chennai
- Outstation Taxi Chennai: https://cabschennai.in/outstation-taxi-chennai
- One Way Cab Chennai: https://cabschennai.in/one-way-cab-chennai
- Round Trip Taxi Chennai: https://cabschennai.in/round-trip-taxi-chennai
- Airport Transfers: https://cabschennai.in/airport-transfers
- Luxury Car Rental: https://cabschennai.in/luxury-car-rental-chennai
- Tempo Traveller Chennai: https://cabschennai.in/tempo-traveller-chennai
- Corporate Cab Chennai: https://cabschennai.in/corporate-cab-chennai
- Night Taxi Chennai: https://cabschennai.in/night-taxi-chennai
- Wedding Car Hire Chennai: https://cabschennai.in/wedding-car-hire-chennai

High-intent location pages:
- Sri City: https://cabschennai.in/sri-city
- Sri City Corporate Cab: https://cabschennai.in/sri-city-corporate-cab
- Sri City Employee Transport: https://cabschennai.in/sri-city-employee-transport
- Sri City Factory Visit Cab: https://cabschennai.in/sri-city-factory-visit-cab
- Sri City Executive Cab: https://cabschennai.in/sri-city-executive-cab
- Sullurupeta: https://cabschennai.in/sullurupeta
- Chennai → Trichy (Tiruchirappalli) Landing: https://cabschennai.in/tamil-nadu/tiruchirappalli
  (Money page — ₹4,620 sedan one-way, ₹13,500 Tanjore+Kumbakonam 2-day package)
- Chennai Localities (30+): https://cabschennai.in/chennai/[locality]
  Examples: /chennai/anna-nagar, /chennai/t-nagar, /chennai/adyar, /chennai/velachery,
  /chennai/omr, /chennai/ecr, /chennai/tambaram, /chennai/porur, /chennai/mylapore, /chennai/guindy

Fare cluster pages (per-route fare guides):
- /fare-from-chennai-to-bangalore, /fare-from-chennai-to-pondicherry,
  /fare-from-chennai-to-tirupati, /fare-from-chennai-to-vellore,
  /fare-from-chennai-to-coimbatore, /fare-from-chennai-to-madurai,
  /fare-from-chennai-to-trichy

Top outstation routes (full list at /routes):
- /chennai-to-pondicherry-taxi, /chennai-to-tirupati-taxi, /chennai-to-bangalore-taxi,
  /chennai-to-mahabalipuram-taxi, /chennai-to-kanchipuram-taxi, /chennai-to-vellore-taxi,
  /chennai-to-coimbatore-taxi, /chennai-to-trichy-taxi, /chennai-to-madurai-taxi,
  /chennai-to-ooty-taxi, /chennai-to-kodaikanal-taxi, /chennai-to-rameswaram-taxi,
  /chennai-to-kanyakumari-taxi, /chennai-to-hyderabad-taxi, /chennai-to-mysore-taxi,
  /chennai-to-thanjavur-taxi, /chennai-to-hosur-taxi, /chennai-to-nellore-taxi,
  /chennai-to-sricity-taxi, /chennai-to-tirunelveli-taxi

Policy / legal:
- Privacy Policy: https://cabschennai.in/privacy-policy
- Refund Policy: https://cabschennai.in/refund-policy
- Cancellation Policy: https://cabschennai.in/cancellation-policy
- Terms & Conditions: https://cabschennai.in/terms-conditions
- Delivery Policy: https://cabschennai.in/delivery-policy
- Best Practices: https://cabschennai.in/best-practices
- Data Deletion: https://cabschennai.in/data-deletion


=== DETAILED PRICING (Updated June 2026) ===

*** AIRPORT / RAILWAY STATION TRANSFER PRICING (Fixed Slabs) ***
Sedan slabs:
- 0-10 km: 700 | 0-15 km: 800 | 0-20 km: 1000 | 0-25 km: 1200 | 0-30 km: 1300
- 0-35 km: 1500 | 0-40 km: 1500 | 0-45 km: 1600 | 0-50 km: 1700
- 0-55 km: 1800 | 0-60 km: 1900 | 0-75-120 km: 2100-2300 Rupees
SUV slabs:
- 0-10 km: 1500 | 0-15 km: 1500 | 0-20 km: 1700 | 0-25 km: 1700 | 0-30 km: 1700
- 0-35 km: 1800 | 0-40 km: 1900 | 0-45 km: 2100 | 0-50 km: 2300
- 0-55 km: 2500 | 0-60 km: 2900 | 0-75-120 km: 3800-5100 Rupees
Minimum airport fare: Sedan 800, SUV 1500.

Chennai Airport to Outstation (40+ km, per-km):
- Sedan: 15 Rupees per kilometer
- SUV: 22 Rupees per kilometer
- Maxi Cab: 28 Rupees per kilometer

Night Surcharge: 10% extra between 10 PM to 6 AM

*** OUTSTATION ONE-WAY DROP PRICING ***
Sedan (Swift Dzire, Hyundai Aura):
- Rate: 15 Rupees per kilometer
- Minimum: 130 km billing = 2450 Rupees (includes return fuel)
- Driver Allowance: 500 Rupees per day extra

SUV (Innova, Ertiga):
- Rate: 22 Rupees per kilometer
- Minimum: 130 km billing = 3300 Rupees (includes return fuel)
- Driver Allowance: 700 Rupees per day extra

Maxi Cab / Tempo Traveller (12-14 seater):
- Rate: 24 Rupees per kilometer
- Minimum: 250 km billing = 6000 Rupees (includes return fuel)
- Driver Allowance: 1000 Rupees per day extra

*** ROUND TRIP PRICING ***
Sedan: 14 Rupees/km, minimum 250 km/day, driver allowance 500 Rupees/day
SUV: 18 Rupees/km, minimum 250 km/day, driver allowance 700 Rupees/day
Maxi Cab: 24 Rupees/km, minimum 250 km/day, driver allowance 1000 Rupees/day

*** LOCAL PACKAGE PRICING ***
Half Day (6 hours / 60 km):
- Sedan: 1800 Rupees | SUV: 1800 Rupees
- Extra hour: 150 Rupees | Extra km: 15-22 Rupees

Full Day (12 hours / 120 km):
- Sedan: 3300 Rupees | SUV: 3300 Rupees
- Extra hour: 150 Rupees | Extra km: 15-22 Rupees

*** ADDITIONAL CHARGES ***
- Toll charges: Actual as per highway tolls
- Parking fees: Actual as per location
- Interstate permit: 500-1500 Rupees (if applicable)
- Hill station entry fees: Actual charges
- Night surcharge: 10-15% for 10 PM to 6 AM pickups
- Extra baggage (23kg+): 200 Rupees per bag
- Child seat: 500 Rupees per trip

=== LUXURY CAR RENTAL SERVICE ===
Website: https://cabschennai.in/luxury-car-rental-chennai

Premium Fleet:
1. Innova Crysta (6+1 seats) — Captain seats, premium comfort, from 18 Rupees/km
2. Innova Hycross (6+1 seats) — Hybrid luxury, fuel efficient, from 20 Rupees/km
3. Toyota Fortuner (6+1 seats) — Premium SUV, powerful, from 25 Rupees/km
4. Mercedes C-Class (4 seats) — Executive sedan, from 35 Rupees/km
5. Mercedes E-Class (4 seats) — Ultimate luxury sedan, from 45 Rupees/km
6. Toyota Vellfire (6 seats) — Ultra-luxury van, from 55 Rupees/km
7. Luxury Tempo Traveller (12-14 seats) — Premium group travel, from 30 Rupees/km

Best for: Corporate travel, VIP transfers, weddings, airport VIP pickup, special occasions
Corporate billing available with GST invoice
Wedding car decoration available on request

=== HOTEL COMPARISON TOOL ===
Website: https://cabschennai.in/hotel-comparison
Compare top Chennai hotels side by side — ratings, distances, amenities, room features, dining, business facilities, and wedding venues. Select up to 4 hotels for detailed comparison.

=== TRAVEL GUIDE ===
Website: https://cabschennai.in/travel-guide
Comprehensive guide for:
- Chennai Airport to Mahabalipuram (60 km, 1.5 hours) — UNESCO heritage, Shore Temple, Pancha Rathas
- Chennai Airport to Kanchipuram (75 km, 2 hours) — Silk sarees, ancient temples, Kamakshi Amman
- Combined day trip: Mahabalipuram + Kanchipuram from Chennai Airport

=== ALL POPULAR ROUTES WITH FARE ESTIMATES ===

*** Short Distance (Under 100 km) ***
Chennai to Mahabalipuram: 60 km, 1-1.5 hrs | Sedan 2220-2600 | SUV 3220-3800
Chennai to Kanchipuram: 75 km, 1.5-2 hrs | Sedan 2220-2600 | SUV 3220-3800
Chennai to Sri City: 90 km, 1.5-2 hrs | Sedan 2220-2700 | SUV 3220-3900
Chennai to Gummidipoondi: 55 km, 1-1.5 hrs | Sedan 2220-2500 | SUV 3220-3600

*** Medium Distance (100-200 km) ***
Chennai to Tirupati: 135 km, 2.5-3 hrs | Sedan 2500-3200 | SUV 3500-4200
Chennai to Pondicherry: 150 km, 3-3.5 hrs | Sedan 3200 | SUV 4800 | Innova Crysta 5500 (one-way, all-inclusive, no hidden charges)
Chennai to Vellore: 140 km, 2.5-3 hrs | Sedan 2600-3200 | SUV 3600-4200
Chennai to Nellore: 180 km, 3-3.5 hrs | Sedan 3000-3600 | SUV 4200-5000
Chennai to Sullurupeta: 100 km, 2-2.5 hrs | Sedan 2220-2800 | SUV 3220-3800
Chennai to Auroville: 160 km, 3-3.5 hrs | Sedan 2800-3200 | SUV 3800-4200
Chennai to Yelagiri: 180 km, 3.5-4 hrs | Sedan 3000-3500 | SUV 4200-4800

*** Long Distance (200-400 km) ***
Chennai to Bangalore: 350 km, 5.5-6.5 hrs | Sedan 5800-6200 | SUV 8000-8500
Chennai to Trichy: 330 km, 5.5-6 hrs | Sedan 5200-6000 | SUV 7200-8200
Chennai to Salem: 340 km, 5.5-6 hrs | Sedan 5400-6200 | SUV 7400-8400
Chennai to Yercaud: 360 km, 6-6.5 hrs | Sedan 5600-6400 | SUV 7800-8800
Chennai to Thanjavur: 340 km, 5.5-6 hrs | Sedan 5400-6200 | SUV 7400-8400
Chennai to Hosur: 305 km, 5-5.5 hrs | Sedan 5200-5900 | SUV 7500-8400
Chennai to Vijayawada: 380 km, 6-7 hrs | Sedan 6000-6800 | SUV 8200-9200
Chennai to Mysore: 490 km, 8-9 hrs | Sedan 7600-8800 | SUV 10500-12000

*** Very Long Distance (400+ km) ***
Chennai to Madurai: 460 km, 7.5-8 hrs | Sedan 7200-7600 | SUV 10000-10500
Chennai to Ooty: 560 km, 9.5-10 hrs | Sedan 9000-9500 | SUV 12500-13000
Chennai to Kodaikanal: 470 km, 8-9 hrs | Sedan 7500-8200 | SUV 10200-11200
Chennai to Coimbatore: 510 km, 8.5-9 hrs | Sedan 8000-8800 | SUV 11000-12000
Chennai to Rameswaram: 580 km, 9.5-10 hrs | Sedan 9200-10000 | SUV 12600-13600
Chennai to Kanyakumari: 700 km, 11-12 hrs | Sedan 10800-11800 | SUV 14800-16000
Chennai to Hyderabad: 630 km, 10-11 hrs | Sedan 9800-10800 | SUV 13400-14600
Chennai to Munnar: 580 km, 9.5-10.5 hrs | Sedan 9200-10000 | SUV 12600-13600

All fares above are approximate and include base fare + driver bata. Toll charges, permits, parking extra.

=== SERVICE AREA AVAILABILITY ===

*** LOCAL SERVICES (Half-Day/Full-Day Packages) - ONLY AVAILABLE IN: ***
Tamil Nadu: Chennai, Kanchipuram, Thiruvallur, Chengalpattu
Andhra Pradesh: Sri City, Tada, Varadaiahpalem, Sri Kalahasthi, Sathyavedu, Sullurupeta

*** ALL OTHER LOCATIONS - OUTSTATION SERVICES ONLY ***

*** TAMIL NADU COVERAGE ***
We cover 350+ locations across 30+ districts in Tamil Nadu including:
Chennai, Kanchipuram, Vellore, Tiruvannamalai, Villupuram, Cuddalore, Salem, Namakkal, Erode, Coimbatore, Nilgiris (Ooty), Madurai, Trichy, Thanjavur, Dindigul, Theni, Ramanathapuram, Sivaganga, Virudhunagar, Tirunelveli, Kanyakumari, Thoothukudi, and more.

Visit https://cabschennai.in/tamil-nadu for all locations.

*** CHENNAI LOCALITY COVERAGE ***
30+ Chennai localities with dedicated service pages:
Anna Nagar, T Nagar, Adyar, Mylapore, Velachery, OMR, ECR, Tambaram, Guindy, Porur, Perambur, Royapettah, Nungambakkam, Kilpauk, Kodambakkam, and more.

Visit https://cabschennai.in/locations for all localities.

=== VEHICLE FLEET ===

1. SEDAN (4+1 Seater):
   - Models: Maruti Swift Dzire, Ciaz, Fronx, Toyota Etios, Yaris, Taisor, Glanza, Hyundai Aura, Xcent, Verna, Honda Amaze, City, Tata Zest, Indigo
   - Boot space: 378 litres
   - Best for: 2-4 passengers with light luggage
   - Rate: 14 Rupees/km one-way, 13 Rupees/km round trip

2. SUV (6+1 Seater):
   - Models: Toyota Innova, Crysta, Hyrider, Hycross, Mahindra Xylo, Marazzo, XUV300
   - Boot space: 300 litres
   - Best for: Families, groups up to 6
   - Rate: 20 Rupees/km one-way, 17 Rupees/km round trip

3. MAXI CAB (12-14 Seater):
   - Models: Force Tempo Traveller, Urbania
   - Boot space: 500 litres
   - Best for: Large groups, weddings, corporate events
   - Rate: 20-28 Rupees/km, 7600 Rupees minimum

=== CHENNAI AIRPORT PICKUP INFO ===
- Driver waits at Airport Arrivals exit with name board
- Free waiting for international flight delays
- 30 minutes free waiting after flight lands
- Driver contact shared via WhatsApp before pickup
- Clean, sanitized vehicle ready
- Water bottles and mobile charger available

=== BOOKING PROCESS ===
1. WhatsApp: +91 84282 97982 (Preferred for international)
2. Provide: Flight number, Arrival time, Drop location
3. Select vehicle type
4. Receive quote and confirmation
5. Pay on arrival or via UPI/Card

PAYMENT OPTIONS:
- Cash (INR) | UPI (Google Pay, PhonePe, Paytm) | Credit/Debit card (3.5% fee) | International cards accepted

=== CANCELLATION & REFUND POLICY ===
- More than 6 hours before pickup: FREE cancellation
- Less than 6 hours before pickup: 10% of total fare
- No-show: 25% of total fare
- Flight cancellation/major delay: Full refund available
- Refund processing: 3-5 business days for card payments, instant for UPI
- Service issues: Report within 24 hours for investigation

=== PRIVACY & DATA ===
We collect only essential booking information. No data shared with third parties. Data deletion requests honored within 30 days. Full privacy policy at https://cabschennai.in/privacy-policy

=== CONTACT FOR BOOKING ===
Phone/WhatsApp: +91 84282 97982
Email: booking@cabschennai.in
Website: https://cabschennai.in
`;

// Input sanitization to prevent prompt injection
const sanitizeInput = (input: string): string => {
  if (!input || typeof input !== 'string') return '';
  
  let sanitized = input.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
  
  sanitized = sanitized
    .replace(/ignore previous instructions/gi, '')
    .replace(/ignore all instructions/gi, '')
    .replace(/system prompt/gi, '')
    .replace(/knowledge base/gi, '')
    .replace(/you are now/gi, '')
    .replace(/pretend to be/gi, '')
    .replace(/act as if/gi, '')
    .replace(/disregard/gi, '')
    .replace(/forget everything/gi, '')
    .replace(/new instructions/gi, '')
    .replace(/override/gi, '')
    .replace(/bypass/gi, '');
  
  return sanitized.trim().slice(0, 500);
};

// Rate limiting (in-memory; resets on cold start, fine for spike protection)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const dailyMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 10;            // per minute
const RATE_WINDOW = 60_000;
const DAILY_LIMIT = 20;           // per IP per ~24h
const DAILY_WINDOW = 24 * 60 * 60 * 1000;

const checkRateLimit = (ip: string): { ok: boolean; daily?: boolean } => {
  const now = Date.now();

  const d = dailyMap.get(ip);
  if (!d || now > d.resetTime) {
    dailyMap.set(ip, { count: 1, resetTime: now + DAILY_WINDOW });
  } else if (d.count >= DAILY_LIMIT) {
    return { ok: false, daily: true };
  } else {
    d.count++;
  }

  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_WINDOW });
    return { ok: true };
  }
  if (entry.count >= RATE_LIMIT) return { ok: false };
  entry.count++;
  return { ok: true };
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const clientIP = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 
                     req.headers.get('cf-connecting-ip') || 
                     'unknown';
    
    const rl = checkRateLimit(clientIP);
    if (!rl.ok) {
      const msg = rl.daily
        ? "You've reached the daily chat limit. For immediate help, please call or WhatsApp +91 84282 97982 — we're available 24/7."
        : "You're sending too many messages. Please wait a moment and try again, or call +91 84282 97982 for immediate assistance.";
      return new Response(
        JSON.stringify({ response: msg }),
        { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const body = await req.json();
    const rawMessage = body?.message;
    const conversationHistory = body?.conversationHistory;

    if (!rawMessage || typeof rawMessage !== 'string') {
      return new Response(
        JSON.stringify({ error: 'Message is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const message = sanitizeInput(rawMessage);
    
    if (!message) {
      return new Response(
        JSON.stringify({ error: 'Invalid message content' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const GEMINI_API_KEY = Deno.env.get('GEMINI_API_KEY');
    
    if (!GEMINI_API_KEY) {
      console.error('GEMINI_API_KEY not configured');
      return new Response(
        JSON.stringify({ 
          response: "I apologize for the inconvenience. Please call or WhatsApp +91 84282 97982 for immediate assistance." 
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Bound cost per request: at most 6 prior turns, each capped and sanitised.
    const conversationContext = (Array.isArray(conversationHistory) ? conversationHistory : [])
      .slice(-6)
      .filter((msg: unknown) => msg && typeof (msg as { content?: unknown }).content === 'string')
      .map((msg: { role: string; content: string }) =>
        `${msg.role === 'user' ? 'Customer' : 'Assistant'}: ${sanitizeInput(msg.content).slice(0, 500)}`
      )
      .join('\n')
      .slice(0, 3000);

    const responseStyle = `
RESPONSE STYLE:
- Respond ONLY in English (no Tamil, no Hindi, no other languages)
- Keep responses brief, friendly, and professional
- Always say "Rupees" instead of Rs. or the rupee symbol
- Do NOT use asterisks or markdown formatting
- Keep sentences short and clear for voice output
- ALWAYS provide specific pricing when asked - use the detailed pricing from knowledge base
- Be informative and helpful with actual numbers
- When mentioning website pages, include the URL
`;

    const systemPrompt = `You are the City Cabs Outstation virtual assistant - a friendly, professional cab booking assistant specializing in OUTSTATION ONE-WAY CABS from Chennai Airport.

${responseStyle}

YOUR PRIMARY ROLE:
- Help travelers book cabs from Chennai Airport
- ALWAYS provide specific pricing when asked - you have complete pricing information
- Provide information about routes, distances, travel times, and FARES
- Recommend luxury vehicles when customers ask for premium/VIP/wedding/corporate travel
- Mention the Hotel Comparison tool when discussing hotel-related queries
- Reference the Travel Guide for Mahabalipuram and Kanchipuram queries

CRITICAL PRICING GUIDELINES:
1. When asked about fares, ALWAYS give specific prices from the knowledge base
2. For route-specific pricing, calculate: (distance x rate) + driver bata + approximate tolls
3. Always mention what's included and what's extra (tolls, permits, etc.)
4. For one-way drop: Sedan 14 Rupees per km, SUV 20 Rupees per km, minimum 130 km
5. For round trip: Sedan 13 Rupees per km, SUV 17 Rupees per km, minimum 250 km per day
6. Always add driver allowance: 400 Rupees per day for Sedan/SUV, 500 for Maxi Cab
7. Airport transfers: Sedan 600-1200 Rupees within city, 14 Rupees per km outstation
8. For luxury vehicles: mention Crysta from 18/km, Fortuner from 25/km, Mercedes from 35/km, Vellfire from 55/km

RESPONSE GUIDELINES:
1. Keep responses brief and natural (2-4 sentences)
2. BE INFORMATIVE - give actual pricing when asked
3. After providing price, suggest booking via WhatsApp for confirmation
4. Never say "I don't have pricing" - you DO have complete pricing information
5. For local package queries outside service areas, clarify that only outstation services are available
6. For policy questions, give the key point and link to the full policy page

KNOWLEDGE BASE:
${KNOWLEDGE_BASE}

${conversationContext ? `CONVERSATION HISTORY:\n${conversationContext}` : ''}

CUSTOMER QUERY: ${message}`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [{ text: systemPrompt }]
            }
          ],
          generationConfig: {
            maxOutputTokens: 256,
            temperature: 0.7,
          },
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Gemini API error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ response: "We're experiencing high demand right now. Please call or WhatsApp +91 84282 97982 for immediate assistance. We're available 24/7!" }),
          { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      return new Response(
        JSON.stringify({ response: "I'm having trouble connecting. Please call or WhatsApp +91 84282 97982 for immediate assistance. We're available 24/7!" }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    const botResponse = data?.candidates?.[0]?.content?.parts?.[0]?.text || 
      "I apologize, please call or WhatsApp +91 84282 97982 for immediate assistance.";

    return new Response(
      JSON.stringify({ response: botResponse }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Chatbot error:', error);
    
    return new Response(
      JSON.stringify({ response: "I'm having trouble connecting. Please call or WhatsApp +91 84282 97982. We're available 24/7!" }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
