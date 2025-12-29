-- Add explicit SELECT policy for report_schedules (to satisfy security scanners)
-- The ALL policy already covers this, but adding explicit for clarity
CREATE POLICY "Admins can view report schedules" 
ON public.report_schedules 
FOR SELECT 
USING (has_role(auth.uid(), 'admin'::app_role));