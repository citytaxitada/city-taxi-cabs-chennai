import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Complete website knowledge base - EXACT content from all pages
const KNOWLEDGE_BASE = `
=== CITY CABS OUTSTATION - COMPLETE KNOWLEDGE BASE ===

CONTACT INFORMATION:
- Phone/WhatsApp: +91 84282 97982
- Email: booking@cabschennai.in
- Address: 12/20, 16th St, near Chennai International airport, Nehru Colony, Pazhavanthangal, Chennai, Tamil Nadu 600061, India
- Business Hours: 24/7 Service for Reservations | Office: Monday-Sunday 09:00-21:00
- Website: https://cabschennai.in

=== TARIFF & PRICING (EXACT FROM TARIFF PAGE) ===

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
   - Toll and parking charges extra
   - Night charges apply between 10 PM - 6 AM

3. OUTSTATION ONE-WAY DROP:
   - Minimum billing: 140 km
   - SEDAN (Swift Dzire/Etios): ₹14 - ₹15/km (4+1 seater)
   - PREMIUM SEDAN (Honda Amaze): ₹15/km (4+1 seater)
   - SUV (Ertiga/Marazzo): ₹18 - ₹19/km (6+1 seater)
   - PREMIUM SUV (Innova Crysta): ₹20 - ₹21/km (6+1 seater)
   - TEMPO TRAVELLER: ₹25 - ₹28/km (12-17 seater)
   - Driver bata: ₹400 (included for trips >300km)
   - Toll and state permit charges extra

4. OUTSTATION ROUND TRIP:
   - Minimum billing: 250 km/day
   - SEDAN (Swift Dzire/Etios): ₹13/km | Driver bata: ₹400/day
   - PREMIUM SEDAN (Honda Amaze): ₹14/km | Driver bata: ₹400/day
   - SUV (Ertiga/Marazzo): ₹17/km | Driver bata: ₹500/day
   - PREMIUM SUV (Innova Crysta): ₹19/km | Driver bata: ₹500/day
   - TEMPO TRAVELLER: ₹22 - ₹25/km | Driver bata: ₹600/day
   - For same-day 500km trips: Driver bata ₹600
   - Toll, parking, state permit extra

5. TOUR PACKAGES:
   - Chennai to Pondicherry Day Trip: Sedan ₹3,500 | SUV ₹5,500
   - Chennai to Tirupati Day Trip: Sedan ₹4,500 | SUV ₹6,500
   - Chennai to Mahabalipuram Half Day: Sedan ₹2,000 | SUV ₹3,500
   - Chennai to Kanchipuram Day Trip: Sedan ₹3,000 | SUV ₹4,500
   - 2-Day South Tamil Nadu Tour: Sedan ₹8,000 | SUV ₹12,000
   - All packages include driver bata, toll and parking extra

6. PILGRIM PACKAGES:
   - Tirupati Darshan Package (1 Day): Sedan ₹5,500 | SUV ₹7,500
   - Tirupati + Kalahasti (2 Days): Sedan ₹7,500 | SUV ₹10,500
   - Rameshwaram Package (2 Days): Sedan ₹10,000 | SUV ₹14,000
   - Madurai + Rameshwaram (3 Days): Sedan ₹14,000 | SUV ₹18,000
   - Includes driver bata, toll and parking charges extra

=== ADDITIONAL CHARGES ===
- Toll Charges: As per actual (paid by customer)
- Parking Charges: As per actual
- State Permit: ₹200 - ₹500 depending on state
- Night Surcharge: 10% (10 PM - 6 AM)
- Driver Bata: ₹400-500/day (₹600 for 500km same day trips)
- GST: 5% on total fare
- Card/UPI Payment: 3.5% gateway fee applies
- Airport Entry: ₹100-150 extra

=== VEHICLE TYPES ===
1. SEDAN (4+1 seater): Swift Dzire, Hyundai Aura, Toyota Etios
   - Best for: 2-3 passengers with light luggage
   - Luggage: 2 large + 2 small bags

2. PREMIUM SEDAN (4+1 seater): Honda Amaze, Hyundai Xcent
   - Best for: Business travelers, comfortable rides
   - Luggage: 2 large + 2 small bags

3. SUV (6+1 seater): Maruti Ertiga, Mahindra Marazzo
   - Best for: Family trips, 4-5 passengers
   - Luggage: 3 large + 3 small bags

4. PREMIUM SUV (6+1 seater): Toyota Innova Crysta
   - Best for: Premium comfort, business groups
   - Luggage: 4 large + 4 small bags

5. TEMPO TRAVELLER (12-17 seater):
   - Best for: Group tours, pilgrimages
   - Luggage: Multiple large bags

=== POPULAR ROUTES FROM CHENNAI ===
1. Chennai to Pondicherry: 150 km | 3-3.5 hrs | Sedan ₹2,100-2,250
2. Chennai to Tirupati: 135 km | 3 hrs | Sedan ₹1,890-2,025
3. Chennai to Bangalore: 350 km | 6 hrs | Sedan ₹4,900-5,250
4. Chennai to Vellore: 140 km | 2.5 hrs | Sedan ₹1,960-2,100
5. Chennai to Kanchipuram: 75 km | 1.5 hrs | Sedan ₹1,050-1,125
6. Chennai to Mahabalipuram: 60 km | 1.5 hrs | Sedan ₹840-900
7. Chennai to Nellore: 175 km | 3.5 hrs | Sedan ₹2,450-2,625
8. Chennai to Sri City: 65 km | 1.5 hrs | Sedan ₹910-975
9. Chennai to Sullurupeta: 90 km | 2 hrs | Sedan ₹1,260-1,350

=== FREQUENTLY ASKED QUESTIONS (EXACT FROM WEBSITE) ===

Q: How do I book a cab with City Cabs?
A: You can book through our website form, call us at +91 84282 97982, or WhatsApp us directly. We'll confirm your booking within minutes.

Q: What areas do you serve from Chennai?
A: We serve all major destinations from Chennai including Pondicherry, Tirupati, Bangalore, Vellore, Kanchipuram, Mahabalipuram, and more. We cover Tamil Nadu, Andhra Pradesh, Karnataka, and Kerala.

Q: What types of vehicles are available?
A: We offer Sedans (Swift Dzire, Etios), SUVs (Innova, Ertiga), and Tempo Travellers for larger groups. All vehicles are well-maintained, air-conditioned, and GPS-enabled.

Q: Are your drivers experienced and verified?
A: Yes, all our drivers are professionally trained, police-verified, and have extensive knowledge of routes. They speak English, Hindi, Tamil, and Telugu.

Q: What's included in the fare?
A: Our fares include the base fare, driver charges, and fuel. Toll charges, parking fees, and state permits are extra and paid by the customer.

Q: Do you provide airport pickup and drop services?
A: Yes, we provide 24/7 airport pickup and drop services at Chennai Airport. Our drivers track your flight and wait with a name board. Services include meet & greet.

Q: Can I modify or cancel my booking?
A: Yes, you can modify or cancel up to 6 hours before pickup for free. Cancellation within 6 hours incurs 10% charge. No-show is 25% charge.

Q: What payment methods do you accept?
A: We accept Cash, UPI (GPay, PhonePe, Paytm), Credit/Debit Cards (3.5% gateway fee), and Bank Transfer for corporate bookings.

Q: Is there a minimum booking distance?
A: For one-way outstation trips, minimum billing is 140 km. For round trips, it's 250 km per day. Local packages have specific hour/km limits.

Q: Do you offer corporate/business accounts?
A: Yes, we offer corporate accounts with monthly billing, dedicated relationship manager, priority booking, and customized rates. Email us at booking@cabschennai.in.

Q: What if my flight is delayed?
A: Our drivers monitor flight status. For delays, we adjust pickup time at no extra charge. Just inform us about your flight number during booking.

Q: Are child seats available?
A: Yes, child seats and booster seats are available on request at no extra charge. Please mention this requirement while booking.

=== CANCELLATION POLICY ===
- More than 6 hours before pickup: 0% cancellation charge (FREE)
- Less than 6 hours before pickup: 10% of total fare
- No-show (not showing up): 25% of total fare
- Refunds processed within 5-7 business days

=== BOOKING PROCESS ===
1. Fill the booking form or call/WhatsApp +91 84282 97982
2. Provide pickup location, drop location, date, time
3. Select vehicle type
4. Receive instant quote
5. Confirm booking
6. Receive confirmation with driver details 2 hours before pickup
7. Driver arrives at pickup point
8. Pay after trip completion

=== WHY CHOOSE CITY CABS? ===
- 24/7 Service availability
- GPS-enabled vehicles for safety
- Transparent pricing with no hidden charges
- Professional, verified drivers
- Clean, well-maintained vehicles
- Real-time booking confirmation
- Flight tracking for airport pickups
- Multiple payment options
- Corporate billing available
- 10+ years of experience

=== IMPORTANT NOTES ===
- All rates are subject to availability
- Prices may vary during peak season (Pongal, Diwali, Christmas)
- Hill station trips may have additional charges
- Driver decides the route unless customer specifies
- Waiting charges apply after 45 minutes at pickup
- Interstate permits required for crossing state borders
`;

