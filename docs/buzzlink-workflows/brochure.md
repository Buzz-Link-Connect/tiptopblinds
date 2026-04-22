# Buzzlink Workflow: Brochure Download

**Status:** Live
**Owner:** Marketing
**Last reviewed:** 2026-04-22

---

## 1. Purpose

Deliver the Tip Top Blinds product brochure to prospects in exchange for their contact details, then run a **radically transparent educational nurture** (Endless Customers / They Ask, You Answer framework) that converts research-mode buyers into booked in-home consultations.

> ⚠️ **This workflow is for the `Brochure Download` tag only.** Every other form on the site (Callback, Plans Upload, Motorised Offer, Awnings Offer, Zipscreen Offer, Exit Intent) has its own trigger tag and needs its own workflow — see [`README.md`](./README.md) for the full map.

---

## 2. Source

| Item | Value |
|------|-------|
| Component | `src/components/BrochureLeadCapture.tsx` |
| Trigger | User clicks any "Download Brochure" CTA across the site |
| Pages shown on | Service pages, suburb pages, floating brochure button (`FloatingBrochureButton.tsx`) |
| Backup storage | `brochure_leads` table, `source_page` matches the page that triggered the modal |
| Thank-you page | `/brochure-thank-you` (also confirms PDF auto-download) |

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

## 5. Buzzlink Workflow — Endless Customers Sequence

**Workflow name:** `Brochure Download — Endless Customers Nurture`

**Trigger:** Contact Tag Added → `Brochure Download`

### Sequence overview

| # | When | Channel | Purpose |
|---|------|---------|---------|
| 1 | 0 min | 📧 Email | Brochure delivery + transparency framing |
| 2 | +15 min (business hours) | 📱 SMS | Delivery confirmation + spam-folder safety net |
| 3 | Day 2, 10am | 📧 Email | **Cost transparency** — real price ranges |
| 4 | Day 5, 10am | 📧 Email | **Problems + Comparisons** — 5 mistakes + how we compare |
| 5 | Day 7, 11am (Tue–Thu) | 📱 SMS | **Conversion pivot** — "what's stopping you?" |
| 6 | Day 10, 10am | 📧 Email | **Reviews + Best-of** — honest 4.3★ + booking CTA |
| 7 | Day 21, 10am | 📧 Email | Buying checklist + farewell |

### Exit conditions (apply throughout)

Workflow stops when any of these tags are added:

- `Booked Consultation`
- `Quote Sent`
- `Callback Requested`
- `Showroom Visit Booked`

### Reply-handling automations

| If prospect replies… | Auto-action |
|---|---|
| **"YES"** to SMS 2 | Add tag `Callback Requested` · notify sales channel · exit nurture |
| **"STOP"** (any SMS) | Mark opted-out · exit all workflows |
| Any other reply | Notify sales channel for manual response · pause workflow 24hrs |

---

## 6. Email Copy (ready to paste into Buzzlink)

> **Merge tags:** Buzzlink default `{{contact.first_name}}` (graceful fallback if blank).
> **Send window:** All emails 8am–7pm contact local time. Skip weekends for Day 5 + Day 10.
> **From address:** Use the same sender (e.g. `hello@tiptopblinds.com.au`) so emails thread in Gmail.

### 📧 Email 1 — Immediate (0 min)

**Subject:** Your brochure is here — plus the honest stuff most companies hide
**Preview text:** Inside: our full range, real pricing guidance, and what to watch out for.

```
Hi {{contact.first_name}},

Thanks for downloading our brochure. It's ready below.

👉 [Download Your Brochure](INSERT_PDF_LINK_HERE)

Before you dive in, here's something different: we believe the more honestly we
answer your questions — even the awkward ones — the easier it is for you to make
the right call. So in the next few emails we're going to share things most
window furnishing companies won't:

- 📊 What things actually cost (with real ranges, not "POA")
- ⚠️ Common problems people hit — and how to avoid them
- ⚖️ How we compare to other Melbourne companies
- ⭐ Real customer reviews — the good and the not-so-good
- 🏆 What "best" really means for your specific situation

No pressure, no sales calls. Just useful information so you can make a confident
decision — whether that ends up being with us or not.

Warm regards,
The Tip Top Blinds Team
📞 (03) 9544 4999 · 46–50 Buckland Street, Clayton VIC 3168

Family-owned for 65+ years · 1,500+ Melbourne homes · 4.3 ★ Google rating
```

### 📧 Email 2 — Day 2 (Cost Transparency)

**Subject:** What do blinds, curtains and shutters actually cost in 2026?
**Preview text:** Real price ranges. No "it depends." No hiding behind "POA."

