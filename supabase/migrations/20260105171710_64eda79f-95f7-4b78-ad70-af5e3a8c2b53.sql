-- Drop the old constraint and add new one with all valid content types
ALTER TABLE public.tn_location_content 
DROP CONSTRAINT IF EXISTS tn_location_content_content_type_check;

ALTER TABLE public.tn_location_content 
ADD CONSTRAINT tn_location_content_content_type_check 
CHECK (content_type = ANY (ARRAY[
  'airport'::text, 
  'railway'::text, 
  'bus_stand'::text, 
  'temple'::text, 
  'historical'::text, 
  'school'::text, 
  'college'::text, 
  'educational'::text,
  'industrial'::text, 
  'food'::text, 
  'attraction'::text, 
  'connectivity'::text, 
  'culture'::text, 
  'festival'::text,
  'hospital'::text,
  'hotel'::text,
  'beach'::text,
  'hill_station'::text
]));