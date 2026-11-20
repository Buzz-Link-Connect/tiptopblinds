DROP POLICY "Anyone can read estimator config" ON public.estimator_config;
CREATE POLICY "Admins can read estimator config" ON public.estimator_config
FOR SELECT TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role));