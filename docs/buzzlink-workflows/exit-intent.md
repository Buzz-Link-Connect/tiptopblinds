# Buzzlink Workflow: Exit Intent Popup

**Status:** Live
**Owner:** Marketing / Sales
**Last reviewed:** 2026-04-20

---

## 1. Purpose

Recover abandoning visitors with a final-chance offer when their cursor leaves the viewport. Two variants exist: a generic exit intent and a Zipscreen-specific exit intent on outdoor pages.

---

## 2. Source

| Item | Value |
|------|-------|
| Component | `src/components/ExitIntentPopup.tsx` |
| Trigger | Mouse leaves viewport upward (desktop) / scroll-up gesture (mobile), once per session |
| Pages shown on | Site-wide (generic); Zipscreen variant on outdoor pages |
| Backup storage | `brochure_leads` table, `source_page = "Exit Intent Popup"` (or Zipscreen variant) |

---

## 3. Trigger Tags

Two `formType` values route to two different configurations:

### Generic exit intent (`exit_intent`)

- **Method:** Webhook (`GHL_WEBHOOK_EXIT_INTENT`)
- **Primary tag:** `Exit Intent`
- Additional tags: `Website Lead`, `Special Offer`
- **Lead source:** `Exit Intent Popup - Special Offer`

### Zipscreen exit intent (`exit_intent_zipscreen`)

- **Method:** GHL Contacts API
- **Primary tag:** `Exit Intent`
- Additional tags: `Website Lead`, `Zipscreen Offer`, `$1000 Off Promo`, `Autumn Offer`
- **Lead source:** `Exit Intent - Zipscreen Autumn Offer`

---

## 4. Contact Fields Pushed

| Field | Source |
|-------|--------|
| `name` / `firstName` / `lastName` | Split from form Name |
| `email` | Form Email |
| `phone` | Form Phone |
| `source` | Lead source (varies by variant) |
| `customField(s).source_page` | URL submitted from |
| `customField(s).form_type` | `exit_intent` or `exit_intent_zipscreen` |

---

## 5. Recommended Buzzlink Workflow

**Workflow name:** `Exit Intent — Recovery Nurture`

**Trigger:** Contact Tag Added → `Exit Intent`

**Steps:**

1. **Internal alert (immediate)** — Lower priority than offer popups; queue for next-day callback.
2. **Auto-reply email (immediate)** — "Glad you came back — here's our showroom info and brochure link."
3. **Day 1 nurture email** — Showcase 4.3 Google rating, 65+ years in business, factory-direct pricing.
4. **Day 3 email** — Link to most popular product gallery (Sheer Curtains / Roller Blinds).
5. **Day 7 email** — Soft-close: "Ready to book a free measure?"
6. **Branch (if Zipscreen variant)** — Layer the Zipscreen Autumn Offer messaging from that workflow.

---

## 6. Reporting

Filter Buzzlink contacts by tag `Exit Intent`.

```sql
select source_page, count(*)
from brochure_leads
where source_page ilike '%Exit Intent%'
group by source_page;
```

GA4 event: `form_submission` with `form_name = exit_intent` or `exit_intent_zipscreen`.

---

## 7. Changing or Ending the Offer

1. Update copy in `src/components/ExitIntentPopup.tsx`.
2. Update `WEBHOOK_CONFIG["exit_intent"]` and/or `WEBHOOK_CONFIG["exit_intent_zipscreen"]` in `supabase/functions/send-to-ghl/index.ts`.
3. Pause/archive workflow in Buzzlink.
4. Update "Last reviewed" date.

---

## 8. Troubleshooting

| Symptom | Where to look |
|---------|---------------|
| Popup never shows | Confirm session storage flag isn't set; test in incognito |
| Lead missing in Buzzlink | Edge function logs, search `exit_intent` |
| Wrong tags applied | Confirm component sends correct `formType` for the page variant |
