-- 1. Assign unique, product-correct featured images
UPDATE public.blog_posts SET featured_image = '/blog/curtain-images/01-sheer-curtains-guide.jpg' WHERE slug = 'sheer-curtains-melbourne';
UPDATE public.blog_posts SET featured_image = '/blog/curtain-images/02-sheer-privacy.jpg' WHERE slug = 'do-sheer-curtains-give-privacy';
UPDATE public.blog_posts SET featured_image = '/blog/blog-rs2-berwick-19.jpg' WHERE slug = 'choosing-roller-blinds-for-a-melbourne-bedroom';
UPDATE public.blog_posts SET featured_image = '/blog/curtain-images/03-sheer-over-roller.jpg' WHERE slug = 'sheer-curtains-over-roller-blinds';
UPDATE public.blog_posts SET featured_image = '/blog/blog-rs2-mteliza-35.jpg' WHERE slug = 'double-roller-blinds-complete-day-night-control';
UPDATE public.blog_posts SET featured_image = '/blog/curtain-images/04-layer-sheer-blockout.jpg' WHERE slug = 'layer-sheer-blockout-curtains';
UPDATE public.blog_posts SET featured_image = '/blog/blog-rs2-berwick-25.jpg' WHERE slug = 'are-custom-blinds-worth-it-in-2024';
UPDATE public.blog_posts SET featured_image = '/blog/curtain-images/05-blockout-buying-guide.jpg' WHERE slug = 'blockout-curtains-melbourne';
UPDATE public.blog_posts SET featured_image = '/blog/winter-warmth/ercildoune-004.jpg' WHERE slug = 'how-long-do-custom-blinds-take-in-melbourne';
UPDATE public.blog_posts SET featured_image = '/blog/winter-warmth/wellington-004.jpg' WHERE slug = 'blockout-vs-sheer-curtains';
UPDATE public.blog_posts SET featured_image = '/blog/blog-rs2-telford-1.jpg' WHERE slug = 'custom-blinds-cost-comparison-roller-vs-roman';
UPDATE public.blog_posts SET featured_image = '/blog/curtain-images/07-custom-curtains-cost.jpg' WHERE slug = 'custom-curtains-cost-melbourne';
UPDATE public.blog_posts SET featured_image = '/blog/curtain-images/08-winter-warmth.jpg' WHERE slug = 'best-curtains-for-winter';
UPDATE public.blog_posts SET featured_image = '/blog/curtain-images/09-roman-blinds-guide.jpg' WHERE slug = 'roman-blinds-melbourne';
UPDATE public.blog_posts SET featured_image = '/blog/curtain-images/10-soft-vs-classic-roman.jpg' WHERE slug = 'soft-vs-classic-roman-blinds';
UPDATE public.blog_posts SET featured_image = '/blog/curtain-images/11-roman-insulation.jpg' WHERE slug = 'are-roman-blinds-good-insulation';
UPDATE public.blog_posts SET featured_image = '/blog/curtain-images/12-roman-vs-roller.jpg' WHERE slug = 'roman-blinds-vs-roller-blinds';

-- 2. Reschedule to one post per day (09:00) in chronological order
UPDATE public.blog_posts SET publish_at = '2026-05-26 09:00:00+00' WHERE slug = 'sheer-curtains-melbourne';
UPDATE public.blog_posts SET publish_at = '2026-05-27 09:00:00+00' WHERE slug = 'do-sheer-curtains-give-privacy';
UPDATE public.blog_posts SET publish_at = '2026-05-28 09:00:00+00' WHERE slug = 'choosing-roller-blinds-for-a-melbourne-bedroom';
UPDATE public.blog_posts SET publish_at = '2026-05-29 09:00:00+00' WHERE slug = 'sheer-curtains-over-roller-blinds';
UPDATE public.blog_posts SET publish_at = '2026-05-30 09:00:00+00' WHERE slug = 'double-roller-blinds-complete-day-night-control';
UPDATE public.blog_posts SET publish_at = '2026-05-31 09:00:00+00' WHERE slug = 'layer-sheer-blockout-curtains';
UPDATE public.blog_posts SET publish_at = '2026-06-01 09:00:00+00' WHERE slug = 'are-custom-blinds-worth-it-in-2024';
UPDATE public.blog_posts SET publish_at = '2026-06-02 09:00:00+00' WHERE slug = 'blockout-curtains-melbourne';
UPDATE public.blog_posts SET publish_at = '2026-06-03 09:00:00+00' WHERE slug = 'how-long-do-custom-blinds-take-in-melbourne';
UPDATE public.blog_posts SET publish_at = '2026-06-04 09:00:00+00' WHERE slug = 'blockout-vs-sheer-curtains';
UPDATE public.blog_posts SET publish_at = '2026-06-05 09:00:00+00' WHERE slug = 'custom-blinds-cost-comparison-roller-vs-roman';
UPDATE public.blog_posts SET publish_at = '2026-06-06 09:00:00+00' WHERE slug = 'custom-curtains-cost-melbourne';
UPDATE public.blog_posts SET publish_at = '2026-06-07 09:00:00+00' WHERE slug = 'best-curtains-for-winter';
UPDATE public.blog_posts SET publish_at = '2026-06-08 09:00:00+00' WHERE slug = 'roman-blinds-melbourne';
UPDATE public.blog_posts SET publish_at = '2026-06-09 09:00:00+00' WHERE slug = 'soft-vs-classic-roman-blinds';
UPDATE public.blog_posts SET publish_at = '2026-06-10 09:00:00+00' WHERE slug = 'are-roman-blinds-good-insulation';
UPDATE public.blog_posts SET publish_at = '2026-06-11 09:00:00+00' WHERE slug = 'roman-blinds-vs-roller-blinds';