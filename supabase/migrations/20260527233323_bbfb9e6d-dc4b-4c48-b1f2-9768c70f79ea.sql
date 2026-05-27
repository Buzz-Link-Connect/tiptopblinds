CREATE OR REPLACE FUNCTION public._blog_gallery_block(images jsonb)
RETURNS text
LANGUAGE plpgsql
IMMUTABLE
SET search_path = public
AS $$
DECLARE
  out text := '<h2>More inspiration from Melbourne homes</h2>';
  item jsonb;
BEGIN
  FOR item IN SELECT * FROM jsonb_array_elements(images) LOOP
    out := out
      || '<figure class="blog-figure">'
      || '<img src="' || (item->>'src') || '" alt="' || replace(item->>'alt', '"', '&quot;') || '" loading="lazy" decoding="async" />'
      || '<figcaption>' || (item->>'alt') || '</figcaption>'
      || '</figure>';
  END LOOP;
  RETURN out;
END;
$$;

DO $$
DECLARE
  r record;
  gallery text;
  cta_marker text := '<h2>Talk to Tiptop Blinds';
  pos int;
BEGIN
  FOR r IN SELECT slug, content_html FROM public.blog_posts LOOP
    IF position('blog-figure' in r.content_html) > 0 THEN
      CONTINUE;
    END IF;

    gallery := CASE r.slug
      WHEN 'sheer-curtains-melbourne' THEN public._blog_gallery_block('[
        {"src":"/blog/winter-warmth/mounteliza-5.jpg","alt":"Sheer curtains softly filtering light in a Mount Eliza Melbourne home"},
        {"src":"/blog/winter-warmth/p8318914.jpg","alt":"Sheer curtains layered behind blockout curtains — closed view"},
        {"src":"/blog/winter-warmth/liberty-7.jpg","alt":"Soft luxurious sheer drapery in a Melbourne living area"}
      ]'::jsonb)
      WHEN 'do-sheer-curtains-give-privacy' THEN public._blog_gallery_block('[
        {"src":"/blog/winter-warmth/mounteliza-5.jpg","alt":"Sheer curtains providing daytime privacy in a Mount Eliza home"},
        {"src":"/blog/winter-warmth/p8318927.jpg","alt":"Sheer behind a blockout curtain — open daytime view"},
        {"src":"/blog/winter-warmth/p8318914.jpg","alt":"Sheer behind a blockout curtain — closed evening view"}
      ]'::jsonb)
      WHEN 'sheer-curtains-over-roller-blinds' THEN public._blog_gallery_block('[
        {"src":"/blog/blog-rs2-berwick-25.jpg","alt":"Sheer curtains layered over roller blinds in a Melbourne living room"},
        {"src":"/blog/blog-rs2-mteliza-35.jpg","alt":"Roller blinds with sheer curtains in a Mount Eliza bedroom"},
        {"src":"/blog/winter-warmth/mounteliza-25.jpg","alt":"Sheer in front of a blockout curtain — a popular layered look"}
      ]'::jsonb)
      WHEN 'layer-sheer-blockout-curtains' THEN public._blog_gallery_block('[
        {"src":"/blog/winter-warmth/mounteliza-25.jpg","alt":"Double curtain setup with sheer in front and blockout behind"},
        {"src":"/blog/winter-warmth/p8318914.jpg","alt":"Blockout in front with sheer behind — closed for warmth"},
        {"src":"/blog/winter-warmth/liberty-7.jpg","alt":"Soft luxurious drapery with hidden blockout lining"}
      ]'::jsonb)
      WHEN 'blockout-curtains-melbourne' THEN public._blog_gallery_block('[
        {"src":"/blog/winter-warmth/wellington-004.jpg","alt":"Wall-to-wall blockout curtains in a modern Melbourne living area"},
        {"src":"/blog/winter-warmth/ercildoune-021.jpg","alt":"Luxurious full-width blockout curtains in a Melbourne home"},
        {"src":"/blog/winter-warmth/stkilda-14.jpg","alt":"St Kilda East residence with blockout curtains closed for warmth"}
      ]'::jsonb)
      WHEN 'blockout-vs-sheer-curtains' THEN public._blog_gallery_block('[
        {"src":"/blog/winter-warmth/wellington-004.jpg","alt":"Blockout curtains in a modern Melbourne living area"},
        {"src":"/blog/winter-warmth/mounteliza-5.jpg","alt":"Sheer curtains in a Mount Eliza Melbourne home"},
        {"src":"/blog/winter-warmth/mounteliza-25.jpg","alt":"Sheer paired with blockout — the best of both"}
      ]'::jsonb)
      WHEN 'custom-curtains-cost-melbourne' THEN public._blog_gallery_block('[
        {"src":"/blog/winter-warmth/ercildoune-021.jpg","alt":"Custom-made floor-to-ceiling curtains in a Melbourne home"},
        {"src":"/blog/winter-warmth/telford-28.jpg","alt":"Decorative custom drapery with blockout lining in a Telford home"},
        {"src":"/blog/winter-warmth/hawthorn-20.jpg","alt":"Hawthorn East home with custom floor-length blockout curtains"}
      ]'::jsonb)
      WHEN 'best-curtains-for-winter' THEN public._blog_gallery_block('[
        {"src":"/blog/winter-warmth/berwick-16.jpg","alt":"Berwick home with blockout curtains creating an insulating winter barrier"},
        {"src":"/blog/winter-warmth/mounteliza-24.jpg","alt":"Floor-to-ceiling blockout curtains keeping a Melbourne home warm"},
        {"src":"/blog/winter-warmth/telford-26.jpg","alt":"Blockout curtains in a Telford Melbourne home reducing heat loss"}
      ]'::jsonb)
      WHEN 'roman-blinds-melbourne' THEN public._blog_gallery_block('[
        {"src":"/blog/winter-warmth/wellington-012.jpg","alt":"Roman blinds with blockout lining in a Wellington Melbourne home"},
        {"src":"/blog/winter-warmth/ercildoune-004.jpg","alt":"Light-filled Melbourne home interior with elegant window furnishings"},
        {"src":"/blog/winter-warmth/liberty-52.jpg","alt":"Roman blinds paired with curtains for a layered Melbourne look"}
      ]'::jsonb)
      WHEN 'soft-vs-classic-roman-blinds' THEN public._blog_gallery_block('[
        {"src":"/blog/winter-warmth/wellington-012.jpg","alt":"Classic Roman blinds with crisp horizontal folds"},
        {"src":"/blog/winter-warmth/liberty-52.jpg","alt":"Soft-fold Roman blinds paired with curtains"},
        {"src":"/blog/winter-warmth/ercildoune-004.jpg","alt":"Roman blinds in a light-filled Melbourne living area"}
      ]'::jsonb)
      WHEN 'are-roman-blinds-good-insulation' THEN public._blog_gallery_block('[
        {"src":"/blog/winter-warmth/wellington-012.jpg","alt":"Roman blinds with blockout lining trapping warm air at the window"},
        {"src":"/blog/winter-warmth/berwick-16.jpg","alt":"Layered window treatments improving winter insulation"},
        {"src":"/blog/winter-warmth/telford-26.jpg","alt":"Thermal window furnishings in a Telford Melbourne home"}
      ]'::jsonb)
      WHEN 'roman-blinds-vs-roller-blinds' THEN public._blog_gallery_block('[
        {"src":"/blog/winter-warmth/wellington-012.jpg","alt":"Roman blinds — soft, tailored, fabric-folded look"},
        {"src":"/blog/winter-warmth/regent-9.jpg","alt":"Roller blind — clean, minimal, modern look"},
        {"src":"/blog/blog-rs2-berwick-25.jpg","alt":"Roller blinds in a modern Melbourne living room"}
      ]'::jsonb)
      WHEN 'choosing-roller-blinds-for-a-melbourne-bedroom' THEN public._blog_gallery_block('[
        {"src":"/blog/blog-rs2-mteliza-35.jpg","alt":"Roller blinds with sheer curtains in a Mount Eliza bedroom"},
        {"src":"/blog/winter-warmth/regent-9.jpg","alt":"Blockout roller blind in a Regent Street Melbourne bedroom"},
        {"src":"/blog/blog-rs2-stkilda-8.jpg","alt":"St Kilda East roller blind installation"}
      ]'::jsonb)
      WHEN 'discover-roller-blinds-costs-in-melbourne-2026-price-guide' THEN public._blog_gallery_block('[
        {"src":"/blog/blog-rs2-berwick-19.jpg","alt":"Double roller blinds in a modern Berwick Melbourne home"},
        {"src":"/blog/blog-rs2-telford-1.jpg","alt":"Telford roller blinds in a Melbourne living space"},
        {"src":"/blog/winter-warmth/regent-9.jpg","alt":"Blockout roller blind in a Regent Street Melbourne home"}
      ]'::jsonb)
      ELSE public._blog_gallery_block('[
        {"src":"/blog/winter-warmth/ercildoune-004.jpg","alt":"Light-filled Melbourne home interior"},
        {"src":"/blog/winter-warmth/wellington-004.jpg","alt":"Modern Melbourne living area with premium window furnishings"},
        {"src":"/blog/winter-warmth/mounteliza-5.jpg","alt":"Sheer curtains in a Mount Eliza Melbourne home"}
      ]'::jsonb)
    END;

    pos := position(cta_marker in r.content_html);
    IF pos > 0 THEN
      UPDATE public.blog_posts
      SET content_html = substring(r.content_html from 1 for pos - 1)
                       || gallery
                       || substring(r.content_html from pos),
          updated_at = now()
      WHERE slug = r.slug;
    ELSE
      UPDATE public.blog_posts
      SET content_html = r.content_html || gallery,
          updated_at = now()
      WHERE slug = r.slug;
    END IF;
  END LOOP;
