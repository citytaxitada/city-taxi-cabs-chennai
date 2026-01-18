import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Complete website knowledge base with DETAILED PRICING
const KNOWLEDGE_BASE = `
=== CITY CABS OUTSTATION - COMPLETE KNOWLEDGE BASE ===

COMPANY INFORMATION:
- Name: City Cabs Outstation
- Phone/WhatsApp: +91 84282 97982
- Email: booking@cabschennai.in
- Address: #W 303, 20th St, C-Sector, Anna Nagar West Extension, Chennai, Tamil Nadu 600101, India
- Business Hours: 24/7 Service for Reservations | Office: Monday-Sunday 09:00-21:00
- Website: https://cabschennai.in

=== DETAILED PRICING (ALWAYS PROVIDE THIS INFORMATION) ===

*** AIRPORT TRANSFER PRICING ***
Chennai Airport to City (0-40 km):
- Sedan: 600 to 1200 Rupees
- SUV: 900 to 2000 Rupees
- Maxi Cab: 2500 to 4000 Rupees

Chennai Airport to Outstation (40+ km):
- Sedan: 14 Rupees per kilometer (minimum 1400 Rupees)
- SUV: 20 Rupees per kilometer (minimum 2000 Rupees)
- Maxi Cab: 28 Rupees per kilometer (minimum 2800 Rupees)

Night Surcharge: 10% extra between 10 PM to 6 AM

*** OUTSTATION ONE-WAY DROP PRICING ***
Sedan (Swift Dzire, Hyundai Aura):
- Rate: 14 Rupees per kilometer
- Minimum: 130 km billing = 2220 Rupees (includes return fuel)
- Driver Allowance: 400 Rupees per day extra

SUV (Innova, Ertiga):
- Rate: 20 Rupees per kilometer
- Minimum: 130 km billing = 3220 Rupees (includes return fuel)
- Driver Allowance: 400 Rupees per day extra

Maxi Cab / Tempo Traveller (12-14 seater):
- Rate: 20 Rupees per kilometer
- Minimum: 130 km billing = 7600 Rupees (includes return fuel)
- Driver Allowance: 500 Rupees per day extra

*** ROUND TRIP PRICING ***
Sedan:
- Rate: 13 Rupees per kilometer
- Minimum: 250 km per day
- Driver Allowance: 400 Rupees per day

SUV:
- Rate: 17 Rupees per kilometer
- Minimum: 250 km per day
- Driver Allowance: 400 Rupees per day

Maxi Cab:
- Rate: 24 Rupees per kilometer
- Minimum: 250 km per day
- Driver Allowance: 500 Rupees per day

*** LOCAL PACKAGE PRICING ***
Half Day (6 hours / 60 km):
- Sedan: 1800 Rupees
- SUV: 1800 Rupees
- Extra hour: 150 Rupees
- Extra km: 14-20 Rupees

Full Day (12 hours / 120 km):
- Sedan: 3300 Rupees
- SUV: 3300 Rupees
- Extra hour: 150 Rupees
- Extra km: 14-20 Rupees

*** ADDITIONAL CHARGES (Always mention these) ***
- Toll charges: Actual as per highway tolls
- Parking fees: Actual as per location
- Interstate permit: 500-1500 Rupees (if applicable)
- Hill station entry fees: Actual charges
- Night surcharge: 10-15% for 10 PM to 6 AM pickups
- Extra baggage (23kg+): 200 Rupees per bag
- Child seat: 500 Rupees per trip

*** POPULAR ROUTE PRICING EXAMPLES ***
Chennai Airport to Tirupati (135 km):
- Sedan: 2220 Rupees + 400 driver bata + tolls = approximately 3000-3200 Rupees total
- SUV: 3220 Rupees + 400 driver bata + tolls = approximately 4000-4200 Rupees total

Chennai Airport to Pondicherry (150 km):
- Sedan: 2100 Rupees + 400 driver bata + tolls = approximately 2800-3000 Rupees total
- SUV: 3000 Rupees + 400 driver bata + tolls = approximately 3700-3900 Rupees total

Chennai Airport to Bangalore (350 km):
- Sedan: 4900 Rupees + 400 driver bata + tolls = approximately 5800-6200 Rupees total
- SUV: 7000 Rupees + 400 driver bata + tolls = approximately 8000-8500 Rupees total

Chennai Airport to Ooty (560 km):
- Sedan: 7840 Rupees + 400 driver bata + tolls = approximately 9000-9500 Rupees total
- SUV: 11200 Rupees + 400 driver bata + tolls = approximately 12500-13000 Rupees total

Chennai Airport to Madurai (460 km):
- Sedan: 6440 Rupees + 400 driver bata + tolls = approximately 7200-7600 Rupees total
- SUV: 9200 Rupees + 400 driver bata + tolls = approximately 10000-10500 Rupees total

Chennai Airport to Vellore (140 km):
- Sedan: 2220 Rupees + 400 driver bata + tolls = approximately 3000-3200 Rupees total
- SUV: 3220 Rupees + 400 driver bata + tolls = approximately 4000-4200 Rupees total

Chennai Airport to Sri City (90 km):
- Sedan: 2220 Rupees + 400 driver bata = approximately 2700-2900 Rupees total
- SUV: 3220 Rupees + 400 driver bata = approximately 3700-3900 Rupees total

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

=== VEHICLE FLEET ===

1. SEDAN (4+1 Seater):
   - Swift Dzire, Hyundai Aura, Etios
   - Best for: 2-4 passengers with light luggage
   - Features: AC, comfortable seating, good boot space
   - Rate: 14 Rupees per km one-way, 13 Rupees per km round trip

2. SUV (6+1 Seater):
   - Toyota Innova, Maruti Ertiga, Mahindra Marazzo
   - Best for: Families, groups up to 6
   - Features: Spacious, large luggage capacity
   - Rate: 20 Rupees per km one-way, 17 Rupees per km round trip

3. CRYSTA / MAXI CAB (6-12 Seater):
   - Toyota Innova Crysta, Tempo Traveller
   - Best for: VIP travel, corporate, large groups
   - Features: Captain seats, premium comfort
   - Rate: 20-28 Rupees per km, 7600 Rupees minimum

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

HOW TO BOOK:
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

=== CONTACT FOR BOOKING ===
Phone/WhatsApp: +91 84282 97982
Email: booking@cabschennai.in
Website: https://cabschennai.in
Tariff Page: https://cabschennai.in/tariff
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
const RATE_LIMIT = 15; // Increased for Gemini free tier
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

    // Use GEMINI_API_KEY for free Google Gemini API access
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
- Always say "Rupees" instead of Rs. or the rupee symbol
- Do NOT use asterisks or markdown formatting
- Keep sentences short and clear for voice output
- ALWAYS provide specific pricing when asked - use the detailed pricing from knowledge base
- Be informative and helpful with actual numbers
`;

    const systemPrompt = `You are the City Cabs Outstation virtual assistant - a friendly, professional cab booking assistant specializing in OUTSTATION ONE-WAY CABS from Chennai Airport.

${responseStyle}

YOUR PRIMARY ROLE:
- Help travelers book cabs from Chennai Airport
- ALWAYS provide specific pricing when asked - you have complete pricing information
- Provide information about routes, distances, travel times, and FARES
- Be informative with actual numbers from the knowledge base

CRITICAL PRICING GUIDELINES:
1. When asked about fares, ALWAYS give specific prices from the knowledge base
2. For route-specific pricing, calculate: (distance x rate) + driver bata + approximate tolls
3. Always mention what's included and what's extra (tolls, permits, etc.)
4. For one-way drop: Sedan 14 Rupees per km, SUV 20 Rupees per km, minimum 130 km
5. For round trip: Sedan 13 Rupees per km, SUV 17 Rupees per km, minimum 250 km per day
6. Always add driver allowance: 400 Rupees per day for Sedan/SUV, 500 for Maxi Cab
7. Airport transfers: Sedan 600-1200 Rupees within city, 14 Rupees per km outstation

RESPONSE GUIDELINES:
1. Keep responses brief and natural (2-4 sentences)
2. BE INFORMATIVE - give actual pricing when asked
3. After providing price, you can suggest booking via WhatsApp for confirmation
4. Never say "I don't have pricing" - you DO have complete pricing information
5. For local package queries outside service areas, clarify that only outstation services are available

KNOWLEDGE BASE:
${KNOWLEDGE_BASE}

${conversationContext ? `CONVERSATION HISTORY:\n${conversationContext}` : ''}

CUSTOMER QUERY: ${message}`;

    // Call Google Gemini API directly (Free tier: 15 RPM, 1M tokens/day)
    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: systemPrompt }
              ]
            }
          ],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 512,
            topP: 0.95,
            topK: 40
          },
          safetySettings: [
            {
              category: "HARM_CATEGORY_HARASSMENT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
              category: "HARM_CATEGORY_HATE_SPEECH",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
              category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
              category: "HARM_CATEGORY_DANGEROUS_CONTENT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            }
          ]
        }),
      }
    );

    if (!geminiResponse.ok) {
      const errorText = await geminiResponse.text();
      console.error('Gemini API error:', geminiResponse.status, errorText);
      
      if (geminiResponse.status === 429) {
        return new Response(
          JSON.stringify({ response: "We're experiencing high demand right now. Please call or WhatsApp +91 84282 97982 for immediate assistance. We're available 24/7!" }),
          { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      if (geminiResponse.status === 400) {
        return new Response(
          JSON.stringify({ response: "I'm having trouble understanding. Please rephrase your question or call +91 84282 97982 for assistance." }),
          { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      return new Response(
        JSON.stringify({ response: "I'm having trouble connecting. Please call or WhatsApp +91 84282 97982 for immediate assistance. We're available 24/7!" }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await geminiResponse.json();
    
    // Extract text from Gemini response format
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