```
Hi {{contact.first_name}},

The #1 question we get is "how much will this cost?" — and the #1 frustration
buyers tell us is that nobody wants to answer it.

So let's fix that. Here's honest pricing for an average Melbourne home
(3–4 bedrooms, ~15 windows), supplied and installed:

PRODUCT                          BUDGET          MID-RANGE        PREMIUM
Roller blinds                    $2,500–$4,000   $4,000–$6,500    $6,500–$10,000
Double rollers (sheer+blockout)  $4,500–$7,000   $7,000–$10,000   $10,000–$15,000
Sheer curtains (S-fold C-to-F)   $5,000–$8,000   $8,000–$13,000   $13,000–$20,000+
Plantation shutters              $6,000–$10,000  $10,000–$16,000  $16,000–$25,000
Folding arm awnings (per unit)   $2,500–$3,500   $3,500–$5,500    $5,500–$8,500
Motorisation upgrade             +$250–$450 per blind

What changes the price?

- Fabric quality — entry-level fades in 2–3 years; premium carries 5–10 yr warranty
- Window size — anything over 2.4m wide needs heavier hardware
- Motorisation — costs more upfront but saves cord pulls for 15+ years
- Install complexity — high ceilings, voids, or tricky reveals add labour

Why we're sharing this: because vague quotes waste everyone's time. When you
book a measure with us, we quote on the spot — written, itemised, no surprises.

Tomorrow we'll cover the 5 most common problems people run into.

Talk soon,
The Tip Top Blinds Team
```

### 📧 Email 3 — Day 5 (Problems + Comparisons)

**Subject:** 5 mistakes Melbourne homeowners make with blinds & curtains
**Preview text:** And how to spot a quote that's going to cause headaches.

```
Hi {{contact.first_name}},

After 65+ years and 1,500+ homes, we've seen the same problems pop up over and
over. Here are the 5 biggest — so you can avoid them.

1. ❌ Curtains hung too low (the "floating" mistake)
   Fix: Always install curtains as close to the ceiling as possible.

2. ❌ Choosing blockout when you actually need sheer + blockout
   Fix: Double rollers cost ~30% more but solve both problems.

3. ❌ Cheap fabrics that fade in Melbourne sun
   Fix: Always ask for the fabric's lightfastness rating — 6+ minimum for north-facing.

4. ❌ Wrong motor for the application
   Fix: Talk to someone who'll spec the right motor for YOUR situation.

5. ❌ Installer mismatch — bought from one company, installed by a sub-contractor
   Fix: Use a company with employed installers, not contractors.

🆚 How we compare to other Melbourne companies

                    TIP TOP BLINDS    BIG CHAINS         KITCHEN-TABLE
Pricing             Factory-direct    Retail markup      Cheapest upfront
Manufacturing       In-house Clayton  Mostly imported    Imported/unknown
Installers          Our employees     Sub-contractors    Owner-operator
Warranty backing    65+ year business National chain     Risk if they close
Showroom            Yes, Clayton      Yes                Usually not
Lead time           2–4 weeks         4–8 weeks          Varies wildly

Where we're NOT the best fit: if you want the absolute cheapest option, we're
not it. We're mid-to-premium. If budget is the only factor, the chains will
undercut us on entry-level products.

Coming up next: real customer reviews — including the not-so-glowing ones.

Talk soon,
The Tip Top Blinds Team
```

### 📧 Email 4 — Day 10 (Reviews + Booking CTA)

