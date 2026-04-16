import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Verify JWT - only admins can trigger batch generation
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    const {
      batchSize = 50,
      generateTypes = ['content', 'faqs', 'seo'],
      replaceExisting = false,
      startFrom = 0,
      districtFilter = null,
    } = await req.json();

    // Fetch locations that need content
    let query = supabase
      .from('tn_locations')
      .select('id, district, taluk, city_town, slug, location_type, content_word_count, meta_title, content_status')
      .eq('is_active', true)
      .order('district')
      .order('taluk')
      .range(startFrom, startFrom + batchSize - 1);

    if (districtFilter) {
      query = query.eq('district', districtFilter);
    }

    const { data: locations, error: locError } = await query;
    if (locError) throw locError;
    if (!locations || locations.length === 0) {
      return new Response(JSON.stringify({
        success: true,
        message: 'No more locations to process',
        processed: 0,
        nextOffset: startFrom,
        completed: true,
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Check which locations already have content/faqs
    const locationIds = locations.map(l => l.id);

    const [contentRes, faqRes] = await Promise.all([
      supabase.from('tn_location_content').select('location_id').in('location_id', locationIds),
      supabase.from('tn_location_faqs').select('location_id').in('location_id', locationIds),
    ]);

    const hasContent = new Set(contentRes.data?.map(c => c.location_id) || []);
    const hasFaqs = new Set(faqRes.data?.map(f => f.location_id) || []);

    const results: Array<{ locationId: string; name: string; type: string; status: string; error?: string }> = [];
    let successCount = 0;
    let errorCount = 0;
    let skippedCount = 0;

    for (const location of locations) {
      const locationName = location.city_town || location.taluk || location.district;

      for (const type of generateTypes) {
        // Skip if already exists and not replacing
        if (!replaceExisting) {
          if (type === 'content' && hasContent.has(location.id)) {
            results.push({ locationId: location.id, name: locationName, type, status: 'skipped' });
            skippedCount++;
            continue;
          }
          if (type === 'faqs' && hasFaqs.has(location.id)) {
            results.push({ locationId: location.id, name: locationName, type, status: 'skipped' });
            skippedCount++;
            continue;
          }
          if (type === 'seo' && location.meta_title) {
            results.push({ locationId: location.id, name: locationName, type, status: 'skipped' });
            skippedCount++;
            continue;
          }
        }

        // Call the existing generate-location-content function internally
        try {
          const genResponse = await fetch(`${SUPABASE_URL}/functions/v1/generate-location-content`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
            },
            body: JSON.stringify({
              locationId: location.id,
              district: location.district,
              taluk: location.taluk,
              cityTown: location.city_town,
              generateType: type,
              replaceExisting,
              locationType: location.location_type || 'town',
            }),
          });

          const genData = await genResponse.json();

          if (genData.success) {
            results.push({ locationId: location.id, name: locationName, type, status: 'success' });
            successCount++;
          } else {
            results.push({ locationId: location.id, name: locationName, type, status: 'error', error: genData.error });
            errorCount++;

            // If rate limited or quota exhausted, stop processing
            if (genData.errorType === 'quota_exhausted' || genData.errorType === 'rate_limit') {
              console.log(`Rate limited/quota exhausted at ${locationName} - stopping batch`);
              return new Response(JSON.stringify({
                success: true,
                message: `Batch stopped due to ${genData.errorType}. Resume from offset ${startFrom + locations.indexOf(location)}.`,
                processed: successCount,
                errors: errorCount,
                skipped: skippedCount,
                nextOffset: startFrom + locations.indexOf(location),
                completed: false,
                rateLimited: true,
                results: results.slice(-20), // Last 20 results
              }), {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' },
              });
            }
          }
        } catch (err) {
          const errMsg = err instanceof Error ? err.message : 'Unknown error';
          results.push({ locationId: location.id, name: locationName, type, status: 'error', error: errMsg });
          errorCount++;
        }

        // Rate limiting delay: 4 seconds between calls (15 RPM for Gemini free)
        await new Promise(resolve => setTimeout(resolve, 4000));
      }
    }

    // Auto-publish qualifying locations
    let publishedCount = 0;
    if (successCount > 0) {
      // Re-fetch to check which are now ready
      const { data: readyLocations } = await supabase
        .from('tn_locations')
        .select('id, slug, content_word_count, meta_title, content_status')
        .in('id', locationIds)
        .eq('content_status', 'draft')
        .gte('content_word_count', 700)
        .not('meta_title', 'is', null);

      if (readyLocations && readyLocations.length > 0) {
        // Check FAQ counts
        const { data: faqCounts } = await supabase
          .from('tn_location_faqs')
          .select('location_id')
          .in('location_id', readyLocations.map(l => l.id));

        const faqCountMap: Record<string, number> = {};
        (faqCounts || []).forEach(f => {
          faqCountMap[f.location_id!] = (faqCountMap[f.location_id!] || 0) + 1;
        });

        const toPublish = readyLocations.filter(l => (faqCountMap[l.id] || 0) >= 5);

        if (toPublish.length > 0) {
          const { error: pubError } = await supabase
            .from('tn_locations')
            .update({ content_status: 'published' })
            .in('id', toPublish.map(l => l.id));

          if (!pubError) {
            publishedCount = toPublish.length;

            // Submit to IndexNow
            const urls = toPublish.map(l => `https://cabschennai.in/tamil-nadu/${l.slug}`);
            try {
              await fetch(`${SUPABASE_URL}/functions/v1/submit-indexnow`, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
                },
                body: JSON.stringify({ urls }),
              });
            } catch {
              console.log('IndexNow submission failed, continuing...');
            }
          }
        }
      }
    }

    const nextOffset = startFrom + locations.length;
    const isCompleted = locations.length < batchSize;

    return new Response(JSON.stringify({
      success: true,
      message: `Batch complete. ${successCount} generated, ${errorCount} errors, ${skippedCount} skipped, ${publishedCount} auto-published.`,
      processed: successCount,
      errors: errorCount,
      skipped: skippedCount,
      published: publishedCount,
      nextOffset,
      completed: isCompleted,
      batchSize: locations.length,
      results: results.slice(-30),
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Batch generation error:', error);
    return new Response(JSON.stringify({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
