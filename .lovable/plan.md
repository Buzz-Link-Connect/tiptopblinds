## Audit findings (root cause of the "Oops")

1. **The Zipscreen product page is missing from `sitemap.xml`.** `/products/outdoor/zipscreens`, `/products/outdoor/alfresco-zip-screens`, `/products/outdoor/external-venetians`, and `/products/outdoor/external-roof-systems` are all absent. Google therefore cannot discover the strongest "zipscreen blinds melbourne" landing page and is forced to rank weaker pages (Awnings overview, Showroom, an old blog post) at position ~6.
2. **All unknown URLs render a soft-404 ("Oops! Page not found") at HTTP 200.** Examples confirmed live: `/zipscreen-blinds-melbourne`, `/zipscreen-blinds`, `/zip-screens-melbourne`, `/outdoor-blinds-melbourne`, `/products/outdoor-blinds/zipscreens` — all return 200 OK with the homepage's title/canonical and then a "404 / Oops! Page not found" client-side screen. Google treats this as broken/duplicate content. This is the "broken page" behaviour the client is seeing in search results.
3. **No 301 redirects exist** for legacy WordPress paths (only blog slugs are redirected).
4. **Indexed Google snippets** confirmed:
   - `/products/awnings` (ranks for the keyword via the "Save $1,000 on Zipscreen Blinds" promo banner)
   - `/showroom/` (same banner)
   - `/blog/maximizing-outdoor-living-the-alfresco-zip-screen-revolution`
   - Several `/service-areas/{suburb}/folding-arm-awnings` pages
   The actual product page (`/products/outdoor/zipscreens`) is not indexed.
5. The product page itself is well-built (Product schema, FAQ schema, canonical, ~950 lines of premium content) — it just isn't being found.

## Fix plan (priority order)

### 1. STOP the soft-404 (highest priority)
- Convert the SPA `NotFound` page into a real 404 signal: render `<meta name="robots" content="noindex">`, set the `<title>` to "Page not found | Tip Top Blinds", and surface helpful links (Zipscreen Blinds, Outdoor Blinds, Awnings, Contact) so an accidental landing still converts.
- Keep the SPA fallback (Lovable hosting requires it) but Google will now correctly drop these URLs from the index instead of showing them as broken.

### 2. Add 301-style React redirects for likely legacy URLs
Map the following old/guessed paths → `/products/outdoor/zipscreens` (using `<Navigate replace>` like `BlogRedirect`):
- `/zipscreen-blinds-melbourne`
- `/zipscreen-blinds`
- `/zip-screens-melbourne`
- `/zip-screens`
- `/outdoor-blinds-melbourne`
- `/outdoor-blinds`
- `/products/outdoor-blinds/zipscreens`
- `/products/outdoor-blinds`
- `/alfresco-blinds-melbourne` → `/products/outdoor/alfresco-zip-screens`
- `/ziptrak-blinds-melbourne` → `/products/outdoor/zipscreens`

### 3. Fix the sitemap
Add the four missing outdoor product URLs at priority `0.9` (they are top conversion pages):
```
/products/outdoor/zipscreens
/products/outdoor/alfresco-zip-screens
/products/outdoor/external-venetians
/products/outdoor/external-roof-systems
```
Also add the trailing-slash variants Google currently shows (`/showroom/` etc.) are already handled by the SPA — no action needed there.

### 4. Strengthen on-page SEO for `/products/outdoor/zipscreens`
- **Title** → `Zipscreen Blinds Melbourne | Outdoor Blinds Installed | Tip Top Blinds` (currently "Zip Screens Melbourne | Ziptrack Outdoor Blinds | Tip Top Blinds" — swap "Zip Screens" for the higher-volume "Zipscreen Blinds Melbourne").
- **Meta description** → conversion-focused, ≤155 chars: `Zipscreen blinds Melbourne — wind-rated channel-guided outdoor blinds. Custom made & installed across Melbourne. Free measure. ★4.9 (150+ reviews).`
- **H1** → ensure visible H1 reads `Zipscreen Blinds Melbourne`.
- Add `LocalBusiness` schema reference + tighten the existing `Product` schema name to "Zipscreen Blinds Melbourne".
- Inject suburb mentions (Hawthorn, Kew, Brighton, Glen Waverley, Toorak, Mt Eliza, Caulfield) inside an "Areas we install" block.
- Add an internal link block linking to: Folding Arm Awnings, External Venetians, External Roof Systems, Motorised Outdoor Blinds, and the Showroom.

