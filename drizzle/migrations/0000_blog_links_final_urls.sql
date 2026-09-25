UPDATE public.blog_posts
SET content_html = replace(replace(replace(content_html,
  'href="https://www.tiptopblinds.com.au/motorised-roller-blinds/"', 'href="/products/motorisation/motorised-roller-blinds"'),
  'href="/roller-blinds"', 'href="/products/blinds/roller-blinds"'),
  'href="/double-roller-blinds"', 'href="/products/blinds/double-roller-blinds"')
WHERE slug IN ('how-to-clean-roller-blinds','discover-roller-blinds-costs-in-melbourne-2026-price-guide','choosing-roller-blinds-for-a-melbourne-bedroom');