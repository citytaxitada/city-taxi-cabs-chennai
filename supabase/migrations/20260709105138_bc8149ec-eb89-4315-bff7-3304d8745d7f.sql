-- Phase 2: append-only booking audit trigger + tighten activity_logs privileges

-- 1) Hardening: revoke destructive privileges (RLS also blocks, but belt-and-braces)
REVOKE UPDATE, DELETE ON public.activity_logs FROM authenticated;
REVOKE UPDATE, DELETE ON public.activity_logs FROM anon;

-- 2) Audit trigger function: computes JSONB diff on bookings UPDATE
CREATE OR REPLACE FUNCTION public.log_booking_change()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  actor uuid := auth.uid();
  before_diff jsonb := '{}'::jsonb;
  after_diff jsonb := '{}'::jsonb;
  k text;
  old_j jsonb := to_jsonb(OLD);
  new_j jsonb := to_jsonb(NEW);
  desc_text text;
BEGIN
  -- Build column-level diff (skip volatile columns)
  FOR k IN SELECT jsonb_object_keys(new_j) LOOP
    IF k IN ('updated_at','edit_history') THEN CONTINUE; END IF;
    IF (old_j->k) IS DISTINCT FROM (new_j->k) THEN
      before_diff := before_diff || jsonb_build_object(k, old_j->k);
      after_diff  := after_diff  || jsonb_build_object(k, new_j->k);
    END IF;
  END LOOP;

  -- No real changes -> skip
  IF after_diff = '{}'::jsonb THEN
    RETURN NEW;
  END IF;

  desc_text := 'Booking ' || coalesce(NEW.booking_reference, NEW.id::text) ||
               ' updated (' || (SELECT count(*) FROM jsonb_object_keys(after_diff)) || ' field(s))';

  -- Only log when we have an authenticated actor (RLS INSERT policy needs it)
  IF actor IS NOT NULL THEN
    INSERT INTO public.activity_logs (
      user_id, activity_type, entity_type, entity_id, entity_reference,
      description, old_data, new_data
    ) VALUES (
      actor, 'updated'::activity_type, 'booking', NEW.id, NEW.booking_reference,
      desc_text, before_diff, after_diff
    );
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_log_booking_change ON public.bookings;
CREATE TRIGGER trg_log_booking_change
AFTER UPDATE ON public.bookings
FOR EACH ROW EXECUTE FUNCTION public.log_booking_change();