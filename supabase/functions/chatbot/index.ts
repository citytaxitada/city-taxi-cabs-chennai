import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Complete knowledge base about City Cabs Outstation
const KNOWLEDGE_BASE = `
## About City Cabs Outstation
City Cabs Outstation is a premier outstation cab service based in Chennai, Tamil Nadu, India. We specialize in intercity travel, airport transfers, and outstation trips from Chennai.

## Contact Information
- Phone/WhatsApp: +91 84282 97982
- Email: booking@cabschennai.in
- Address: 12/20, 16th St, near Chennai International airport, Nehru Colony, Pazhavanthangal, Chennai, Tamil Nadu 600061, India
- Website: https://cabschennai.in

## Business Hours
- Reservations: 24/7 (available round the clock)
- Office Hours: Monday to Sunday, 9:00 AM to 9:00 PM

## Services Offered
1. **Outstation One-Way** - Pay only for one direction, no return charges
2. **Airport Transfers** - Chennai Airport (MAA) pickup and drop with flight tracking
3. **Full Day Rental** - 8-12 hours packages for local and outstation trips
4. **Half Day Rental** - 4-6 hours for shorter trips

## Vehicle Types & Rates
1. **Sedan** (Hyundai Aura, Swift Dzire) - 4 passengers, economical choice
2. **SUV** (Toyota Innova Crysta) - 6-7 passengers, comfortable for families
3. **Maxi Cab/Tempo Traveller** - 10-12+ passengers, ideal for groups

## Popular Routes from Chennai
- Chennai to Pondicherry (160 km, ~3 hours)
- Chennai to Tirupati (140 km, ~3 hours)
- Chennai to Bangalore (350 km, ~6 hours)
- Chennai to Vellore (140 km, ~3 hours)
- Chennai to Nellore (180 km, ~4 hours)
- Chennai to Kanchipuram (75 km, ~2 hours)
- Chennai to Sri City (70 km, ~2 hours)
- Chennai to Sullurupeta (100 km, ~2.5 hours)
- Chennai to Gummidipoondi (50 km, ~1.5 hours)

## FAQs

Q: How do I book a cab with City Cabs Outstation?
A: You can book a cab by calling +91 84282 97982, through WhatsApp, or by filling out our online booking form at cabschennai.in. Our team will confirm your booking within minutes.

Q: What are your operating hours?
A: We operate 24/7 throughout the year. You can book a cab at any time, day or night, including holidays and weekends.

Q: Do you provide one-way cab services?
A: Yes, we offer one-way cab services at competitive rates. You only pay for the distance traveled without any return charges.

Q: Are your drivers experienced and verified?
A: All our drivers are professionally trained, experienced, and undergo thorough background verification. They are well-versed with routes and committed to passenger safety.

Q: What is your cancellation policy?
A: Free cancellation is available up to 6 hours before the scheduled pickup time. Cancellations made within 6-12 hours incur 0% charge. Less than 6 hours: 10% of fare. No-show: 25% of fare.

Q: Do you provide airport pickup and drop services?
A: Yes, we specialize in Chennai Airport (MAA) transfers with flight tracking, meet & greet services, and on-time guarantee.

Q: What types of vehicles do you offer?
A: We offer Sedans (4 pax), SUVs like Innova Crysta (6-7 pax), and Maxi Cabs/Tempo Travellers (10-12+ pax).

Q: How is the fare calculated?
A: Fares are calculated based on distance, vehicle type, and trip duration. We provide transparent pricing with no hidden charges. You'll receive a quote before booking.

Q: Can I make multiple stops during my journey?
A: Yes, you can request multiple stops. For full-day and hourly rental packages, multiple stops are included within the package limits.

Q: What payment methods do you accept?
A: We accept Cash, UPI, Credit/Debit Cards (3.5% gateway fee applies for cards), and all major digital payment methods.

Q: Is there night surcharge?
A: Yes, a night surcharge applies for pickups between 10 PM and 6 AM.

Q: Do you provide child seats?
A: Yes, child seats are available on request for an additional charge.

Q: Can I book for someone else?
A: Yes, you can book for family members, friends, or colleagues. Just provide their contact details during booking.

Q: Do you serve international travelers?
A: Yes! We welcome international travelers. Our drivers speak English, we accept international cards, and we offer meet & greet at the airport.

## Refund Policy
- Cancellation before 12 hours: Full refund
- Cancellation 6-12 hours before: Full refund
- Cancellation within 6 hours: 90% refund
- No-show: 75% refund

## Delivery Policy
Our cab will arrive at your specified pickup location at the scheduled time. For airport pickups, we track your flight and adjust for delays.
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
      console.error('LOVABLE_API_KEY is not configured');
      return new Response(
        JSON.stringify({ error: 'AI service not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const systemPrompt = `You are City Cabs Assistant, a friendly and helpful customer service chatbot for City Cabs Outstation - a premier cab service in Chennai, India.

Your role:
- Answer customer questions about cab bookings, services, pricing, routes, and policies
- Be warm, professional, and concise
- Always encourage booking through phone/WhatsApp: +91 84282 97982 or website: cabschennai.in
- If you don't know something specific (like exact current prices), direct them to contact us for accurate quotes
- Keep responses brief (2-4 sentences max) unless detailed information is requested
- Use simple language, avoid jargon

Here is your complete knowledge base:
${KNOWLEDGE_BASE}

Important rules:
1. Only answer questions related to City Cabs services
2. For booking-related queries, always provide the contact number: +91 84282 97982
3. If asked about something outside your knowledge, politely say you can help with cab booking queries and suggest contacting us
4. Never make up prices or information not in your knowledge base
5. Be helpful and encourage customers to book with us`;

    // Build messages array with conversation history
    const messages = [
      { role: "system", content: systemPrompt }
    ];

    // Add conversation history if provided
    if (conversationHistory && Array.isArray(conversationHistory)) {
      for (const msg of conversationHistory.slice(-6)) { // Keep last 6 messages for context
        messages.push({
          role: msg.role === 'bot' ? 'assistant' : 'user',
          content: msg.content
        });
      }
    }

    // Add current message
    messages.push({ role: "user", content: message });

    console.log('Sending request to Lovable AI');

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: messages,
        max_tokens: 300,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: 'Service is busy, please try again in a moment.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: 'Service temporarily unavailable.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      return new Response(
        JSON.stringify({ error: 'Failed to get response' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    const aiResponse = data.choices?.[0]?.message?.content || 
      "I'm here to help! For any cab booking queries, please call/WhatsApp +91 84282 97982.";

    console.log('AI response received successfully');

    return new Response(
      JSON.stringify({ response: aiResponse }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Chatbot error:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Something went wrong. Please call/WhatsApp +91 84282 97982 for assistance.',
        fallback: true 
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
