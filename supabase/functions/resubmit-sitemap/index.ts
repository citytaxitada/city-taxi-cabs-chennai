// Resubmit sitemap-index.xml to Google + Bing, push it via the Search Console
// API, then call URL Inspection on a small set of representative URLs to
// CAPTURE the duplicate-canonical verdict (googleCanonical !== userCanonical).
// Each run is logged to public.sitemap_resubmission_log so the admin UI can
// chart recovery after a deploy.

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

const SITE = "https://cabschennai.in";
const SITEMAP_URL = `${SITE}/sitemap-index.xml`;
// siteUrl as registered in Search Console. Property uses the non-www host.
const GSC_SITE_URL = SITE + "/";

const SAMPLE_URLS = [
  "/",
  "/outstation-taxi-chennai",
  "/one-way-cab-chennai",
  "/airport-transfers",
  "/round-trip-taxi-chennai",
  "/chennai-to-pondicherry-taxi",
  "/chennai-to-tirupati-taxi",
  "/chennai-to-bangalore-taxi",
  "/chennai/anna-nagar",
  "/chennai/t-nagar",
  "/chennai/adyar",
];

interface ServiceAccountKey {
  client_email: string;
  private_key: string;
}

async function createJWT(sa: ServiceAccountKey, scope: string): Promise<string> {
  const header = { alg: "RS256", typ: "JWT" };
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    iss: sa.client_email,
    scope,
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  };
  const enc = (o: unknown) =>
    btoa(JSON.stringify(o)).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
  const signInput = `${enc(header)}.${enc(payload)}`;
  const pem = sa.private_key
    .replace("-----BEGIN PRIVATE KEY-----", "")
    .replace("-----END PRIVATE KEY-----", "")
    .replace(/\s/g, "");
  const bin = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey(
    "pkcs8",
    bin,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    key,
    new TextEncoder().encode(signInput),
  );
  const sigB64 = btoa(String.fromCharCode(...new Uint8Array(sig)))
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
  return `${signInput}.${sigB64}`;
}

async function getAccessToken(sa: ServiceAccountKey, scope: string): Promise<string> {
  const jwt = await createJWT(sa, scope);
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });
  if (!r.ok) throw new Error(`token: ${await r.text()}`);
  const j = await r.json();
  return j.access_token;
}

async function pingSitemap(target: string, name: string) {
  try {
    const url = `${target}?sitemap=${encodeURIComponent(SITEMAP_URL)}`;
    const r = await fetch(url, { method: "GET", redirect: "follow" });
    console.log(`[ping ${name}] ${r.status}`);
    return r.status;
  } catch (e) {
    console.error(`[ping ${name}] failed`, e);
    return 0;
  }
}

async function submitSitemapToGSC(token: string): Promise<string> {
  const url = `https://www.googleapis.com/webmasters/v3/sites/${
    encodeURIComponent(GSC_SITE_URL)
  }/sitemaps/${encodeURIComponent(SITEMAP_URL)}`;
  const r = await fetch(url, {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (r.status === 200 || r.status === 204) return "ok";
  const body = await r.text();
  console.error(`[gsc submit] ${r.status} ${body}`);
  return `error:${r.status}:${body.slice(0, 200)}`;
}

async function inspectUrl(token: string, inspectionUrl: string) {
  const r = await fetch(
    "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        inspectionUrl,
        siteUrl: GSC_SITE_URL,
      }),
    },
  );
  if (!r.ok) {
    return { url: inspectionUrl, error: `${r.status} ${(await r.text()).slice(0, 200)}` };
  }
  const j = await r.json();
  const idx = j?.inspectionResult?.indexStatusResult || {};
  return {
    url: inspectionUrl,
    coverageState: idx.coverageState ?? null,
    indexingState: idx.indexingState ?? null,
    userCanonical: idx.userCanonical ?? null,
    googleCanonical: idx.googleCanonical ?? null,
    lastCrawlTime: idx.lastCrawlTime ?? null,
    pageFetchState: idx.pageFetchState ?? null,
    verdict: j?.inspectionResult?.indexStatusResult?.verdict ?? null,
  };
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  // Require admin/manager JWT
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

  try {
    const supabase = createClient(
      SB_URL,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    const { data: roleRow } = await supabase.from('user_roles').select('role').eq('user_id', user.id).maybeSingle();
    if (!roleRow || !['admin','manager'].includes(roleRow.role)) {
      return new Response(JSON.stringify({ error: 'Forbidden' }), {
        status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // 1. Pings (no auth required)
    const [googlePing, bingPing] = await Promise.all([
      pingSitemap("https://www.google.com/ping", "google"),
      pingSitemap("https://www.bing.com/ping", "bing"),
    ]);

    let gscApiStatus = "skipped";
    const inspected: unknown[] = [];
    let dupCount = 0;
    let notes = "";

    const saJson = Deno.env.get("GOOGLE_SERVICE_ACCOUNT_JSON");
    if (!saJson) {
      notes =
        "GOOGLE_SERVICE_ACCOUNT_JSON secret not set; pings completed but GSC submit + URL Inspection skipped.";
    } else {
      try {
        const sa: ServiceAccountKey = JSON.parse(saJson);
        const token = await getAccessToken(
          sa,
          "https://www.googleapis.com/auth/webmasters",
        );

        gscApiStatus = await submitSitemapToGSC(token);

        // 2. Sample URL Inspection — captures duplicate-canonical signal
        for (const p of SAMPLE_URLS) {
          const u = SITE + p;
          // eslint-disable-next-line no-await-in-loop
          const r = await inspectUrl(token, u);
          inspected.push(r);
          if (
            r && typeof r === "object" && "userCanonical" in r && "googleCanonical" in r &&
            r.userCanonical && r.googleCanonical &&
            r.userCanonical !== r.googleCanonical
          ) {
            dupCount++;
          }
          // gentle throttle — GSC quota is small
          // eslint-disable-next-line no-await-in-loop
          await new Promise((res) => setTimeout(res, 250));
        }
      } catch (e) {
        const msg = e instanceof Error ? e.message : String(e);
        gscApiStatus = `error:${msg.slice(0, 200)}`;
        notes = "GSC API call failed. Verify the service account is added as Owner of the Search Console property.";
      }
    }

    const { data: row, error: insErr } = await supabase
      .from("sitemap_resubmission_log")
      .insert({
        sitemap_url: SITEMAP_URL,
        google_ping_status: googlePing || null,
        bing_ping_status: bingPing || null,
        gsc_api_status: gscApiStatus,
        inspected_urls: inspected,
        duplicate_canonical_count: dupCount,
        notes: notes || null,
      })
      .select()
      .single();

    if (insErr) console.error("[log insert]", insErr);

    return new Response(
      JSON.stringify({
        success: true,
        googlePing,
        bingPing,
        gscApiStatus,
        duplicateCanonicalCount: dupCount,
        inspectedCount: inspected.length,
        inspected,
        notes,
        logId: row?.id ?? null,
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    console.error("[resubmit-sitemap] fatal", msg);
    return new Response(
      JSON.stringify({ success: false, error: msg }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }
});
