import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Complete website knowledge base with full content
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

1. OUTSTATION ONE-WAY DROP:
   - Door-to-door pickup and drop service
   - Minimum billing: 140 km
   - Professional drivers with local knowledge
   - Available 24/7
   - Perfect for airport transfers, railway station pickups

2. OUTSTATION ROUND TRIP:
   - Multi-day tours with same vehicle and driver
   - Minimum billing: 250 km/day
   - Driver stays with you throughout
   - Ideal for pilgrimages, family trips, business tours

3. LOCAL CHENNAI PACKAGE:
   - 8 hours / 80 km package
   - Perfect for city tours, shopping, meetings
   - Multiple stops within Chennai
   - Air-conditioned comfort

4. AIRPORT/RAILWAY STATION TRANSFER:
   - Chennai International Airport (MAA) pickup/drop
   - Chennai Central Railway Station service
   - Meet & greet at arrival
   - Flight tracking for delays
   - 15 km radius coverage

=== VEHICLE FLEET ===

1. SEDAN (4+1 Seater):
   - Swift Dzire, Hyundai Aura, Etios
   - Best for: 2-4 passengers with light luggage
   - Features: AC, comfortable seating, good boot space

2. PREMIUM SEDAN (4+1 Seater):
   - Honda Amaze, Hyundai Xcent
   - Best for: Business travel, small families
   - Features: Premium interiors, extra legroom

3. SUV (6+1 Seater):
   - Toyota Innova, Maruti Ertiga, Mahindra Marazzo
   - Best for: Families, groups up to 6
   - Features: Spacious, large luggage capacity

4. LUXURY SUV (6+1 Seater):
   - Toyota Innova Crysta
   - Best for: VIP travel, corporate
   - Features: Captain seats, premium comfort

5. TEMPO TRAVELLER (12-17 Seater):
   - Best for: Large groups, pilgrimages
   - Features: Push-back seats, AC, music system

=== DETAILED TARIFF ===

AIRPORT/RAILWAY TRANSFER (within 15 km):
- SEDAN: ₹600 - ₹1,200
- PREMIUM SEDAN: ₹1,300 - ₹1,500
- SUV: ₹1,200 - ₹2,500
- LUXURY SUV: ₹2,500 - ₹3,500
- Extra: Toll, parking, airport entry charges

LOCAL CHENNAI (8 hrs/80 km):
- SEDAN: ₹2,200 - ₹2,500 | Extra km: ₹14 | Extra hr: ₹150
- PREMIUM SEDAN: ₹2,500 - ₹2,800 | Extra km: ₹15 | Extra hr: ₹175
- SUV: ₹3,200 - ₹3,500 | Extra km: ₹18 | Extra hr: ₹200
- LUXURY SUV: ₹3,500 - ₹3,800 | Extra km: ₹21 | Extra hr: ₹225

OUTSTATION ONE-WAY (min 140 km):
- SEDAN: ₹14-15/km
- PREMIUM SEDAN: ₹15/km
- SUV: ₹18-19/km
- LUXURY SUV: ₹20-21/km
- TEMPO TRAVELLER: ₹25-28/km
- Driver bata: ₹400 (included for >300km)

OUTSTATION ROUND TRIP (min 250 km/day):
- SEDAN: ₹13/km | Driver bata: ₹400/day
- SUV: ₹17/km | Driver bata: ₹500/day
- LUXURY SUV: ₹19/km | Driver bata: ₹500/day

ADDITIONAL CHARGES:
- Night charges (10 PM - 6 AM): 10% extra
- Extra baggage (23kg+): ₹100-200
- Child seat: ₹200
- Toll and parking: Actual as per receipt

=== POPULAR ROUTES & FARES ===

1. Chennai to Pondicherry: 150 km | 3-3.5 hrs
   - Sedan: ₹2,100-2,250 | SUV: ₹2,700-2,850
   - Attractions: French Quarter, Auroville, Rock Beach

2. Chennai to Tirupati: 135 km | 3 hrs
   - Sedan: ₹1,890-2,025 | SUV: ₹2,430-2,565
   - Famous for: Tirumala Venkateswara Temple

3. Chennai to Bangalore: 350 km | 6 hrs
   - Sedan: ₹4,900-5,250 | SUV: ₹6,300-6,650
   - Via: Vellore, Krishnagiri

4. Chennai to Vellore: 140 km | 2.5 hrs
   - Sedan: ₹1,960-2,100 | SUV: ₹2,520-2,660
   - Famous for: CMC Hospital, Golden Temple

5. Chennai to Kanchipuram: 75 km | 1.5 hrs
   - Sedan: ₹1,050-1,125 | SUV: ₹1,350-1,425
   - Famous for: Silk sarees, Ancient temples

6. Chennai to Mahabalipuram: 60 km | 1.5 hrs
   - Sedan: ₹840-900 | SUV: ₹1,080-1,140
   - Famous for: Shore Temple, Stone carvings

7. Chennai to Nellore: 175 km | 3.5 hrs
   - Sedan: ₹2,450-2,625 | SUV: ₹3,150-3,325

8. Chennai to Sri City: 65 km | 1.5 hrs
   - Sedan: ₹910-975 | SUV: ₹1,170-1,235
   - Industrial hub, Corporate travel

9. Chennai to Sullurupeta: 90 km | 2 hrs
   - Sedan: ₹1,260-1,350 | SUV: ₹1,620-1,710

10. Chennai to Gummidipoondi: 50 km | 1 hr
    - Sedan: ₹700-750 | SUV: ₹900-950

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

- More than 6 hours before pickup: FREE cancellation
- Less than 6 hours before pickup: 10% of total fare
- No-show: 25% of total fare

=== WHY CHOOSE CITY CABS? ===

✓ 24/7 Service availability
✓ GPS-enabled vehicles for real-time tracking
✓ Transparent pricing - no hidden charges
✓ Professional, verified drivers
✓ Clean, sanitized, well-maintained vehicles
✓ Instant booking confirmation
✓ Flight tracking for airport pickups
✓ Multi-language drivers available
✓ Child seats on request
✓ Corporate billing available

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
    const { message, conversationHistory } = await req.json();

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

    const systemPrompt = `You are the City Cabs Outstation virtual assistant - a friendly, professional cab booking assistant for Chennai's premier outstation taxi service.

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
