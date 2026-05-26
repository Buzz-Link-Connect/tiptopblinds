CREATE TABLE IF NOT EXISTS public.blog_topic_queue (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  primary_keyword text,
  category text DEFAULT 'General',
  tags text[] DEFAULT '{}'::text[],
  featured_image text,
  outline text,
  internal_links text[] DEFAULT '{}'::text[],
  priority integer NOT NULL DEFAULT 100,
  status text NOT NULL DEFAULT 'pending',
  generated_at timestamptz,
  generated_slug text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_blog_topic_queue_status_priority
  ON public.blog_topic_queue (status, priority, created_at);

ALTER TABLE public.blog_topic_queue ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins manage topic queue" ON public.blog_topic_queue;
CREATE POLICY "Admins manage topic queue"
  ON public.blog_topic_queue
  FOR ALL
  TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

DROP TRIGGER IF EXISTS trg_blog_topic_queue_updated_at ON public.blog_topic_queue;
CREATE TRIGGER trg_blog_topic_queue_updated_at
  BEFORE UPDATE ON public.blog_topic_queue
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Required extensions for daily cron + http calls
CREATE EXTENSION IF NOT EXISTS pg_cron;
CREATE EXTENSION IF NOT EXISTS pg_net;