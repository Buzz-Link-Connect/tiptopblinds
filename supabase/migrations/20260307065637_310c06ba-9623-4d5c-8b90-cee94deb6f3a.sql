
-- Estimator config table (database-driven admin settings)
CREATE TABLE public.estimator_config (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  config_key text UNIQUE NOT NULL,
  config_value jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.estimator_config ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read estimator config"
  ON public.estimator_config FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage estimator config"
  ON public.estimator_config FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Estimator leads table
CREATE TABLE public.estimator_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  property_type text,
  project_type text,
  window_count text,
  suburb text,
  postcode text,
  state text,
  in_service_area boolean DEFAULT true,
  rooms text[],
  selection_mode text,
  priorities text[],
  recommended_products text[],
  first_name text NOT NULL,
  last_name text NOT NULL,
  mobile text NOT NULL,
  email text NOT NULL,
  address text,
  contact_suburb text,
  contact_postcode text,
  preferred_contact text,
  best_time text,
  timeline text,
  notes text,
  consent boolean DEFAULT false,
  estimate_low numeric,
  estimate_high numeric,
  lead_score integer DEFAULT 0,
  tags text[],
  motorisation_interest boolean DEFAULT false
);

ALTER TABLE public.estimator_leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert estimator leads"
  ON public.estimator_leads FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admins can view estimator leads"
  ON public.estimator_leads FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update estimator leads"
  ON public.estimator_leads FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete estimator leads"
  ON public.estimator_leads FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Estimator line items table
CREATE TABLE public.estimator_line_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid REFERENCES public.estimator_leads(id) ON DELETE CASCADE NOT NULL,
  area_name text,
  product_type text,
  width_mm integer,
  height_mm integer,
  mount_type text,
  access_difficulty text,
  window_shape text,
  quantity integer DEFAULT 1,
  material_type text,
  fabric_tier text,
  motorised boolean DEFAULT false,
  estimate_low numeric,
  estimate_high numeric,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.estimator_line_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert estimator line items"
  ON public.estimator_line_items FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admins can view estimator line items"
  ON public.estimator_line_items FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage estimator line items"
  ON public.estimator_line_items FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete estimator line items"
  ON public.estimator_line_items FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Storage bucket for estimator photos
INSERT INTO storage.buckets (id, name, public) VALUES ('estimator-photos', 'estimator-photos', false);

CREATE POLICY "Anyone can upload estimator photos"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'estimator-photos');

CREATE POLICY "Admins can view estimator photos"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'estimator-photos' AND public.has_role(auth.uid(), 'admin'));
