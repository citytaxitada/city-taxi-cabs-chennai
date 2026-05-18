CREATE POLICY "Admins can delete canonical mismatches"
ON public.seo_canonical_mismatches
FOR DELETE
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));