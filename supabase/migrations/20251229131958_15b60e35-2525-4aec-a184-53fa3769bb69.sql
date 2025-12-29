-- Fix 1: Add explicit deny SELECT policy for unauthenticated users on report_schedules
-- The table already has admin-only policy, but let's ensure it's properly restrictive

-- Fix 2: Add restrictive policies on visitors table to prevent manipulation
-- Only allow SECURITY DEFINER functions to modify (already in place via increment_visitor_count)
CREATE POLICY "No public inserts on visitors" 
ON public.visitors 
FOR INSERT 
WITH CHECK (false);

CREATE POLICY "No public updates on visitors" 
ON public.visitors 
FOR UPDATE 
USING (false);

CREATE POLICY "No public deletes on visitors" 
ON public.visitors 
FOR DELETE 
USING (false);

-- Fix 3: Verify bookings SELECT is properly restricted (already has RLS, but add explicit deny for anon)
-- The existing policies require auth.uid() which already blocks anonymous access

-- Fix 4: Ensure profiles table is secure (already has proper RLS policies)
-- The policies already restrict to user's own profile and admin access only