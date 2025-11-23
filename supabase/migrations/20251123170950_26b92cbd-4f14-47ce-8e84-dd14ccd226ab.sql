-- Create visitor tracking table
CREATE TABLE IF NOT EXISTS public.visitors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  visit_count BIGINT NOT NULL DEFAULT 0,
  last_updated TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Initialize with first record
INSERT INTO public.visitors (id, visit_count) 
VALUES ('00000000-0000-0000-0000-000000000001', 0)
ON CONFLICT (id) DO NOTHING;

-- Create function to increment visitor count
CREATE OR REPLACE FUNCTION public.increment_visitor_count()
RETURNS BIGINT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  new_count BIGINT;
BEGIN
  UPDATE public.visitors
  SET visit_count = visit_count + 1,
      last_updated = now()
  WHERE id = '00000000-0000-0000-0000-000000000001'
  RETURNING visit_count INTO new_count;
  
  RETURN new_count;
END;
$$;

-- Create function to get visitor count
CREATE OR REPLACE FUNCTION public.get_visitor_count()
RETURNS BIGINT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  current_count BIGINT;
BEGIN
  SELECT visit_count INTO current_count
  FROM public.visitors
  WHERE id = '00000000-0000-0000-0000-000000000001';
  
  RETURN COALESCE(current_count, 0);
END;
$$;

-- Enable RLS
ALTER TABLE public.visitors ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read visitor count
CREATE POLICY "Anyone can view visitor count"
ON public.visitors FOR SELECT
USING (true);