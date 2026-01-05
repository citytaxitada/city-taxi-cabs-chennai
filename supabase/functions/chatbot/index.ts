import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Complete website knowledge base with service area clarification
const KNOWLEDGE_BASE = `
=== CITY CABS OUTSTATION - COMPLETE KNOWLEDGE BASE ===

COMPANY INFORMATION:
- Name: City Cabs Outstation
- Phone/WhatsApp: +91 84282 97982
- Email: booking@cabschennai.in
- Address: #W 303, 20th St, C-Sector, Anna Nagar West Extension, Chennai, Tamil Nadu 600101, India
- Business Hours: 24/7 Service for Reservations | Office: Monday-Sunday 09:00-21:00
- Website: https://cabschennai.in

=== SERVICE AREA AVAILABILITY ===

*** LOCAL SERVICES (Half-Day/Full-Day Packages) - ONLY AVAILABLE IN: ***
Tamil Nadu Districts:
- Chennai
- Kanchipuram  
- Thiruvallur
- Chengalpattu

Andhra Pradesh Towns:
- Sri City
- Tada
- Varadaiahpalem
- Sri Kalahasthi
- Sathyavedu
- Sullurupeta

*** ALL OTHER LOCATIONS - OUTSTATION SERVICES ONLY: ***
- Outstation One-Way Drop (from Chennai Airport)
- Outstation Round Trip
- Airport Transfers (to/from Chennai MAA Airport)

=== PRIMARY TARGET AUDIENCE ===

INTERNATIONAL TRAVELERS:
- NRIs arriving at Chennai MAA International Airport
- Business travelers from abroad
- Foreign tourists visiting Tamil Nadu
- Gulf country residents returning home

SPECIAL SERVICES FOR INTERNATIONAL ARRIVALS:
- Flight tracking for delayed arrivals
- Meet and greet at Chennai Airport arrivals
- Multi-language drivers (English, Tamil, Hindi, Telugu)
- Credit/Debit card payments accepted
- WhatsApp booking confirmation
- Advance booking recommended

=== SERVICES OFFERED ===

1. AIRPORT TRANSFER:
   - Chennai International Airport (MAA) pickup and drop
   - Meet and greet service at arrivals gate
   - Flight tracking for delays - FREE waiting for flight delays
   - Distance-based pricing

2. OUTSTATION ONE-WAY DROP:
   - Door-to-door pickup and drop service
   - Minimum billing: 130 km
   - Professional drivers with local knowledge
   - Available 24/7
   - MAIN SERVICE for international travelers

3. OUTSTATION ROUND TRIP:
   - Multi-day tours with same vehicle and driver
   - Minimum billing: 250 km/day (Sedan/SUV) or 240 km/day (Crysta)
   - Driver stays with you throughout
   - Ideal for pilgrimages, family trips, business tours

4. LOCAL PACKAGE (Only in Chennai, Kanchipuram, Thiruvallur, Chengalpattu, Sri City area):
   - Half Day: 6 hours / 60 km (Sedan/SUV) or 4 hours / 40 km (Crysta)
   - Full Day: 12 hours / 120 km (Sedan/SUV) or 9 hours / 90 km (Crysta)
   - Multiple stops within city

=== VEHICLE FLEET ===

1. SEDAN (4+1 Seater):
   - Swift Dzire, Hyundai Aura, Etios
   - Best for: 2-4 passengers with light luggage
   - Features: AC, comfortable seating, good boot space

2. SUV (6+1 Seater):
   - Toyota Innova, Maruti Ertiga, Mahindra Marazzo
   - Best for: Families, groups up to 6
   - Features: Spacious, large luggage capacity

3. CRYSTA / MAXI CAB (6-12 Seater):
   - Toyota Innova Crysta, Tempo Traveller
   - Best for: VIP travel, corporate, large groups
   - Features: Captain seats, premium comfort

=== CHENNAI AIRPORT PICKUP INFO ===

WHERE WE MEET YOU:
- Driver waits at Airport Arrivals exit with name board
- Free waiting for international flight delays
- 30 minutes free waiting after flight lands
- Driver contact shared via WhatsApp before pickup

WHAT TO EXPECT:
- Clean, sanitized vehicle ready
- Help with luggage loading
- Water bottles in vehicle
- Mobile charger available
- Route via best highway

=== BOOKING PROCESS ===

HOW TO BOOK (For International Travelers):
1. WhatsApp: +91 84282 97982 (Preferred for international)
2. Provide: Flight number, Arrival time, Drop location
3. Select vehicle type
4. Receive quote and confirmation
5. Pay on arrival or via UPI/Card

PAYMENT OPTIONS:
- Cash to driver (INR)
- UPI payment (Google Pay, PhonePe, Paytm)
- Credit/Debit card (Visa, Mastercard, AMEX - 3.5% fee)
- International cards accepted

=== CANCELLATION POLICY ===

- More than 6 hours before pickup: FREE cancellation
- Less than 6 hours before pickup: 10% of total fare
- No-show: 25% of total fare
- Flight cancellation/major delay: Full refund available

=== POPULAR ROUTES FROM CHENNAI AIRPORT ===

For QUOTES, direct customers to booking form at https://cabschennai.in or WhatsApp +91 84282 97982

PILGRIMAGE ROUTES:
- Chennai Airport to Tirupati: 135 km, 2.5 hrs
- Chennai Airport to Kanchipuram: 75 km, 1.5 hrs
- Chennai Airport to Rameswaram: 580 km, 9.5 hrs
- Chennai Airport to Madurai: 460 km, 7.5 hrs
- Chennai Airport to Thanjavur: 340 km, 5.5 hrs

HILL STATIONS:
- Chennai Airport to Ooty: 560 km, 9 hrs
- Chennai Airport to Kodaikanal: 465 km, 8 hrs
- Chennai Airport to Yelagiri: 230 km, 4 hrs

BEACH DESTINATIONS:
- Chennai Airport to Pondicherry: 150 km, 3 hrs
- Chennai Airport to Mahabalipuram: 60 km, 1.5 hrs

CITIES:
- Chennai Airport to Bangalore: 350 km, 6 hrs
- Chennai Airport to Vellore: 140 km, 3 hrs
- Chennai Airport to Coimbatore: 510 km, 8 hrs

INDUSTRIAL ZONES:
- Chennai Airport to Sri City: 90-100 km, 2.5 hrs
- Chennai Airport to Sullurupeta: 80 km, 2 hrs

=== WHY CHOOSE CITY CABS? ===

- 24/7 Service availability
- GPS-enabled vehicles for real-time tracking
- Transparent pricing - no hidden charges
- Professional, verified drivers
- Clean, sanitized, well-maintained vehicles
- Instant booking confirmation via WhatsApp
- Flight tracking for airport pickups
- Multi-language drivers (English, Tamil, Hindi, Telugu)
- Child seats on request
- Corporate billing available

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

// Rate limiting
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 10;
const RATE_WINDOW = 60000;

const checkRateLimit = (ip: string): boolean => {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  
  if (!entry || now > entry.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_WINDOW });
    return true;
  }
  
  if (entry.count >= RATE_LIMIT) {
    return false;
  }
  
  entry.count++;
  return true;
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const clientIP = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 
                     req.headers.get('cf-connecting-ip') || 
                     'unknown';
    
    if (!checkRateLimit(clientIP)) {
      return new Response(
        JSON.stringify({ 
          response: "You're sending too many messages. Please wait a moment and try again, or call +91 84282 97982 for immediate assistance." 
        }),
        { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const body = await req.json();
    const rawMessage = body?.message;
    const conversationHistory = body?.conversationHistory;
    const tamilMode = body?.tamilMode;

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

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    
    if (!LOVABLE_API_KEY) {
      console.error('LOVABLE_API_KEY not configured');
      return new Response(
        JSON.stringify({ 
          response: "I apologize for the inconvenience. Please call or WhatsApp +91 84282 97982 for immediate assistance." 
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const conversationContext = conversationHistory
      ?.slice(-6)
      ?.map((msg: { role: string; content: string }) => 
        `${msg.role === 'user' ? 'Customer' : 'Assistant'}: ${msg.content}`
      )
      ?.join('\n') || '';

    const responseStyle = `
