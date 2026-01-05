import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

// Normalized content type taxonomy - expanded for E-E-A-T
const VALID_CONTENT_TYPES = [
  'airport', 'railway', 'bus_stand', 'junction', 'attraction', 'temple', 
  'industrial', 'hospital', 'educational', 'hotel', 'food', 
  'connectivity', 'historical', 'beach', 'hill_station',
  'government', 'court', 'school', 'university'
];

// Map common AI-generated types to our taxonomy
const CONTENT_TYPE_ALIASES: Record<string, string> = {
  'railway_station': 'railway',
  'train_station': 'railway',
  'railway_junction': 'junction',
  'bus_station': 'bus_stand',
  'bus_terminal': 'bus_stand',
  'tourist_attraction': 'attraction',
  'landmark': 'attraction',
  'religious': 'temple',
  'industrial_zone': 'industrial',
  'it_park': 'industrial',
  'sipcot': 'industrial',
  'factory': 'industrial',
  'college': 'educational',
  'restaurant': 'food',
  'cuisine': 'food',
  'dining': 'food',
  'local_specialty': 'food',
  'accommodation': 'hotel',
  'resort': 'hotel',
  'lodging': 'hotel',
  'transport': 'connectivity',
  'nearby_town': 'connectivity',
  'nearby_city': 'connectivity',
  'heritage': 'historical',
  'monument': 'historical',
  'museum': 'historical',
  'nature': 'attraction',
  'park': 'attraction',
  'waterfall': 'attraction',
  'govt_office': 'government',
  'district_collectorate': 'government',
  'municipality': 'government',
  'panchayat': 'government',
  'district_court': 'court',
  'high_court': 'court',
  'judiciary': 'court',
};

function normalizeContentType(type: string): string {
  const lower = type.toLowerCase().trim().replace(/\s+/g, '_');
  if (VALID_CONTENT_TYPES.includes(lower)) return lower;
  if (CONTENT_TYPE_ALIASES[lower]) return CONTENT_TYPE_ALIASES[lower];
  return 'attraction'; // Default fallback
}

function parseDistance(value: any): number | null {
  if (value === null || value === undefined) return null;
  if (typeof value === 'number') return isNaN(value) ? null : value;
  if (typeof value === 'string') {
    const match = value.match(/[\d.]+/);
    if (match) {
      const num = parseFloat(match[0]);
      return isNaN(num) ? null : num;
    }
  }
  return null;
}

function validateContentItem(item: any, index: number): { valid: boolean; data?: any; error?: string } {
  if (!item || typeof item !== 'object') {
    return { valid: false, error: `Item ${index} is not an object` };
  }
  
  const name = item.name?.toString().trim();
  if (!name) {
    return { valid: false, error: `Item ${index} missing name` };
  }
  
  return {
    valid: true,
    data: {
      content_type: normalizeContentType(item.content_type || 'attraction'),
      name,
      description: item.description?.toString().trim() || null,
      distance_km: parseDistance(item.distance_km),
      cab_fare_estimate: null, // No pricing - removed per business requirement
      is_featured: Boolean(item.is_featured),
    }
  };
}

