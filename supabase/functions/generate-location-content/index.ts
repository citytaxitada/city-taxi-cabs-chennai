import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const GEMINI_API_KEY = Deno.env.get('GEMINI_API_KEY');
const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

// Prefer Lovable AI Gateway (higher limits), fallback to Gemini Direct
const USE_GEMINI_DIRECT = !LOVABLE_API_KEY && !!GEMINI_API_KEY;

// Top SEMRUSH-validated keywords for outstation cab industry
const TOP_INDUSTRY_KEYWORDS = [
  'cabs in chennai',
  'taxi in chennai',
  'outstation cab chennai',
  'one way cab chennai',
  'drop taxi chennai',
  'airport taxi chennai',
  'car travels chennai',
  'book cab online',
  '24/7 taxi service',
];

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

// District-specific content context for unique, entity-based writing
const DISTRICT_CONTENT_CONTEXT: Record<string, {
  focus: string;
  landmarks: string[];
  industries: string[];
  culturalNotes: string;
}> = {
  'Kanchipuram': {
    focus: 'Temple city, UNESCO-worthy heritage, silk weaving capital of India',
    landmarks: ['Ekambareswarar Temple', 'Varadharaja Perumal Temple', 'Kailasanathar Temple', 'Kamakshi Amman Temple', 'Kanchi Kudil heritage house', 'Vedanthangal Bird Sanctuary'],
    industries: ['Silk weaving & handloom', 'Temple tourism', 'Rice mills'],
    culturalNotes: 'Known as the City of Thousand Temples. Kanchipuram silk sarees are GI-tagged. One of seven Moksha-puris in Hinduism. Pallava dynasty capital with UNESCO-level Dravidian architecture.'
  },
  'Chengalpattu': {
    focus: 'Chennai suburb, IT corridor, industrial hub near Mahindra World City',
    landmarks: ['Mahindra World City SEZ', 'Chengalpattu Medical College', 'Kolavai Lake', 'Thiruporur Murugan Temple', 'Vedanthangal Bird Sanctuary'],
    industries: ['IT/ITES (Mahindra World City)', 'Automobile manufacturing', 'Electronics assembly'],
    culturalNotes: 'Rapidly developing Chennai suburb. Gateway to ECR beaches. Major medical education hub. Proximity to Mamallapuram UNESCO World Heritage Site.'
  },
  'Thiruvallur': {
    focus: 'Industrial powerhouse, SIPCOT zones, port connectivity via Ennore',
    landmarks: ['Ennore Port (Kamarajar Port)', 'SIPCOT Gummidipoondi', 'Thiruvallur Veeraraghava Perumal Temple', 'Pulicat Lake Bird Sanctuary', 'Tada Falls (nearby)'],
    industries: ['SIPCOT industrial estates', 'Ennore Thermal Power Station', 'Petrochemical refinery', 'Automobile ancillary units', 'Samsung/Foxconn manufacturing'],
    culturalNotes: 'Major industrial district north of Chennai. Pulicat Lake is India\'s second-largest lagoon. Gateway to Andhra Pradesh border towns. Sriperumbudur (birthplace of Ramanuja) is a key IT hub.'
  },
  'Vellore': {
    focus: 'Medical tourism capital (CMC Hospital), military heritage, Golden Temple',
    landmarks: ['Vellore Fort (16th century)', 'Christian Medical College (CMC)', 'Sripuram Golden Temple', 'Jalakandeswarar Temple', 'Government Museum Vellore', 'Amirthi Zoological Park'],
    industries: ['Medical tourism (CMC Vellore)', 'Leather tanning & export', 'Engineering colleges (VIT University)'],
    culturalNotes: 'CMC Vellore is Asia\'s top medical institution attracting international patients. Vellore Fort is one of the best-preserved forts in South India. VIT University draws 100,000+ students. The Golden Temple at Sripuram is covered in 1,500 kg of gold.'
  },
  'Tirupathur': {
    focus: 'Leather industry hub, hill station proximity, emerging district',
    landmarks: ['Yelagiri Hills', 'Javadhu Hills', 'Tirupathur Brahmapureeswarar Temple', 'Amirthi Forest Reserve', 'Natrampalli Fort ruins'],
    industries: ['Leather tanning & footwear', 'Beedi manufacturing', 'Agriculture (groundnut, paddy)'],
    culturalNotes: 'Newest district carved from Vellore in 2019. Yelagiri is a popular weekend hill station from Chennai. Javadhu Hills tribal area with unique culture. Major leather goods export center.'
  },
  'Ranipet': {
    focus: 'Leather capital of India, heavy engineering, temple town',
    landmarks: ['Arcot Nawab Palace ruins', 'Ranipet BHEL factory', 'Walajapet Ranganathaswamy Temple', 'Arcot Fort'],
    industries: ['Leather tanning (India\'s largest cluster)', 'BHEL (Bharat Heavy Electricals)', 'Chemical manufacturing'],
    culturalNotes: 'Arcot was the seat of the Nawabs of the Carnatic. BHEL Ranipet is one of India\'s largest heavy electrical equipment plants. Leather industry employs 100,000+ workers.'
  },
  'Krishnagiri': {
    focus: 'Mango capital, granite industry, IT growth corridor',
    landmarks: ['Krishnagiri Fort', 'Krishnagiri Dam', 'KRP Dam', 'Rayakottai Fort', 'Shoolagiri granite quarries'],
    industries: ['Mango cultivation & export', 'Granite quarrying & polishing', 'Emerging IT parks'],
    culturalNotes: 'Known as the Mango City. Hosts the annual International Mango Festival. Major granite exporter. Strategic location on NH44 (Bangalore-Chennai corridor).'
  },
};

