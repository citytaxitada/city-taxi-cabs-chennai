import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { locationId, district, taluk, cityTown, generateType } = await req.json();

    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    const locationName = cityTown || taluk || district;
    const fullLocation = [cityTown, taluk, district].filter(Boolean).join(', ');

    let systemPrompt = '';
    let userPrompt = '';

    if (generateType === 'content') {
      systemPrompt = `You are a local travel and cab service expert for Tamil Nadu, India. Generate SEO-optimized content for cab service location pages. Your responses must be in valid JSON format.`;
      
      userPrompt = `Generate comprehensive location content for "${locationName}" in ${fullLocation}, Tamil Nadu for a cab booking website (City Cabs Chennai).

Return a JSON array of content items. Each item should have:
- content_type: One of "airport", "railway_station", "bus_stand", "attraction", "temple", "industrial_zone", "hospital", "educational", "hotel", "beach", "hill_station", "connectivity"
- name: The actual name of the place/landmark
- description: 2-3 sentences about the place and why travelers visit (include natural keywords for SEO)
- distance_km: Approximate distance from Chennai in kilometers (null if unknown)
- cab_fare_estimate: Estimated one-way cab fare from Chennai (e.g., "₹2,500 - ₹3,000")
- is_featured: true for major landmarks, false for others

Include 8-15 relevant items covering:
1. Major transportation hubs (airports, railway stations, bus stands)
2. Tourist attractions and temples
3. Industrial zones or IT parks (if any)
4. Major hospitals
5. Educational institutions
6. Hotels and accommodations
7. Natural attractions (beaches, hills, waterfalls)

Focus on places people actually travel to by cab. Use natural, conversational language with location-specific keywords.

Return ONLY the JSON array, no other text.`;
    } else if (generateType === 'faqs') {
      systemPrompt = `You are a customer service expert for a cab company in Tamil Nadu, India. Generate helpful FAQs for location-specific pages. Your responses must be in valid JSON format.`;
      
      userPrompt = `Generate 6-10 frequently asked questions for "${locationName}" in ${fullLocation}, Tamil Nadu for a cab booking website (City Cabs Chennai).

Return a JSON array of FAQ items. Each item should have:
- question: A natural, commonly asked question about cab services to/from this location
- answer: A helpful, detailed answer (2-4 sentences) with specific information

Include questions about:
1. Distance and travel time from Chennai
2. Cab fare estimates (Sedan, SUV, Tempo Traveller)
3. Best routes and road conditions
4. Pickup/drop locations
5. Booking process and payment
6. Safety and comfort features
7. Local attractions to visit
8. Best time to travel

Use natural language that matches how customers actually ask questions. Include specific fare ranges and travel times where relevant.

Return ONLY the JSON array, no other text.`;
    } else if (generateType === 'seo') {
      systemPrompt = `You are an SEO expert specializing in local cab service websites in India. Generate optimized meta content. Your responses must be in valid JSON format.`;
      
      userPrompt = `Generate SEO metadata for "${locationName}" in ${fullLocation}, Tamil Nadu for a cab booking website (City Cabs Chennai).

Return a JSON object with:
- meta_title: SEO title under 60 chars including location and "Cab Service" or "Taxi Booking" (e.g., "Cab Service in Gummidipoondi | Book Taxi from Chennai")
- meta_description: 150-160 chars meta description with call-to-action and keywords
- hero_description: 2-3 sentence hero section description highlighting cab services, key destinations, and why to choose City Cabs

Focus on local SEO keywords like:
- "[Location] cab service"
- "Chennai to [Location] taxi"
- "[Location] outstation cabs"
- "Book cab to [Location]"

Return ONLY the JSON object, no other text.`;
    }

    console.log(`Generating ${generateType} for ${locationName}`);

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
          { role: 'user', content: userPrompt }
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: 'Rate limit exceeded. Please try again later.' }), {
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: 'AI credits exhausted. Please add funds.' }), {
          status: 402,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const aiResponse = await response.json();
    const generatedText = aiResponse.choices?.[0]?.message?.content;

    if (!generatedText) {
      throw new Error('No content generated');
    }

    // Parse the JSON from the response
    let parsedContent;
    try {
      // Remove markdown code blocks if present
      const cleanedText = generatedText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      parsedContent = JSON.parse(cleanedText);
    } catch (parseError) {
      console.error('Failed to parse AI response:', generatedText);
      throw new Error('Failed to parse generated content');
    }

    // If locationId provided, save to database
    if (locationId && generateType === 'content') {
      const contentItems = parsedContent.map((item: any, index: number) => ({
        location_id: locationId,
        content_type: item.content_type,
        name: item.name,
        description: item.description,
        distance_km: item.distance_km,
        cab_fare_estimate: item.cab_fare_estimate,
        is_featured: item.is_featured || false,
        sort_order: index,
      }));

      const { error: insertError } = await supabase
        .from('tn_location_content')
        .insert(contentItems);

      if (insertError) {
        console.error('Error inserting content:', insertError);
        throw new Error('Failed to save content to database');
      }
    }

    if (locationId && generateType === 'faqs') {
      const faqItems = parsedContent.map((item: any, index: number) => ({
        location_id: locationId,
        question: item.question,
        answer: item.answer,
        sort_order: index,
      }));

      const { error: insertError } = await supabase
        .from('tn_location_faqs')
        .insert(faqItems);

      if (insertError) {
        console.error('Error inserting FAQs:', insertError);
        throw new Error('Failed to save FAQs to database');
      }
    }

    if (locationId && generateType === 'seo') {
      const { error: updateError } = await supabase
        .from('tn_locations')
        .update({
          meta_title: parsedContent.meta_title,
          meta_description: parsedContent.meta_description,
          hero_description: parsedContent.hero_description,
        })
        .eq('id', locationId);

      if (updateError) {
        console.error('Error updating SEO:', updateError);
        throw new Error('Failed to save SEO data to database');
      }
    }

    console.log(`Successfully generated ${generateType} for ${locationName}`);

    return new Response(JSON.stringify({ 
      success: true, 
      data: parsedContent,
      saved: !!locationId 
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in generate-location-content:', error);
    return new Response(JSON.stringify({ 
      error: error instanceof Error ? error.message : 'Unknown error' 
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
