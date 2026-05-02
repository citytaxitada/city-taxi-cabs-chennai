-- Sitemap resubmission audit log
CREATE TABLE public.sitemap_resubmission_log (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  submitted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  sitemap_url TEXT NOT NULL,
  google_ping_status INTEGER,
  bing_ping_status INTEGER,
  gsc_api_status TEXT,
  inspected_urls JSONB NOT NULL DEFAULT '[]'::jsonb,
  duplicate_canonical_count INTEGER NOT NULL DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.sitemap_resubmission_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view sitemap resubmission log"
  ON public.sitemap_resubmission_log
  FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can insert sitemap resubmission log"
  ON public.sitemap_resubmission_log
  FOR INSERT
  TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE INDEX idx_sitemap_resubmission_log_submitted_at
  ON public.sitemap_resubmission_log (submitted_at DESC);

-- Runtime canonical mismatch reports
CREATE TABLE public.seo_canonical_mismatches (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  url TEXT NOT NULL,
  expected_canonical TEXT,
  actual_canonical TEXT,
  initial_canonical TEXT,
  user_agent TEXT,
  occurred_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.seo_canonical_mismatches ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view canonical mismatches"
  ON public.seo_canonical_mismatches
  FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Allow anonymous reporting from the browser guard (anon role).
CREATE POLICY "Anyone can report a canonical mismatch"
  ON public.seo_canonical_mismatches
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE INDEX idx_seo_canonical_mismatches_occurred_at
  ON public.seo_canonical_mismatches (occurred_at DESC);
CREATE INDEX idx_seo_canonical_mismatches_url
  ON public.seo_canonical_mismatches (url);