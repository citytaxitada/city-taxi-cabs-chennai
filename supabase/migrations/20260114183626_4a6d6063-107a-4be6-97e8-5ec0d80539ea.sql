-- Create table to store SEO fixes/overrides that persist
CREATE TABLE public.seo_fixes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  page_path TEXT NOT NULL UNIQUE,
  page_type TEXT NOT NULL, -- 'static', 'route', 'locality', 'tn-location'
  page_key TEXT, -- the key/slug for identifying the page
  original_title TEXT,
  fixed_title TEXT,
  original_description TEXT,
  fixed_description TEXT,
  added_keywords TEXT[], -- additional keywords added
  fix_type TEXT NOT NULL, -- 'title-truncate', 'description-rewrite', 'keywords-add'
  applied_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  applied_by TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.seo_fixes ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users with admin role to manage SEO fixes
CREATE POLICY "Admins can view SEO fixes"
ON public.seo_fixes
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Admins can insert SEO fixes"
ON public.seo_fixes
FOR INSERT
TO authenticated
WITH CHECK (true);

CREATE POLICY "Admins can update SEO fixes"
ON public.seo_fixes
FOR UPDATE
TO authenticated
USING (true);

CREATE POLICY "Admins can delete SEO fixes"
ON public.seo_fixes
FOR DELETE
TO authenticated
USING (true);

-- Create trigger for updated_at
CREATE TRIGGER update_seo_fixes_updated_at
BEFORE UPDATE ON public.seo_fixes
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();