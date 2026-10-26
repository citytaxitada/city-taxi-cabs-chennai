import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { createClient } from 'npm:@supabase/supabase-js@2';

const hmacHex = async (secret: string, payload: string) => {
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, '0')).join('');
};

const timingSafeEqual = (a: string, b: string) => {
  if (a.length !== b.length) return false;
  let out = 0;
  for (let i = 0; i < a.length; i++) out |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return out === 0;
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  const secret = Deno.env.get('RAZORPAY_WEBHOOK_SECRET');
  if (!secret) {
    console.error('RAZORPAY_WEBHOOK_SECRET is not configured');
    return new Response(JSON.stringify({ error: 'Webhook not configured' }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  const raw = await req.text();
  const signature = req.headers.get('x-razorpay-signature') ?? '';
  const expected = await hmacHex(secret, raw);

  if (!timingSafeEqual(signature, expected)) {
    console.error('Rejected webhook: invalid signature');
    return new Response(JSON.stringify({ error: 'Invalid signature' }), {
      status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  try {
    const event = JSON.parse(raw);
    const payment = event?.payload?.payment?.entity;
    const orderId: string | undefined = payment?.order_id;
    if (!orderId) return new Response('ok', { headers: corsHeaders });

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    );

    const { data: order } = await supabase
      .from('payment_orders')
      .select('id, booking_id, amount, status')
      .eq('provider_order_id', orderId)
      .maybeSingle();

    if (!order) {
      console.error(`No payment_order found for ${orderId}`);
      return new Response('ok', { headers: corsHeaders });
    }

    const captured = event.event === 'payment.captured' || payment?.status === 'captured';
    const failed = event.event === 'payment.failed';

    // A paid order is final: later or replayed events never change or re-credit it.
    if (order.status === 'paid') {
      return new Response(JSON.stringify({ received: true }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { data: claimed } = await supabase.from('payment_orders').update({
      status: captured ? 'paid' : failed ? 'failed' : 'pending',
      provider_payment_id: payment?.id ?? null,
      failure_reason: failed ? (payment?.error_description ?? 'Payment failed') : null,
      raw_event: event,
    }).eq('id', order.id).neq('status', 'paid').select('id');

    if (captured && claimed && claimed.length > 0) {
      const [{ data: booking }, { data: paidOrders }] = await Promise.all([
        supabase.from('bookings').select('total_fare').eq('id', order.booking_id).maybeSingle(),
        supabase.from('payment_orders').select('amount').eq('booking_id', order.booking_id).eq('status', 'paid'),
      ]);
      const total = Number(booking?.total_fare) || 0;
      const paid = (paidOrders ?? []).reduce((s, o) => s + (Number(o.amount) || 0), 0);
      await supabase.from('bookings').update({
        payment_status: total > 0 && paid < total ? 'partially_paid' : 'paid',
        payment_method: 'online',
        payment_transaction_id: payment?.id ?? null,
        paid_amount: paid,
      }).eq('id', order.booking_id);
      console.log(`Booking ${order.booking_id} payment captured (₹${paid} of ₹${total})`);
    } else if (failed && claimed && claimed.length > 0) {
      await supabase.from('bookings')
        .update({ payment_status: 'failed' })
        .eq('id', order.booking_id)
        .not('payment_status', 'in', '("paid","partially_paid")');
    }

    return new Response(JSON.stringify({ received: true }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (e) {
    console.error('razorpay-webhook error:', e);
    return new Response(JSON.stringify({ error: (e as Error).message }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
