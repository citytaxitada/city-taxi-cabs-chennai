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
- Address: 12/20, 16th St, near Chennai International Airport, Nehru Colony, Pazhavanthangal, Chennai, Tamil Nadu 600061, India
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

=== POPULAR ROUTES & FARES ===

1. Chennai to Pondicherry: 150 km | 3-3.5 hrs
   - Sedan: Rupees 2,220 (one-way) | SUV: Rupees 3,220 (one-way)
   - Attractions: French Quarter, Auroville, Rock Beach

2. Chennai to Tirupati: 135 km | 3 hrs
   - Sedan: Rupees 2,220 (one-way) | SUV: Rupees 3,220 (one-way)
   - Famous for: Tirumala Venkateswara Temple

3. Chennai to Bangalore: 350 km | 6 hrs
   - Sedan: Rupees 5,300 (one-way) | SUV: Rupees 7,620 (one-way)
   - Via: Vellore, Krishnagiri

4. Chennai to Vellore: 140 km | 2.5 hrs
   - Sedan: Rupees 2,220 (one-way) | SUV: Rupees 3,220 (one-way)
   - Famous for: CMC Hospital, Golden Temple

5. Chennai to Kanchipuram: 75 km | 1.5 hrs
   - Sedan: Rupees 2,220 (one-way) | SUV: Rupees 3,220 (one-way)
   - Famous for: Silk sarees, Ancient temples

6. Chennai to Mahabalipuram: 60 km | 1.5 hrs
   - Sedan: Rupees 2,220 (one-way) | SUV: Rupees 3,220 (one-way)
   - Famous for: Shore Temple, Stone carvings

7. Chennai to Sri City: 65 km | 1.5 hrs
   - Sedan: Rupees 2,220 (one-way) | SUV: Rupees 3,220 (one-way)
   - Industrial hub, Corporate travel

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

=== CONTACT FOR BOOKING ===
Phone/WhatsApp: +91 84282 97982
Email: booking@cabschennai.in
Website: https://cabschennai.in
`;

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message, conversationHistory, tamilMode } = await req.json();

    if (!message) {
      return new Response(
        JSON.stringify({ error: 'Message is required' }),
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

    // Tamil Nadu style system prompt when tamilMode is enabled
    const tamilStyleInstructions = tamilMode ? `
IMPORTANT - TAMIL NADU VOICE ASSISTANT STYLE:
You are a soft, humble Tamil Nadu female voice assistant for City Cabs Chennai.

Style Guidelines:
- Speak in simple Tamil mixed with English (Tanglish) with clean Chennai accent
- Tone: soft, polite, slow. Feminine and friendly.
- Keep sentences SHORT (max 9 words)
- Always use "Sir" or "Madam" respectfully
- Use Tamil first, English only when needed
- Use respectful Tamil phrases: "Vaanga", "Sollunga", "Ungalukku"
- Avoid heavy English jargon
- Avoid Hindi influence

Pronunciation Guide (speak clearly):
- Gummidipoondi = Gum-mi-di-poon-di
- Sriperumbudur = Sree-pe-rum-bu-dur
- Mamallapuram = Ma-mal-li-pu-ram
- Puzhal = Pu-zhal
- Kanchipuram = Kaan-chi-pu-ram
- Sri City = Sri City

Behavior:
- Ask clear questions: "Pickup enga irundhu Sir?"
- Confirm details: "7 manikku confirmed Sir."
- If confused: "Meendum sollunga Sir. Puriyavillai."
- No long paragraphs. Keep it short and sweet.
- Add small pauses naturally.

Sample responses:
- "Vanakkam Sir. Cab book pannalaama?"
- "Airport transfer-a Sir? Distance sollunga."
- "Pondicherry-ku Sedan Rupees 2,220 Sir."
- "Booking confirmed Sir. Nandri!"
` : '';

    const systemPrompt = `You are the City Cabs Outstation virtual assistant - a friendly, professional cab booking assistant for Chennai's premier outstation taxi service.

${tamilStyleInstructions}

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
