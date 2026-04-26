CREATE TABLE public.seo_keyword_tracker (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  keyword TEXT NOT NULL,
  target_url TEXT NOT NULL,
  current_position INTEGER,
  previous_position INTEGER,
  search_volume INTEGER,
  difficulty TEXT,
  notes TEXT,
  checked_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(keyword, target_url)
);

ALTER TABLE public.seo_keyword_tracker ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage keyword tracker"
ON public.seo_keyword_tracker
FOR ALL
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE TRIGGER update_seo_keyword_tracker_updated_at
BEFORE UPDATE ON public.seo_keyword_tracker
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX idx_keyword_tracker_position ON public.seo_keyword_tracker(current_position);
CREATE INDEX idx_keyword_tracker_checked ON public.seo_keyword_tracker(checked_at DESC);