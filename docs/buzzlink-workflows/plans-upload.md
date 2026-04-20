# Buzzlink Workflow: Submit Your Plans

**Status:** Live
**Owner:** Sales (Builder/Renovator desk)
**Last reviewed:** 2026-04-20

---

## 1. Purpose

Capture high-value builder, architect, and renovator leads who upload project plans for a quote. These leads typically lead to multi-window orders.

---

## 2. Source

| Item | Value |
|------|-------|
| Component | `src/components/SubmitPlansModal.tsx` |
| Trigger | "Submit Your Plans" / "Quote from Plans" CTAs |
| Upload limits | 5 files max, 20 MB total, allowed: PDF, JPG, PNG, DWG, DXF |
| File storage | Supabase Storage bucket `contact-plans` (public) — file URLs included in webhook payload |
| Backup storage | `brochure_leads` table, `source_page = "Submit Your Plans"` |

---

## 3. Trigger Tag

Delivered via **inbound webhook** (`GHL_WEBHOOK_PLANS`).

**Primary trigger tag:** `Plans Upload`

Additional tags:

- `Website Lead`
- `Builder/Renovator`

**Lead source field:** `Website - Submit Your Plans`
**Form type custom field:** `plans_upload`

---

## 4. Contact Fields Pushed

| Field | Source |
|-------|--------|
| `first_name` / `last_name` / `name` | Form Name |
| `email` | Form Email |
| `phone` | Form Phone |
| `source` | `Website - Submit Your Plans` |
| `customField.suburb` | Form Suburb |
| `customField.source_page` | URL submitted from |
| `customField.form_type` | `plans_upload` |
| `customField.message` | Project notes / scope |
| `customField.file_urls` | Comma-separated file URLs |
| `customField.file_urls_html` | HTML `<img>` previews for use in email templates |

---

## 5. Recommended Buzzlink Workflow

**Workflow name:** `Plans Upload — Builder/Renovator Quote`

**Trigger:** Contact Tag Added → `Plans Upload`

**Steps:**

1. **Internal alert (immediate, high priority)** — Notify estimator/quoting team with file URLs.
2. **Auto-reply email (immediate)** — "We've received your plans — our estimator will review and reply within 1 business day", include file confirmation.
3. **Estimator task (immediate)** — "Review plans + prepare quote", due within 1 business day.
4. **SMS follow-up (1 hour, business hours)** — "Hi {{first_name}}, we've got your plans — our estimator is reviewing now and will be in touch shortly."
5. **Day 1 internal check** — If no estimator action, escalate to sales manager.
6. **Day 3 nurture email** — If no quote sent yet, manual follow-up reminder for the estimator.
7. **Exit conditions** — Tag `Quote Sent` advances the contact to the quote follow-up workflow.

---

## 6. Reporting

Filter Buzzlink contacts by tag `Plans Upload` or `Builder/Renovator`.

```sql
select count(*) from brochure_leads
where source_page = 'Submit Your Plans';
```

GA4 event: `form_submission` with `form_name = plans_upload`.

---

## 7. Changing or Ending

1. Update copy / upload limits in `src/components/SubmitPlansModal.tsx`.
2. Update `WEBHOOK_CONFIG["plans_upload"]` in `supabase/functions/send-to-ghl/index.ts`.
3. Update workflow inside Buzzlink.
4. Update "Last reviewed" date.

---

## 8. Troubleshooting

| Symptom | Where to look |
|---------|---------------|
| File URLs not in email | Confirm Buzzlink template uses `{{customField.file_urls_html}}` |
| Upload rejected on site | File too large (>20 MB total) or wrong type (only PDF/JPG/PNG/DWG/DXF) |
| Lead missing | Edge function logs, search `plans_upload` |
| Files inaccessible | Confirm `contact-plans` Storage bucket is still public |
