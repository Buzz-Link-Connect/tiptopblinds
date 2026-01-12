-- Drop the overly permissive SELECT policy
DROP POLICY IF EXISTS "Authenticated users can view leads" ON public.brochure_leads;

-- Create a new policy that only allows admins to view leads
CREATE POLICY "Only admins can view leads"
ON public.brochure_leads
FOR SELECT
USING (has_role(auth.uid(), 'admin'::app_role));