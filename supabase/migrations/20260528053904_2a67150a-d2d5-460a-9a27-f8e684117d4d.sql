
-- 1. Bucket-level file type & size limits
UPDATE storage.buckets
SET file_size_limit = 20971520,
    allowed_mime_types = ARRAY[
      'application/pdf',
      'image/jpeg','image/png','image/webp','image/heic','image/heif',
      'application/acad','image/vnd.dwg','image/x-dwg','application/dxf','image/vnd.dxf',
      'application/octet-stream'
    ]
WHERE id = 'contact-plans';

UPDATE storage.buckets
SET file_size_limit = 10485760,
    allowed_mime_types = ARRAY['image/jpeg','image/png','image/webp','image/heic','image/heif','image/gif']
WHERE id = 'estimator-photos';

-- 2. Explicit public SELECT policies for public buckets (documents intent)
DROP POLICY IF EXISTS "Public read blog-images" ON storage.objects;
CREATE POLICY "Public read blog-images"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'blog-images');

DROP POLICY IF EXISTS "Public read gallery-images" ON storage.objects;
CREATE POLICY "Public read gallery-images"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'gallery-images');

-- 3. Tighten contact-plans uploads: require folder-prefixed paths
DROP POLICY IF EXISTS "Allow public uploads to contact-plans" ON storage.objects;
CREATE POLICY "Anyone can upload contact plans to submission folder"
ON storage.objects FOR INSERT
TO anon, authenticated
WITH CHECK (
  bucket_id = 'contact-plans'
  AND name ~ '^[A-Za-z0-9_-]+/[A-Za-z0-9._-]+$'
);

-- 4. Tighten estimator-photos uploads: require lead-id folder prefix
DROP POLICY IF EXISTS "Anyone can upload estimator photos" ON storage.objects;
CREATE POLICY "Anyone can upload estimator photos to lead folder"
ON storage.objects FOR INSERT
TO anon, authenticated
WITH CHECK (
  bucket_id = 'estimator-photos'
  AND name ~ '^[A-Za-z0-9_-]+/[A-Za-z0-9._-]+$'
);
