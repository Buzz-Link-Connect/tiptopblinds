# Restore the daily automatic blog post

## Confirmed problem
The scheduled daily job (8pm UTC) calls the blog generator with only a public key and no signed-in admin, so the new admin check rejects it and no post is created.

## Fix
- Create a private scheduling secret for the blog generator.
- Let the generator accept either a signed-in admin (manual runs, unchanged) or a request carrying that secret (the daily job). Compare the secret in constant time; anyone else still gets "Unauthorized".
- Replace the daily job so it sends the secret, keeping the same time.
- Trigger one test call with and without the secret to confirm the job is accepted and outsiders are rejected.

## Technical details
- `supabase/functions/daily-blog-publisher/index.ts`: in `requireAdmin`, before the user lookup, accept header `x-cron-secret` equal to env `BLOG_CRON_SECRET`.
- Repair managed scheduling (`supabase--rebind_secrets` credential `cron_auth`) and recreate the `daily-blog-publisher` cron job with the managed helper; unschedule the old job.
