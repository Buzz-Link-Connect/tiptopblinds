import { useEffect } from "react";
import { Link, useParams, Navigate } from "@/lib/router-compat";
import { ArrowRight, Check } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import VideoPlaceholder from "@/components/VideoPlaceholder";
import LazyImage from "@/components/LazyImage";
import type { ResponsivePicture } from "@/components/ResponsiveImage";
import { getProductBySlug } from "@/data/products";
import { applySeoMeta } from "@/lib/seoMeta";
import { CATEGORY_EDITORIAL, CATEGORY_SEO } from "@/data/categorySeo";
import { consolidatedUrl } from "@/lib/consolidatedUrls";
import BlindsCustomGuideSections from "@/components/blinds/BlindsCustomGuideSections";
import RecentProjects from "@/components/RecentProjects";


// Product gallery images
import rollerBlindsImg from "@/assets/products/roller-blinds.jpg?responsive";
import venetianBlindsImg from "@/assets/products/venetian-blinds.jpg?responsive";
import romanBlindsImg from "@/assets/products/roman-blinds.jpg?responsive";
import sheerCurtainsImg from "@/assets/products/sheer-curtains.jpg?responsive";
import plantationShuttersImg from "@/assets/products/plantation-shutters.jpg?responsive";
import foldingArmAwningImg from "@/assets/products/folding-arm-awning.jpg?responsive";

const productGalleryImages: Record<string, ResponsivePicture[]> = {
  blinds: [rollerBlindsImg, venetianBlindsImg, romanBlindsImg],
  curtains: [sheerCurtainsImg, romanBlindsImg, rollerBlindsImg],
  shutters: [plantationShuttersImg, venetianBlindsImg, sheerCurtainsImg],
  awnings: [foldingArmAwningImg, plantationShuttersImg, venetianBlindsImg],
};

