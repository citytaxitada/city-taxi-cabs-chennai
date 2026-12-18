import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { createClient } from 'npm:@supabase/supabase-js@2';
import { z } from 'npm:zod@3';
import { checkFareFloor, isFareConsistent } from '../_shared/fareFloor.ts';

const BodySchema = z.object({
  bookingId: z.string().uuid(),
  submissionToken: z.string().min(16).max(128),
  customerPhone: z.string().min(6).max(32),
  mode: z.enum(['full', 'advance']).default('full'),
  paymentChannel: z.enum(['upi', 'card']).default('upi'),
});

const digits = (s: string) => s.replace(/\D/g, '');

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    // Trim: pasted keys often carry a trailing space/newline, which Razorpay rejects as 401.
    const keyId = Deno.env.get('RAZORPAY_KEY_ID')?.trim();
    const keySecret = Deno.env.get('RAZORPAY_KEY_SECRET')?.trim();
    if (!keyId || !keySecret) {
      return new Response(JSON.stringify({ error: 'Payment gateway not configured' }), {
        status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const parsed = BodySchema.safeParse(await req.json());
    if (!parsed.success) {
      return new Response(JSON.stringify({ error: parsed.error.flatten().fieldErrors }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    const { bookingId, submissionToken, customerPhone, mode, paymentChannel } = parsed.data;

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    );

    const { data: booking, error } = await supabase
      .from('bookings')
      .select('id, booking_reference, customer_phone, customer_name, customer_email, total_fare, base_fare, night_surcharge, extra_baggage_charge, child_seat_charge, payment_status, status, deleted_at, client_submission_token, service_type, special_notes, pickup_date, pickup_locations, dropoff_locations, vehicles(vehicle_type)')
      .eq('id', bookingId)
      .maybeSingle();

    // Ownership: the caller must hold the per-attempt token saved with the booking
    // (only the browser that created it has it) and know the booking phone number.
    const tokenOk = !!booking?.client_submission_token && booking.client_submission_token === submissionToken;
    if (error || !booking || !tokenOk) {
      return new Response(JSON.stringify({ error: 'Booking not found' }), {
        status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Ownership check: the caller must know the phone number on the booking.
    if (digits(booking.customer_phone).slice(-10) !== digits(customerPhone).slice(-10)) {
      return new Response(JSON.stringify({ error: 'Not authorised for this booking' }), {
        status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (booking.deleted_at || ['cancelled', 'refunded', 'no_show', 'completed'].includes(String(booking.status))) {
      return new Response(JSON.stringify({ error: 'This booking is no longer open for payment' }), {
        status: 409, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (booking.payment_status === 'paid') {
      return new Response(JSON.stringify({ error: 'Booking is already paid' }), {
        status: 409, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const total = Number(booking.total_fare) || 0;
    // Fare floor/cap: the smallest published fare is the ₹800 airport slab, so a
    // tampered lower fare can never be charged online.
    const MIN_ONLINE_FARE = 800;
    const MAX_ONLINE_FARE = 200000;
    if (total > 0 && (total < MIN_ONLINE_FARE || total > MAX_ONLINE_FARE)) {
      return new Response(JSON.stringify({ error: 'Online payment is not available for this fare. Your booking is saved; you can pay the driver.' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    if (total <= 0) {
      return new Response(JSON.stringify({ error: 'Booking has no payable amount' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (!isFareConsistent(booking as never)) {
      return new Response(JSON.stringify({ error: 'We need to confirm the fare for this trip before online payment. Your booking is saved and our team will call you shortly.' }), {
        status: 422, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Server-side fare authority: the stored fare came from the browser, so
    // re-measure the trip and refuse online payment for under- or over-priced bookings.
    // deno-lint-ignore no-explicit-any
    const veh = (booking as any).vehicles;
    const fareCheck = await checkFareFloor({
      service_type: booking.service_type as string,
      vehicle_type: Array.isArray(veh) ? veh[0]?.vehicle_type : veh?.vehicle_type,
      pickup_locations: booking.pickup_locations,
      dropoff_locations: booking.dropoff_locations,
      total_fare: total,
      pickup_date: booking.pickup_date as string | null,
      special_notes: booking.special_notes as string | null,
    });
    if (!fareCheck.ok) {
      const tooHigh = fareCheck.reason === 'above_tariff';
      console.warn(`Fare check failed for ${booking.booking_reference}: stored=${total} floor=${fareCheck.floor} ceiling=${fareCheck.ceiling} ${fareCheck.reason ?? ''}`);
      const fareNote = tooHigh
        ? `[FARE CHECK] Submitted ₹${total} is above the tariff limit for this trip${fareCheck.ceiling ? ` (~₹${fareCheck.ceiling})` : ''}. Nothing was charged online. Confirm fare with customer.`
        : `[FARE CHECK] Submitted ₹${total} is below the tariff estimate${fareCheck.floor ? ` (~₹${fareCheck.floor})` : ''}. Confirm fare with customer.`;
      // Written once: a retry must not grow the note or hide the "Return:" date.
      if (!String(booking.special_notes ?? '').includes('[FARE CHECK]')) await supabase.from('bookings')
        .update({ special_notes: `${booking.special_notes ? booking.special_notes + '\n' : ''}${fareNote}` })
        .eq('id', booking.id);
      return new Response(JSON.stringify({ error: 'We need to confirm the fare for this trip before online payment. Your booking is saved and our team will call you shortly.' }), {
        status: 422, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Amount is derived server-side — never trusted from the client.
    const advance = Math.min(total, Math.max(500, Math.round((total * 0.2) / 10) * 10));
    const baseAmount = mode === 'advance' ? advance : total;
    // 4% card processing fee, computed here — never trusted from the browser.
    const cardFee = paymentChannel === 'card' ? Math.round(baseAmount * 0.04) : 0;
    const amount = baseAmount + cardFee;
    const amountPaise = Math.round(amount * 100);

    const auth = btoa(`${keyId}:${keySecret}`);
    const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amount: amountPaise,
        currency: 'INR',
        receipt: booking.booking_reference,
        notes: { booking_id: booking.id, booking_reference: booking.booking_reference, mode, payment_channel: paymentChannel, base_amount: String(baseAmount), card_fee: String(cardFee) },
      }),
    });

    if (!rzpRes.ok) {
      const details = await rzpRes.text();
      console.error(`Razorpay order failed [${rzpRes.status}]: ${details}`);
      // Gateway credential/config problems are ours, not the customer's: report a
      // generic "unavailable" without forwarding Razorpay's raw response.
      const gatewayAuthFailed = rzpRes.status === 401;
      return new Response(
        JSON.stringify({
          error: gatewayAuthFailed
            ? 'Online payment is temporarily unavailable. Your booking is saved; you can pay the driver.'
            : 'Could not start payment',
        }),
        { status: gatewayAuthFailed ? 503 : 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    const order = await rzpRes.json();

    await supabase.from('payment_orders').insert({
      booking_id: booking.id,
      provider: 'razorpay',
      provider_order_id: order.id,
      amount,
      currency: 'INR',
      status: 'created',
    });

    await supabase
      .from('bookings')
      .update({ payment_method: 'online', payment_status: 'pending', payment_notes: cardFee > 0 ? `Card payment: base ₹${baseAmount} + 4% card fee ₹${cardFee} = ₹${amount}` : `UPI/Net Banking payment: ₹${amount}` })
      .eq('id', booking.id);

    return new Response(
      JSON.stringify({
        orderId: order.id,
        amount: amountPaise,
        currency: 'INR',
        keyId,
        mode,
        paymentChannel,
        baseAmount,
        cardFee,
        bookingReference: booking.booking_reference,
        customerName: booking.customer_name,
        customerEmail: booking.customer_email,
        customerPhone: booking.customer_phone,
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    );
  } catch (e) {
    console.error('create-razorpay-order error:', e);
    return new Response(JSON.stringify({ error: 'Could not start payment' }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
