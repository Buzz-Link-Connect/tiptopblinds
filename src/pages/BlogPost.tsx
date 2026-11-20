import { Link, useParams, Navigate, useSearchParams } from "@/lib/router-compat";
import { ArrowLeft, ArrowRight, Calendar, Clock, User, Share2, EyeOff } from "lucide-react";
import { useEffect, useMemo } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { blogPosts as staticPosts, getBlogPostBySlug, getRecentPosts, getRelatedPosts } from "@/data/blogPosts";
import { useDbBlogPosts, mergePosts } from "@/hooks/useDbBlogPosts";
import { seoTitle } from "@/lib/seoTitle";

// Map blog tags/categories to the most relevant product category page
const PRODUCT_LINK_MAP: { match: RegExp; path: string; label: string }[] = [
  { match: /zip\s?screen|alfresco/i, path: "/products/outdoor/zipscreens", label: "Zip Screens" },
  { match: /folding arm|retractable awning/i, path: "/products/awnings/folding-arm-awnings", label: "Folding Arm Awnings" },
  { match: /external venetian/i, path: "/products/outdoor/external-venetians", label: "External Venetians" },
  { match: /retractable roof|external roof/i, path: "/products/outdoor/external-roof-systems", label: "External Roof Systems" },
  { match: /awning|outdoor/i, path: "/products/awnings", label: "Awnings" },
  { match: /skylight/i, path: "/products/blinds/skylight-blinds", label: "Skylight Blinds" },
  { match: /shutter|plantation/i, path: "/products/shutters", label: "Plantation Shutters" },
  { match: /sheer curtain/i, path: "/products/curtains/sheer-curtains", label: "Sheer Curtains" },
  { match: /double curtain|thermal curtain/i, path: "/products/curtains/double-curtains", label: "Double Curtains" },
  { match: /roman blind/i, path: "/products/curtains/roman-blinds", label: "Roman Blinds" },
  { match: /sheer roller|sheer blind/i, path: "/products/blinds/sheer-roller-blinds", label: "Sheer Roller Blinds" },
  { match: /double roller/i, path: "/products/blinds/double-roller-blinds", label: "Double Roller Blinds" },
  { match: /blockout|blackout/i, path: "/products/blinds/blockout-blinds", label: "Blockout Blinds" },
  { match: /motoris|smart home|automation|alexa|google home/i, path: "/products/motorisation/motorised-roller-blinds", label: "Motorised Blinds" },
  { match: /roller blind/i, path: "/products/blinds/roller-blinds", label: "Roller Blinds" },
  { match: /curtain/i, path: "/products/curtains/sheer-curtains", label: "Curtains" },
  { match: /blind/i, path: "/products/blinds/roller-blinds", label: "Blinds" },
];

function getProductLinkForPost(post: { tags?: string[]; category?: string; title?: string }) {
  const haystack = [post.title, post.category, ...(post.tags || [])].filter(Boolean).join(" ");
  return PRODUCT_LINK_MAP.find((entry) => entry.match.test(haystack)) || null;
}

