
-- 1. Remove the dangerous "Anon can read recent insert" policy on bookings
DROP POLICY IF EXISTS "Anon can read recent insert" ON public.bookings;

-- 2. Remove activity_logs from realtime publication
ALTER PUBLICATION supabase_realtime DROP TABLE public.activity_logs;

-- 3. Fix report_schedules policies: change from public to authenticated role
DROP POLICY IF EXISTS "Admins can manage report schedules" ON public.report_schedules;
DROP POLICY IF EXISTS "Admins can view report schedules" ON public.report_schedules;

CREATE POLICY "Admins can manage report schedules"
ON public.report_schedules
FOR ALL
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can view report schedules"
ON public.report_schedules
FOR SELECT
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

-- 4. Fix calculate_word_count function search_path
CREATE OR REPLACE FUNCTION public.calculate_word_count(str text)
RETURNS integer
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = 'public'
AS $$
BEGIN
  IF str IS NULL OR trim(str) = '' THEN
    RETURN 0;
  END IF;
  RETURN array_length(regexp_split_to_array(trim(str), '\s+'), 1);
EXCEPTION WHEN OTHERS THEN
  RETURN 0;
END;
$$;
