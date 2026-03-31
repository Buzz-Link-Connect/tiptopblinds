INSERT INTO storage.buckets (id, name, public)
VALUES ('contact-plans', 'contact-plans', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Allow public uploads to contact-plans"
ON storage.objects FOR INSERT
TO anon, authenticated
WITH CHECK (bucket_id = 'contact-plans');

CREATE POLICY "Allow public reads from contact-plans"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'contact-plans');