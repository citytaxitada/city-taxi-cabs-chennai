import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3';
import { Resend } from 'npm:resend@4.0.0';
import { getFrom, getBusinessInbox, readSendResult } from '../_shared/email-sender.ts';
import { downloadDevice, isDownloadBot, networkLocation, productionOrigin, referrerHost, shouldEmailDownload } from './policy.ts';

const schema = z.object({
  id: z.string().uuid(), button: z.enum(['top', 'card']), consent: z.literal(true),
  referrer: z.string().max(500).default(''), source: z.string().max(100).default(''),
  language: z.string().max(50), timezone: z.string().max(100), screen: z.string().max(50), viewport: z.string().max(50),
}).strict();
const response = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

async function sendEmail(subject: string, text: string, key: string) {
  const apiKey = Deno.env.get('RESEND_API_KEY');
  if (!apiKey) throw new Error('Email service is not configured');
  const result = await new Resend(apiKey).emails.send({ from: getFrom('City Cabs Downloads'), to: [getBusinessInbox()], subject, text }, { idempotencyKey: key });
  if (!readSendResult('rate-card notification', result).ok) throw new Error('Email service rejected the notification');
}

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return response({ error: 'Method not allowed' }, 405);
  try {
    const raw = await req.json();
    // The only non-download action is an administrator-only test. It does not
    // write a download or consume one of the first twenty email slots.
    if (raw?.action === 'test_email') {
      if (!z.object({ action: z.literal('test_email') }).strict().safeParse(raw).success) return response({ error: 'Invalid request' }, 400);
      const auth = req.headers.get('Authorization') || '';
      const userClient = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, { global: { headers: { Authorization: auth } } });
      const { data: { user }, error } = await userClient.auth.getUser();
      if (error || !user) return response({ error: 'Sign in required' }, 401);
      const { data: admin, error: roleError } = await userClient.rpc('has_role', { _user_id: user.id, _role: 'admin' });
      if (roleError || !admin) return response({ error: 'Administrator access required' }, 403);
      await sendEmail('Test — City Cabs rate card download alerts', 'Rate card download alerts are connected to this business inbox. This test does not count as a download. Only the first 20 tracked download requests qualify for alerts.', `rate-card-test-${crypto.randomUUID()}`);
      return response({ success: true });
    }
    // Anonymous telemetry: verify the allowed origin and declared consent;
    // return no private records, counts, emails or other visitor metadata.
    if (!productionOrigin(req.headers.get('Origin'))) return response({ success: true, skipped: true });
    const parsed = schema.safeParse(raw);
    if (!parsed.success) return response({ error: 'Invalid download event' }, 400);
    const ua = req.headers.get('user-agent') || '';
    if (isDownloadBot(ua) || req.headers.get('Sec-GPC') === '1' || req.headers.get('DNT') === '1') return response({ success: true, skipped: true });
    const { id, button, referrer, source, language, timezone, screen, viewport } = parsed.data;
    const metadata = { ...downloadDevice(ua), ...networkLocation(req.headers), source: source || referrerHost(referrer) || 'Direct / unavailable', language, timezone, screen, viewport };
    const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const { data, error } = await db.rpc('record_rate_card_download', { p_id: id, p_button: button, p_metadata: metadata });
    if (error) throw new Error('Unable to record download request');
    const row = data?.[0];
    if (!row || !shouldEmailDownload(Number(row.download_number))) return response({ success: true });
    let emailStatus = 'sent';
    let emailError: string | null = null;
    try {
      const time = new Date(row.created_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
      const lines = Object.entries(metadata).map(([k, v]) => `${k.replaceAll('_', ' ')}: ${v || 'Unknown'}`).join('\n');
      await sendEmail(`Rate card download request #${row.download_number} — City Cabs Chennai`, `Download request #${row.download_number}\nDate / time: ${time} IST\nButton: ${button}\n${lines}\n\nThis records a website download request, not a confirmed completed save or a unique person. Names, contacts and IP addresses are not collected.`, `rate-card-download-${id}`);
    } catch { emailStatus = 'failed'; emailError = 'Email was not accepted; the download request is still saved.'; }
    const { error: updateError } = await db.from('rate_card_downloads').update({ email_status: emailStatus, email_error: emailError }).eq('id', id);
    if (updateError) console.error('Could not update rate card email status');
    return response({ success: true });
  } catch {
    return response({ error: 'Could not process download tracking' }, 500);
  }
});