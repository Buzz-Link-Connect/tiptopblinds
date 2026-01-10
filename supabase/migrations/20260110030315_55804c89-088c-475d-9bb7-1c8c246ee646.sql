-- Create a table for brochure download leads
CREATE TABLE public.brochure_leads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  suburb TEXT,
  source_page TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.brochure_leads ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anonymous inserts (lead capture from website visitors)
CREATE POLICY "Allow anonymous inserts" 
ON public.brochure_leads 
FOR INSERT 
WITH CHECK (true);

-- Create policy to allow authenticated users to view leads (for admin purposes)
CREATE POLICY "Authenticated users can view leads" 
ON public.brochure_leads 
FOR SELECT 
USING (auth.role() = 'authenticated');

-- Create index for email lookups
CREATE INDEX idx_brochure_leads_email ON public.brochure_leads(email);

-- Create index for created_at for sorting
CREATE INDEX idx_brochure_leads_created_at ON public.brochure_leads(created_at DESC);