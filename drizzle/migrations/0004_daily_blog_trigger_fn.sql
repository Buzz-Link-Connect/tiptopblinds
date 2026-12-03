CREATE OR REPLACE FUNCTION public.run_daily_blog_publisher() RETURNS bigint
LANGUAGE sql SECURITY DEFINER SET search_path = public AS $f$
  SELECT net.http_post(
    url := 'https://rgeyhnqlxlcuxysezzdf.supabase.co/functions/v1/daily-blog-publisher',
    headers := jsonb_build_object('Content-Type','application/json','Authorization','Bearer ' || (SELECT token FROM public.internal_cron_tokens WHERE name='daily-blog-publisher')),
    body := '{}'::jsonb);
$f$;
REVOKE EXECUTE ON FUNCTION public.run_daily_blog_publisher() FROM public, anon, authenticated;