const ProductCategory = () => {
  const { category } = useParams();
  
  const product = category ? getProductBySlug(category) : undefined;
  
  if (!product) {
    return <Navigate to="/products" replace />;
  }

  const galleryImages = productGalleryImages[category || ""] || [];
  const isAwningsPage = category === "awnings";
  void isAwningsPage;
  const editorial = CATEGORY_EDITORIAL[product.slug];

  const canonicalUrl = `https://tiptopblinds.com.au/products/${category}`;
  const heroImageSrc = typeof product.image === "string" ? product.image : (product.image as any)?.img?.src ?? "";
  const absoluteImage = heroImageSrc.startsWith("http")
    ? heroImageSrc
    : heroImageSrc ? `https://tiptopblinds.com.au${heroImageSrc}` : undefined;

  const pageJsonLd = (() => {
    const collectionLd = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${product.name} | Tiptop Blinds`,
      description: product.description,
      url: canonicalUrl,
      isPartOf: {
        "@type": "WebSite",
        name: "Tiptop Blinds",
        url: "https://tiptopblinds.com.au",
      },
      about: {
        "@type": "Organization",
        name: "Tiptop Blinds",
        url: "https://tiptopblinds.com.au",
      },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: product.subProducts.map((sp, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: sp.name,
          url: consolidatedUrl(`https://tiptopblinds.com.au/products/${product.slug}/${sp.slug}`),
        })),
      },
    };
    // Blinds FAQs render (and emit FAQPage) once, inside BlindsCustomGuideSections.
    const faqLd = editorial && category !== "blinds" ? {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: editorial.faq.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    } : undefined;
    const breadcrumbLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://tiptopblinds.com.au" },
        { "@type": "ListItem", position: 2, name: "Products", item: "https://tiptopblinds.com.au/products" },
        { "@type": "ListItem", position: 3, name: product.name, item: canonicalUrl },
      ],
    };
    return [collectionLd, breadcrumbLd, ...(faqLd ? [faqLd] : [])];
  })();

  useEffect(() => {
    const seo = CATEGORY_SEO[product.slug];
    const seoTitle = seo?.title ?? `${product.name} | Tiptop Blinds`;
    const desc = seo?.description ?? product.description.slice(0, 155);
    const cleanupSeo = applySeoMeta({
      title: seoTitle,
      description: desc,
      canonicalUrl,
      ogTitle: seoTitle,
      ogDescription: desc,
      ogUrl: canonicalUrl,
      ogType: "website",
      ogImage: absoluteImage,
    });

    return cleanupSeo;
  }, [product, canonicalUrl, absoluteImage]);

  return (
    <Layout>
      <script suppressHydrationWarning type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }} />
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0">
          <img loading="eager" fetchPriority="high" decoding="async"
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/60" />
        </div>
        
        <div className="container relative z-10 mx-auto px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="label-uppercase text-accent block mb-4">
              Our Products
            </span>
            <h1 className="heading-display text-primary-foreground mb-6">
              {category === "blinds" ? "Blinds Melbourne" : product.name}
            </h1>
            <p className="text-xl text-primary-foreground/80">
              {product.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <p className="text-body-lg mb-8">
                {product.description}
              </p>
              {editorial && (
                <div className="space-y-5 text-body mb-12">
                  {editorial.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              )}
              
              <h2 className="heading-subsection text-foreground mb-6">
                Key Benefits
              </h2>
              <ul className="space-y-4 mb-12">
                {product.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center mr-3 mt-0.5">
                      <Check className="w-3 h-3 text-accent" />
                    </span>
                    <span className="text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>

              {/* Video Placeholder */}
              <div className="mb-12">
                <h2 className="heading-subsection text-foreground mb-6">
                  Why Choose Our {product.name}?
                </h2>
                <VideoPlaceholder 
                  title={`Discover the Benefits of ${product.name}`}
                  description={`Watch our video guide to learn about the features, styles, and customisation options available for our premium ${product.name.toLowerCase()}.`}
                />
              </div>

              <h2 className="heading-subsection text-foreground mb-6">
                Explore Our {product.name} Range
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                {product.subProducts.map((subProduct) => (
                  <Link
                    key={subProduct.slug}
                    to={consolidatedUrl(`/products/${product.slug}/${subProduct.slug}`)}
                    className="group p-4 bg-secondary rounded-sm hover:bg-secondary/80 transition-colors"
                    {...(product.slug === "blinds" && subProduct.slug === "roller-blinds" ? { "aria-label": "Roller blinds Melbourne" } : {})}
                  >
                    <span className="font-medium text-foreground group-hover:text-accent transition-colors flex items-center justify-between mb-2">{subProduct.name}<ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" /></span>
                    <span className="text-sm text-muted-foreground">{subProduct.description}</span>
                  </Link>
                ))}
              </div>

              {editorial && category !== "blinds" && (
                <div className="mb-12">
                  <h2 className="heading-subsection text-foreground mb-6">Common Questions About {product.name}</h2>
                  <div className="space-y-6">
                    {editorial.faq.map((faq) => <div key={faq.question}><h3 className="font-serif text-lg font-medium text-foreground mb-2">{faq.question}</h3><p className="text-body">{faq.answer}</p></div>)}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-32 space-y-6">
                {/* CTA Card */}
                <div className="bg-secondary p-8 rounded-sm">
                  <h4 className="font-serif text-xl font-medium text-foreground mb-4">
                    Ideal For
                  </h4>
                  <ul className="space-y-3 mb-8">
                    {product.idealFor.map((item) => (
                      <li key={item} className="text-muted-foreground flex items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mr-3" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="divider-brass mb-6" />
                  
                  <p className="text-sm text-muted-foreground mb-6">
                    Ready to transform your space with our premium {product.name.toLowerCase()}?
                  </p>
                  
                  <Button asChild variant="brass" className="w-full">
                    <Link to="/contact">
                      Book Free Measure
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {category === "blinds" && <BlindsCustomGuideSections />}

      {/* Gallery Section */}
      {galleryImages.length > 0 && (
        <section className="section-padding bg-secondary">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="label-uppercase block mb-4">Inspiration</span>
              <h2 className="heading-section text-foreground">
                {product.name} Gallery
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {galleryImages.map((image, index) => (
                <div key={index} className="aspect-[4/3] overflow-hidden rounded-sm">
                  <LazyImage
                    src={image}
                    alt={`${product.name} installation example ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    placeholderClassName="w-full h-full"
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {category === "motorisation" && <RecentProjects productTags={["motorised-roller-blinds"]} productName="Motorised blind" />}

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section text-primary-foreground mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Book your complimentary consultation and discover how our {product.name.toLowerCase()} can transform your home.
          </p>
          <Button asChild variant="brass" size="xl">
            <Link to="/contact">
              Book Your Free Consultation
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>



    </Layout>
  );
};

export default ProductCategory;
