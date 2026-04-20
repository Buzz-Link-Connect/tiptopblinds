# Buzzlink Workflow: Zipscreen Autumn Offer ($1,000 Off)

**Status:** Live
**Owner:** Marketing / Sales
**Last reviewed:** 2026-04-20

---

## 1. Purpose

Capture and nurture leads from the **Zipscreen Autumn $1,000 Off** promotion on outdoor/alfresco product pages.

---

## 2. Source

| Item | Value |
|------|-------|
| Components | `src/components/AwningsOfferPopup.tsx` (Zipscreen variants), Zipscreen-specific CTAs on product pages |
| Pages shown on | Zipscreens, Alfresco Zip Screens, Outdoor Blinds editorial pages |
| Backup storage | `brochure_leads` table, `source_page` matches the Zipscreen popup variant in use |

---

## 3. Trigger Tag

Delivered via **GHL Contacts API** (tags apply reliably).

**Primary trigger tag:** `Zipscreen Offer`

Additional tags:

- `Website Lead`
- `$1000 Off Promo`
- `Autumn Offer`

**Lead source field:** `Zipscreen Autumn Offer - Save $1,000`
**Form type custom field:** `zipscreen_offer`

---

## 4. Contact Fields Pushed

| Field | Source |
|-------|--------|
| `firstName` / `lastName` / `name` | Split from form Name |
| `email` | Form Email |
| `phone` | Form Phone |
| `source` | `Zipscreen Autumn Offer - Save $1,000` |
| `customFields.suburb` | If collected |
| `customFields.source_page` | URL submitted from |
| `customFields.form_type` | `zipscreen_offer` |

---

## 5. Recommended Buzzlink Workflow

**Workflow name:** `Zipscreen Autumn Offer — $1,000 Off Nurture`

**Trigger:** Contact Tag Added → `Zipscreen Offer`

**Steps:**

1. **Internal alert (immediate)** — Hot outdoor lead, notify sales channel.
2. **Auto-reply email (immediate)** — Confirm $1,000 saving, motorisation options, callback within 1 business day.
3. **SMS follow-up (15 min, business hours)** — Personal message to schedule call.
4. **Sales task (1 hour)** — "Call lead — Zipscreen Autumn Offer", due same day.
5. **Day 2 nurture email** — Send Zipscreen specs PDF + link to outdoor product gallery.
6. **Day 5 reminder email** — Reinforce autumn install timing before winter winds.
7. **Exit conditions** — Tags `Quote Sent` / `Booked Consultation` advance the contact.

---

## 6. Reporting

Filter Buzzlink contacts by tag `Zipscreen Offer` (or `Autumn Offer` for seasonal grouping).

```sql
select count(*) from brochure_leads
where source_page ilike '%Zipscreen%';
```

GA4 event: `form_submission` with `form_name = zipscreen_offer`.

---

## 7. Changing or Ending the Offer

1. Update copy and end date in the Zipscreen popup component(s).
2. Update `WEBHOOK_CONFIG["zipscreen_offer"]` in `supabase/functions/send-to-ghl/index.ts`.
3. Pause/archive workflow in Buzzlink.
4. Update "Last reviewed" date.

---

## 8. Troubleshooting

| Symptom | Where to look |
|---------|---------------|
| Lead missing in Buzzlink | Edge function logs, search `zipscreen_offer` |
| Tag not applied | API delivery uses `tags: ["Zipscreen Offer", ...]` — confirm `GHL_API_KEY` and `GHL_LOCATION_ID` secrets are set |
| Duplicate contacts | Contacts API upserts by email + phone |
