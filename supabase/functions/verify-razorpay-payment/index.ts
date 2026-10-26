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
      .select('id, booking_id, amount, status, provider_payment_id')
      .eq('provider_order_id', razorpay_order_id)
      .maybeSingle();

    if (!order) return json({ verified: false, error: 'Order not found' }, 404);

    // Idempotency: an order is credited exactly once. A replayed confirmation
    // (or one already recorded by the webhook) is acknowledged without credit.
    if (order.status === 'paid') {
      return json({ verified: order.provider_payment_id === razorpay_payment_id });
    }

    // Atomic claim: only the request that flips the order to 'paid' may credit it.
    const { data: claimed } = await supabase
      .from('payment_orders')
      .update({ status: 'paid', provider_payment_id: razorpay_payment_id })
      .eq('id', order.id)
      .neq('status', 'paid')
      .select('id');

    if (!claimed || claimed.length === 0) {
      return json({ verified: true }); // credited concurrently by another request
    }

    // paid_amount is recomputed from all paid orders, never incremented.
    const [{ data: booking }, { data: paidOrders }] = await Promise.all([
      supabase.from('bookings').select('total_fare').eq('id', order.booking_id).maybeSingle(),
      supabase.from('payment_orders').select('amount').eq('booking_id', order.booking_id).eq('status', 'paid'),
    ]);

    const total = Number(booking?.total_fare) || 0;
    const paidAmount = (paidOrders ?? []).reduce((s, o) => s + (Number(o.amount) || 0), 0);

    await supabase.from('bookings').update({
      payment_status: total > 0 && paidAmount < total ? 'partially_paid' : 'paid',
      payment_method: 'online',
      payment_transaction_id: razorpay_payment_id,
      paid_amount: paidAmount,
    }).eq('id', order.booking_id);

    return json({ verified: true });
  } catch (e) {
    console.error('verify-razorpay-payment error:', e);
    return json({ verified: false, error: 'Payment verification failed' }, 500);
  }
});