**Subject:** What our customers actually say (4.3 ★ — here's why not 5.0)
**Preview text:** The reviews. The complaints. And what we did about them.

```
Hi {{contact.first_name}},

We have a 4.3-star Google rating from 200+ reviews. We could easily fake it to
4.9 like a lot of companies do — but we don't, and here's why that matters.

What customers love:

"The team measured everything properly and the install was flawless."
— Sarah M., Glen Waverley · ⭐⭐⭐⭐⭐

"Honest pricing — no surprises between quote and final invoice."
— David T., Kew · ⭐⭐⭐⭐⭐

"They talked us OUT of motorisation on two windows because it wasn't needed."
— Priya N., Caulfield North · ⭐⭐⭐⭐⭐

What's brought us down from 5.0:

Most of our 3-star reviews are about lead times during peak season (Oct–Dec).
We've doubled our manufacturing capacity in 2025 to fix this. The second theme
is communication during manufacturing — we've added automated SMS updates at
every stage to fix that.

A company that pretends to be perfect is a company that hasn't learned anything.

🏆 Who is Tip Top Blinds the BEST choice for?

✅ Renovating or building, want it done once, properly
✅ Value premium fabrics + proper installation over rock-bottom price
✅ Want one company from quote to warranty (no sub-contractors)
✅ Located in Melbourne metro

❌ Need the cheapest possible option
❌ Need installation in under 2 weeks during peak season
❌ Want a single window covered (we focus on whole-home, $2,500+)

Ready for a free in-home measure & quote?

1. We arrive when it suits you (evenings & Saturdays available)
2. We measure every window properly
3. We bring fabric samples to see in your own light
4. You get a written, itemised quote on the spot

👉 [Request Your Free Measure & Quote](https://tiptopblinds.com.au/contact)

Or call (03) 9544 4999 and we'll book you in.

Talk soon,
The Tip Top Blinds Team
```

### 📧 Email 5 — Day 21 (Buying Checklist + Farewell)

**Subject:** Last email — and the best buying advice we can give you
**Preview text:** Whether you choose us or not, here's how to avoid getting burned.

```
Hi {{contact.first_name}},

This is our last email — we don't believe in chasing people who aren't ready.

But before we go, here's the most useful thing we can give you: a checklist for
choosing ANY window furnishing company in Melbourne (not just us).

✅ The 8 questions to ask before signing a quote

1. "Are your installers employees or sub-contractors?"
2. "What's the lightfastness rating of this fabric?"
3. "Is the quote itemised?"
4. "What's your warranty — and what does it actually cover?"
5. "Do you manufacture in Australia?"
6. "Can I see your work in a real home (not just a showroom)?"
7. "What's your real lead time — measured in weeks, not 'soon'?"
8. "How long have you been in business at this address?"

Our honest answers (so you have a benchmark):

1. ✅ All employed
2. ✅ 6+ rated fabrics standard, 8+ on request
3. ✅ Always itemised
4. ✅ 5-year workmanship + manufacturer fabric warranty
5. ✅ Manufactured in Clayton, VIC
6. ✅ Yes — we can show completed projects in your suburb
7. ✅ 2–4 weeks off-peak, 4–6 weeks Oct–Dec
8. ✅ 65+ years, same family, same address

Whenever you're ready:

📞 (03) 9544 4999 · 🌐 tiptopblinds.com.au
📍 46–50 Buckland Street, Clayton VIC 3168 — open 7 days

Whether you choose us or someone else, we hope this helps you avoid the pitfalls.

All the best,
The Tip Top Blinds Team
```

---

## 7. SMS Copy (ready to paste into Buzzlink)

> **Sender ID:** `TipTopBlinds` (alphanumeric, max 11 chars — set in Buzzlink SMS settings)
> **Send window:** Business hours only (8am–7pm contact local time)
> **Compliance:** Australian SPAM Act 2003 — STOP keyword required in every SMS

### 📱 SMS 1 — Day 0, +15 min (Delivery Confirmation)

```
Hi {{contact.first_name}}, it's the team at Tip Top Blinds 👋 Your brochure
just landed in your inbox — if you can't see it, please check your
spam/promotions folder.

Any questions while you read through it? Just reply to this text — a real
person (not a bot) will get back to you.

Reply STOP to opt out.
```

### 📱 SMS 2 — Day 7, 11am Tue–Thu (Conversion Pivot)

```
Hi {{contact.first_name}}, hope our emails have been useful so far 👋

A quick honest question — is there anything stopping you from booking a free
in-home measure & quote? No pressure to buy, no sales hard-sell. We just
measure properly, show you fabric samples, and quote on the spot.

Reply YES and we'll call to book a time that suits. Reply STOP to opt out.
```

---

## 8. Compliance checklist (Australian SPAM Act 2003)

- ✅ Sender identification in message body ("Tip Top Blinds")
- ✅ Functional unsubscribe (`Reply STOP`) in **every** SMS
- ✅ Sent during business hours only (8am–7pm local time)
- ✅ Express consent captured at brochure download form
- ✅ Sender ID set to `TipTopBlinds` (alphanumeric)

---

## 9. Reporting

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

## 10. Changing or Ending

1. Update copy in `src/components/BrochureLeadCapture.tsx` (form) or this doc (sequence).
2. Update `WEBHOOK_CONFIG["brochure"]` in `supabase/functions/send-to-ghl/index.ts` if tags change.
3. Update workflow inside Buzzlink.
4. Update "Last reviewed" date.

---

## 11. Troubleshooting

| Symptom | Where to look |
|---------|---------------|
| Brochure email not received | Check Buzzlink workflow first step; verify PDF link is correct |
| Lead missing | Edge function logs, search `brochure` |
| Source page generic | Confirm modal trigger is passing `source_page` correctly |
| SMS not delivering | Check Buzzlink sender ID config; verify phone in E.164 format |
| Replies not triggering automations | Check Buzzlink keyword automation rules for YES / STOP |
