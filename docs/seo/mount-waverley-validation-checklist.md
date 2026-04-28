# Local SEO Validation Checklist — Mount Waverley

**Target keyword:** `sheer curtains mount waverley`
**Canonical landing page:** `https://tiptopblinds.com.au/service-areas/mount-waverley/sheer-curtains`
**Last updated:** 2026-04-28

This checklist validates schema correctness, rich-result eligibility, redirect behaviour, and indexing health for the Mount Waverley local SEO push. Run end-to-end after any deploy that touches `SuburbSheerCurtainsTemplate.tsx`, `SuburbPage.tsx`, `suburbCoordinates.ts`, `AnimatedRoutes.tsx`, or `public/sitemap.xml`.

---

## 1. URLs to test

### 1.1 Canonical pages (must return 200 OK and self-canonicalise)
| # | URL | Expected canonical |
|---|---|---|
| 1 | `https://tiptopblinds.com.au/service-areas/mount-waverley/sheer-curtains` | self |
| 2 | `https://tiptopblinds.com.au/service-areas/mount-waverley` | self |
| 3 | `https://tiptopblinds.com.au/products/curtains/sheer-curtains` | self |

### 1.2 Redirect sources (client-side `Navigate replace` → must land on canonical)
| # | Source URL | Expected destination |
|---|---|---|
| 4 | `https://tiptopblinds.com.au/sheer-curtains-mount-waverley` | `/service-areas/mount-waverley/sheer-curtains` |
| 5 | `https://tiptopblinds.com.au/sheer-curtains-mt-waverley` | `/service-areas/mount-waverley/sheer-curtains` |
| 6 | `https://tiptopblinds.com.au/mount-waverley-sheer-curtains` | `/service-areas/mount-waverley/sheer-curtains` |
| 7 | `https://tiptopblinds.com.au/service-areas/mt-waverley` | `/service-areas/mount-waverley` |
| 8 | `https://tiptopblinds.com.au/service-areas/mt-waverley/sheer-curtains` | `/service-areas/mount-waverley/sheer-curtains` |

> **Note:** redirects are SPA-level (`<Navigate replace>`). Google's renderer follows them, but they are not HTTP 301s. If we later need true 301s, move them to a hosting redirect map.

---

## 2. Schema validation (Schema.org / Rich Results Test)

Run each canonical URL through:
- **Rich Results Test:** https://search.google.com/test/rich-results
- **Schema Markup Validator:** https://validator.schema.org/

### 2.1 `/service-areas/mount-waverley/sheer-curtains` — must contain
- [ ] `LocalBusiness` + `HomeAndConstructionBusiness` (parent — `@id` ends `/#business`)
  - [ ] `aggregateRating.ratingValue = 4.3`, `reviewCount = 200`
  - [ ] `geo.latitude = -37.9254`, `geo.longitude = 145.1209` (Clayton showroom)
  - [ ] `sameAs` includes Facebook, Instagram, Google Maps CID
  - [ ] `openingHoursSpecification` for Mon–Fri and Sat
- [ ] `LocalBusiness` (suburb branch — `@id` ends `#localbusiness`)
  - [ ] `parentOrganization.@id` references `/#business`
  - [ ] `geo.latitude ≈ -37.8773`, `geo.longitude ≈ 145.1289` (Mount Waverley)
  - [ ] `areaServed` contains both a `City` **and** a `GeoCircle` with `geoRadius = 3500`
  - [ ] `makesOffer` lists S-Fold, Linen, Motorised, Double sheer curtains
  - [ ] `hasMap` is a Google Maps search URL containing `Mount%20Waverley%20VIC%203149`
- [ ] `Service` (`@id` ends `#service`)
  - [ ] `provider.@id` references the suburb branch (`#localbusiness`)
  - [ ] `hasOfferCatalog.itemListElement` has 4 offers
  - [ ] `availableChannel.serviceUrl` matches the page URL
  - [ ] `areaServed` includes `GeoCircle`
- [ ] `BreadcrumbList` — 4 items: Home → Service Areas → Mount Waverley → Sheer Curtains
- [ ] `FAQPage` — `mainEntity[].name` matches the on-page Accordion questions exactly

### 2.2 `/service-areas/mount-waverley` — must contain
- [ ] Parent `LocalBusiness` (Clayton geo + rating + sameAs)
- [ ] Suburb branch `LocalBusiness` (Mount Waverley geo + GeoCircle 3500m)
- [ ] `Service` with `OfferCatalog` covering all `productCategories`
- [ ] `BreadcrumbList` (3 items)
- [ ] `FAQPage` (3 entries)

### 2.3 Rich result eligibility — required green ticks
| Result type | Eligible page |
|---|---|
| **Local business** (knowledge panel) | both URLs |
| **Breadcrumbs** | both URLs |
| **FAQ** | both URLs |
| **Sitelinks search box** | homepage (separate) |

---

## 3. On-page SEO checks

