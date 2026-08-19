import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { createClient } from 'npm:@supabase/supabase-js@2';
import { getFrom, readSendResult } from "../_shared/email-sender.ts";

const SITE = 'https://cabschennai.in';
const SITE_ENC = encodeURIComponent(SITE + '/');
const ALERT_TO = 'booking@cabschennai.in';
const URLS = [
  `${SITE}/robots.txt`,
  `${SITE}/sitemap-index.xml`,
  `${SITE}/sitemap-pages.xml`,
  `${SITE}/sitemap-routes.xml`,
  `${SITE}/sitemap-locations.xml`,
  `${SITE}/`,
];

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  // Require admin/manager JWT (or WEBHOOK_SECRET for cron)
  const webhookSecret = Deno.env.get('WEBHOOK_SECRET');
  const signature = req.headers.get('x-webhook-signature');
  const isCronCall = webhookSecret && signature === webhookSecret;
  if (!isCronCall) {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    const jwt = authHeader.replace('Bearer ', '');
    const SB_URL = Deno.env.get('SUPABASE_URL')!;
    const authClient = createClient(SB_URL, Deno.env.get('SUPABASE_ANON_KEY')!);
    const { data: { user } } = await authClient.auth.getUser(jwt);
    if (!user) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    const roleClient = createClient(SB_URL, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const { data: roleRow } = await roleClient.from('user_roles').select('role').eq('user_id', user.id).maybeSingle();
    if (!roleRow || !['admin','manager'].includes(roleRow.role)) {
      return new Response(JSON.stringify({ error: 'Forbidden' }), {
        status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
  }

  const checks: Array<{ name: string; ok: boolean; detail: string }> = [];

  // 1. URL availability
  for (const u of URLS) {
    try {
      const r = await fetch(u, { method: 'GET', redirect: 'follow' });
      checks.push({ name: u, ok: r.ok, detail: `HTTP ${r.status}` });
    } catch (e) {
      checks.push({ name: u, ok: false, detail: `Fetch error: ${(e as Error).message}` });
    }
  }

  // 2. GSC sitemaps health
  const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
  const GSC_KEY = Deno.env.get('GOOGLE_SEARCH_CONSOLE_API_KEY');
  let gscData: any = null;
  if (LOVABLE_API_KEY && GSC_KEY) {
    try {
      const r = await fetch(
        `https://connector-gateway.lovable.dev/google_search_console/webmasters/v3/sites/${SITE_ENC}/sitemaps`,
        { headers: { Authorization: `Bearer ${LOVABLE_API_KEY}`, 'X-Connection-Api-Key': GSC_KEY } },
      );
      gscData = await r.json();
      const fourteenDaysAgo = Date.now() - 14 * 24 * 60 * 60 * 1000;
      for (const sm of gscData?.sitemap ?? []) {
        const errs = parseInt(sm.errors ?? '0', 10);
        const downloaded = sm.lastDownloaded ? new Date(sm.lastDownloaded).getTime() : 0;
        const fresh = downloaded > fourteenDaysAgo;
        checks.push({
          name: `GSC: ${sm.path}`,
          ok: errs === 0 && fresh,
          detail: `errors=${errs}, lastDownloaded=${sm.lastDownloaded ?? 'never'}`,
        });
      }
    } catch (e) {
      checks.push({ name: 'GSC sitemaps API', ok: false, detail: (e as Error).message });
    }
  } else {
    checks.push({ name: 'GSC credentials', ok: false, detail: 'LOVABLE_API_KEY or GOOGLE_SEARCH_CONSOLE_API_KEY missing' });
  }

  const failed = checks.filter((c) => !c.ok);
  const status = failed.length === 0 ? 'ok' : 'failed';

  // 3. Log to DB
  const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  await sb.from('seo_health_logs').insert({
    status,
    checks,
    failed_count: failed.length,
    gsc_summary: gscData?.sitemap?.map((s: any) => ({
      path: s.path, submitted: s.contents?.[0]?.submitted, indexed: s.contents?.[0]?.indexed,
      errors: s.errors, lastDownloaded: s.lastDownloaded,
    })) ?? null,
  });

  // 4. Email alert on failure
  if (failed.length > 0) {
    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
    if (LOVABLE_API_KEY && RESEND_API_KEY) {
      const html = `
        <h2>SEO Health Check FAILED</h2>
        <p><strong>${failed.length}</strong> of ${checks.length} checks failed at ${new Date().toISOString()}.</p>
        <table border="1" cellpadding="6" cellspacing="0">
          <tr><th>Check</th><th>Status</th><th>Detail</th></tr>
          ${checks.map(c => `<tr style="background:${c.ok ? '#e6f4ea' : '#fce8e6'}"><td>${c.name}</td><td>${c.ok ? 'OK' : 'FAIL'}</td><td>${c.detail}</td></tr>`).join('')}
        </table>`;
      try {
        await fetch('https://connector-gateway.lovable.dev/resend/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${LOVABLE_API_KEY}`,
            'X-Connection-Api-Key': RESEND_API_KEY,
          },
          body: JSON.stringify({
            from: getFrom("City Cabs SEO"),
            to: [ALERT_TO],
            subject: `[SEO Alert] ${failed.length} sitemap/indexing check(s) failed`,
            html,
          }),
        });
      } catch (e) {
        console.error('Resend send failed:', e);
      }
    }
  }

  return new Response(JSON.stringify({ status, total: checks.length, failed: failed.length, checks }), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
});
