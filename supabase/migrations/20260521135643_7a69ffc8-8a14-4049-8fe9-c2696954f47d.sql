-- Fix: anon role couldn't execute has_role(), so RLS evaluation on tables with
-- "FOR ALL" admin policies (e.g. tn_locations) failed with 42501 before the
-- public SELECT policy was ever reached. Granting EXECUTE is safe: the function
-- is STABLE SECURITY DEFINER and only returns a boolean.
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role)
  TO anon, authenticated;