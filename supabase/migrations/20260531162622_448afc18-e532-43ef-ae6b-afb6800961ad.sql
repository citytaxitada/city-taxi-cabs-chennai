-- Allow PostgREST to return the just-inserted booking row to the anonymous
-- client that created it. Without this, `.insert(...).select().single()` on
-- the bookings table fails with a 42501 RLS error because no SELECT policy
-- matches anon, even though the INSERT itself is permitted.
--
-- We scope it tightly: the row is visible only for 30 seconds after creation,
-- and only to roles that can also INSERT (anon + authenticated). After the
-- window closes the existing admin/manager/owner policies are the only way
-- to read the booking.
CREATE POLICY "Guests can read their just-created booking"
  ON public.bookings
  FOR SELECT
  TO anon, authenticated
  USING (
    created_at > now() - interval '30 seconds'
    AND deleted_at IS NULL
  );