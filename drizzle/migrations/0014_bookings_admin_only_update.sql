-- The dashboard only lets administrators edit bookings; the database now enforces the same rule.
DROP POLICY IF EXISTS "Managers can update bookings" ON public.bookings;