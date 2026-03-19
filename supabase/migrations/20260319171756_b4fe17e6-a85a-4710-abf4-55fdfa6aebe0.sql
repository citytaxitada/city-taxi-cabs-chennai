-- Drop the restrictive admin SELECT policy that blocks soft-delete
DROP POLICY IF EXISTS "Admins can view all bookings" ON public.bookings;

-- Recreate without deleted_at filter so admins can see AND soft-delete bookings
CREATE POLICY "Admins can view all bookings"
ON public.bookings
FOR SELECT
TO public
USING (has_role(auth.uid(), 'admin'::app_role));

-- Also fix the manager policy
DROP POLICY IF EXISTS "Managers can view all bookings" ON public.bookings;

CREATE POLICY "Managers can view all bookings"
ON public.bookings
FOR SELECT
TO public
USING (has_role(auth.uid(), 'manager'::app_role));