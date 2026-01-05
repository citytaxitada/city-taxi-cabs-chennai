-- Fix remaining 16 duplicate URL slugs by adding -town suffix (since -taluk already exists for some)
-- These are districts where taluk name = district name and no -taluk suffix exists yet
UPDATE public.tn_locations 
SET slug = CASE 
  WHEN slug = 'ariyalur/ariyalur' THEN 'ariyalur/ariyalur-town'
  WHEN slug = 'dharmapuri/dharmapuri' THEN 'dharmapuri/dharmapuri-town'
  WHEN slug = 'kallakurichi/kallakurichi' THEN 'kallakurichi/kallakurichi-town'
  WHEN slug = 'kanchipuram/kanchipuram' THEN 'kanchipuram/kanchipuram-town'
  WHEN slug = 'karur/karur' THEN 'karur/karur-town'
  WHEN slug = 'mayiladuthurai/mayiladuthurai' THEN 'mayiladuthurai/mayiladuthurai-town'
  WHEN slug = 'namakkal/namakkal' THEN 'namakkal/namakkal-town'
  WHEN slug = 'perambalur/perambalur' THEN 'perambalur/perambalur-town'
  WHEN slug = 'tenkasi/tenkasi' THEN 'tenkasi/tenkasi-town'
  WHEN slug = 'theni/theni' THEN 'theni/theni-town'
  WHEN slug = 'thiruvannamalai/thiruvannamalai' THEN 'thiruvannamalai/thiruvannamalai-town'
  WHEN slug = 'tirupathur/tirupathur' THEN 'tirupathur/tirupathur-town'
  WHEN slug = 'vellore/vellore' THEN 'vellore/vellore-town'
  WHEN slug = 'villupuram/villupuram' THEN 'villupuram/villupuram-town'
  WHEN slug = 'krishnagiri/krishnagiri' THEN 'krishnagiri/krishnagiri-town'
  WHEN slug = 'thiruvarur/thiruvarur' THEN 'thiruvarur/thiruvarur-town'
  ELSE slug
END,
updated_at = now()
WHERE slug IN (
  'ariyalur/ariyalur', 'dharmapuri/dharmapuri', 'kallakurichi/kallakurichi',
  'kanchipuram/kanchipuram', 'karur/karur', 'mayiladuthurai/mayiladuthurai',
  'namakkal/namakkal', 'perambalur/perambalur', 'tenkasi/tenkasi',
  'theni/theni', 'thiruvannamalai/thiruvannamalai', 'tirupathur/tirupathur',
  'vellore/vellore', 'villupuram/villupuram', 'krishnagiri/krishnagiri', 'thiruvarur/thiruvarur'
);

-- Add the 1 missing taluk (Tiruchirappalli West)
INSERT INTO public.tn_locations (state, district, taluk, slug, region, priority, is_active, meta_title, meta_description, hero_description)
VALUES
('Tamil Nadu', 'Tiruchirappalli', 'Tiruchirappalli West', 'tiruchirappalli/tiruchirappalli-west', 'central', 75, true, 
'Cab Service in Tiruchirappalli West | City Cabs', 
'Book reliable cab service in Tiruchirappalli West. Airport transfers, outstation trips, local travel. 24/7 availability with professional drivers.', 
'Your trusted cab partner in Tiruchirappalli West. We provide safe, comfortable rides for all your travel needs.')
ON CONFLICT (slug) DO NOTHING;