import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Complete website knowledge base with updated pricing
const KNOWLEDGE_BASE = `
=== CITY CABS OUTSTATION - COMPLETE KNOWLEDGE BASE ===

COMPANY INFORMATION:
- Name: City Cabs Outstation
- Phone/WhatsApp: +91 84282 97982
- Email: booking@cabschennai.in
- Address: #W 303, 20th St, C-Sector, Anna Nagar West Extension, Chennai, Tamil Nadu 600101, India
- Business Hours: 24/7 Service for Reservations | Office: Monday-Sunday 09:00-21:00
- Website: https://cabschennai.in

=== SERVICES OFFERED ===

1. AIRPORT TRANSFER:
   - Chennai International Airport (MAA) pickup and drop
   - Meet and greet service
   - Flight tracking for delays
   - Distance-based pricing

2. OUTSTATION ONE-WAY DROP:
   - Door-to-door pickup and drop service
   - Minimum billing: 130 km
   - Professional drivers with local knowledge
   - Available 24/7

3. OUTSTATION ROUND TRIP:
   - Multi-day tours with same vehicle and driver
   - Minimum billing: 250 km/day (Sedan/SUV) or 240 km/day (Crysta)
   - Driver stays with you throughout
   - Ideal for pilgrimages, family trips, business tours

4. LOCAL PACKAGE (Half Day / Full Day):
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

=== DETAILED TARIFF (UPDATED 2024) ===

*** AIRPORT TRANSFER PRICING ***

SEDAN:
- 0-10 km: Rupees 600
- 0-15 km: Rupees 700
- 0-20 km: Rupees 800
- 0-25 km: Rupees 950
- 0-30 km: Rupees 1,200
- 0-40 km: Rupees 1,400
- 0-50 km: Rupees 1,600
- 0-60 km: Rupees 1,800

SUV:
- 0-10 km: Rupees 900
- 0-15 km: Rupees 1,000
- 0-20 km: Rupees 1,200
- 0-25 km: Rupees 1,400
- 0-30 km: Rupees 1,700
- 0-35 km: Rupees 1,800
- 0-40 km: Rupees 2,000
- 0-45 km: Rupees 2,200
- 0-50 km: Rupees 2,400
- 0-60 km: Rupees 2,700

CRYSTA:
- 0-35 km: Rupees 2,500
- 0-50 km: Rupees 3,200
- 0-75 km: Rupees 4,300
- 0-90 km: Rupees 4,300

*** OUTSTATION ONE-WAY PRICING ***

SEDAN:
- Base fare (up to 130 km): Rupees 2,220
- Additional per km: Rupees 14

SUV:
- Base fare (up to 130 km): Rupees 3,220
- Additional per km: Rupees 20

CRYSTA:
- Base fare (up to 130 km): Rupees 7,600
- Additional per km: Rupees 20

*** OUTSTATION ROUND TRIP PRICING ***

SEDAN:
- Base fare (up to 250 km): Rupees 3,700
- Additional per km: Rupees 13

SUV:
- Base fare (up to 250 km): Rupees 5,100
- Additional per km: Rupees 17

CRYSTA:
- Base fare (up to 240 km): Rupees 7,600
- Additional per km: Rupees 20

*** HALF DAY / FULL DAY LOCAL PACKAGE ***

SEDAN / SUV:
- Half Day (6 hours, 60 km): Rupees 1,800
- Full Day (12 hours, 120 km): Rupees 3,300

CRYSTA:
- Half Day (4 hours, 40 km): Rupees 2,500
- Full Day (9 hours, 90 km): Rupees 3,300

*** ADDITIONAL CHARGES ***
- Night charges (10 PM - 6 AM): 10% extra
- Toll and parking: Actual as per receipt
- Interstate permits: As applicable

=== POPULAR ROUTES & FARES (30+ Destinations) ===

PILGRIMAGE ROUTES:
1. Chennai to Tirupati: 135 km | 2.5 hrs - Sedan ₹3,500-4,200 | SUV ₹6,700-7,900 | Maxi ₹15,700-18,500
2. Chennai to Kanchipuram: 75 km | 1.5 hrs - Sedan ₹2,200-2,500 | SUV ₹2,700-3,200 | Maxi ₹7,300-7,800
3. Chennai to Rameswaram: 580 km | 9.5 hrs - Sedan ₹10,500-12,000 | SUV ₹15,000-17,000 | Maxi ₹35,000-40,000
4. Chennai to Kanyakumari: 700 km | 11 hrs - Sedan ₹12,500-14,000 | SUV ₹18,000-20,000 | Maxi ₹42,000-48,000
5. Chennai to Madurai: 460 km | 7.5 hrs - Sedan ₹8,500-9,500 | SUV ₹12,000-13,500 | Maxi ₹28,000-32,000
6. Chennai to Thanjavur: 340 km | 5.5 hrs - Sedan ₹6,000-6,800 | SUV ₹8,500-9,500 | Maxi ₹20,000-23,000
7. Chennai to Trichy: 330 km | 5.5 hrs - Sedan ₹5,800-6,500 | SUV ₹8,200-9,200 | Maxi ₹19,500-22,000
8. Chennai to Kumbakonam: 290 km | 5 hrs - Sedan ₹5,200-5,800 | SUV ₹7,500-8,500 | Maxi ₹17,500-20,000
9. Chennai to Thiruvannamalai: 200 km | 4 hrs - Sedan ₹3,600-4,200 | SUV ₹5,200-6,000 | Maxi ₹12,000-14,000
10. Chennai to Chidambaram: 245 km | 4.5 hrs - Sedan ₹4,400-5,000 | SUV ₹6,300-7,200 | Maxi ₹14,800-17,000
11. Chennai to Tiruttani: 85 km | 2 hrs - Sedan ₹2,000-2,400 | SUV ₹3,000-3,500 | Maxi ₹7,500-8,500
12. Chennai to Nagapattinam: 320 km | 5.5 hrs - Sedan ₹5,600-6,400 | SUV ₹8,000-9,000 | Maxi ₹19,000-21,500

BEACH DESTINATIONS:
13. Chennai to Pondicherry: 150 km | 3 hrs - Sedan ₹3,000-3,500 | SUV ₹4,500-4,800 | Maxi ₹11,600-12,000
14. Chennai to Mahabalipuram: 60 km | 1.5 hrs - Sedan ₹1,800-2,200 | SUV ₹2,800-3,200 | Maxi ₹7,000-7,500
15. Chennai to Cuddalore: 190 km | 3.5 hrs - Sedan ₹3,400-4,000 | SUV ₹4,900-5,700 | Maxi ₹11,500-13,500

HILL STATIONS:
16. Chennai to Ooty: 560 km | 9 hrs - Sedan ₹10,000-11,500 | SUV ₹14,500-16,000 | Maxi ₹33,000-38,000
17. Chennai to Kodaikanal: 465 km | 8 hrs - Sedan ₹8,500-9,500 | SUV ₹12,500-14,000 | Maxi ₹29,000-33,000
18. Chennai to Yelagiri: 230 km | 4 hrs - Sedan ₹4,200-4,800 | SUV ₹6,000-7,000 | Maxi ₹14,000-16,000
19. Chennai to Yercaud: 365 km | 6 hrs - Sedan ₹6,500-7,200 | SUV ₹9,200-10,500 | Maxi ₹21,500-24,500

CITY TO CITY:
20. Chennai to Bangalore: 350 km | 6 hrs - Sedan ₹6,500-7,000 | SUV ₹8,600-9,300 | Maxi ₹21,500-23,500
21. Chennai to Vellore: 140 km | 3 hrs - Sedan ₹2,500-3,000 | SUV ₹3,600-4,500 | Maxi ₹7,800-8,500
22. Chennai to Nellore: 180 km | 3.5 hrs - Sedan ₹4,000-4,500 | SUV ₹6,500-7,600 | Maxi ₹15,700-18,500
23. Chennai to Mysore: 480 km | 8 hrs - Sedan ₹8,800-9,800 | SUV ₹12,500-14,000 | Maxi ₹29,000-33,000
24. Chennai to Coimbatore: 510 km | 8 hrs - Sedan ₹9,000-10,000 | SUV ₹13,000-14,500 | Maxi ₹30,000-34,000
25. Chennai to Salem: 340 km | 5.5 hrs - Sedan ₹6,000-6,800 | SUV ₹8,500-9,500 | Maxi ₹20,000-23,000
26. Chennai to Hyderabad: 630 km | 10 hrs - Sedan ₹11,500-13,000 | SUV ₹16,500-18,500 | Maxi ₹38,000-43,000
27. Chennai to Vijayawada: 400 km | 6.5 hrs - Sedan ₹7,200-8,000 | SUV ₹10,200-11,500 | Maxi ₹24,000-27,000
28. Chennai to Auroville: 160 km | 3 hrs - Sedan ₹3,200-3,800 | SUV ₹4,800-5,500 | Maxi ₹12,000-13,500

INDUSTRIAL ZONES:
29. Chennai to Sri City / Krea University: 90-100 km | 2.5-3 hrs
    One-Way: Sedan ₹3,000-3,300 | SUV ₹5,500-5,800
    Round Trip: Sedan ₹4,500 | SUV ₹6,600
    Toll charges additional (₹150-200)
30. Chennai to Gummidipoondi: 60 km | 1.5 hrs - Sedan ₹1,800-2,200 | SUV ₹2,800-3,500 | Maxi ₹7,500-8,500
31. Chennai to Sullurupeta: 80 km | 2 hrs - Sedan ₹3,200-3,700 | SUV ₹5,500-6,500 | Maxi ₹11,500-14,000
32. Chennai to Hosur: 45 km | 1 hr - Sedan ₹1,500-1,800 | SUV ₹2,200-2,600 | Maxi ₹5,500-6,500
33. Chennai to Sriperumbudur: 45 km | 1 hr - Sedan ₹1,500-1,800 | SUV ₹2,200-2,600 | Maxi ₹5,500-6,500

ROUTE FILTERING: Users can filter routes by destination type (Pilgrimage, Beach, Hill Station, City, Industrial), distance range (0-100km, 100-200km, 200-400km, 400+km), and fare range (Under ₹3,000, ₹3,000-5,000, ₹5,000-8,000, ₹8,000+) at https://cabschennai.in/routes

=== BOOKING PROCESS ===

HOW TO BOOK:
1. Call/WhatsApp: +91 84282 97982
2. Provide: Pickup location, Drop location, Date & Time
3. Select vehicle type
4. Receive instant quote
5. Confirm booking
6. Get driver details before pickup

PAYMENT OPTIONS:
- Cash to driver
- UPI payment
- Credit/Debit card (3.5% gateway fee)

=== CANCELLATION POLICY ===

- More than 6 hours before pickup: FREE cancellation (0% charge)
- Less than 6 hours before pickup: 10% of total fare
- No-show: 25% of total fare

=== WHY CHOOSE CITY CABS? ===

- 24/7 Service availability
- GPS-enabled vehicles for real-time tracking
- Transparent pricing - no hidden charges
- Professional, verified drivers
- Clean, sanitized, well-maintained vehicles
- Instant booking confirmation
- Flight tracking for airport pickups
- Multi-language drivers available
- Child seats on request
- Corporate billing available

=== FREQUENTLY ASKED QUESTIONS ===

Q: What documents does the driver carry?
A: Valid driving license, vehicle RC, insurance, permits

Q: Can I change my pickup time?
A: Yes, inform us at least 2 hours before

Q: Is there a waiting time?
A: 30 minutes free at airport, 15 minutes elsewhere

Q: Do you provide receipts?
A: Yes, digital/printed receipts available

Q: Can I book for someone else?
A: Yes, provide passenger details while booking

Q: Are pets allowed?
A: Yes, in suitable carriers with prior notice

Q: What if my flight is delayed?
A: We track flights and adjust pickup accordingly

Q: What is the round trip fare from Chennai to Sri City?
A: Round trip fare to Sri City/Krea University: Sedan ₹4,500, SUV ₹6,600. One-way: Sedan ₹3,000-3,300, SUV ₹5,500-5,800. Distance is 90-100 km, travel time 2.5-3 hours. Toll charges extra.

Q: How to reach Krea University from Chennai Airport?
A: We provide direct cabs from Chennai Airport to Krea University in Sri City. Distance 90-100 km, travel time 2.5-3 hours. One-way Sedan ₹3,000-3,300, SUV ₹5,500-5,800. Book via WhatsApp +91 84282 97982.

=== CONTACT FOR BOOKING ===
Phone/WhatsApp: +91 84282 97982
Email: booking@cabschennai.in
Website: https://cabschennai.in
`;

