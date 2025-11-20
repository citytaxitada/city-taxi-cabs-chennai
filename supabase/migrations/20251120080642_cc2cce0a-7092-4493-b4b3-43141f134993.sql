-- Phase 2: Create pricing engine tables for dynamic pricing

-- 1. Create pricing_rules table for base route pricing
CREATE TABLE public.pricing_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  route_name TEXT NOT NULL UNIQUE,
  base_distance_km NUMERIC NOT NULL,
  sedan_rate NUMERIC NOT NULL DEFAULT 10,
  suv_rate NUMERIC NOT NULL DEFAULT 12,
  maxi_cab_rate NUMERIC NOT NULL DEFAULT 15,
  night_surcharge_percent NUMERIC DEFAULT 20,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL
);

-- 2. Create seasonal_pricing table for dynamic multipliers
CREATE TABLE public.seasonal_pricing (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  multiplier NUMERIC NOT NULL DEFAULT 1.0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL
);

-- 3. Create surcharges table for additional fees
CREATE TABLE public.surcharges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  charge_type TEXT NOT NULL, -- 'fixed' or 'percent'
  amount NUMERIC NOT NULL,
  is_active BOOLEAN DEFAULT true,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now() NOT NULL
);

-- 4. Enable RLS
ALTER TABLE public.pricing_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seasonal_pricing ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.surcharges ENABLE ROW LEVEL SECURITY;

-- 5. RLS Policies - Public can read, only admins can modify
CREATE POLICY "Anyone can view pricing rules"
  ON public.pricing_rules
  FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage pricing rules"
  ON public.pricing_rules
  FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can view seasonal pricing"
  ON public.seasonal_pricing
  FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage seasonal pricing"
  ON public.seasonal_pricing
  FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can view surcharges"
  ON public.surcharges
  FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage surcharges"
  ON public.surcharges
  FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- 6. Create triggers for updated_at
CREATE TRIGGER update_pricing_rules_updated_at
  BEFORE UPDATE ON public.pricing_rules
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- 7. Insert default surcharges
INSERT INTO public.surcharges (name, charge_type, amount, is_active, description) VALUES
  ('Extra Baggage (15kg)', 'fixed', 100, true, 'Per additional 15kg bag'),
  ('Extra Baggage (23kg)', 'fixed', 150, true, 'Per additional 23kg bag'),
  ('Child Seat', 'fixed', 200, true, 'Per child seat'),
  ('Waiting Charges', 'fixed', 100, true, 'Per hour waiting after free time'),
  ('Toll Charges', 'percent', 100, true, 'Actual toll charges apply');

-- 8. Insert sample pricing rules for popular routes
INSERT INTO public.pricing_rules (route_name, base_distance_km, sedan_rate, suv_rate, maxi_cab_rate, night_surcharge_percent) VALUES
  ('Chennai to Bangalore', 350, 10, 12, 15, 20),
  ('Chennai to Pondicherry', 160, 10, 12, 15, 20),
  ('Chennai to Tirupati', 140, 10, 12, 15, 20),
  ('Chennai to Coimbatore', 500, 10, 12, 15, 20),
  ('Chennai to Madurai', 460, 10, 12, 15, 20),
  ('Chennai Airport Transfer', 20, 12, 15, 18, 25);