END $$;

DROP FUNCTION IF EXISTS public._blog_gallery_block(jsonb);

-- Also bump featured images that pointed to small portrait thumbnails over
-- to the matching landscape lifestyle photo so the hero never looks cropped.
UPDATE public.blog_posts SET featured_image = '/blog/winter-warmth/mounteliza-5.jpg'    WHERE slug = 'sheer-curtains-melbourne'              AND featured_image LIKE '/blog/curtain-images/%';
UPDATE public.blog_posts SET featured_image = '/blog/winter-warmth/p8318927.jpg'        WHERE slug = 'do-sheer-curtains-give-privacy'        AND featured_image LIKE '/blog/curtain-images/%';
UPDATE public.blog_posts SET featured_image = '/blog/blog-rs2-berwick-25.jpg'           WHERE slug = 'sheer-curtains-over-roller-blinds'     AND featured_image LIKE '/blog/curtain-images/%';
UPDATE public.blog_posts SET featured_image = '/blog/winter-warmth/mounteliza-25.jpg'   WHERE slug = 'layer-sheer-blockout-curtains'         AND featured_image LIKE '/blog/curtain-images/%';
UPDATE public.blog_posts SET featured_image = '/blog/winter-warmth/wellington-004.jpg'  WHERE slug = 'blockout-curtains-melbourne'           AND featured_image LIKE '/blog/curtain-images/%';
UPDATE public.blog_posts SET featured_image = '/blog/winter-warmth/wellington-004.jpg'  WHERE slug = 'blockout-vs-sheer-curtains'            AND featured_image LIKE '/blog/curtain-images/%';
UPDATE public.blog_posts SET featured_image = '/blog/winter-warmth/ercildoune-021.jpg'  WHERE slug = 'custom-curtains-cost-melbourne'        AND featured_image LIKE '/blog/curtain-images/%';
UPDATE public.blog_posts SET featured_image = '/blog/winter-warmth/berwick-16.jpg'      WHERE slug = 'best-curtains-for-winter'              AND featured_image LIKE '/blog/curtain-images/%';
UPDATE public.blog_posts SET featured_image = '/blog/winter-warmth/wellington-012.jpg'  WHERE slug = 'roman-blinds-melbourne'                AND featured_image LIKE '/blog/curtain-images/%';
UPDATE public.blog_posts SET featured_image = '/blog/winter-warmth/liberty-52.jpg'      WHERE slug = 'soft-vs-classic-roman-blinds'          AND featured_image LIKE '/blog/curtain-images/%';
UPDATE public.blog_posts SET featured_image = '/blog/winter-warmth/wellington-012.jpg'  WHERE slug = 'are-roman-blinds-good-insulation'      AND featured_image LIKE '/blog/curtain-images/%';
UPDATE public.blog_posts SET featured_image = '/blog/winter-warmth/wellington-012.jpg'  WHERE slug = 'roman-blinds-vs-roller-blinds'         AND featured_image LIKE '/blog/curtain-images/%';