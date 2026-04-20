# Buzzlink Workflow Documentation

This directory documents every Buzzlink Connect CRM workflow triggered by lead capture forms on the Tip Top Blinds website.

All leads flow through the `send-to-ghl` Supabase Edge Function, which routes by `formType` and applies tags via either the GHL Contacts API (preferred — tags apply reliably) or an inbound webhook.

| Form | Trigger Tag | Method | Doc |
|------|-------------|--------|-----|
| 40% Off Motorised Blinds Popup | `Motorised Blinds Offer` | API | [motorised-blinds-offer.md](./motorised-blinds-offer.md) |
| $1,000 Off Awnings Popup | `Awnings Offer` | Webhook | [awnings-offer.md](./awnings-offer.md) |
| Zipscreen Autumn Offer Popup | `Zipscreen Offer` | API | [zipscreen-offer.md](./zipscreen-offer.md) |
| Exit Intent Popup | `Exit Intent` | Webhook / API | [exit-intent.md](./exit-intent.md) |
| Brochure Download | `Brochure Download` | Webhook | [brochure.md](./brochure.md) |
| Request a Call Back | `Request a Call Back` | Webhook | [callback.md](./callback.md) |
| Submit Your Plans | `Plans Upload` | Webhook | [plans-upload.md](./plans-upload.md) |

## Conventions

- **Tag naming:** Tags are case-sensitive in Buzzlink. Match the strings in `supabase/functions/send-to-ghl/index.ts` exactly.
- **Backup storage:** Every submission is written to the `brochure_leads` table with a `source_page` value for reporting and recovery.
- **Bot protection:** All forms include hidden honeypot fields (`website` + `company`) and database-backed IP rate limiting.
- **Reporting events:** Each form pushes a `form_submission` event to `window.dataLayer` for GA4 / GTM funnel tracking.

## Editing this documentation

When you change a form's tags, lead source, or behaviour:

1. Update `supabase/functions/send-to-ghl/index.ts` (the source of truth).
2. Update the matching doc in this folder.
3. Update the "Last reviewed" date at the top of that doc.
4. Pause/update the matching workflow inside Buzzlink Connect.
