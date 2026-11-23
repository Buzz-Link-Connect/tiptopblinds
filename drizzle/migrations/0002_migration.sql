DROP POLICY IF EXISTS "Anyone can insert estimator leads" ON public.estimator_leads;
DROP POLICY IF EXISTS "Anyone can insert estimator line items" ON public.estimator_line_items;
DROP POLICY IF EXISTS "Allow anonymous inserts" ON public.brochure_leads;
DROP POLICY IF EXISTS "Anyone can upload contact plans to submission folder" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can upload estimator photos to lead folder" ON storage.objects;
REVOKE INSERT ON public.estimator_leads, public.estimator_line_items, public.brochure_leads FROM anon;