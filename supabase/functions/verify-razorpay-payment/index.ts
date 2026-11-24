import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { createClient } from 'npm:@supabase/supabase-js@2';
import { z } from 'npm:zod@3';

const BodySchema = z.object({
  razorpay_order_id: z.string().min(4).max(120),
  razorpay_payment_id: z.string().min(4).max(120),
  razorpay_signature: z.string().min(8).max(256),
});

const hmacHex = async (secret: string, payload: string) => {
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, '0')).join('');
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const keySecret = Deno.env.get('RAZORPAY_KEY_SECRET')?.trim();
    if (!keySecret) {
      console.error('RAZORPAY_KEY_SECRET is not configured');
      return json({ verified: false, error: 'Payment verification unavailable' }, 500);
    }

    const parsed = BodySchema.safeParse(await req.json());
    if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400);
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = parsed.data;

    const expected = await hmacHex(keySecret, `${razorpay_order_id}|${razorpay_payment_id}`);
    if (expected !== razorpay_signature) {
      console.error('Payment signature mismatch for order', razorpay_order_id);
      return json({ verified: false, error: 'Signature mismatch' }, 400);
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    );

    const { data: order } = await supabase
      .from('payment_orders')
      .select('id, status')
      .eq('provider_order_id', razorpay_order_id)
      .maybeSingle();

    if (!order) return json({ verified: false, error: 'Order not found' }, 404);

    // This client-callable endpoint only confirms the checkout signature.
    // Marking orders and bookings as paid happens solely in razorpay-webhook
    // on a verified payment.captured event, so a direct call cannot credit.
    return json({ verified: true, paid: order.status === 'paid' });
  } catch (e) {
    console.error('verify-razorpay-payment error:', e);
    return json({ verified: false, error: 'Payment verification failed' }, 500);
  }
});
