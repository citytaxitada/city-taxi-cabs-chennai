-- Drop and recreate the INSERT policy to ensure it's clean
DROP POLICY IF EXISTS "Anyone can create bookings" ON public.bookings;

CREATE POLICY "Anyone can create bookings"
ON public.bookings
FOR INSERT
TO public
WITH CHECK (true);

-- Ensure the booking reference trigger exists
DROP TRIGGER IF EXISTS trigger_set_booking_reference ON public.bookings;

CREATE TRIGGER trigger_set_booking_reference
BEFORE INSERT ON public.bookings
FOR EACH ROW
EXECUTE FUNCTION public.set_booking_reference();

-- Make sure user_id can be null for anonymous bookings
ALTER TABLE public.bookings 
ALTER COLUMN user_id DROP NOT NULL;