For `/service-areas/mount-waverley/sheer-curtains`:
- [ ] `<title>` contains "Sheer Curtains" + "Mount Waverley" + "3149"
- [ ] `<meta name="description">` mentions Mount Waverley + "free measure" + phone
- [ ] `<link rel="canonical">` → `https://tiptopblinds.com.au/service-areas/mount-waverley/sheer-curtains`
- [ ] Single `<h1>` containing "Sheer Curtains" + "Mount Waverley"
- [ ] Internal links to: `/products/curtains/sheer-curtains`, `/showroom`, `/contact`
- [ ] Suburb breadcrumb visible above hero
- [ ] FAQ Accordion items match `faqItems` array (FAQPage parity)

For `/service-areas/mount-waverley`:
- [ ] H1 includes "Mount Waverley"
- [ ] Product cards link to `/service-areas/mount-waverley/sheer-curtains` (link equity)

---

## 4. Sitemap & crawlability

- [ ] `https://tiptopblinds.com.au/sitemap.xml` contains `/service-areas/mount-waverley/sheer-curtains` at `priority=0.9` with `lastmod=2026-04-28`
- [ ] `https://tiptopblinds.com.au/robots.txt` does **not** disallow `/service-areas/`
- [ ] `<meta name="robots">` on canonical URLs is **not** `noindex`
- [ ] Redirect source URLs (§1.2) eventually serve `<meta name="robots" content="noindex">` only via the dedicated 404 page — they should redirect first, never 404

---

## 5. Google Search Console — exact actions

Sign in to **Search Console → property `tiptopblinds.com.au`** and run each step:

### 5.1 Re-submit sitemap
1. **Sitemaps** (left nav)
2. Confirm `sitemap.xml` is listed with status **Success**. If stale, click **⋮ → Resubmit**.

### 5.2 Force re-indexing of canonical pages
For **each** URL below, paste into the top URL Inspection bar → **Test live URL** → **Request indexing**:
1. `https://tiptopblinds.com.au/service-areas/mount-waverley/sheer-curtains`
2. `https://tiptopblinds.com.au/service-areas/mount-waverley`
3. `https://tiptopblinds.com.au/products/curtains/sheer-curtains`

After "Test live URL", confirm in the right-hand panel:
- **Page availability:** URL is on Google
- **Crawl:** Allowed
- **Indexing:** Allowed
- **Enhancements:** Breadcrumbs ✓, FAQ ✓, Merchant listings (if shown) ✓

### 5.3 Validate redirect sources are de-indexed
For each URL in §1.2, paste into URL Inspection. Expected outcome:
- Either **"URL is not on Google"** (preferred), or
- **"Page with redirect"** referencing the canonical destination.

If any redirect source is still indexed as a standalone page, use **Removals → New request → Temporarily remove URL**.

### 5.4 Performance monitoring (set a recurring weekly check)
1. **Performance → Search results**
2. Filter **Query** = `sheer curtains mount waverley`
3. Filter **Page** = `/service-areas/mount-waverley/sheer-curtains`
4. Compare last 28 days vs. previous 28 days. Track:
   - Average position (target: < 5 within 21 days, < 3 within 60 days)
   - Impressions (should rise as redirect sources de-index)
   - CTR (target: > 4% once page enters top 5)

### 5.5 Coverage / Indexing report
1. **Indexing → Pages**
2. Filter by URL containing `mount-waverley`
3. Confirm:
   - Canonical URLs appear under **Indexed**
   - Redirect sources appear under **Page with redirect** (not **Excluded by 'noindex'**, not **Soft 404**)

---

## 6. Third-party validation

- [ ] **PageSpeed Insights** — https://pagespeed.web.dev/?url=https%3A%2F%2Ftiptopblinds.com.au%2Fservice-areas%2Fmount-waverley%2Fsheer-curtains — LCP < 2.5 s, CLS < 0.1, INP < 200 ms on mobile.
- [ ] **Mobile-Friendly Test** — https://search.google.com/test/mobile-friendly
- [ ] **Bing Webmaster Tools → URL Inspection** for the same canonical URL (mirror of GSC actions).
- [ ] **Google Business Profile** — confirm Mount Waverley appears in the GBP "Service area" list (not just Clayton).

---

## 7. Acceptance criteria (sign-off)

A deploy is considered validated when:
1. All §2 schema items render in Rich Results Test with **0 errors / 0 warnings**.
2. All §1 URLs return correct canonical or redirect behaviour.
3. §5.2 indexing requests are **Submitted** (no errors).
4. §5.3 confirms no redirect source ranks separately.
5. After 21 days, §5.4 query position for `sheer curtains mount waverley` is **≤ 5**.

---

## 8. Re-running this checklist for other suburbs

Replace **all** instances of `mount-waverley` / `Mount Waverley` / `3149` / suburb coordinates with the target suburb. The schema, redirect, and sitemap patterns are identical for any suburb listed in `src/data/suburbCoordinates.ts`.

Priority suburbs to roll out next: Glen Waverley, Wheelers Hill, Chadstone, Toorak, Brighton, Hawthorn.
