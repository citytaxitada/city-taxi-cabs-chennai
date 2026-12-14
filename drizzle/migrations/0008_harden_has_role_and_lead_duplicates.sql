CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
      AND (_user_id = auth.uid() OR coalesce(auth.role(), '') = 'service_role')
  )
$function$;

CREATE OR REPLACE FUNCTION public.create_public_lead(payload jsonb)
 RETURNS TABLE(id uuid, lead_reference text, notification_token uuid, duplicate boolean)
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE
  v_name text := btrim(coalesce(payload->>'name',''));
  v_phone text := regexp_replace(coalesce(payload->>'phone',''), '[^0-9+]', '', 'g');
  v_email text := nullif(lower(btrim(coalesce(payload->>'email',''))),'');
  v_method text := coalesce(payload->>'contact_method','');
  v_recent int;
  v_ref text;
  v_token uuid := gen_random_uuid();
  v_id uuid;
  attr jsonb := CASE WHEN jsonb_typeof(payload->'attribution')='object' THEN payload->'attribution' ELSE '{}'::jsonb END;
  snap jsonb := NULL;
BEGIN
  IF length(v_name) < 2 OR length(v_name) > 120 THEN RAISE EXCEPTION 'Invalid name' USING ERRCODE='22023'; END IF;
  IF length(regexp_replace(v_phone,'[^0-9]','','g')) < 10 OR length(v_phone) > 16 THEN RAISE EXCEPTION 'Invalid phone' USING ERRCODE='22023'; END IF;
  IF v_email IS NOT NULL AND (length(v_email) > 254 OR v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$') THEN RAISE EXCEPTION 'Invalid email' USING ERRCODE='22023'; END IF;
  IF v_method NOT IN ('web_enquiry','quick_callback','quote_request','whatsapp_click','phone_click','contact_form') THEN RAISE EXCEPTION 'Invalid contact_method' USING ERRCODE='22023'; END IF;
  IF coalesce(length(payload->>'message'),0) > 2000 OR coalesce(length(payload->>'pickup'),0) > 300 OR coalesce(length(payload->>'drop'),0) > 300 THEN
    RAISE EXCEPTION 'Field too long' USING ERRCODE='22023';
  END IF;

  -- Duplicate guard: same phone + method + pickup/drop within 10 minutes. Reveals nothing about the earlier lead.
  IF EXISTS (SELECT 1 FROM public.leads l
   WHERE l.phone = v_phone AND l.contact_method = v_method
     AND coalesce(l.pickup,'') = coalesce(left(payload->>'pickup',300),'')
     AND coalesce(l.drop_location,'') = coalesce(left(payload->>'drop',300),'')
     AND l.created_at > now() - interval '10 minutes') THEN
    id := NULL; lead_reference := NULL; notification_token := NULL; duplicate := true;
    RETURN NEXT; RETURN;
  END IF;

  SELECT count(*) INTO v_recent FROM public.leads l WHERE l.phone = v_phone AND l.created_at > now() - interval '1 hour';
  IF v_recent >= 6 THEN RAISE EXCEPTION 'rate_limited' USING ERRCODE='P0001'; END IF;
  SELECT count(*) INTO v_recent FROM public.leads l WHERE l.created_at > now() - interval '1 minute';
  IF v_recent >= 60 THEN RAISE EXCEPTION 'rate_limited' USING ERRCODE='P0001'; END IF;

  IF jsonb_typeof(payload->'quote_snapshot')='object' AND length((payload->'quote_snapshot')::text) <= 8000 THEN
    snap := payload->'quote_snapshot';
  END IF;

  v_ref := 'LD' || to_char(now() AT TIME ZONE 'Asia/Kolkata','YYMMDD') || '-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,5));

  INSERT INTO public.leads (lead_reference,name,phone,email,pickup,drop_location,travel_date,travel_time,service_type,vehicle,
    quoted_amount,route_id,quote_snapshot,message,landing_page,page_path,referrer_url,utm_source,utm_medium,utm_campaign,gclid,fbclid,
    contact_method,notification_token)
  VALUES (v_ref, v_name, v_phone, v_email,
    nullif(left(payload->>'pickup',300),''), nullif(left(payload->>'drop',300),''),
    CASE WHEN payload->>'travel_date' ~ '^\d{4}-\d{2}-\d{2}$' THEN (payload->>'travel_date')::date END,
    CASE WHEN payload->>'travel_time' ~ '^\d{2}:\d{2}(:\d{2})?$' THEN (payload->>'travel_time')::time END,
    nullif(left(payload->>'service_type',60),''), nullif(left(payload->>'vehicle',60),''),
    CASE WHEN payload->>'quoted_amount' ~ '^\d+(\.\d+)?$' AND (payload->>'quoted_amount')::numeric > 0 THEN (payload->>'quoted_amount')::numeric END,
    nullif(left(payload->>'route_id',120),''), snap, nullif(left(payload->>'message',2000),''),
    nullif(left(attr->>'landing_page',500),''), nullif(left(payload->>'page_path',500),''), nullif(left(attr->>'referrer_url',500),''),
    nullif(left(attr->>'utm_source',200),''), nullif(left(attr->>'utm_medium',200),''), nullif(left(attr->>'utm_campaign',200),''),
    nullif(left(attr->>'gclid',300),''), nullif(left(attr->>'fbclid',300),''),
    v_method, v_token)
  RETURNING public.leads.id INTO v_id;

  id := v_id; lead_reference := v_ref; notification_token := v_token; duplicate := false;
  RETURN NEXT;
END;
$function$;