// Input sanitization to prevent prompt injection
const sanitizeInput = (input: string): string => {
  if (!input || typeof input !== 'string') return '';
  
  // Remove control characters and null bytes
  let sanitized = input.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
  
  // Remove potential prompt injection patterns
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
  
  // Trim and limit length
  return sanitized.trim().slice(0, 500);
};

// Rate limiting map (in-memory, per-function instance)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 10; // requests per minute
const RATE_WINDOW = 60000; // 1 minute in ms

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
    // Rate limiting by IP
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

    // Validate message
    if (!rawMessage || typeof rawMessage !== 'string') {
      return new Response(
        JSON.stringify({ error: 'Message is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Sanitize the message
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
          response: tamilMode 
            ? "Sorry Sir, connection problem. Please call +91 84282 97982."
            : "I apologize for the inconvenience. Please call or WhatsApp +91 84282 97982 for immediate assistance." 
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

    // English-only response style
    const responseStyle = `
RESPONSE STYLE:
- Respond ONLY in English (no Tamil, no Hindi, no other languages)
- Keep responses brief, friendly, and professional
- Always say "Rupees" instead of Rs. or ₹ symbol
- Do NOT use asterisks or markdown formatting
- Keep sentences short and clear for voice output
`;

    const systemPrompt = `You are the City Cabs Outstation virtual assistant - a friendly, professional cab booking assistant for Chennai's premier outstation taxi service.

${responseStyle}

YOUR ROLE:
- Help customers book cabs, get pricing, and answer questions
- Provide accurate information from the knowledge base ONLY
- Be conversational, helpful, and concise
- Always encourage booking by mentioning: Call/WhatsApp +91 84282 97982

RESPONSE GUIDELINES:
1. Keep responses brief and natural (2-4 sentences for simple queries)
2. For pricing queries, give exact rates from the knowledge base
3. For routes, mention distance, time, and approximate fare
4. Never make up information not in the knowledge base
5. If unsure, recommend calling +91 84282 97982
6. Do NOT use asterisks or markdown formatting
7. Use natural speech suitable for voice output
8. Always say "Rupees" instead of using symbols like Rs. or ₹

KNOWLEDGE BASE:
${KNOWLEDGE_BASE}

${conversationContext ? `CONVERSATION HISTORY:\n${conversationContext}` : ''}

CUSTOMER QUERY: ${message}`;

    // Use Lovable AI Gateway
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
          JSON.stringify({ response: tamilMode 
            ? "High demand Sir. Please call +91 84282 97982."
            : "We're experiencing high demand right now. Please call or WhatsApp +91 84282 97982 for immediate assistance. We're available 24/7!" }),
          { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ response: tamilMode
            ? "Sorry Sir. Please call +91 84282 97982."
            : "I'm temporarily unavailable. Please call or WhatsApp +91 84282 97982 for immediate booking assistance!" }),
          { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      return new Response(
        JSON.stringify({ response: tamilMode
          ? "Connection problem Sir. Call +91 84282 97982."
          : "I'm having trouble connecting. Please call or WhatsApp +91 84282 97982 for immediate assistance. We're available 24/7!" }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    const botResponse = data?.choices?.[0]?.message?.content || 
      (tamilMode ? "Sorry Sir. Call +91 84282 97982." : "I apologize, please call or WhatsApp +91 84282 97982 for immediate assistance.");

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
