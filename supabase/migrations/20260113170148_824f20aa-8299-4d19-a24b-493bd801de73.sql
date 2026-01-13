-- Add location_type column to differentiate districts, taluks, towns, corporations
ALTER TABLE public.tn_locations 
ADD COLUMN IF NOT EXISTS location_type TEXT DEFAULT 'taluk';

-- Add content_status for draft/publish workflow
ALTER TABLE public.tn_locations 
ADD COLUMN IF NOT EXISTS content_status TEXT DEFAULT 'draft';

-- Update location_type based on existing data patterns
UPDATE public.tn_locations 
SET location_type = 'district' 
WHERE taluk IS NULL OR taluk = '' OR taluk = district;

UPDATE public.tn_locations 
SET location_type = 'corporation' 
WHERE city_town ILIKE '%corporation%' OR industrial_zone ILIKE '%corporation%';

UPDATE public.tn_locations 
SET location_type = 'town' 
WHERE city_town IS NOT NULL AND city_town != '' AND location_type = 'taluk';

-- Create index for faster filtering
CREATE INDEX IF NOT EXISTS idx_tn_locations_location_type ON public.tn_locations(location_type);
CREATE INDEX IF NOT EXISTS idx_tn_locations_content_status ON public.tn_locations(content_status);