-- Extend booking_status enum (Postgres requires ADD VALUE outside a transaction block; run each conditionally)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_enum WHERE enumlabel = 'assigned' AND enumtypid = 'public.booking_status'::regtype) THEN
    ALTER TYPE public.booking_status ADD VALUE 'assigned';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_enum WHERE enumlabel = 'driver_accepted' AND enumtypid = 'public.booking_status'::regtype) THEN
    ALTER TYPE public.booking_status ADD VALUE 'driver_accepted';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_enum WHERE enumlabel = 'driver_reached' AND enumtypid = 'public.booking_status'::regtype) THEN
    ALTER TYPE public.booking_status ADD VALUE 'driver_reached';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_enum WHERE enumlabel = 'passenger_onboard' AND enumtypid = 'public.booking_status'::regtype) THEN
    ALTER TYPE public.booking_status ADD VALUE 'passenger_onboard';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_enum WHERE enumlabel = 'trip_started' AND enumtypid = 'public.booking_status'::regtype) THEN
    ALTER TYPE public.booking_status ADD VALUE 'trip_started';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_enum WHERE enumlabel = 'refunded' AND enumtypid = 'public.booking_status'::regtype) THEN
    ALTER TYPE public.booking_status ADD VALUE 'refunded';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_enum WHERE enumlabel = 'no_show' AND enumtypid = 'public.booking_status'::regtype) THEN
    ALTER TYPE public.booking_status ADD VALUE 'no_show';
  END IF;
END$$;

-- Additive columns on bookings (all nullable / with defaults so no backfill needed)
ALTER TABLE public.bookings
  ADD COLUMN IF NOT EXISTS pending_alert_stages jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS internal_notes text,
  ADD COLUMN IF NOT EXISTS customer_notes text,
  ADD COLUMN IF NOT EXISTS driver_notes text,
  ADD COLUMN IF NOT EXISTS driver_eta text,
  ADD COLUMN IF NOT EXISTS driver_vehicle_number text,
  ADD COLUMN IF NOT EXISTS payment_transaction_id text,
  ADD COLUMN IF NOT EXISTS payment_notes text,
  ADD COLUMN IF NOT EXISTS waiting_charges numeric DEFAULT 0,
  ADD COLUMN IF NOT EXISTS driver_allowance numeric DEFAULT 0,
  ADD COLUMN IF NOT EXISTS parking_charges numeric DEFAULT 0,
  ADD COLUMN IF NOT EXISTS toll_charges numeric DEFAULT 0,
  ADD COLUMN IF NOT EXISTS discount_amount numeric DEFAULT 0,
  ADD COLUMN IF NOT EXISTS coupon_code text,
  ADD COLUMN IF NOT EXISTS manual_adjustment numeric DEFAULT 0,
  ADD COLUMN IF NOT EXISTS tax_amount numeric DEFAULT 0,
  ADD COLUMN IF NOT EXISTS paid_amount numeric DEFAULT 0,
  ADD COLUMN IF NOT EXISTS refund_amount numeric DEFAULT 0;

-- Driver fleet
CREATE TABLE IF NOT EXISTS public.driver_fleet (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  vehicle_number text,
  notes text,
  active boolean NOT NULL DEFAULT true,
  last_used_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (phone)
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.driver_fleet TO authenticated;
GRANT ALL ON public.driver_fleet TO service_role;

ALTER TABLE public.driver_fleet ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins manage driver fleet" ON public.driver_fleet;
CREATE POLICY "Admins manage driver fleet"
  ON public.driver_fleet FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

DROP TRIGGER IF EXISTS trg_driver_fleet_updated_at ON public.driver_fleet;
CREATE TRIGGER trg_driver_fleet_updated_at
  BEFORE UPDATE ON public.driver_fleet
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Pending alert log
CREATE TABLE IF NOT EXISTS public.pending_alert_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
  stage text NOT NULL,
  sent_at timestamptz NOT NULL DEFAULT now(),
  success boolean NOT NULL DEFAULT true,
  error text,
  UNIQUE (booking_id, stage)
);

GRANT SELECT, INSERT ON public.pending_alert_log TO authenticated;
GRANT ALL ON public.pending_alert_log TO service_role;

ALTER TABLE public.pending_alert_log ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins view pending alerts" ON public.pending_alert_log;
CREATE POLICY "Admins view pending alerts"
  ON public.pending_alert_log FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));
