
-- Make contact-plans bucket private (sensitive customer floor plans)
UPDATE storage.buckets SET public = false WHERE id = 'contact-plans';

-- Drop overly permissive policies
DROP POLICY IF EXISTS "Allow public reads from contact-plans" ON storage.objects;
DROP POLICY IF EXISTS "Temp anon upload gallery" ON storage.objects;
DROP POLICY IF EXISTS "Public read access for gallery images" ON storage.objects;
DROP POLICY IF EXISTS "Public can view blog images" ON storage.objects;

-- Admin-only read on contact-plans (form submissions still upload via anon INSERT)
CREATE POLICY "Admins can read contact plans"
ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'contact-plans' AND has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can manage contact plans"
ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'contact-plans' AND has_role(auth.uid(), 'admin'::app_role));

-- Admin DELETE/UPDATE on estimator-photos
CREATE POLICY "Admins can delete estimator photos"
ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'estimator-photos' AND has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update estimator photos"
ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id = 'estimator-photos' AND has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (bucket_id = 'estimator-photos' AND has_role(auth.uid(), 'admin'::app_role));

-- Admin DELETE on gallery-images (in addition to existing admin INSERT)
CREATE POLICY "Admins can delete gallery images"
ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'gallery-images' AND has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update gallery images"
ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id = 'gallery-images' AND has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (bucket_id = 'gallery-images' AND has_role(auth.uid(), 'admin'::app_role));

-- Revoke EXECUTE on rate limit helper functions from anon/authenticated
-- (these should only be invoked by the service role from edge functions)
REVOKE EXECUTE ON FUNCTION public.check_rate_limit(text, text, integer, integer) FROM anon, authenticated, public;
REVOKE EXECUTE ON FUNCTION public.cleanup_old_rate_limits() FROM anon, authenticated, public;

-- Explicit restrictive policy on rate_limits to make intent clear
CREATE POLICY "Block all non-service-role access to rate_limits"
ON public.rate_limits AS RESTRICTIVE
FOR ALL TO anon, authenticated
USING (false) WITH CHECK (false);