// Location type specific FAQ focus areas
const LOCATION_TYPE_FAQ_FOCUS: Record<string, { 
  focus: string; 
  uniqueQuestions: string[];
  avoidQuestions: string[];
}> = {
  'district': {
    focus: 'District Headquarters administrative travel, government offices, courts, and official business trips',
    uniqueQuestions: [
      'Where is the District Collectorate located in {location}?',
      'How to book a cab from Chennai to {location} District Court?',
      'Is there cab service available for government office visits in {location}?',
      'What are the working hours for administrative offices in {location}?',
    ],
    avoidQuestions: ['temple darshan', 'beach', 'hill station']
  },
  'taluk': {
    focus: 'Local market connectivity, bus services, nearby towns, and weekly markets',
    uniqueQuestions: [
      'What are the main bus routes connecting {location}?',
      'Which nearby towns can I visit from {location}?',
      'When are the weekly markets held in {location}?',
      'How to reach {location} Taluk Office from Chennai?',
    ],
    avoidQuestions: ['airport', 'international', 'corporate']
  },
  'town': {
    focus: 'Tourist attractions, local temples, hotels, and cultural experiences',
    uniqueQuestions: [
      'What are the top tourist attractions near {location}?',
      'Which temples are famous in {location}?',
      'What local cuisines should I try in {location}?',
      'Are there any heritage sites to visit in {location}?',
    ],
    avoidQuestions: ['district court', 'collectorate']
  },
  'industrial': {
    focus: 'Corporate travel, IT parks, SIPCOT areas, employee transportation, and business visits',
    uniqueQuestions: [
      'Is there cab service to SIPCOT {location}?',
      'How to book corporate cab for IT park visits in {location}?',
      'Are there monthly package options for employee transportation to {location}?',
      'What is the best time to travel to {location} industrial zone to avoid traffic?',
    ],
    avoidQuestions: ['pilgrimage', 'temple darshan', 'tourist']
  },
  'pilgrimage': {
    focus: 'Temple darshan, religious tourism, accommodation near temples, and spiritual visits',
    uniqueQuestions: [
      'What are the temple darshan timings in {location}?',
      'Is there special accommodation for pilgrims in {location}?',
      'Can I book a cab for multiple temple visits around {location}?',
      'What should I know before visiting temples in {location}?',
    ],
    avoidQuestions: ['industrial', 'corporate', 'IT park']
  }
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

function getFAQPromptByLocationType(locationType: string, locationName: string, existingFAQs: string[]): string {
  const typeConfig = LOCATION_TYPE_FAQ_FOCUS[locationType] || LOCATION_TYPE_FAQ_FOCUS['town'];
  
  const uniqueQuestionsFormatted = typeConfig.uniqueQuestions
    .map(q => q.replace('{location}', locationName))
    .join('\n- ');

  const avoidTopics = typeConfig.avoidQuestions.join(', ');
  
  const existingQuestionsWarning = existingFAQs.length > 0 
    ? `\n\nCRITICAL - DO NOT REPEAT these existing questions:\n${existingFAQs.map(q => `- "${q}"`).join('\n')}`
    : '';

  return `
LOCATION TYPE: ${locationType.toUpperCase()}
FOCUS AREA: ${typeConfig.focus}

REQUIRED UNIQUE QUESTIONS (include variations of these):
- ${uniqueQuestionsFormatted}

TOPICS TO AVOID (not relevant for this location type): ${avoidTopics}

${existingQuestionsWarning}

UNIQUENESS REQUIREMENTS:
1. Each question MUST be specific to ${locationName} - not generic
2. Include the location name "${locationName}" in most questions
3. Reference specific landmarks, attractions, or features unique to ${locationName}
4. Avoid generic cab booking questions that apply to all locations
5. Make answers location-specific with local details
`;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { 
      locationId, 
      district, 
      taluk, 
      cityTown, 
      generateType, 
      replaceExisting, 
      customPrompt, 
      promptMode,
      locationType = 'town' // New parameter for location type
    } = await req.json();

    if (!GEMINI_API_KEY && !LOVABLE_API_KEY) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Neither GEMINI_API_KEY nor LOVABLE_API_KEY is configured' 
      }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    const locationName = cityTown || taluk || district;
    const fullLocation = [cityTown, taluk, district].filter(Boolean).join(', ');
    
    // Get district-specific context for unique content
    const districtContext = DISTRICT_CONTENT_CONTEXT[district] || null;
    const districtContextPrompt = districtContext ? `
DISTRICT CONTEXT FOR ${district.toUpperCase()}:
- Focus: ${districtContext.focus}
- Key Landmarks: ${districtContext.landmarks.join(', ')}
- Major Industries: ${districtContext.industries.join(', ')}
- Cultural Notes: ${districtContext.culturalNotes}

IMPORTANT: Use the above district-specific details to create UNIQUE content that cannot be confused with any other district. Reference actual landmarks and local entities.
` : '';
    
    if (customPrompt) {
      console.log(`Using custom prompt (${promptMode} mode) for ${locationName}:`, customPrompt.substring(0, 100));
    }

    // Fetch existing FAQs to avoid duplication
    let existingFAQs: string[] = [];
    if (locationId && generateType === 'faqs') {
      const { data: existingFaqData } = await supabase
        .from('tn_location_faqs')
        .select('question')
        .eq('location_id', locationId);
      
      existingFAQs = existingFaqData?.map(f => f.question) || [];
    }

    let systemPrompt = '';
    let userPrompt = '';

    if (generateType === 'content') {
      // Enhanced SEO/AEO/GEO optimized content prompt
      systemPrompt = `You are an E-E-A-T certified local travel and SEO/AEO/GEO expert for Tamil Nadu, India.
Generate content optimized for:
- SEO (Search Engine Optimization) - keyword-rich, structured, internal linking opportunities
- AEO (Answer Engine Optimization) - direct answers for voice search & AI assistants like Siri, Alexa, Google Assistant
- GEO (Generative Engine Optimization) - conversational, entity-rich for AI summaries in ChatGPT, Perplexity, Gemini
- International SEO - content suitable for hreflang x-default (English), targeting NRI travelers from USA, UK, UAE, Singapore, Australia
- Schema.org markup ready - entity names, geo coordinates, and structured data compatible descriptions

Your content targets international travelers arriving at Chennai MAA International Airport (IATA: MAA).
Focus on outstation cab booking to and from Chennai & Chennai Airport.

INTERNATIONAL KEYWORD INTEGRATION (target NRI & global travelers):
- "airport transfer Chennai" (US/UK search pattern)
- "private car hire Chennai to [destination]" (UK search pattern)  
- "Chennai airport pickup service" (global)
- "pre-book taxi India" (international intent)
- "safe cab service Tamil Nadu" (trust signal for international travelers)

TOP INDUSTRY KEYWORDS TO INCLUDE NATURALLY (not stuffed, max 2-3% density):
${TOP_INDUSTRY_KEYWORDS.map(k => `- ${k}`).join('\n')}

Your responses must be in valid JSON format only - no markdown, no code blocks.`;
      
      userPrompt = `Generate comprehensive E-E-A-T focused location content for "${locationName}" in ${fullLocation} for City Cabs Chennai.

TARGET AUDIENCE: International travelers booking outstation one-way cabs from Chennai Airport (MAA).

Return a JSON array of 12-18 content items. Each item should have:
- content_type: One of "airport", "railway", "junction", "bus_stand", "attraction", "temple", "industrial", "hospital", "educational", "school", "university", "hotel", "food", "connectivity", "historical", "beach", "hill_station", "government", "court"
- name: The actual name of the place/landmark (REQUIRED)
- description: 2-3 SEO-rich sentences. Include phrases like "Chennai Airport to ${locationName}", "outstation cab from Chennai", "taxi service". Focus on WHY travelers visit and cab service relevance.
- distance_km: Distance from Chennai as a NUMBER only (e.g., 120)
- is_featured: true for major landmarks (3-5 items), false for others

CONTENT CATEGORIES TO COVER (E-E-A-T focused):
1. Tourist Attractions & Landmarks - mention "book cab to visit [place]"
2. Temples & Religious Sites - include pilgrimage tourism keywords
3. Educational Institutions (major schools, colleges, universities)
4. Government Offices (District Collectorate, Municipality, Taluk Office)
5. Courts & Legal (District Court if applicable)
6. Railway Junctions & Bus Terminals - connectivity keywords
7. Nearby Major Towns (with distances from Chennai)
8. Local Specialties & Culture (festivals, crafts, cuisine)
9. Industrial Zones (IT parks, SIPCOT, SEZs) - corporate travel
10. Hospitals & Healthcare - medical tourism

KEYWORD INTEGRATION EXAMPLES:
- "International travelers can book a one way cab from Chennai Airport to ${locationName}"
- "City Cabs Chennai provides 24/7 taxi service for outstation travel"
- "Drop taxi available for ${locationName} from Chennai"

DO NOT include any cab fare estimates or pricing information.
${districtContextPrompt}
Return ONLY the JSON array, no markdown code blocks, no other text.`;

    } else if (generateType === 'faqs') {
      // Get location-type-specific prompt additions
      const locationTypePrompt = getFAQPromptByLocationType(locationType, locationName, existingFAQs);

      // Enhanced AEO-optimized FAQ prompt with location type variations
      systemPrompt = `You are an AEO (Answer Engine Optimization) expert for City Cabs Chennai.
Generate FAQs optimized for:
- Google Featured Snippets (direct, concise answers)
- Voice Search (natural language, conversational)
- AI Assistants (Siri, Google Assistant, Alexa)
- Generative AI (ChatGPT, Perplexity, Gemini search answers)

Focus on international travelers arriving at Chennai MAA International Airport.
Your responses must be in valid JSON format only - no markdown, no code blocks.

CRITICAL: Every FAQ must be UNIQUE and SPECIFIC to the location. Generic questions that could apply to any city are NOT ACCEPTABLE.`;
      
      userPrompt = `Generate 8-12 UNIQUE FAQs for "${locationName}" in ${fullLocation} targeting INTERNATIONAL TRAVELERS booking outstation one-way cabs from Chennai Airport.

${locationTypePrompt}

Return a JSON array of FAQ items. Each item should have:
- question: A natural, commonly asked question (voice-search friendly, starts with How/What/Where/When/Can)
- answer: A helpful, detailed answer (80-150 words) with specific information about ${locationName}

REQUIRED BASE FAQ TOPICS (customize for ${locationName} and ${locationType}):
1. "How to book a cab from Chennai Airport to ${locationName}?"
   Answer: Include WhatsApp booking: +91 8428297982, online booking at cabschennai.in, 24/7 availability

2. "What is the distance and travel time from Chennai Airport to ${locationName}?"
   Answer: Include exact distance in km and approximate travel time

3. "Where will the driver meet me at Chennai Airport for ${locationName} trip?"
   Answer: Mention arrivals gate, flight tracking, meet & greet service

4. "What if my international flight to Chennai is delayed?"
   Answer: Mention flight tracking, free waiting, 24/7 customer support

5. "What are the cab options available for Chennai to ${locationName}?"
   Answer: Sedan (Etios, Dzire), SUV (Innova Crysta), mention one-way drop taxi

ADDITIONAL UNIQUE FAQs (4-7 more based on location type "${locationType}"):
- Create questions specific to ${locationName}'s attractions, culture, or specialties
- Reference actual landmarks, temples, or destinations in ${locationName}
- Include questions about local festivals, best visiting times, or travel tips

KEYWORD INTEGRATION IN ANSWERS:
- Use "outstation cab from Chennai" naturally
- Include "one way drop taxi"
- Mention "24/7 taxi service Chennai"
- Reference "book cab online"


${districtContextPrompt}
Return ONLY the JSON array, no markdown code blocks, no other text.`;

    } else if (generateType === 'seo') {
      // Enhanced SEO/AEO/GEO meta content prompt
      systemPrompt = `You are an SEO/AEO/GEO expert specializing in local cab service websites in India.
Generate optimized meta content for:
- Google Search (meta title 50-60 chars, description 150-160 chars)
- Voice Search / Featured Snippets
- AI-generated answers (Perplexity, ChatGPT search)

Target international travelers booking outstation cabs from Chennai Airport.
Your responses must be in valid JSON format only - no markdown, no code blocks.`;
      
      userPrompt = `Generate SEO metadata for "${locationName}" in ${fullLocation} for City Cabs Chennai.

Return a JSON object with:
- meta_title: SEO title 50-60 chars. Format: "Chennai Airport to ${locationName} Cab | One-Way Taxi Service"
  Include: location name, "cab" or "taxi", service type
  
- meta_description: 150-160 chars. Structure: [Service] + [Benefit] + [CTA]
  Include: "Chennai Airport to ${locationName}", "one-way cab", "24/7", price indicator "from ₹X/km"
  End with CTA: "Book now!" or "Get instant quote!"
  
- hero_description: 2-3 sentences for hero section (150-250 chars). 
  Focus on:
  - International travelers arriving at Chennai MAA Airport
  - Flight tracking & meet and greet service
  - One-way outstation cab service
  - WhatsApp booking: +91 8428297982
  Include action words: Book, Call, WhatsApp
  
KEYWORD REQUIREMENTS:
- meta_title MUST include "Chennai" and "${locationName}" and "Cab" or "Taxi"
- meta_description MUST include "Chennai Airport" and "one-way"
- hero_description MUST include CTA and WhatsApp number

EXAMPLES:
meta_title: "Chennai Airport to Pondicherry Cab | One-Way Taxi ₹14/km"
meta_description: "Book one-way cab from Chennai Airport to Pondicherry. Flight tracking, meet & greet, 24/7 service from ₹14/km. Clean cabs, verified drivers. Book now!"
hero_description: "Arriving at Chennai Airport? Book your outstation cab to ${locationName} with flight tracking and meet & greet service. 24/7 availability, one-way drops. WhatsApp: +91 8428297982"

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

    console.log(`Generating ${generateType} for ${locationName} (ID: ${locationId}, Type: ${locationType})`);

    let response: Response;
    let generatedText: string;

    if (USE_GEMINI_DIRECT) {
      // Direct Gemini API (free tier: 15 RPM, 1500 RPD)
      console.log(`Using Gemini Direct API for ${locationName}`);
      response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }]
            }],
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 8192,
              responseMimeType: 'application/json',
            },
          }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Gemini API error:', response.status, errorText);

        if (response.status === 429 && LOVABLE_API_KEY) {
          // Auto-fallback to Lovable AI Gateway on Gemini rate limit
          console.log(`Gemini rate limited, falling back to Lovable AI Gateway for ${locationName}`);
          response = await fetch(
            'https://ai.gateway.lovable.dev/v1/chat/completions',
            {
              method: 'POST',
              headers: {
                'Authorization': `Bearer ${LOVABLE_API_KEY}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                model: 'google/gemini-3-flash-preview',
                messages: [
                  { role: 'system', content: systemPrompt },
                  { role: 'user', content: userPrompt }
                ],
                temperature: 0.7,
                max_tokens: 8192,
              }),
            }
          );

          if (!response.ok) {
            const fallbackError = await response.text();
            console.error('Lovable AI fallback error:', response.status, fallbackError);
            return new Response(
              JSON.stringify({ success: false, error: `Fallback AI error: ${response.status}`, errorType: 'unknown' }),
              { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
          }

          const aiResponse = await response.json();
          generatedText = aiResponse.choices?.[0]?.message?.content;
        } else if (response.status === 429) {
          return new Response(
            JSON.stringify({ success: false, error: 'Gemini quota exhausted. No fallback available.', errorType: 'quota_exhausted', retryAfter: 86400 }),
            { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        } else {
          return new Response(
            JSON.stringify({ success: false, error: `Gemini error: ${response.status}`, errorType: 'unknown' }),
            { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
      } else {
        const geminiData = await response.json();
        generatedText = geminiData.candidates?.[0]?.content?.parts?.[0]?.text;
      }

    } else {
      // Lovable AI Gateway fallback
      console.log(`Using Lovable AI Gateway for ${locationName}`);
      response = await fetch(
        'https://ai.gateway.lovable.dev/v1/chat/completions',
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${LOVABLE_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'google/gemini-3-flash-preview',
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: userPrompt }
            ],
            temperature: 0.7,
            max_tokens: 8192,
          }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.error('AI Gateway error:', response.status, errorText);

        // Fallback to Gemini Direct if Lovable AI fails with 402/429
        if ((response.status === 402 || response.status === 429) && GEMINI_API_KEY) {
          console.log(`Lovable AI ${response.status}, falling back to Gemini Direct for ${locationName}`);
          const geminiResp = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${GEMINI_API_KEY}`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                contents: [{ parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }] }],
                generationConfig: { temperature: 0.7, maxOutputTokens: 8192, responseMimeType: 'application/json' },
              }),
            }
          );

          if (!geminiResp.ok) {
            const geminiErr = await geminiResp.text();
            console.error('Gemini fallback error:', geminiResp.status, geminiErr);
            if (geminiResp.status === 429) {
              return new Response(
                JSON.stringify({ success: false, error: 'Both AI providers rate limited.', errorType: 'quota_exhausted', retryAfter: 86400 }),
                { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
              );
            }
            return new Response(
              JSON.stringify({ success: false, error: `All AI providers failed. Lovable: ${response.status}, Gemini: ${geminiResp.status}`, errorType: 'unknown' }),
              { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
          }

          const geminiData = await geminiResp.json();
          generatedText = geminiData.candidates?.[0]?.content?.parts?.[0]?.text;
        } else if (response.status === 429) {
          return new Response(
            JSON.stringify({ success: false, error: 'Rate limit exceeded.', errorType: 'rate_limit', retryAfter: 30 }),
            { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        } else if (response.status === 402) {
          return new Response(
            JSON.stringify({ success: false, error: 'Payment required. Add credits to Lovable workspace.', errorType: 'payment_required' }),
            { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        } else {
          return new Response(
            JSON.stringify({ success: false, error: `AI Gateway error: ${response.status}`, errorType: 'unknown' }),
            { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
      } else {
        const aiResponse = await response.json();
        generatedText = aiResponse.choices?.[0]?.message?.content;
      }
    }

    if (!generatedText) {
      console.error('No content generated from AI');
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

      // Calculate total word count from all content items
      const totalWordCount = validatedItems.reduce((sum, item) => {
        const descWords = item.description ? item.description.split(/\s+/).length : 0;
        const nameWords = item.name ? item.name.split(/\s+/).length : 0;
        return sum + descWords + nameWords;
      }, 0);

      // Update word count on location and content items
      await supabase
        .from('tn_locations')
        .update({ content_word_count: totalWordCount })
        .eq('id', locationId);

      // Update word_count on each content item
      for (const item of validatedItems) {
        const itemWordCount = (item.description ? item.description.split(/\s+/).length : 0) + 
                              (item.name ? item.name.split(/\s+/).length : 0);
        await supabase
          .from('tn_location_content')
          .update({ word_count: itemWordCount })
          .eq('location_id', locationId)
          .eq('name', item.name);
      }

      console.log(`Inserted ${validatedItems.length} content items for ${locationName} (${totalWordCount} words)`);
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

      // Additional uniqueness check - filter out any that match existing questions
      const existingQuestionsLower = existingFAQs.map(q => q.toLowerCase().trim());

      parsedContent.forEach((item: any, index: number) => {
        const result = validateFaqItem(item, index);
        if (result.valid && result.data) {
          // Check for uniqueness
          const questionLower = result.data.question.toLowerCase().trim();
          const isDuplicate = existingQuestionsLower.some(eq => 
            eq === questionLower || 
            eq.includes(questionLower) || 
            questionLower.includes(eq)
          );

          if (!isDuplicate) {
            validatedFaqs.push({
              location_id: locationId,
              ...result.data,
              sort_order: index,
            });
          } else {
            console.log(`Skipping duplicate FAQ: ${result.data.question.substring(0, 50)}...`);
          }
        } else if (result.error) {
          validationErrors.push(result.error);
        }
      });

      if (validatedFaqs.length === 0) {
        return new Response(JSON.stringify({ 
          success: false, 
          error: 'No valid FAQ items after validation (all may be duplicates)',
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

      console.log(`Inserted ${validatedFaqs.length} unique FAQs for ${locationName} (type: ${locationType})`);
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
      saved: !!locationId,
      locationType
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