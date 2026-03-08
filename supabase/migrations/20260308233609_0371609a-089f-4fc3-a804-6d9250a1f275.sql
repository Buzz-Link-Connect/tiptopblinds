
-- Fix: Drop restrictive policies and recreate as permissive for anonymous inserts

DROP POLICY IF EXISTS "Anyone can insert estimator leads" ON public.estimator_leads;
CREATE POLICY "Anyone can insert estimator leads" ON public.estimator_leads
  FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can insert estimator line items" ON public.estimator_line_items;
CREATE POLICY "Anyone can insert estimator line items" ON public.estimator_line_items
  FOR INSERT TO anon, authenticated WITH CHECK (true);
