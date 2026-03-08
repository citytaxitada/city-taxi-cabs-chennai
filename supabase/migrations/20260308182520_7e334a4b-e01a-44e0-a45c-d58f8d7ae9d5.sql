DROP POLICY "Anon can read own insert" ON public.bookings;

CREATE POLICY "Anon can read recent insert" ON public.bookings
FOR SELECT TO anon
USING (created_at >= now() - interval '30 seconds');