### 5. Internal linking boost (anchor: "zipscreen blinds melbourne")
- Homepage outdoor section → link to `/products/outdoor/zipscreens`
- `/products/awnings` → contextual link
- `/products/outdoor/alfresco-zip-screens` → cross-link
- `/products/motorisation/motorised-outdoor-blinds` → contextual link
- All `/service-areas/{suburb}/folding-arm-awnings` templates → add a "See also: Zipscreen Blinds Melbourne" block (single shared template change).

### 6. CRO additions on the Zipscreen page
- Sticky bottom-of-screen CTA on mobile ("Get a Free Quote — (03) 9544 4999").
- Quick-quote form (Name / Phone / Suburb) above the fold, posting to existing `send-to-ghl` edge function.
- Trust strip near hero: "★4.9 from 150+ Google Reviews · 65+ years family owned · Made in Melbourne".

### 7. Content upgrades (Endless Customers style) — append to existing page
- **Price guide**: 3-tier table (Manual mesh ~$1,200 · Motorised mesh ~$1,800 · Motorised PVC + cassette ~$2,400+).
- **Pros & cons** list.
- **Comparison**: Zipscreen vs Ziptrak vs Café Blinds (table).
- **FAQ expansion**: wind ratings, warranty, lead time, motor brands (Somfy/Acmeda), pet/kid safety.
- **Installation timeline**: Free measure → quote (24–48h) → manufacture (3–4 weeks) → installation (½ day).
- **Best use cases**: alfresco, pergola, pool fencing, west-facing windows.

### 8. Google Search Console actions (delivered as a checklist)
- Resubmit `sitemap.xml`.
- Use **URL Inspection** → **Request Indexing** for `/products/outdoor/zipscreens` and `/products/outdoor/alfresco-zip-screens`.
- Use **Removals → Outdated content** for any indexed soft-404 path.

### 9. 30 / 60 / 90-day roadmap
- **0–30 days**: ship items 1–6, request indexing, expect soft-404 errors to clear and the product page to enter the index.
- **30–60 days**: monitor GSC impressions for "zipscreen blinds melbourne"; expect movement from page 6 → page 2–3 once the proper landing page is indexed and internally linked.
- **60–90 days**: publish 3 of these long-tail blog posts and link them back with anchor "zipscreen blinds melbourne":
  1. *Zipscreen vs Ziptrak: Which is better for Melbourne homes?*
  2. *How much do zipscreen blinds cost in Melbourne (2026 price guide)*
  3. *Best motorised outdoor blinds for Melbourne pergolas*
  4. *Wind ratings explained: choosing zipscreen blinds for coastal Melbourne suburbs*
  5. *Zipscreen installation timeline: from measure to install*

## Technical change list

- `src/pages/NotFound.tsx` — add noindex meta, real 404 title, helpful links.
- `src/components/AnimatedRoutes.tsx` — add 10 redirect routes (lazy `Navigate` wrappers) for the legacy paths above, before the catch-all `*`.
- `public/sitemap.xml` — add the 4 missing outdoor product URLs.
- `src/pages/ZipScreensPage.tsx` — update title/meta/H1, add suburb block, internal links, sticky mobile CTA, quick-quote form, price/comparison/FAQ/timeline/use-case sections.
- `src/pages/Index.tsx`, `src/pages/AwningsPage.tsx`, `src/pages/AlfrescoZipScreensPage.tsx`, `src/pages/MotorisedOutdoorBlindsPage.tsx`, `src/components/suburb-templates/SuburbAwningsTemplate.tsx` — add internal links with the target anchor text.

No backend, schema, or auth changes required.

Once approved I will implement steps 1–7 in code, regenerate the sitemap, and hand back the GSC checklist for step 8.