
-- 1. Extend vehicle_type enum with 'crysta'
ALTER TYPE public.vehicle_type ADD VALUE IF NOT EXISTS 'crysta';

-- 2. Rebuild outstation_pricing structure
ALTER TABLE public.outstation_pricing DROP CONSTRAINT IF EXISTS outstation_pricing_vehicle_type_check;
ALTER TABLE public.outstation_pricing DROP CONSTRAINT IF EXISTS outstation_pricing_trip_type_vehicle_type_key;

ALTER TABLE public.outstation_pricing
  DROP COLUMN IF EXISTS base_km,
  DROP COLUMN IF EXISTS base_price,
  DROP COLUMN IF EXISTS extra_per_km;

ALTER TABLE public.outstation_pricing
  ADD COLUMN IF NOT EXISTS per_km numeric NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS margin numeric NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS garage_buffer_km integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS min_km_per_day integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS min_billable_km integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS force_round_trip boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();

ALTER TABLE public.outstation_pricing
  ADD CONSTRAINT outstation_pricing_vehicle_type_check
  CHECK (vehicle_type IN ('sedan','suv','crysta','maxi_cab'));

ALTER TABLE public.outstation_pricing
  ADD CONSTRAINT outstation_pricing_trip_vehicle_key
  UNIQUE (trip_type, vehicle_type);

-- Wipe old rows and reseed with the approved tariff
DELETE FROM public.outstation_pricing;

INSERT INTO public.outstation_pricing
(trip_type, vehicle_type, per_km, driver_bata, margin, garage_buffer_km, min_km_per_day, min_billable_km, force_round_trip, is_active) VALUES
('one_way',    'sedan',    15,  500, 150,  0,   0, 130, false, true),
('round_trip', 'sedan',    14,  500, 200,  8, 250,   0, false, true),
('one_way',    'suv',      22,  600, 220,  0,   0, 130, false, true),
('round_trip', 'suv',      18,  700, 300, 10, 250,   0, false, true),
('one_way',    'crysta',   27,  600, 200, 10,   0, 130, false, true),
('round_trip', 'crysta',   23,  700, 300, 20, 250,   0, false, true),
('one_way',    'maxi_cab', 23, 1000, 400, 30,   0,   0, true,  true),
('round_trip', 'maxi_cab', 23, 1000, 500, 15, 250,   0, false, true);

-- 3. vehicle_category_meta table
CREATE TABLE IF NOT EXISTS public.vehicle_category_meta (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,                 -- sedan, suv, crysta, maxi_cab
  category_label text NOT NULL,              -- "Sedan", "SUV", "Premium SUV", "Tempo Traveller"
  model_examples text NOT NULL,              -- "Aura / Swift Dzire / Etios / Similar"
  seat_range text NOT NULL,                  -- "4 Seats"
  bag_copy text NOT NULL,                    -- "2 Large Bags"
  image_url text,
  is_premium boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.vehicle_category_meta TO anon, authenticated;
GRANT ALL ON public.vehicle_category_meta TO service_role;

ALTER TABLE public.vehicle_category_meta ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view vehicle categories"
  ON public.vehicle_category_meta FOR SELECT USING (true);

CREATE POLICY "Admins manage vehicle categories"
  ON public.vehicle_category_meta FOR ALL
  USING (public.has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));

INSERT INTO public.vehicle_category_meta (slug, category_label, model_examples, seat_range, bag_copy, is_premium, sort_order) VALUES
('sedan',    'Sedan',           'Aura / Swift Dzire / Etios / Similar', '4 Seats',    '2 Large Bags', false, 1),
('suv',      'SUV',             'Innova / Marazzo / Xylo / Similar',    '6-7 Seats',  '4 Large Bags', false, 2),
('crysta',   'Premium SUV',     'Toyota Innova Crysta / Similar',       '6-7 Seats',  '4 Large Bags', true,  3),
('maxi_cab', 'Tempo Traveller', 'Force Traveller / Similar',            '12-17 Seats','8+ Large Bags', false, 4)
ON CONFLICT (slug) DO NOTHING;

CREATE TRIGGER trg_vehicle_category_meta_updated
  BEFORE UPDATE ON public.vehicle_category_meta
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER trg_outstation_pricing_updated
  BEFORE UPDATE ON public.outstation_pricing
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
