# Technical SEO Batch 4: Thin Pages and Suburb Hubs

## Scope
Expand copy only within the existing page layouts and components. Preserve the current visual design, tracking, forms, interactions, and lead-capture behaviour. Do not publish.

## Six thin pages
- **Projects:** expand the introduction, retain one H1, add useful H2-led context, keep every verified project card/link with a concise project summary, and strengthen the existing free measure and quote call to action.
- **Blog:** add a practical introduction and topic groupings for indoor blinds, curtains, shutters, outdoor blinds and awnings, and motorisation. Each grouping will link only to relevant posts that already exist.
- **Contact:** add the verified Clayton showroom address, hours and phone number; explain the free measure and quote process step by step; state the Melbourne service coverage; add a short FAQ; and retain/complete the existing LocalBusiness structured data.
- **Blinds and curtains category pages:** add made-to-measure guidance, explain who each listed type suits, link to every available product page, explain the benefit of the Clayton factory, and add a short visible FAQ with matching FAQPage structured data.
- **Service areas:** expand the introduction, group the 45 existing hubs into south-east, bayside, inner east and Mornington Peninsula sections, explain the free measure process, retain the CTA, and shorten the route title to 60 characters or fewer.
- Measure the rendered editorial copy for these six routes before and after, targeting at least 350 words per route without counting navigation or unrelated shared layout copy.

## Forty-five suburb hubs
- Add complete suburb-centre coordinates where the current coordinate file is incomplete, then calculate a rounded approximate road distance from the Clayton showroom for each hub and display it as “about X km”.
- Generate a deterministic, genuinely local 2–3 sentence introduction for every hub using only its name, postcode, calculated distance and neighbouring suburbs.
- Add a “Popular in {Suburb}” section that links directly to existing main product pages. Vary order by area type: bayside leads with outdoor blinds and awnings; inner-east period-home areas lead with curtains, Roman blinds and shutters; south-east areas use a practical mixed order.
- Add a “Recent work nearby” card only where an existing project route supports the location or a neighbouring suburb. Use the current project title, image, summary and route rather than inventing project details.
- Replace the current broad FAQ block with exactly three suburb-specific questions covering service, showroom distance and installation timing. Answers will use only approved business facts, including free measure and quote, Clayton manufacture, the five-year workmanship warranty and the verified 7–10 working-day rush-job wording where relevant.
- Keep the LocalBusiness and Service graph, add the same three FAQs to FAQPage structured data, preserve self-canonical URLs, and remove unsupported claims from the structured data if encountered.

## Technical details
- Centralise local hub copy, area classification, nearby-project mapping, popular-product ordering and FAQs in data/helpers so all 45 pages remain consistent but distinct.
- Reuse the existing page bands, cards, buttons, typography classes and link components; no styling redesign.
- Keep all links on the canonical `https://tiptopblinds.com.au` host with no trailing slash.
- Verify every linked project, product, blog and suburb route exists.
- Validate server-rendered titles, descriptions, canonical tags and JSON-LD on representative bayside and south-east hubs.
- Run the focused word-count audit, typecheck, build diagnostics and browser checks on all six thin pages plus representative hubs.

## Assumptions
- “About X km” will be based on suburb-centre coordinates and a reproducible approximate road-distance calculation, not a promise of exact trip distance or travel time.
- Only the 45 hubs currently listed in the service-area dataset are in scope; no new suburb route will be added.
- Existing factual copy will be reused where verified, but unsupported timing, review-count or product-origin claims will not be repeated.
