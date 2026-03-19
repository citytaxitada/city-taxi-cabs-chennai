ALTER TYPE public.service_type ADD VALUE IF NOT EXISTS 'outstation_roundtrip';
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS cab_number text;