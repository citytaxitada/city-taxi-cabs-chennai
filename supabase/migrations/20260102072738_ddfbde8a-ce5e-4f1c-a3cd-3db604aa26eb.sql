-- Tamil Nadu Locations table for district/taluk/city pages
CREATE TABLE public.tn_locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  state TEXT NOT NULL DEFAULT 'Tamil Nadu',
  district TEXT NOT NULL,
  taluk TEXT,
  city_town TEXT,
  industrial_zone TEXT,
  assembly_constituency TEXT,
  region TEXT CHECK (region IN ('north', 'south', 'east', 'west', 'central')),
  slug TEXT UNIQUE NOT NULL,
  latitude DECIMAL(10, 7),
  longitude DECIMAL(10, 7),
  priority INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  meta_title TEXT,
  meta_description TEXT,
  hero_description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Location content sections (airports, temples, schools, etc.)
CREATE TABLE public.tn_location_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  location_id UUID REFERENCES public.tn_locations(id) ON DELETE CASCADE,
  content_type TEXT NOT NULL CHECK (content_type IN ('airport', 'railway', 'bus_stand', 'temple', 'historical', 'school', 'college', 'industrial', 'food', 'attraction', 'connectivity', 'culture', 'festival')),
  name TEXT NOT NULL,
  description TEXT,
  distance_km DECIMAL(8, 2),
  cab_fare_estimate TEXT,
  source_url TEXT,
  is_featured BOOLEAN DEFAULT false,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- FAQs for each location
CREATE TABLE public.tn_location_faqs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  location_id UUID REFERENCES public.tn_locations(id) ON DELETE CASCADE,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX idx_tn_locations_slug ON public.tn_locations(slug);
CREATE INDEX idx_tn_locations_district ON public.tn_locations(district);
CREATE INDEX idx_tn_locations_region ON public.tn_locations(region);
CREATE INDEX idx_tn_locations_active ON public.tn_locations(is_active);
CREATE INDEX idx_tn_location_content_location ON public.tn_location_content(location_id);
CREATE INDEX idx_tn_location_content_type ON public.tn_location_content(content_type);
CREATE INDEX idx_tn_location_faqs_location ON public.tn_location_faqs(location_id);

-- Enable Row Level Security
ALTER TABLE public.tn_locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tn_location_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tn_location_faqs ENABLE ROW LEVEL SECURITY;

-- RLS Policies: Public read access
CREATE POLICY "Anyone can view active locations" 
ON public.tn_locations 
FOR SELECT 
USING (is_active = true);

CREATE POLICY "Anyone can view location content" 
ON public.tn_location_content 
FOR SELECT 
USING (true);

CREATE POLICY "Anyone can view location faqs" 
ON public.tn_location_faqs 
FOR SELECT 
USING (true);

-- RLS Policies: Admin-only write access
CREATE POLICY "Admins can manage locations" 
ON public.tn_locations 
FOR ALL 
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can manage location content" 
ON public.tn_location_content 
FOR ALL 
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can manage location faqs" 
ON public.tn_location_faqs 
FOR ALL 
USING (has_role(auth.uid(), 'admin'::app_role));

-- Trigger for updated_at
CREATE TRIGGER update_tn_locations_updated_at
BEFORE UPDATE ON public.tn_locations
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();