function validateFaqItem(item: any, index: number): { valid: boolean; data?: any; error?: string } {
  if (!item || typeof item !== 'object') {
    return { valid: false, error: `FAQ ${index} is not an object` };
  }
  
  const question = item.question?.toString().trim();
  const answer = item.answer?.toString().trim();
  
  if (!question || !answer) {
    return { valid: false, error: `FAQ ${index} missing question or answer` };
  }
  
  return {
    valid: true,
    data: { question, answer }
  };
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { locationId, district, taluk, cityTown, generateType, replaceExisting, customPrompt, promptMode } = await req.json();

    if (!LOVABLE_API_KEY) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'LOVABLE_API_KEY is not configured' 
      }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    const locationName = cityTown || taluk || district;
    const fullLocation = [cityTown, taluk, district].filter(Boolean).join(', ');
    
    if (customPrompt) {
      console.log(`Using custom prompt (${promptMode} mode) for ${locationName}:`, customPrompt.substring(0, 100));
    }

    let systemPrompt = '';
    let userPrompt = '';

    if (generateType === 'content') {
      systemPrompt = `You are a local travel and SEO expert for Tamil Nadu, India. Generate E-E-A-T optimized content for cab service location pages targeting international travelers arriving at Chennai Airport. Your responses must be in valid JSON format only - no markdown, no code blocks.`;
      
      userPrompt = `Generate comprehensive E-E-A-T focused location content for "${locationName}" in ${fullLocation} for City Cabs Chennai - targeting international travelers booking outstation cabs from Chennai Airport.

Return a JSON array of content items. Each item should have:
- content_type: One of "airport", "railway", "junction", "bus_stand", "attraction", "temple", "industrial", "hospital", "educational", "school", "university", "hotel", "food", "connectivity", "historical", "beach", "hill_station", "government", "court"
- name: The actual name of the place/landmark (REQUIRED)
- description: 2-3 SEO-rich sentences with relevant keywords. Focus on WHY travelers visit and LOCAL significance.
- distance_km: Distance from Chennai as a NUMBER only (e.g., 120)
- is_featured: true for major landmarks, false for others

IMPORTANT - Generate content in these E-E-A-T focused categories:
1. Tourist Attractions & Landmarks (with pilgrimage/heritage tags)
2. Temples & Religious Sites (mention festivals, timings)
3. Educational Institutions (major schools, colleges, universities)
4. Government Offices (District Collectorate, Municipality, Taluk Office)
5. Courts & Legal (District Court if applicable)
6. Railway Junctions & Bus Terminals
7. Connectivity (nearby major towns/cities with distances)
8. Local Specialties & Culture (famous food, crafts, festivals)
9. Industrial Zones (IT parks, SIPCOT, SEZs if applicable)
10. Hospitals & Healthcare facilities

DO NOT include any cab fare estimates or pricing information.
Generate 12-18 relevant items covering diverse categories for comprehensive SEO coverage.

Return ONLY the JSON array, no markdown code blocks, no other text.`;
    } else if (generateType === 'faqs') {
      systemPrompt = `You are a customer service expert for City Cabs Chennai, specializing in outstation one-way cab bookings for international travelers arriving at Chennai MAA Airport. Generate helpful FAQs. Your responses must be in valid JSON format only - no markdown, no code blocks.`;
      
      userPrompt = `Generate 8-10 FAQs for "${locationName}" in ${fullLocation} targeting INTERNATIONAL TRAVELERS booking outstation one-way cabs from Chennai Airport (MAA).

Return a JSON array of FAQ items. Each item should have:
- question: A natural, commonly asked question about booking cabs to this location (REQUIRED)
- answer: A helpful, detailed answer (2-4 sentences) with specific information (REQUIRED)

IMPORTANT - FAQs must focus on OUTSTATION ONE-WAY CAB BOOKING:
1. How to book one-way cab from Chennai Airport to ${locationName}?
2. What is the distance and travel time from Chennai Airport to ${locationName}?
3. Where will the driver meet me at Chennai Airport?
4. What if my international flight is delayed?
5. Can I book a cab for someone arriving from abroad?
6. What payment options are available for international travelers?
7. Is there any waiting charge at Chennai Airport?
8. What vehicle types are available for outstation travel?
9. Can I make multiple stops during the journey?
10. What is the cancellation policy for airport pickups?

Keep answers focused on booking process, NOT on pricing (direct to booking form for quotes).
Mention WhatsApp booking: +91 8428297982

Return ONLY the JSON array, no markdown code blocks, no other text.`;
    } else if (generateType === 'seo') {
      systemPrompt = `You are an SEO expert specializing in local cab service websites in India, targeting international travelers. Generate optimized meta content. Your responses must be in valid JSON format only - no markdown, no code blocks.`;
      
      userPrompt = `Generate SEO metadata for "${locationName}" in ${fullLocation} for City Cabs Chennai - targeting international travelers booking outstation cabs from Chennai Airport.

Return a JSON object with:
- meta_title: SEO title under 60 chars. Format: "Chennai Airport to ${locationName} Cab | One-Way Taxi"
- meta_description: 150-160 chars focusing on international travelers, airport pickup, one-way outstation cab booking. Include call-to-action.
- hero_description: 2-3 sentences for hero section. Focus on: Chennai Airport pickup, flight tracking, meet & greet, one-way outstation service. For international travelers arriving in India.

Return ONLY the JSON object, no markdown code blocks, no other text.`;
    } else {
      return new Response(JSON.stringify({ 
        success: false, 
        error: `Invalid generateType: ${generateType}` 
      }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Apply custom prompt modifications
    if (customPrompt) {
      if (promptMode === 'replace') {
        userPrompt = customPrompt;
      } else {
        userPrompt = `${userPrompt}\n\nAdditional instructions: ${customPrompt}`;
      }
    }

    console.log(`Generating ${generateType} for ${locationName} (ID: ${locationId})`);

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
        return new Response(JSON.stringify({ 
          success: false, 
          error: 'Rate limit exceeded. Please try again in a few moments.',
          retryAfter: 30 
        }), {
          status: 429,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ 
          success: false, 
          error: 'AI credits exhausted. Please add funds to continue.' 
        }), {
          status: 402,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      
      return new Response(JSON.stringify({ 
        success: false, 
        error: `AI Gateway error: ${response.status}` 
      }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const aiResponse = await response.json();
    const generatedText = aiResponse.choices?.[0]?.message?.content;

    if (!generatedText) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'No content generated from AI' 
      }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Parse the JSON from the response
    let parsedContent;
    try {
      let cleanedText = generatedText
        .replace(/```json\s*/gi, '')
        .replace(/```\s*/gi, '')
        .trim();
      
      const arrayMatch = cleanedText.match(/\[[\s\S]*\]/);
      const objectMatch = cleanedText.match(/\{[\s\S]*\}/);
      
      if (generateType === 'seo' && objectMatch) {
        cleanedText = objectMatch[0];
      } else if ((generateType === 'content' || generateType === 'faqs') && arrayMatch) {
        cleanedText = arrayMatch[0];
      }
      
      parsedContent = JSON.parse(cleanedText);
    } catch (parseError) {
      console.error('Failed to parse AI response:', generatedText);
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Failed to parse AI response as JSON. Raw output logged.',
        rawOutput: generatedText.substring(0, 500)
      }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Validate and save to database if locationId provided
    if (locationId && generateType === 'content') {
      if (!Array.isArray(parsedContent)) {
        return new Response(JSON.stringify({ 
          success: false, 
          error: 'Content response is not an array' 
        }), {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      if (replaceExisting) {
        const { error: deleteError } = await supabase
          .from('tn_location_content')
          .delete()
          .eq('location_id', locationId);
        
        if (deleteError) {
          console.error('Error deleting existing content:', deleteError);
        }
      }

      const validatedItems: any[] = [];
      const validationErrors: string[] = [];

      parsedContent.forEach((item: any, index: number) => {
        const result = validateContentItem(item, index);
        if (result.valid && result.data) {
          validatedItems.push({
            location_id: locationId,
            ...result.data,
            sort_order: index,
          });
        } else if (result.error) {
          validationErrors.push(result.error);
        }
      });

      if (validatedItems.length === 0) {
        return new Response(JSON.stringify({ 
          success: false, 
          error: 'No valid content items after validation',
          validationErrors 
        }), {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const { error: insertError } = await supabase
        .from('tn_location_content')
        .insert(validatedItems);

      if (insertError) {
        console.error('Error inserting content:', insertError);
        return new Response(JSON.stringify({ 
          success: false, 
          error: `Database insert failed: ${insertError.message}`,
          details: insertError 
        }), {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      console.log(`Inserted ${validatedItems.length} content items for ${locationName}`);
    }

    if (locationId && generateType === 'faqs') {
      if (!Array.isArray(parsedContent)) {
        return new Response(JSON.stringify({ 
          success: false, 
          error: 'FAQs response is not an array' 
        }), {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      if (replaceExisting) {
        const { error: deleteError } = await supabase
          .from('tn_location_faqs')
          .delete()
          .eq('location_id', locationId);
        
        if (deleteError) {
          console.error('Error deleting existing FAQs:', deleteError);
        }
      }

      const validatedFaqs: any[] = [];
      const validationErrors: string[] = [];

      parsedContent.forEach((item: any, index: number) => {
        const result = validateFaqItem(item, index);
        if (result.valid && result.data) {
          validatedFaqs.push({
            location_id: locationId,
            ...result.data,
            sort_order: index,
          });
        } else if (result.error) {
          validationErrors.push(result.error);
        }
      });

      if (validatedFaqs.length === 0) {
        return new Response(JSON.stringify({ 
          success: false, 
          error: 'No valid FAQ items after validation',
          validationErrors 
        }), {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const { error: insertError } = await supabase
        .from('tn_location_faqs')
        .insert(validatedFaqs);

      if (insertError) {
        console.error('Error inserting FAQs:', insertError);
        return new Response(JSON.stringify({ 
          success: false, 
          error: `Database insert failed: ${insertError.message}`,
          details: insertError 
        }), {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      console.log(`Inserted ${validatedFaqs.length} FAQs for ${locationName}`);
    }

    if (locationId && generateType === 'seo') {
      if (typeof parsedContent !== 'object' || Array.isArray(parsedContent)) {
        return new Response(JSON.stringify({ 
          success: false, 
          error: 'SEO response is not an object' 
        }), {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const { error: updateError } = await supabase
        .from('tn_locations')
        .update({
          meta_title: parsedContent.meta_title?.toString().trim() || null,
          meta_description: parsedContent.meta_description?.toString().trim() || null,
          hero_description: parsedContent.hero_description?.toString().trim() || null,
        })
        .eq('id', locationId);

      if (updateError) {
        console.error('Error updating SEO:', updateError);
        return new Response(JSON.stringify({ 
          success: false, 
          error: `Database update failed: ${updateError.message}`,
          details: updateError 
        }), {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      console.log(`Updated SEO for ${locationName}`);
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
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});