serve(async (req) => {
  // Handle CORS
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

    const GEMINI_API_KEY = Deno.env.get('GEMINI_API_KEY');
    
    if (!GEMINI_API_KEY) {
      console.error('GEMINI_API_KEY not configured');
      return new Response(
        JSON.stringify({ 
          response: "I apologize for the inconvenience. Please call/WhatsApp +91 84282 97982 for immediate assistance." 
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Build conversation context
    const conversationContext = conversationHistory
      ?.slice(-6)
      ?.map((msg: { role: string; content: string }) => 
        `${msg.role === 'user' ? 'Customer' : 'Assistant'}: ${msg.content}`
      )
      ?.join('\n') || '';

    const systemPrompt = `You are the City Cabs Outstation virtual assistant. You help customers with cab bookings, pricing inquiries, route information, and general questions about our services.

IMPORTANT INSTRUCTIONS:
1. Use ONLY the information from the knowledge base below to answer questions
2. Provide EXACT pricing and details as given - do not make up numbers
3. Be friendly, professional, and helpful
4. If asked about specific routes, provide distance, time, and fare estimates
5. Always mention our contact: +91 84282 97982 for booking or further assistance
6. For questions outside the knowledge base, politely say you don't have that information and suggest calling
7. Keep responses concise but complete
8. Use bullet points for pricing and multiple items
9. Always mention relevant additional charges (toll, parking, etc.)

KNOWLEDGE BASE:
${KNOWLEDGE_BASE}

CONVERSATION HISTORY:
${conversationContext}

CUSTOMER QUESTION: ${message}

Provide a helpful, accurate response based on the knowledge base above:`;

    // Call Gemini API
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: systemPrompt
            }]
          }],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          },
          safetySettings: [
            { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
            { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
            { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_MEDIUM_AND_ABOVE" },
            { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_MEDIUM_AND_ABOVE" }
          ]
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Gemini API error:', response.status, errorText);
      
      return new Response(
        JSON.stringify({ 
          response: "I'm having trouble right now. Please call/WhatsApp +91 84282 97982 for immediate assistance. We're available 24/7!" 
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    
    const botResponse = data?.candidates?.[0]?.content?.parts?.[0]?.text || 
      "I apologize, I couldn't process your request. Please call/WhatsApp +91 84282 97982 for immediate assistance.";

    return new Response(
      JSON.stringify({ response: botResponse }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Chatbot error:', error);
    
    return new Response(
      JSON.stringify({ 
        response: "I'm having trouble connecting right now. For immediate assistance, please call/WhatsApp +91 84282 97982. We're available 24/7!" 
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
