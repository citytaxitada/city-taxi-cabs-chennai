-- Fix RLS so public website visitors can create bookings
DROP POLICY IF EXISTS "Anyone can create bookings" ON public.bookings;

CREATE POLICY "Anyone can create bookings"
ON public.bookings
AS PERMISSIVE
FOR INSERT
TO public
WITH CHECK (true);