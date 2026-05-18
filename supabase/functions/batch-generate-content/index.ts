import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

const log = (...args: any[]) => console.log('[batch-generate-content]', ...args);

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    log('Function invoked', { method: req.method });

    const authHeader = req.headers.get('Authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      log('Missing Authorization header');
      return new Response(JSON.stringify({ success: false, error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    const token = authHeader.replace('Bearer ', '');
    const authClient = createClient(SUPABASE_URL, Deno.env.get('SUPABASE_ANON_KEY')!);
    const { data: { user } } = await authClient.auth.getUser(token);
    if (!user) {
      return new Response(JSON.stringify({ success: false, error: 'Unauthorized' }), {
        status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    const { data: roleRow } = await supabase.from('user_roles').select('role').eq('user_id', user.id).maybeSingle();
    if (!roleRow || !['admin','manager'].includes(roleRow.role)) {
      return new Response(JSON.stringify({ success: false, error: 'Forbidden' }), {
        status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const body = await req.json().catch(() => ({}));
    const {
      batchSize = 20,
      generateTypes = ['content', 'faqs', 'seo'],
      replaceExisting = false,
      startFrom = 0,
      districtFilter = null,
      dryRun = false,
      onlyMissing = true, // when true, prefer locations that are thin/missing
    } = body;

    log('Params', { batchSize, generateTypes, replaceExisting, startFrom, districtFilter, dryRun, onlyMissing });

    // Build query — prefer locations needing work (thin or missing meta) when onlyMissing
    let query = supabase
      .from('tn_locations')
      .select('id, district, taluk, city_town, slug, location_type, content_word_count, meta_title, content_status')
      .eq('is_active', true)
      .order('content_word_count', { ascending: true, nullsFirst: true })
      .order('district')
      .order('taluk')
      .range(startFrom, startFrom + batchSize - 1);

    if (districtFilter) query = query.eq('district', districtFilter);

    const { data: locations, error: locError } = await query;
    if (locError) {
      log('DB error', locError);
      throw locError;
    }

    log(`Fetched ${locations?.length ?? 0} locations`);

    if (!locations || locations.length === 0) {
      return new Response(JSON.stringify({
        success: true,
        message: 'No more locations to process',
        processed: 0,
        errors: 0,
        skipped: 0,
        published: 0,
        nextOffset: startFrom,
        completed: true,
        results: [],
      }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

    if (dryRun) {
      log('Dry run — returning preview only');
      return new Response(JSON.stringify({
        success: true,
        dryRun: true,
        message: `Would process ${locations.length} locations × ${generateTypes.length} types`,
        previewLocations: locations.map(l => ({
          name: l.city_town || l.taluk || l.district,
          words: l.content_word_count || 0,
          status: l.content_status,
        })),
        processed: 0,
        errors: 0,
        skipped: 0,
        published: 0,
        nextOffset: startFrom + locations.length,
        completed: locations.length < batchSize,
      }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }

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

    // Wall-clock budget: exit cleanly before Supabase's 150s idle timeout
    const startTime = Date.now();
    const TIME_BUDGET_MS = 120_000; // 120s — leaves 30s headroom for publish step + response

    let timeExceeded = false;

    for (let locIdx = 0; locIdx < locations.length; locIdx++) {
      const location = locations[locIdx];
      const locationName = location.city_town || location.taluk || location.district;

      if (Date.now() - startTime > TIME_BUDGET_MS) {
        log(`Time budget reached at location ${locIdx}/${locations.length} — exiting cleanly`);
        timeExceeded = true;
        return new Response(JSON.stringify({
          success: true,
          message: `Time budget reached. Resume from offset ${startFrom + locIdx}.`,
          processed: successCount,
          errors: errorCount,
          skipped: skippedCount,
          published: 0,
          nextOffset: startFrom + locIdx,
          completed: false,
          timeExceeded: true,
          results: results.slice(-30),
        }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
      }

      for (const type of generateTypes) {
        if (!replaceExisting) {
          if (type === 'content' && hasContent.has(location.id) && (location.content_word_count ?? 0) >= 700) {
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

        try {
          log(`→ ${locationName} / ${type}`);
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

          const genData = await genResponse.json().catch(() => ({ success: false, error: 'invalid JSON response' }));

          if (genData.success) {
            results.push({ locationId: location.id, name: locationName, type, status: 'success' });
            successCount++;
            log(`✓ ${locationName} / ${type}`);
          } else {
            results.push({ locationId: location.id, name: locationName, type, status: 'error', error: genData.error });
            errorCount++;
            log(`✗ ${locationName} / ${type}: ${genData.error}`);

            if (genData.errorType === 'quota_exhausted' || genData.errorType === 'rate_limit') {
              log('Rate limit / quota — stopping');
              return new Response(JSON.stringify({
                success: true,
                message: `Stopped: ${genData.errorType}. Resume from offset ${startFrom + locations.indexOf(location)}.`,
                processed: successCount,
                errors: errorCount,
                skipped: skippedCount,
                published: 0,
                nextOffset: startFrom + locations.indexOf(location),
                completed: false,
                rateLimited: true,
                results: results.slice(-20),
              }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
            }
          }
        } catch (err) {
          const errMsg = err instanceof Error ? err.message : 'Unknown error';
          results.push({ locationId: location.id, name: locationName, type, status: 'error', error: errMsg });
          errorCount++;
          log(`✗ ${locationName} / ${type}: ${errMsg}`);
        }

        await new Promise(resolve => setTimeout(resolve, 1500));
      }
    }

    // Auto-publish qualifying locations
    let publishedCount = 0;
    if (successCount > 0) {
      const { data: readyLocations } = await supabase
        .from('tn_locations')
        .select('id, slug, content_word_count, meta_title, content_status')
        .in('id', locationIds)
        .gte('content_word_count', 700)
        .not('meta_title', 'is', null);

      if (readyLocations && readyLocations.length > 0) {
        const { data: faqCounts } = await supabase
          .from('tn_location_faqs')
          .select('location_id')
          .in('location_id', readyLocations.map(l => l.id));

        const faqCountMap: Record<string, number> = {};
        (faqCounts || []).forEach(f => {
          faqCountMap[f.location_id!] = (faqCountMap[f.location_id!] || 0) + 1;
        });

        const toPublish = readyLocations.filter(l => (faqCountMap[l.id] || 0) >= 5 && l.content_status !== 'published');

        if (toPublish.length > 0) {
          const { error: pubError } = await supabase
            .from('tn_locations')
            .update({ content_status: 'published' })
            .in('id', toPublish.map(l => l.id));

          if (!pubError) {
            publishedCount = toPublish.length;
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
              log('IndexNow submission failed, continuing...');
            }
          }
        }
      }
    }

    const nextOffset = startFrom + locations.length;
    // Detect "all-skipped" infinite loop: if everything was skipped AND batch was full,
    // still advance offset (we already do via locations.length) and mark completed only if short batch.
    const isCompleted = locations.length < batchSize;

    log(`Batch done: ${successCount} ok, ${errorCount} err, ${skippedCount} skip, ${publishedCount} pub, next=${nextOffset}, completed=${isCompleted}`);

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
    }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

  } catch (error) {
    log('FATAL', error);
    return new Response(JSON.stringify({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      processed: 0,
      errors: 1,
      skipped: 0,
      published: 0,
      nextOffset: 0,
      completed: false,
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
