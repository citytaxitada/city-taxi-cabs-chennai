-- Create table for SEO tool action logs
CREATE TABLE public.seo_tool_logs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  tool_name TEXT NOT NULL, -- 'indexnow', 'sitemap', 'google_search_console'
  action TEXT NOT NULL, -- 'submit', 'generate', 'request_index'
  status TEXT NOT NULL DEFAULT 'pending', -- 'success', 'failed', 'pending'
  urls_count INTEGER DEFAULT 0,
  response_data JSONB,
  error_message TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.seo_tool_logs ENABLE ROW LEVEL SECURITY;

-- Create policies for admin access (only admins can view/manage)
CREATE POLICY "Only admins can view seo_tool_logs"
ON public.seo_tool_logs
FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = auth.uid()
    AND role = 'admin'
  )
);

CREATE POLICY "Only admins can insert seo_tool_logs"
ON public.seo_tool_logs
FOR INSERT
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = auth.uid()
    AND role = 'admin'
  )
);

-- Create index for faster queries
CREATE INDEX idx_seo_tool_logs_tool_name ON public.seo_tool_logs(tool_name);
CREATE INDEX idx_seo_tool_logs_created_at ON public.seo_tool_logs(created_at DESC);

-- Add comment
COMMENT ON TABLE public.seo_tool_logs IS 'Logs for SEO tool actions (sitemap generation, IndexNow submissions, GSC)';

-- Add location_type column to tn_locations for FAQ variations
ALTER TABLE public.tn_locations 
ADD COLUMN IF NOT EXISTS location_type TEXT DEFAULT 'town';