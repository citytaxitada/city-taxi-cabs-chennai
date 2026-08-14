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

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const keySecret = Deno.env.get('RAZORPAY_KEY_SECRET');
    if (!keySecret) throw new Error('RAZORPAY_KEY_SECRET is not configured');

    const parsed = BodySchema.safeParse(await req.json());
    if (!parsed.success) {
      return new Response(JSON.stringify({ error: parsed.error.flatten().fieldErrors }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = parsed.data;

    const expected = await hmacHex(keySecret, `${razorpay_order_id}|${razorpay_payment_id}`);
    if (expected !== razorpay_signature) {
      console.error('Payment signature mismatch for order', razorpay_order_id);
      return new Response(JSON.stringify({ verified: false, error: 'Signature mismatch' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    );

    const { data: order } = await supabase
      .from('payment_orders')
      .select('id, booking_id, amount')
      .eq('provider_order_id', razorpay_order_id)
      .maybeSingle();

    if (!order) {
      return new Response(JSON.stringify({ verified: false, error: 'Order not found' }), {
        status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    await supabase.from('payment_orders')
      .update({ status: 'paid', provider_payment_id: razorpay_payment_id })
      .eq('id', order.id);

    // Advance payments must NOT be stamped as fully paid — compare against the trip total.
    const { data: booking } = await supabase
      .from('bookings')
      .select('total_fare, paid_amount')
      .eq('id', order.booking_id)
      .maybeSingle();

    const total = Number(booking?.total_fare) || 0;
    const paidAmount = (Number(booking?.paid_amount) || 0) + Number(order.amount);

    await supabase.from('bookings').update({
      payment_status: total > 0 && paidAmount < total ? 'partially_paid' : 'paid',
      payment_method: 'online',
      payment_transaction_id: razorpay_payment_id,
      paid_amount: paidAmount,
    }).eq('id', order.booking_id);

    return new Response(JSON.stringify({ verified: true }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (e) {
    console.error('verify-razorpay-payment error:', e);
    return new Response(JSON.stringify({ error: (e as Error).message }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
