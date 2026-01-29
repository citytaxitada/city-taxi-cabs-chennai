-- Create airport_transfer_slabs table
CREATE TABLE public.airport_transfer_slabs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  vehicle_type TEXT NOT NULL CHECK (vehicle_type IN ('sedan', 'suv', 'maxi_cab')),
  max_km NUMERIC NOT NULL,
  price NUMERIC NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create outstation_pricing table
CREATE TABLE public.outstation_pricing (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  trip_type TEXT NOT NULL CHECK (trip_type IN ('one_way', 'round_trip')),
  vehicle_type TEXT NOT NULL CHECK (vehicle_type IN ('sedan', 'suv', 'maxi_cab')),
  base_km NUMERIC NOT NULL,
  base_price NUMERIC NOT NULL,
  extra_per_km NUMERIC NOT NULL,
  driver_bata NUMERIC NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(trip_type, vehicle_type)
);

-- Create local_rental_packages table
CREATE TABLE public.local_rental_packages (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  package_key TEXT NOT NULL UNIQUE,
  hours INTEGER NOT NULL,
  km_limit INTEGER NOT NULL,
  sedan_price NUMERIC NOT NULL,
  suv_price NUMERIC NOT NULL,
  maxi_cab_price NUMERIC NOT NULL,
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.airport_transfer_slabs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.outstation_pricing ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.local_rental_packages ENABLE ROW LEVEL SECURITY;

-- RLS Policies for airport_transfer_slabs
CREATE POLICY "Anyone can view airport transfer slabs"
ON public.airport_transfer_slabs FOR SELECT
USING (true);

CREATE POLICY "Admins can manage airport transfer slabs"
ON public.airport_transfer_slabs FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS Policies for outstation_pricing
CREATE POLICY "Anyone can view outstation pricing"
ON public.outstation_pricing FOR SELECT
USING (true);

CREATE POLICY "Admins can manage outstation pricing"
ON public.outstation_pricing FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS Policies for local_rental_packages
CREATE POLICY "Anyone can view local rental packages"
ON public.local_rental_packages FOR SELECT
USING (true);

CREATE POLICY "Admins can manage local rental packages"
ON public.local_rental_packages FOR ALL
USING (has_role(auth.uid(), 'admin'::app_role));

-- Insert Airport Transfer Slabs - Sedan
INSERT INTO public.airport_transfer_slabs (vehicle_type, max_km, price) VALUES
('sedan', 10, 600), ('sedan', 15, 700), ('sedan', 20, 800), ('sedan', 25, 850),
('sedan', 30, 900), ('sedan', 35, 950), ('sedan', 40, 1000), ('sedan', 45, 1050),
('sedan', 50, 1100), ('sedan', 55, 1200), ('sedan', 60, 1300), ('sedan', 65, 1400),
('sedan', 70, 1500), ('sedan', 75, 1600), ('sedan', 80, 1700), ('sedan', 85, 1800),
('sedan', 90, 1900), ('sedan', 95, 2000), ('sedan', 100, 2050), ('sedan', 105, 2100),
('sedan', 110, 2150), ('sedan', 115, 2200), ('sedan', 120, 2220);

-- Insert Airport Transfer Slabs - SUV
INSERT INTO public.airport_transfer_slabs (vehicle_type, max_km, price) VALUES
('suv', 10, 900), ('suv', 15, 1000), ('suv', 20, 1200), ('suv', 25, 1400),
('suv', 30, 1600), ('suv', 35, 1800), ('suv', 40, 2000), ('suv', 45, 2200),
('suv', 50, 2400), ('suv', 55, 2600), ('suv', 60, 2800), ('suv', 65, 3000),
('suv', 70, 3200), ('suv', 75, 3400), ('suv', 80, 3600), ('suv', 85, 3800),
('suv', 90, 4000), ('suv', 95, 4200), ('suv', 100, 4400), ('suv', 105, 4550),
('suv', 110, 4650), ('suv', 115, 4750), ('suv', 120, 4850);

-- Insert Airport Transfer Slabs - Maxi Cab
INSERT INTO public.airport_transfer_slabs (vehicle_type, max_km, price) VALUES
('maxi_cab', 35, 3500), ('maxi_cab', 40, 4000), ('maxi_cab', 45, 4500),
('maxi_cab', 50, 5000), ('maxi_cab', 55, 5200), ('maxi_cab', 60, 5500),
('maxi_cab', 65, 5800), ('maxi_cab', 70, 6000), ('maxi_cab', 75, 6200),
('maxi_cab', 80, 6500), ('maxi_cab', 85, 6700), ('maxi_cab', 90, 7000),
('maxi_cab', 95, 7200), ('maxi_cab', 100, 7400), ('maxi_cab', 105, 7500),
('maxi_cab', 110, 7600), ('maxi_cab', 115, 7650), ('maxi_cab', 120, 7700);

-- Insert Outstation Pricing
INSERT INTO public.outstation_pricing (trip_type, vehicle_type, base_km, base_price, extra_per_km, driver_bata) VALUES
('one_way', 'sedan', 130, 2220, 14, 400),
('one_way', 'suv', 130, 3100, 20, 500),
('one_way', 'maxi_cab', 250, 7000, 24, 1000),
('round_trip', 'sedan', 250, 3650, 13, 400),
('round_trip', 'suv', 250, 4850, 17, 600),
('round_trip', 'maxi_cab', 250, 7000, 24, 1000);

-- Insert Local Rental Packages
INSERT INTO public.local_rental_packages (package_key, hours, km_limit, sedan_price, suv_price, maxi_cab_price, sort_order) VALUES
('4hr-40km', 4, 40, 1300, 2000, 3500, 1),
('5hr-50km', 5, 50, 1550, 2700, 3500, 2),
('6hr-60km', 6, 60, 1800, 2900, 4000, 3),
('7hr-70km', 7, 70, 2050, 3100, 4500, 4),
('8hr-80km', 8, 80, 2300, 3400, 5000, 5),
('9hr-90km', 9, 90, 2550, 3700, 5500, 6),
('10hr-100km', 10, 100, 2800, 4000, 6000, 7),
('11hr-110km', 11, 110, 3050, 4350, 6500, 8),
('12hr-120km', 12, 120, 3300, 4700, 7000, 9);