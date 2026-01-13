-- Drop old constraint and add expanded one with all content types
ALTER TABLE public.tn_location_content 
DROP CONSTRAINT IF EXISTS tn_location_content_content_type_check;

ALTER TABLE public.tn_location_content
ADD CONSTRAINT tn_location_content_content_type_check 
CHECK (content_type = ANY (ARRAY[
  'airport', 'railway', 'bus_stand', 'junction', 'temple', 'historical',
  'school', 'college', 'university', 'educational', 'industrial', 
  'food', 'attraction', 'connectivity', 'culture', 'festival',
  'hospital', 'hotel', 'beach', 'hill_station',
  'government', 'court', 'nature', 'park', 'museum'
]));