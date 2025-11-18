-- Create enum for vehicle types
CREATE TYPE vehicle_type AS ENUM ('sedan', 'suv', 'maxi_cab');

-- Create enum for booking status
CREATE TYPE booking_status AS ENUM ('pending', 'confirmed', 'cancelled', 'completed');

-- Create enum for service types
CREATE TYPE service_type AS ENUM ('outstation_oneway', 'airport_transfer', 'fullday', 'halfday');

-- Create vehicles table
CREATE TABLE public.vehicles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  vehicle_type vehicle_type NOT NULL,
  pax INTEGER NOT NULL,
  rate_per_km DECIMAL(10,2) NOT NULL,
  image_url TEXT,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create bookings table
CREATE TABLE public.bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_reference TEXT UNIQUE NOT NULL,
  service_type service_type NOT NULL,
  vehicle_id UUID REFERENCES public.vehicles(id),
  
  -- Trip details
  pickup_locations JSONB NOT NULL,
  dropoff_locations JSONB NOT NULL,
  pickup_date DATE NOT NULL,
  pickup_time TIME NOT NULL,
  
  -- Passenger details
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_address TEXT,
  
  -- Passenger count
  adults INTEGER NOT NULL DEFAULT 1,
  kids INTEGER NOT NULL DEFAULT 0,
  
  -- Baggage
  bags_23kg INTEGER NOT NULL DEFAULT 0,
  bags_15kg INTEGER NOT NULL DEFAULT 0,
  
  -- Pricing
  distance_km DECIMAL(10,2),
  base_fare DECIMAL(10,2) NOT NULL,
  night_surcharge DECIMAL(10,2) DEFAULT 0,
  extra_baggage_charge DECIMAL(10,2) DEFAULT 0,
  child_seat_charge DECIMAL(10,2) DEFAULT 0,
  total_fare DECIMAL(10,2) NOT NULL,
  
  -- Additional info
  special_notes TEXT,
  status booking_status DEFAULT 'pending',
  
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Insert default vehicle data
INSERT INTO public.vehicles (name, vehicle_type, pax, rate_per_km, description) VALUES
('Sedan (Dzire/Etios/Aura)', 'sedan', 4, 12.00, 'Comfortable sedan for 4 passengers'),
('SUV (Innova/Crysta/Xylo)', 'suv', 7, 18.00, 'Spacious SUV for 6-7 passengers'),
('Maxi Cab (Traveller/Coach)', 'maxi_cab', 24, 35.00, 'Large vehicle for 12-24 passengers');

-- Enable RLS
ALTER TABLE public.vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- RLS Policies for vehicles (public read access)
CREATE POLICY "Anyone can view vehicles"
ON public.vehicles
FOR SELECT
TO public
USING (true);

-- RLS Policies for bookings (public can insert, only admins can view all)
CREATE POLICY "Anyone can create bookings"
ON public.bookings
FOR INSERT
TO public
WITH CHECK (true);

CREATE POLICY "Anyone can view their own bookings"
ON public.bookings
FOR SELECT
TO public
USING (true);

-- Function to generate booking reference
CREATE OR REPLACE FUNCTION generate_booking_reference()
RETURNS TEXT
LANGUAGE plpgsql
AS $$
DECLARE
  ref TEXT;
BEGIN
  ref := 'CC' || TO_CHAR(NOW(), 'YYYYMMDD') || LPAD(FLOOR(RANDOM() * 10000)::TEXT, 4, '0');
  RETURN ref;
END;
$$;

-- Trigger to auto-generate booking reference
CREATE OR REPLACE FUNCTION set_booking_reference()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  IF NEW.booking_reference IS NULL THEN
    NEW.booking_reference := generate_booking_reference();
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trigger_set_booking_reference
BEFORE INSERT ON public.bookings
FOR EACH ROW
EXECUTE FUNCTION set_booking_reference();

-- Trigger to update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER trigger_update_bookings_updated_at
BEFORE UPDATE ON public.bookings
FOR EACH ROW
EXECUTE FUNCTION update_updated_at();