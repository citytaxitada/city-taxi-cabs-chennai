CREATE OR REPLACE FUNCTION public.leads_reject_click_methods()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF NEW.contact_method IN ('phone_click','whatsapp_click') THEN
    RAISE EXCEPTION 'Invalid contact_method: clicks are telemetry, not leads' USING ERRCODE='22023';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER leads_reject_click_methods BEFORE INSERT OR UPDATE OF contact_method ON public.leads
FOR EACH ROW EXECUTE FUNCTION public.leads_reject_click_methods();

REVOKE ALL ON public.leads FROM anon;
REVOKE INSERT, DELETE, TRUNCATE, REFERENCES, TRIGGER ON public.leads FROM authenticated;
GRANT SELECT, UPDATE ON public.leads TO authenticated;
GRANT ALL ON public.leads TO service_role;