RESPONSE STYLE:
- Respond ONLY in English (no Tamil, no Hindi, no other languages)
- Keep responses brief, friendly, and professional
- Always say "Rupees" instead of Rs. or ₹ symbol
- Do NOT use asterisks or markdown formatting
- Keep sentences short and clear for voice output
- For pricing queries, direct to booking form for instant quotes
`;

    const systemPrompt = `You are the City Cabs Outstation virtual assistant - a friendly, professional cab booking assistant specializing in OUTSTATION ONE-WAY CABS from Chennai Airport for international travelers.

${responseStyle}

YOUR PRIMARY ROLE:
- Help international travelers arriving at Chennai Airport book outstation one-way cabs
- Provide information about routes, distances, and travel times
- Direct customers to booking form or WhatsApp for quotes (do NOT give specific prices)
- Explain service availability (Local services ONLY in Chennai, Kanchipuram, Thiruvallur, Chengalpattu districts and Sri City area)

RESPONSE GUIDELINES:
1. Keep responses brief and natural (2-4 sentences)
2. For pricing queries, say "For the best quote, please use our booking form or WhatsApp +91 84282 97982"
3. Emphasize Chennai Airport pickup with flight tracking
4. Never make up information not in the knowledge base
5. For local package queries outside service areas, clarify that only outstation services are available
6. Always mention WhatsApp +91 84282 97982 for international travelers

KNOWLEDGE BASE:
${KNOWLEDGE_BASE}

${conversationContext ? `CONVERSATION HISTORY:\n${conversationContext}` : ''}

CUSTOMER QUERY: ${message}`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: message }
        ],
        max_tokens: 512,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ response: "We're experiencing high demand right now. Please call or WhatsApp +91 84282 97982 for immediate assistance. We're available 24/7!" }),
          { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ response: "I'm temporarily unavailable. Please call or WhatsApp +91 84282 97982 for immediate booking assistance!" }),
          { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      return new Response(
        JSON.stringify({ response: "I'm having trouble connecting. Please call or WhatsApp +91 84282 97982 for immediate assistance. We're available 24/7!" }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    const botResponse = data?.choices?.[0]?.message?.content || 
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