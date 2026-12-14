REVOKE EXECUTE ON FUNCTION public.increment_daily_visitor_count() FROM anon, authenticated, PUBLIC;
REVOKE EXECUTE ON FUNCTION public.increment_visitor_count() FROM anon, authenticated, PUBLIC;
GRANT EXECUTE ON FUNCTION public.increment_daily_visitor_count() TO service_role;
GRANT EXECUTE ON FUNCTION public.increment_visitor_count() TO service_role;