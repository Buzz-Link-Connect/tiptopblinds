# Buzzlink Workflow: Brochure Download

**Status:** Live
**Owner:** Marketing
**Last reviewed:** 2026-04-20

---

## 1. Purpose

Deliver the Tip Top Blinds product brochure to prospects in exchange for their contact details, and start a low-pressure educational nurture sequence.

---

## 2. Source

| Item | Value |
|------|-------|
| Component | `src/components/BrochureLeadCapture.tsx` |
| Trigger | User clicks any "Download Brochure" CTA across the site |
| Pages shown on | Service pages, suburb pages, floating brochure button (`FloatingBrochureButton.tsx`) |
| Backup storage | `brochure_leads` table, `source_page` matches the page that triggered the modal |

---

## 3. Trigger Tag

Delivered via **inbound webhook** (`GHL_WEBHOOK_BROCHURE`).

**Primary trigger tag:** `Brochure Download`

Additional tags:

- `Website Lead`

**Lead source field:** `Website Brochure Download`
**Form type custom field:** `brochure`

---

## 4. Contact Fields Pushed

| Field | Source |
|-------|--------|
| `first_name` / `last_name` / `name` | Form Name |
| `email` | Form Email |
| `phone` | Form Phone |
| `source` | `Website Brochure Download` |
| `customField.suburb` | Form Suburb |
| `customField.source_page` | URL submitted from |
| `customField.form_type` | `brochure` |

---

## 5. Recommended Buzzlink Workflow

**Workflow name:** `Brochure Download — Educational Nurture`

**Trigger:** Contact Tag Added → `Brochure Download`

**Steps:**

1. **Auto-reply email (immediate)** — Deliver brochure PDF link, thank you, no pushy sales copy.
2. **Day 2 email** — "Most-loved finishes in 2026" — link to Sheer Curtains and Roller Blinds editorial pages.
3. **Day 5 email** — Showroom invite with address, hours, parking info.
4. **Day 10 email** — Soft CTA — "Ready for a free in-home consultation?"
5. **Day 21 email** — Final touch with testimonial spotlight (4.3 Google rating).
6. **Exit conditions** — Tag `Booked Consultation`, `Quote Sent`, or any hot-lead tag advances the contact.

> No SMS in this sequence — brochure downloaders are top-of-funnel and SMS feels too aggressive.

---

## 6. Reporting

Filter Buzzlink contacts by tag `Brochure Download`.

```sql
select source_page, count(*)
from brochure_leads
where source_page is not null
group by source_page
order by count(*) desc;
```

GA4 event: `form_submission` with `form_name = brochure`.

---

## 7. Changing or Ending

1. Update copy in `src/components/BrochureLeadCapture.tsx`.
2. Update `WEBHOOK_CONFIG["brochure"]` in `supabase/functions/send-to-ghl/index.ts` if tags change.
3. Update workflow inside Buzzlink.
4. Update "Last reviewed" date.

---

## 8. Troubleshooting

| Symptom | Where to look |
|---------|---------------|
| Brochure email not received | Check Buzzlink workflow first step; verify PDF attachment URL is correct |
| Lead missing | Edge function logs, search `brochure` |
| Source page generic | Confirm modal trigger is passing `source_page` correctly |
