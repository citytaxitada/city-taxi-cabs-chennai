CREATE TABLE public.daily_visitors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visit_date date NOT NULL DEFAULT CURRENT_DATE,
  visit_count bigint NOT NULL DEFAULT 0,
  UNIQUE(visit_date)
);

ALTER TABLE public.daily_visitors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view daily visitors" ON public.daily_visitors
  FOR SELECT TO public USING (true);

CREATE POLICY "No public writes on daily visitors" ON public.daily_visitors
  FOR ALL USING (false);

CREATE OR REPLACE FUNCTION public.increment_daily_visitor_count()
RETURNS bigint LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE new_count BIGINT;
BEGIN
  INSERT INTO public.daily_visitors (visit_date, visit_count)
  VALUES (CURRENT_DATE, 1)
  ON CONFLICT (visit_date) DO UPDATE SET visit_count = daily_visitors.visit_count + 1
  RETURNING visit_count INTO new_count;
  RETURN new_count;
END;
$$;

CREATE OR REPLACE FUNCTION public.get_daily_visitor_count()
RETURNS bigint LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE current_count BIGINT;
BEGIN
  SELECT visit_count INTO current_count FROM public.daily_visitors WHERE visit_date = CURRENT_DATE;
  RETURN COALESCE(current_count, 0);
END;
$$;