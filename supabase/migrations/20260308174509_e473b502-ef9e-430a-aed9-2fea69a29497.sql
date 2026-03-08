
-- Fix 1: Drop the RESTRICTIVE INSERT policy and recreate as PERMISSIVE for public
DROP POLICY IF EXISTS "Authenticated users can create bookings" ON public.bookings;

CREATE POLICY "Anyone can create bookings" ON public.bookings
FOR INSERT TO anon, authenticated
WITH CHECK (true);

-- Fix 2: Ensure the booking reference trigger exists
CREATE OR REPLACE TRIGGER set_booking_reference_trigger
  BEFORE INSERT ON public.bookings
  FOR EACH ROW
  EXECUTE FUNCTION public.set_booking_reference();

-- Fix 3: Ensure the sanitize trigger exists  
CREATE OR REPLACE TRIGGER sanitize_booking_insert_trigger
  BEFORE INSERT ON public.bookings
  FOR EACH ROW
  EXECUTE FUNCTION public.sanitize_booking_insert();
