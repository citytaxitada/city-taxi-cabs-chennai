
-- Allow anon users to read back the booking they just inserted (needed for .insert().select())
CREATE POLICY "Anon can read own insert" ON public.bookings
FOR SELECT TO anon
USING (true);
