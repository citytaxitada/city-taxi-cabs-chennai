-- Tighten activity_logs INSERT: require user_id = auth.uid() to prevent fabricated audit entries
DROP POLICY IF EXISTS "Admins and managers can insert activity logs" ON public.activity_logs;

CREATE POLICY "Admins and managers can insert activity logs"
ON public.activity_logs
FOR INSERT
TO authenticated
WITH CHECK (
  user_id = auth.uid()
  AND (
    has_role(auth.uid(), 'admin'::app_role)
    OR has_role(auth.uid(), 'manager'::app_role)
  )
);