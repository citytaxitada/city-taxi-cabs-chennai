-- Add payment and driver fields to bookings table
ALTER TABLE public.bookings 
ADD COLUMN IF NOT EXISTS payment_method text CHECK (payment_method IN ('cash', 'card', 'upi')),
ADD COLUMN IF NOT EXISTS payment_status text DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed')),
ADD COLUMN IF NOT EXISTS driver_name text,
ADD COLUMN IF NOT EXISTS driver_phone text,
ADD COLUMN IF NOT EXISTS invoice_sent boolean DEFAULT false,
ADD COLUMN IF NOT EXISTS reminder_sent boolean DEFAULT false;

-- Add index for sorting by latest bookings
CREATE INDEX IF NOT EXISTS idx_bookings_created_at_desc ON public.bookings(created_at DESC);

-- Add index for reminder checking
CREATE INDEX IF NOT EXISTS idx_bookings_pickup_datetime ON public.bookings(pickup_date, pickup_time);