const BlogPost = () => {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const asPublic = searchParams.get("as") === "public";
  const { posts: dbPosts, loading: dbLoading } = useDbBlogPosts();
  const allPosts = useMemo(() => mergePosts(staticPosts, dbPosts as any), [dbPosts]);
  // A static post flagged as an editorial replacement takes precedence over the DB post with the same slug.
  const staticReplacement = slug ? staticPosts.find((p) => p.slug === slug && p.editorialReplacement) : undefined;
  const dbMatch = slug && !staticReplacement ? (dbPosts.find((p) => p.slug === slug)) : undefined;
  // Simulate what an anonymous visitor would see: hide drafts/archived/future-scheduled DB posts
  const publiclyVisible = !dbMatch || (dbMatch.status === "scheduled" && new Date(dbMatch.publishAtRaw) <= new Date());
  const blockedFromPublic = asPublic && dbMatch && !publiclyVisible;
  const post = blockedFromPublic ? undefined : (dbMatch || (slug ? getBlogPostBySlug(slug) : undefined));
  const isHtmlPost = (!!dbMatch || !!post?.contentHtml) && !blockedFromPublic;
  const relatedPosts = useMemo(() => {
    const candidates = allPosts.filter((p) => p.slug !== slug);
    if (candidates.length === 0) return [];
    return getRelatedPosts(slug || '', allPosts, 3);
  }, [allPosts, slug]);

  useEffect(() => {
    if (!post) return;

    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', post.metaDescription || post.excerpt);
    }

    // Update OG tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', seoTitle(post.metaTitle || post.title));
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', post.excerpt.replace(/Tip Top Blinds/g, "Tiptop Blinds"));
    }

    const canonicalUrl = `https://tiptopblinds.com.au/blog/${post.slug}`;
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute('content', canonicalUrl);
    }

    // og:image
    const ogImageAbs = post.image.startsWith('http') ? post.image : `https://tiptopblinds.com.au${post.image}`;
    let ogImage = document.querySelector('meta[property="og:image"]');
    if (!ogImage) {
      ogImage = document.createElement('meta');
      ogImage.setAttribute('property', 'og:image');
      document.head.appendChild(ogImage);
    }
    ogImage.setAttribute('content', ogImageAbs);

    // og:type
    let ogType = document.querySelector('meta[property="og:type"]');
    if (!ogType) {
      ogType = document.createElement('meta');
      ogType.setAttribute('property', 'og:type');
      document.head.appendChild(ogType);
    }
    ogType.setAttribute('content', 'article');

    // Canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Collect all images referenced in the post body for SEO
    const bodyImageMatches = Array.from(post.content.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)).map(m => m[1]);
    const absoluteImage = (src: string) => src.startsWith('http') ? src : `https://tiptopblinds.com.au${src}`;
    const articleImages = [post.image, ...bodyImageMatches].map(absoluteImage);

    // JSON-LD for Article
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": post.title,
      "description": post.metaDescription || post.excerpt,
      "image": articleImages,
      "author": {
        "@type": "Person",
        "name": post.author
      },
      "datePublished": post.publishedAt,
      "dateModified": post.updatedAt,
      "publisher": {
        "@type": "Organization",
        "name": "Tiptop Blinds",
        "url": "https://tiptopblinds.com.au",
        "logo": {
          "@type": "ImageObject",
          "url": "https://tiptopblinds.com.au/logo.png"
        }
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `https://tiptopblinds.com.au/blog/${post.slug}`
      },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [".blog-tldr", ".blog-takeaways", "h1", "article p:first-of-type"]
      },
      "areaServed": {
        "@type": "City",
        "name": "Melbourne"
      }
    };

    // BreadcrumbList schema
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://tiptopblinds.com.au" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://tiptopblinds.com.au/blog" },
        { "@type": "ListItem", "position": 3, "name": post.title, "item": `https://tiptopblinds.com.au/blog/${post.slug}` }
      ]
    };


    const scripts: HTMLScriptElement[] = [];

    const articleScript = document.createElement('script');
    articleScript.type = 'application/ld+json';
    articleScript.id = 'blog-jsonld';
    articleScript.textContent = JSON.stringify(jsonLd);
    const existingArticle = document.getElementById('blog-jsonld');
    if (existingArticle) existingArticle.remove();
    document.head.appendChild(articleScript);
    scripts.push(articleScript);

    const breadcrumbScript = document.createElement('script');
    breadcrumbScript.type = 'application/ld+json';
    breadcrumbScript.id = 'blog-breadcrumb-jsonld';
    breadcrumbScript.textContent = JSON.stringify(breadcrumbSchema);
    const existingBreadcrumb = document.getElementById('blog-breadcrumb-jsonld');
    if (existingBreadcrumb) existingBreadcrumb.remove();
    document.head.appendChild(breadcrumbScript);
    scripts.push(breadcrumbScript);


    // FAQ schema if post has FAQs
    if (post.faqs && post.faqs.length > 0) {
      const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": post.faqs.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      };
      const faqScript = document.createElement('script');
      faqScript.type = 'application/ld+json';
      faqScript.id = 'blog-faq-jsonld';
      faqScript.textContent = JSON.stringify(faqSchema);
      const existingFaq = document.getElementById('blog-faq-jsonld');
      if (existingFaq) existingFaq.remove();
      document.head.appendChild(faqScript);
      scripts.push(faqScript);
    }

    return () => {
      scripts.forEach(s => s.remove());
    };
  }, [post]);

  if (!post && dbLoading) {
    return <Layout><div className="min-h-[60vh]" /></Layout>;
  }
  if (blockedFromPublic) {
    return (
      <Layout>
        <section className="pt-32 pb-20 md:pt-40 min-h-[60vh]">
          <div className="container mx-auto px-6 lg:px-8 max-w-2xl text-center">
            <EyeOff className="w-12 h-12 mx-auto mb-6 text-muted-foreground" />
            <span className="label-uppercase block mb-4">Public Preview</span>
            <h1 className="heading-section text-foreground mb-4">Hidden from the public</h1>
            <p className="text-body mb-8">
              This post would not be visible to visitors right now. Status is <strong>{dbMatch?.status}</strong>
              {dbMatch?.status === "scheduled" && new Date(dbMatch.publishAtRaw) > new Date() && (
                <> and is scheduled to go live on{" "}
                  <strong>{new Date(dbMatch.publishAtRaw).toLocaleString("en-AU", { dateStyle: "long", timeStyle: "short" })}</strong>
                </>
              )}.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button asChild variant="outline"><Link to={`/blog/${slug}`}>View as admin</Link></Button>
              <Button asChild><Link to="/admin/blog">Back to admin</Link></Button>
            </div>
          </div>
        </section>
      </Layout>
    );
  }
  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <Layout>
      {/* Breadcrumb */}
      <section className="pt-28 pb-4 md:pt-36 md:pb-4 bg-background border-b border-border">
        <div className="container mx-auto px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <span>/</span>
            <Link to="/blog" className="hover:text-foreground transition-colors">Blog</Link>
            <span>/</span>
            <span className="text-foreground truncate max-w-[200px]">{post.title}</span>
          </nav>
        </div>
      </section>

      {/* Article Header */}
      <section className="py-12 md:py-16 bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            {post.contentHtml && post.editorialReplacement && (
              <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground mb-4">
                <Link to="/" className="hover:underline">Home</Link> › <Link to="/blog" className="hover:underline">Blog</Link> › <span aria-current="page">{post.title}</span>
              </nav>
            )}
            <span className="label-uppercase text-accent mb-4 block">{post.category}</span>
            <h1 className="heading-display text-foreground mb-6">
              {post.title}
            </h1>
            <p className="text-body-lg mb-8">
              {post.excerpt}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <User className="w-4 h-4" />
                {post.author}
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {new Date(post.publishedAt).toLocaleDateString('en-AU', { 
                  day: 'numeric', 
                  month: 'long', 
                  year: 'numeric' 
                })}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {post.readTime} min read
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            {/* Featured Image — show full natural ratio, never cropped */}
            <div className="bg-muted rounded-sm overflow-hidden mb-12 flex items-center justify-center">
              {(() => {
                const hasResponsiveVariants =
                  post.image.startsWith('/blog/') &&
                  !post.image.startsWith('/blog/curtain-images/');
                return (
                  <picture className="w-full">
                    {hasResponsiveVariants && post.image.endsWith('.jpg') && (
                      <source srcSet={post.image.replace(/\.jpg$/, '.webp')} type="image/webp" />
                    )}
                    {hasResponsiveVariants && post.image.endsWith('.webp') && (
                      <source
                        type="image/webp"
                        sizes="(min-width: 1024px) 768px, 100vw"
                        srcSet={[640, 1024, 1600]
                          .map(w => `${post.image.replace(/\.webp$/, `-${w}w.webp`)} ${w}w`)
                          .join(', ')}
                      />
                    )}
                    <img loading="eager"
                      src={post.image}
                      alt={post.title}
                      fetchPriority="high"
                      decoding="async"
                      className="w-full h-auto max-h-[80vh] object-contain mx-auto block"
                    />
                  </picture>
                );
              })()}
            </div>

            {/* Content */}
            <article className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-foreground prose-h2:heading-section prose-p:text-body prose-a:text-accent hover:prose-a:underline prose-img:rounded-sm prose-img:my-8">
              {isHtmlPost ? (
                <div
                  className="buzzlink-content"
                  dangerouslySetInnerHTML={{ __html: (post as any).contentHtml || post.content }}
                />
              ) : (
              <>
              {(() => {
                let imageCount = 0;
                // Pre-process: group consecutive markdown table lines into one synthetic line
                const rawLines = post.content.split('\n');
                const lines: string[] = [];
                for (let i = 0; i < rawLines.length; i++) {
                  const line = rawLines[i];
                  const t = line.trim();
                  const isTableRow = t.startsWith('|') && t.endsWith('|');
                  if (isTableRow) {
                    const block: string[] = [t];
                    while (i + 1 < rawLines.length) {
                      const nt = rawLines[i + 1].trim();
                      if (nt.startsWith('|') && nt.endsWith('|')) {
                        block.push(nt);
                        i++;
                      } else break;
                    }
                    if (block.length >= 2) {
                      lines.push('@@TABLE@@' + JSON.stringify(block));
                      continue;
                    }
                    block.forEach(b => lines.push(b));
                    continue;
                  }
                  lines.push(line);
                }
                return lines.map((paragraph, index) => {
                const trimmed = paragraph.trim();
                if (trimmed === '') return null;

                // Markdown table block
                if (trimmed.startsWith('@@TABLE@@')) {
                  const rows: string[] = JSON.parse(trimmed.slice('@@TABLE@@'.length));
                  const parseRow = (row: string) =>
                    row.replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
                  const header = parseRow(rows[0]);
                  const bodyRows = rows.slice(2).map(parseRow);
                  return (
                    <div key={index} className="my-8 overflow-x-auto border border-border rounded-sm">
                      <table className="w-full text-left border-collapse">
                        <thead className="bg-secondary">
                          <tr>
                            {header.map((h, hi) => (
                              <th key={hi} className="p-3 md:p-4 text-sm font-semibold text-foreground border-b border-border">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {bodyRows.map((r, ri) => (
                            <tr key={ri} className="border-t border-border">
                              {r.map((c, ci) => (
                                <td key={ci} className="p-3 md:p-4 text-sm text-body align-top">
                                  {c}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }

                // Image: ![alt](url)
                const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
                if (imgMatch) {
                  const alt = imgMatch[1] || post.title;
                  const src = imgMatch[2];
                  const isFirstImage = imageCount === 0;
                  imageCount += 1;
                  // Skip variant sources for curtain-images (no pre-generated siblings)
                  const hasVariants = src.startsWith('/blog/') && !src.startsWith('/blog/curtain-images/');
                  const webpFromJpg = hasVariants && src.endsWith('.jpg')
                    ? src.replace(/\.jpg$/, '.webp')
                    : null;
                  const responsiveBase = hasVariants && src.endsWith('.webp')
                    ? src.replace(/\.webp$/, '')
                    : (webpFromJpg ? webpFromJpg.replace(/\.webp$/, '') : null);
                  const webpSrcSet = responsiveBase
                    ? [640, 1024, 1600].map(w => `${responsiveBase}-${w}w.webp ${w}w`).join(', ')
                    : null;
                  return (
                    <figure
                      key={index}
                      className="group my-8 md:my-12 -mx-4 sm:mx-0 sm:rounded-md overflow-hidden bg-muted shadow-[0_8px_30px_-12px_hsl(var(--foreground)/0.18)] ring-1 ring-border/40"
                      itemScope
                      itemType="https://schema.org/ImageObject"
                    >
                      <div className="relative overflow-hidden bg-muted">
                        <picture>
                          {webpSrcSet && (
                            <source
                              type="image/webp"
                              sizes="(min-width: 1024px) 768px, 100vw"
                              srcSet={webpSrcSet}
                            />
                          )}
                          {webpFromJpg && !webpSrcSet && (
                            <source srcSet={webpFromJpg} type="image/webp" />
                          )}
                          <img
                            src={src}
                            alt={alt}
                            width={1600}
                            height={1067}
                            loading={isFirstImage ? "eager" : "lazy"}
                            fetchPriority={isFirstImage ? "high" : "auto"}
                            decoding="async"
                            itemProp="contentUrl"
                            className="w-full h-auto object-contain transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]"
                          />
                        </picture>
                      </div>
                      {alt && alt !== post.title && (
                        <figcaption
                          className="px-4 sm:px-5 py-3 text-xs sm:text-sm text-muted-foreground bg-background/60 border-t border-border/40 italic"
                          itemProp="caption"
                        >
                          {alt}
                        </figcaption>
                      )}
                      <meta itemProp="description" content={alt} />
                    </figure>
                  );
                }

                // YouTube embed: @[youtube](VIDEO_ID) or @[youtube-short](VIDEO_ID)
                const ytMatch = trimmed.match(/^@\[(youtube|youtube-short)\]\(([^)]+)\)$/);
                if (ytMatch) {
                  const isShort = ytMatch[1] === "youtube-short";
                  const videoId = ytMatch[2];
                  const embedParams = `rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&controls=0&showinfo=0&autoplay=1&mute=1&loop=1&playlist=${videoId}`;
                  return (
                    <div
                      key={index}
                      className={`relative my-8 mx-auto rounded-sm overflow-hidden bg-black ${isShort ? "max-w-[280px] sm:max-w-[320px] aspect-[9/16]" : "w-full aspect-video"}`}
                    >
                      <iframe
                        src={`https://www.youtube.com/embed/${videoId}?${embedParams}`}
                        title={`${post.title} – video`}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0 w-full h-full border-0"
                      />
                      {/* Occlude YouTube burnt-in title and bottom chrome */}
                      <div className="pointer-events-none absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-black/90 via-black/40 to-transparent z-10" />
                      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />
                    </div>
                  );
                }

                if (trimmed.startsWith('## ')) {
                  return (
                    <h2 key={index} className="heading-section text-foreground mt-12 mb-6">
                      {trimmed.replace('## ', '')}
                    </h2>
                  );
                }
                if (trimmed.startsWith('### ')) {
                  return (
                    <h3 key={index} className="font-serif text-xl font-medium text-foreground mt-8 mb-4">
                      {trimmed.replace('### ', '')}
                    </h3>
                  );
                }
                if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
                  return (
                    <p key={index} className="font-semibold text-foreground mb-4">
                      {trimmed.replace(/\*\*/g, '')}
                    </p>
                  );
                }
                if (trimmed.startsWith('> ')) {
                  return (
                    <blockquote
                      key={index}
                      className="my-10 md:my-12 pl-6 md:pl-8 border-l-2 border-accent italic font-serif text-xl md:text-2xl leading-relaxed text-foreground/90"
                    >
                      {trimmed.replace(/^>\s+/, '')}
                    </blockquote>
                  );
                }
                if (trimmed.startsWith('- ')) {
                  return (
                    <li key={index} className="text-body ml-6 mb-2">
                      {trimmed.replace('- ', '')}
                    </li>
                  );
                }

                // Render inline links and bold within paragraphs
                const renderInlineMarkdown = (text: string) => {
                  const parts: React.ReactNode[] = [];
                  const regex = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
                  let lastIndex = 0;
                  let match;
                  while ((match = regex.exec(text)) !== null) {
                    if (match.index > lastIndex) {
                      parts.push(text.slice(lastIndex, match.index));
                    }
                    if (match[1] && match[2]) {
                      const href = match[2].startsWith('/') ? match[2] : match[2];
                      parts.push(
                        <a key={match.index} href={href} className="text-accent hover:underline" target={href.startsWith('/') ? undefined : '_blank'} rel={href.startsWith('/') ? undefined : 'noopener noreferrer'}>
                          {match[1]}
                        </a>
                      );
                    } else if (match[3]) {
                      parts.push(<strong key={match.index}>{match[3]}</strong>);
                    }
                    lastIndex = match.index + match[0].length;
                  }
                  if (lastIndex < text.length) {
                    parts.push(text.slice(lastIndex));
                  }
                  return parts.length > 0 ? parts : text;
                };

                return (
                  <p key={index} className="text-body mb-6">
                    {renderInlineMarkdown(trimmed)}
                  </p>
                );
                });
              })()}
              </>
              )}
            </article>


            {/* Tags */}
            <div className="mt-12 pt-8 border-t border-border">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span 
                    key={tag}
                    className="px-3 py-1 bg-secondary text-sm text-muted-foreground rounded-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Share */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="text-sm text-muted-foreground">Share this article:</span>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`https://tiptopblinds.com.au/blog/${post.slug}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
                aria-label="Share on Facebook"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(`https://tiptopblinds.com.au/blog/${post.slug}`)}&text=${encodeURIComponent(post.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
                aria-label="Share on X (Twitter)"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://tiptopblinds.com.au/blog/${post.slug}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
                aria-label="Share on LinkedIn"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <Button 
                variant="premiumOutline" 
                size="sm"
                onClick={() => navigator.clipboard.writeText(`https://tiptopblinds.com.au/blog/${post.slug}`)}
              >
                <Share2 className="w-4 h-4 mr-2" />
                Copy Link
              </Button>
            </div>

            {/* Back to Blog */}
            <div className="mt-12">
              <Button asChild variant="premiumOutline">
                <Link to="/blog">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Blog
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="section-padding bg-secondary">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="heading-section text-foreground mb-4">
                You may also like
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost) => {
                const product = getProductLinkForPost(relatedPost);
                return (
                  <article
                    key={relatedPost.slug}
                    className="group bg-background rounded-sm overflow-hidden flex flex-col"
                  >
                    <Link to={`/blog/${relatedPost.slug}`} className="block aspect-video bg-muted overflow-hidden">
                      <img loading="lazy" decoding="async"
                        src={relatedPost.image}
                        alt={relatedPost.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </Link>
                    <div className="p-6 flex flex-col flex-1">
                      <span className="label-uppercase text-accent text-xs">{relatedPost.category}</span>
                      <Link to={`/blog/${relatedPost.slug}`}>
                        <h3 className="font-serif text-lg font-medium text-foreground mt-2 mb-3 hover:text-accent transition-colors">
                          {relatedPost.title}
                        </h3>
                      </Link>
                      <div className="mt-auto pt-2 flex flex-col gap-2 border-t border-border/60">
                        <Link
                          to={`/blog/${relatedPost.slug}`}
                          className="text-accent text-sm flex items-center hover:translate-x-0.5 transition-transform"
                        >
                          Read article
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                        {product && (
                          <Link
                            to={product.path}
                            className="text-foreground/80 hover:text-accent text-sm flex items-center transition-colors"
                          >
                            Explore {product.label}
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section text-primary-foreground mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Book a free consultation with our experts and bring your window furnishing ideas to life.
          </p>
          <Button asChild variant="brass" size="xl" className="max-w-full px-4 sm:px-10">
            <Link to="/contact">
              Book Free Consultation
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default BlogPost;
