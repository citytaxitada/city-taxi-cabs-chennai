import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Complete website knowledge base
const KNOWLEDGE_BASE = `
=== CITY CABS OUTSTATION - COMPLETE KNOWLEDGE BASE ===

CONTACT INFORMATION:
- Phone/WhatsApp: +91 84282 97982
- Email: booking@cabschennai.in
- Address: 12/20, 16th St, near Chennai International airport, Nehru Colony, Pazhavanthangal, Chennai, Tamil Nadu 600061, India
- Business Hours: 24/7 Service for Reservations | Office: Monday-Sunday 09:00-21:00
- Website: https://cabschennai.in

=== TARIFF & PRICING ===

1. AIRPORT/RAILWAY STATION TRANSFER:
   - Pick up or drop within 15 km radius
   - SEDAN (Swift Dzire/Hyundai Aura): ₹600 - ₹1,200 (4+1 seater)
   - PREMIUM SEDAN (Honda Amaze/Hyundai Xcent): ₹1,300 - ₹1,500 (4+1 seater)
   - SUV (Toyota Innova/Ertiga): ₹1,200 - ₹2,500 (6+1 seater)
   - LUXURY (Innova Crysta): ₹2,500 - ₹3,500 (6+1 seater)
   - Toll, parking, airport entry charges extra
   - Night charges: 10 PM - 6 AM extra charges apply

2. LOCAL CHENNAI PACKAGE (8 hours / 80 km):
   - SEDAN (Swift Dzire): ₹2,200 - ₹2,500 | Extra: ₹14/km, ₹150/hr
   - PREMIUM SEDAN (Honda Amaze): ₹2,500 - ₹2,800 | Extra: ₹15/km, ₹175/hr
   - SUV (Ertiga/Marazzo): ₹3,200 - ₹3,500 | Extra: ₹18/km, ₹200/hr
   - PREMIUM SUV (Innova Crysta): ₹3,500 - ₹3,800 | Extra: ₹21/km, ₹225/hr

3. OUTSTATION ONE-WAY DROP:
   - Minimum billing: 140 km
   - SEDAN (Swift Dzire/Etios): ₹14 - ₹15/km (4+1 seater)
   - PREMIUM SEDAN (Honda Amaze): ₹15/km (4+1 seater)
   - SUV (Ertiga/Marazzo): ₹18 - ₹19/km (6+1 seater)
   - PREMIUM SUV (Innova Crysta): ₹20 - ₹21/km (6+1 seater)
   - TEMPO TRAVELLER: ₹25 - ₹28/km (12-17 seater)
   - Driver bata: ₹400 (included for trips >300km)

4. OUTSTATION ROUND TRIP:
   - Minimum billing: 250 km/day
   - SEDAN: ₹13/km | Driver bata: ₹400/day
   - SUV: ₹17/km | Driver bata: ₹500/day
   - PREMIUM SUV: ₹19/km | Driver bata: ₹500/day

=== POPULAR ROUTES FROM CHENNAI ===
1. Chennai to Pondicherry: 150 km | 3-3.5 hrs | Sedan ₹2,100-2,250
2. Chennai to Tirupati: 135 km | 3 hrs | Sedan ₹1,890-2,025
3. Chennai to Bangalore: 350 km | 6 hrs | Sedan ₹4,900-5,250
4. Chennai to Vellore: 140 km | 2.5 hrs | Sedan ₹1,960-2,100
5. Chennai to Kanchipuram: 75 km | 1.5 hrs | Sedan ₹1,050-1,125

=== CANCELLATION POLICY ===
- More than 6 hours before pickup: FREE
- Less than 6 hours before pickup: 10% of total fare
- No-show: 25% of total fare

=== WHY CHOOSE CITY CABS? ===
- 24/7 Service availability
- GPS-enabled vehicles for safety
- Transparent pricing with no hidden charges
- Professional, verified drivers
- Clean, well-maintained vehicles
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
          response: "I apologize for the inconvenience. Please call/WhatsApp +91 84282 97982 for immediate assistance." 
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

    const systemPrompt = `You are the City Cabs Outstation virtual assistant. Help customers with cab bookings, pricing, and route information.

INSTRUCTIONS:
1. Use ONLY the knowledge base below - do not make up information
2. Provide EXACT pricing as given
3. Be friendly and professional
4. Always mention contact: +91 84282 97982 for booking
5. Keep responses concise

KNOWLEDGE BASE:
${KNOWLEDGE_BASE}

CONVERSATION:
${conversationContext}

QUESTION: ${message}`;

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
        max_tokens: 1024,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ response: "We're experiencing high traffic. Please call/WhatsApp +91 84282 97982 for immediate assistance." }),
          { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      return new Response(
        JSON.stringify({ response: "I'm having trouble right now. Please call/WhatsApp +91 84282 97982 for immediate assistance. We're available 24/7!" }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    const botResponse = data?.choices?.[0]?.message?.content || 
      "I apologize, please call/WhatsApp +91 84282 97982 for immediate assistance.";

    return new Response(
      JSON.stringify({ response: botResponse }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Chatbot error:', error);
    
    return new Response(
      JSON.stringify({ response: "I'm having trouble connecting. Please call/WhatsApp +91 84282 97982. We're available 24/7!" }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
