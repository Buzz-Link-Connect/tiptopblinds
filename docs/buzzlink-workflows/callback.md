# Buzzlink Workflow: Request a Call Back

**Status:** Live
**Owner:** Sales (highest priority)
**Last reviewed:** 2026-04-20

---

## 1. Purpose

Highest-intent inbound lead path. Visitor is explicitly asking to be called — must reach a sales rep within minutes during business hours.

---

## 2. Source

| Item | Value |
|------|-------|
| Components | `src/components/CallbackRequestModal.tsx`, `src/components/GHLCallbackModal.tsx`, `src/components/FloatingCallbackButton.tsx` |
| Trigger | "Request a Call Back" CTA in header, floating left-side FAB, in-page CTAs |
| Backup storage | `brochure_leads` table, `source_page = "Request a Call Back"` |

---

## 3. Trigger Tag

Delivered via **inbound webhook** (`GHL_WEBHOOK_CALLBACK`).

**Primary trigger tag:** `Request a Call Back`

Additional tags:

- `Website Lead`
- `Hot Lead`

**Lead source field:** `Website - Request a Call Back`
**Form type custom field:** `callback`

---

## 4. Contact Fields Pushed

| Field | Source |
|-------|--------|
| `first_name` / `last_name` / `name` | Form Name |
| `email` | Form Email (optional) |
| `phone` | Form Phone (required) |
| `source` | `Website - Request a Call Back` |
| `customField.suburb` | Form Suburb (if collected) |
| `customField.source_page` | URL submitted from |
| `customField.form_type` | `callback` |
| `customField.message` | Optional message field |

---

## 5. Recommended Buzzlink Workflow

**Workflow name:** `Callback Request — Hot Lead Routing`

**Trigger:** Contact Tag Added → `Request a Call Back`

**Steps:**

1. **Immediate internal alert (high priority)**
   - Push to sales Slack/Teams channel with `@here`
   - SMS to on-duty rep with name + phone
   - Assign contact to that rep
2. **Auto-reply email (immediate)** — "We've received your callback request — expect a call within 30 minutes during business hours."
3. **Auto-reply SMS (immediate)** — "Hi {{first_name}}, Tip Top Blinds here — we'll call you within 30 mins. If you'd like to call us first: (03) 9544 4999."
4. **Sales task (5 min)** — "URGENT: Call back lead", due immediately during business hours.
5. **Outside business hours branch** — Schedule callback task for next business day at 9am, send "We've received your request and will call first thing tomorrow morning" auto-reply.
6. **Day 1 follow-up (if no contact made)** — Email + SMS escalation, alert sales manager.
7. **Exit conditions** — Tag `Contacted` or `Booked Consultation` ends the urgency loop.

---

## 6. Reporting

Filter Buzzlink contacts by tag `Request a Call Back` or `Hot Lead`.

```sql
select count(*) filter (where created_at > now() - interval '7 days') as last_7_days,
       count(*) as all_time
from brochure_leads
where source_page = 'Request a Call Back';
```

GA4 event: `form_submission` with `form_name = callback`.

---

## 7. Changing or Ending

1. Update copy in callback modal components.
2. Update `WEBHOOK_CONFIG["callback"]` in `supabase/functions/send-to-ghl/index.ts`.
3. Update workflow inside Buzzlink.
4. Update "Last reviewed" date.

---

## 8. Troubleshooting

| Symptom | Where to look |
|---------|---------------|
| No internal alert firing | Verify Buzzlink workflow first step (Slack/Teams/SMS integration) |
| Lead missing | Edge function logs, search `callback` |
| Wrong rep assigned | Confirm round-robin / on-duty rules in Buzzlink workflow |
| Out-of-hours behaviour wrong | Confirm business hours are configured on the workflow branch |
