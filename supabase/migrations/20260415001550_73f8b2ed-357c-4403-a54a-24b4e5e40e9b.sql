INSERT INTO storage.buckets (id, name, public) VALUES ('gallery-images', 'gallery-images', true);

CREATE POLICY "Public read access for gallery images" ON storage.objects FOR SELECT USING (bucket_id = 'gallery-images');

CREATE POLICY "Admin upload gallery images" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'gallery-images' AND (SELECT public.has_role(auth.uid(), 'admin')));