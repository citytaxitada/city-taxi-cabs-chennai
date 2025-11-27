-- Fix RLS policies to filter out soft-deleted bookings
-- Drop existing SELECT policies
DROP POLICY IF EXISTS "Authenticated users can view their own bookings" ON public.bookings;
DROP POLICY IF EXISTS "Admins can view all bookings" ON public.bookings;
DROP POLICY IF EXISTS "Managers can view all bookings" ON public.bookings;

-- Recreate SELECT policies with deleted_at filter
CREATE POLICY "Authenticated users can view their own bookings"
ON public.bookings
FOR SELECT
USING (auth.uid() = user_id AND deleted_at IS NULL);

CREATE POLICY "Admins can view all bookings"
ON public.bookings
FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role) AND deleted_at IS NULL);

CREATE POLICY "Managers can view all bookings"
ON public.bookings
FOR SELECT
USING (has_role(auth.uid(), 'manager'::app_role) AND deleted_at IS NULL);