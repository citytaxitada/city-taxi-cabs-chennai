-- Add missing Kanchipuram taluk (Acharapakkam) to reach 314 total taluks
INSERT INTO public.tn_locations (state, district, taluk, slug, region, priority, is_active, meta_title, meta_description, hero_description)
VALUES
('Tamil Nadu', 'Kanchipuram', 'Acharapakkam', 'kanchipuram/acharapakkam', 'north', 70, true, 
'Cab Service in Acharapakkam, Kanchipuram | City Cabs', 
'Book reliable cab service in Acharapakkam, Kanchipuram. Airport transfers, outstation trips, local travel. 24/7 availability with professional drivers.', 
'Your trusted cab partner in Acharapakkam, Kanchipuram. We provide safe, comfortable rides for all your travel needs.')
ON CONFLICT (slug) DO NOTHING;