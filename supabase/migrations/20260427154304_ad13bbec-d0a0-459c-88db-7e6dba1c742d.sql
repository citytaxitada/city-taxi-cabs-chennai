-- A1. seo_fixes: restrict to admins only
DROP POLICY IF EXISTS "Admins can view SEO fixes" ON public.seo_fixes;
DROP POLICY IF EXISTS "Admins can insert SEO fixes" ON public.seo_fixes;
DROP POLICY IF EXISTS "Admins can update SEO fixes" ON public.seo_fixes;
DROP POLICY IF EXISTS "Admins can delete SEO fixes" ON public.seo_fixes;

CREATE POLICY "Admins can view SEO fixes"
  ON public.seo_fixes FOR SELECT TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can insert SEO fixes"
  ON public.seo_fixes FOR INSERT TO authenticated
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update SEO fixes"
  ON public.seo_fixes FOR UPDATE TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete SEO fixes"
  ON public.seo_fixes FOR DELETE TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role));

-- A2. bookings: scope SELECT policies to authenticated only
DROP POLICY IF EXISTS "Authenticated users can view their own bookings" ON public.bookings;
DROP POLICY IF EXISTS "Admins can view all bookings" ON public.bookings;
DROP POLICY IF EXISTS "Managers can view all bookings" ON public.bookings;

CREATE POLICY "Authenticated users can view their own bookings"
  ON public.bookings FOR SELECT TO authenticated
  USING (auth.uid() = user_id AND deleted_at IS NULL);

CREATE POLICY "Admins can view all bookings"
  ON public.bookings FOR SELECT TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Managers can view all bookings"
  ON public.bookings FOR SELECT TO authenticated
  USING (has_role(auth.uid(), 'manager'::app_role));