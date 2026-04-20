# Buzzlink Workflow: Awnings Offer ($1,000 Off)

**Status:** Live
**Owner:** Marketing / Sales
**Last reviewed:** 2026-04-20

---

## 1. Purpose

Capture and nurture leads from the **$1,000 Off Folding Arm Awnings** popup shown on awning-related pages.

---

## 2. Source

| Item | Value |
|------|-------|
| Component | `src/components/AwningsOfferPopup.tsx` |
| Trigger | Auto-opens after delay (once per browser via `localStorage`) |
| Pages shown on | Folding Arm Awnings page, Awnings category page |
| Backup storage | `brochure_leads` table, `source_page = "Awnings $1000 Off Offer Popup"` |

---

## 3. Trigger Tag

Delivered to Buzzlink via **inbound webhook** (`GHL_WEBHOOK_AWNINGS`).

**Primary trigger tag:** `Awnings Offer`

Additional tags:

- `Website Lead`
- `$1000 Off Promo`

**Lead source field:** `Awnings Offer Popup - $1000 Off`
**Form type custom field:** `awnings_offer`

---

## 4. Contact Fields Pushed

| Field | Source |
|-------|--------|
| `first_name` / `last_name` / `name` | Split from popup "Name" input |
| `email` | Popup "Email" input |
| `phone` | Popup "Phone" input |
| `source` | `Awnings Offer Popup - $1000 Off` |
| `customField.suburb` | Popup "Suburb" input (if collected) |
| `customField.source_page` | URL submitted from |
| `customField.form_type` | `awnings_offer` |

---

## 5. Recommended Buzzlink Workflow

**Workflow name:** `Awnings Offer — $1,000 Off Nurture`

**Trigger:** Contact Tag Added → `Awnings Offer`

**Steps:**

1. **Internal alert (immediate)** — Notify sales channel with name + phone, assign to on-duty rep.
2. **Auto-reply email (immediate)** — Confirm the $1,000 discount, mention factory-direct manufacturing, set expectation of callback within 1 business day, include showroom address and `(03) 9544 4999`.
3. **SMS follow-up (15 min, business hours)** — Friendly hello + ask for best callback time.
4. **Sales task (1 hour)** — "Call lead — Awnings Offer", due same day.
5. **Day 2 nurture email** — Link to Folding Arm Awnings editorial page, include downloadable spec PDF.
6. **Day 5 reminder email** — Highlight installation lead times before peak summer season.
7. **Exit conditions** — Tags `Quote Sent` or `Booked Consultation` move the contact to the next workflow.

---

## 6. Reporting

Filter Buzzlink contacts by tag `Awnings Offer`.

```sql
select count(*)
from brochure_leads
where source_page = 'Awnings $1000 Off Offer Popup';
```

GA4 event: `form_submission` with `form_name = awnings_offer`.

---

## 7. Changing or Ending the Offer

1. Update copy and end date in `src/components/AwningsOfferPopup.tsx`.
2. Update `WEBHOOK_CONFIG["awnings_offer"]` in `supabase/functions/send-to-ghl/index.ts` if tags or source change.
3. Pause/archive workflow in Buzzlink Connect.
4. Update the "Last reviewed" date above.

---

## 8. Troubleshooting

| Symptom | Where to look |
|---------|---------------|
| Lead missing | Edge function logs for `send-to-ghl`, search `awnings_offer` |
| Tag not applied | Webhook delivery — confirm Buzzlink workflow inbound webhook step adds the `Awnings Offer` tag |
| Duplicate contacts | Check Buzzlink contact matching rules (email + phone) |
| Bot/spam suspected | Honeypot fields are present; failing submissions are silently dropped |
