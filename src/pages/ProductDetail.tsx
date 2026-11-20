import { useEffect } from "react";
import { Link, useParams, Navigate } from "@/lib/router-compat";
import { ArrowRight, Check, ArrowLeft, Star } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import VideoPlaceholder from "@/components/VideoPlaceholder";
import { getProductBySlug, getSubProductBySlug } from "@/data/products";
import { getFeaturedTestimonials } from "@/data/testimonials";
import TestimonialCard from "@/components/TestimonialCard";
import { applySeoMeta } from "@/lib/seoMeta";
import { PRODUCT_SEO } from "@/data/productSeo";

// Product images for detail pages
import rollerBlindsImg from "@/assets/products/roller-blinds.jpg?responsive";
import venetianBlindsImg from "@/assets/products/venetian-blinds.jpg?responsive";
import romanBlindsImg from "@/assets/products/roman-blinds.jpg?responsive";
import sheerCurtainsImg from "@/assets/products/sheer-curtains.jpg?responsive";
import plantationShuttersImg from "@/assets/products/plantation-shutters.jpg?responsive";
import foldingArmAwningImg from "@/assets/products/folding-arm-awning.jpg?responsive";
import LazyImage from "@/components/LazyImage";
import type { ResponsivePicture } from "@/components/ResponsiveImage";
import ResponsiveImage from "@/components/ResponsiveImage";

// Map sub-products to their specific images
const subProductImages: Record<string, ResponsivePicture> = {
  // Blinds
  "roller-blinds": rollerBlindsImg,
  "venetian-blinds": venetianBlindsImg,
  "vertical-blinds": rollerBlindsImg,
  "roman-blinds": romanBlindsImg,
  "honeycomb-blinds": rollerBlindsImg,
  "panel-glide-blinds": rollerBlindsImg,
  // Curtains
  "sheer-curtains": sheerCurtainsImg,
  "blockout-curtains": sheerCurtainsImg,
  "s-fold-curtains": sheerCurtainsImg,
  "pinch-pleat-curtains": sheerCurtainsImg,
  "eyelet-curtains": sheerCurtainsImg,
  "motorised-curtains": sheerCurtainsImg,
  // Shutters
  "basswood-shutters": plantationShuttersImg,
  "pvc-shutters": plantationShuttersImg,
  "aluminium-shutters": plantationShuttersImg,
  "bifold-shutters": plantationShuttersImg,
  "sliding-shutters": plantationShuttersImg,
  "specialty-shape-shutters": plantationShuttersImg,
  // Awnings
  "folding-arm-awnings": foldingArmAwningImg,
  "straight-drop-awnings": foldingArmAwningImg,
  "pivot-arm-awnings": foldingArmAwningImg,
  "motorised-awnings": foldingArmAwningImg,
  "outdoor-blinds": foldingArmAwningImg,
  "cafe-blinds": foldingArmAwningImg,
};

const ProductDetail = () => {
  const { category, product: productSlug } = useParams();
  
  const categoryData = category ? getProductBySlug(category) : undefined;
  const subProduct = category && productSlug ? getSubProductBySlug(category, productSlug) : undefined;
  
  if (!categoryData || !subProduct) {
    return <Navigate to="/products" replace />;
  }

  const productImage = subProductImages[subProduct.slug] || categoryData.image;
  const productImageSrc =
    typeof productImage === "string" ? productImage : productImage.img.src;
  const testimonials = getFeaturedTestimonials(category);
  const seo = PRODUCT_SEO[`${category}/${productSlug}`];

  const canonicalUrl = `https://tiptopblinds.com.au/products/${category}/${productSlug}`;
  const absoluteImage = productImageSrc.startsWith("http")
    ? productImageSrc
    : `https://tiptopblinds.com.au${productImageSrc}`;

  useEffect(() => {
    const ogDescription = seo?.description ?? subProduct.description.slice(0, 155);
    const cleanupSeo = applySeoMeta({
      title: seo?.title ?? `${subProduct.name} | ${categoryData.name} | Tiptop Blinds`,
      description: ogDescription,
      canonicalUrl,
      ogTitle: seo?.title ?? `${subProduct.name} — Tiptop Blinds`,
      ogDescription,
      ogUrl: canonicalUrl,
      ogType: "product",
      ogImage: absoluteImage,
    });

    const productLd = {
      "@context": "https://schema.org",
      "@type": "Product",
      name: subProduct.name,
      description: subProduct.description,
      image: absoluteImage,
      brand: { "@type": "Brand", name: "Tiptop Blinds" },
      category: categoryData.name,
      url: canonicalUrl,
      offers: {
        "@type": "Offer",
        priceCurrency: "AUD",
        availability: "https://schema.org/InStock",
        url: canonicalUrl,
        seller: { "@type": "Organization", name: "Tiptop Blinds" },
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.3",
        reviewCount: "1500",
        bestRating: "5",
      },
    };
    const breadcrumbLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://tiptopblinds.com.au" },
        { "@type": "ListItem", position: 2, name: "Products", item: "https://tiptopblinds.com.au/products" },
        { "@type": "ListItem", position: 3, name: categoryData.name, item: `https://tiptopblinds.com.au/products/${category}` },
        { "@type": "ListItem", position: 4, name: subProduct.name, item: canonicalUrl },
      ],
    };
    const scripts: HTMLScriptElement[] = [];
    [
      { id: "product-detail-product-jsonld", data: productLd },
      { id: "product-detail-breadcrumb-jsonld", data: breadcrumbLd },
    ].forEach(({ id, data }) => {
      const s = document.createElement("script");
      s.type = "application/ld+json";
      s.id = id;
      s.textContent = JSON.stringify(data);
      document.head.appendChild(s);
      scripts.push(s);
    });
    return () => { scripts.forEach((s) => s.remove()); cleanupSeo(); };
  }, [subProduct.name, subProduct.description, categoryData.name, category, productSlug, absoluteImage, canonicalUrl]);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0">
          <ResponsiveImage loading="eager" fetchPriority="high" decoding="async"
            picture={typeof productImage === "string" ? undefined : productImage}
            src={typeof productImage === "string" ? productImage : undefined}
            wrapperClassName="block w-full h-full"
            alt={subProduct.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/60" />
        </div>
        
        <div className="container relative z-10 mx-auto px-6 lg:px-8">
          <div className="max-w-2xl">
            <Link 
              to={`/products/${category}`}
              className="inline-flex items-center text-accent hover:text-accent/80 transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to {categoryData.name}
            </Link>
            <h1 className="heading-display text-primary-foreground mb-6">
              {seo?.heading ?? subProduct.name}
            </h1>
            <p className="text-xl text-primary-foreground/80">
              Premium {subProduct.name.toLowerCase()} crafted for Australian homes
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
                {subProduct.description}
              </p>

              {/* Product Image */}
              <div className="mb-12 rounded-sm overflow-hidden">
                <LazyImage
                  src={productImage}
                  alt={subProduct.name}
                  className="w-full aspect-video object-cover"
                  placeholderClassName="w-full aspect-video"
                  sizes="(min-width: 1024px) 66vw, 100vw"
                />
              </div>
              
              <h3 className="heading-subsection text-foreground mb-6">
                Features & Benefits
              </h3>
              <ul className="space-y-4 mb-12">
                {subProduct.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center mr-3 mt-0.5">
                      <Check className="w-3 h-3 text-accent" />
                    </span>
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Video Placeholder */}
              <div className="mb-12">
                <h3 className="heading-subsection text-foreground mb-6">
                  See {subProduct.name} in Action
                </h3>
                <VideoPlaceholder 
                  title={`${subProduct.name} Benefits Explained`}
                  description={`Learn about the key features, installation process, and why ${subProduct.name.toLowerCase()} are perfect for your home.`}
                />
              </div>

              <h3 className="heading-subsection text-foreground mb-6">
                Other {categoryData.name} Options
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {categoryData.subProducts
                  .filter(sp => sp.slug !== subProduct.slug)
                  .map((sp) => (
                    <Link
                      key={sp.slug}
                      to={`/products/${category}/${sp.slug}`}
                      className="group p-4 bg-secondary rounded-sm hover:bg-secondary/80 transition-colors"
                    >
                      <span className="font-medium text-foreground group-hover:text-accent transition-colors flex items-center justify-between">
                        {sp.name}
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </span>
                    </Link>
                  ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-32 bg-secondary p-8 rounded-sm">
                <h4 className="font-serif text-xl font-medium text-foreground mb-4">
                  Ideal For
                </h4>
                <ul className="space-y-3 mb-8">
                  {subProduct.idealFor.map((item) => (
                    <li key={item} className="text-muted-foreground flex items-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mr-3" />
                      {item}
                    </li>
                  ))}
                </ul>
                
                <div className="divider-brass mb-6" />
                
                <p className="text-sm text-muted-foreground mb-6">
                  Ready to transform your space with our premium {subProduct.name.toLowerCase()}?
                </p>
                
                <Button asChild variant="brass" className="w-full mb-4">
                  <Link to="/contact">
                    Book Free Measure
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                
                <Button asChild variant="premiumOutline" className="w-full">
                  <Link to={`/products/${category}`}>
                    View All {categoryData.name}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="label-uppercase block mb-4">Customer Reviews</span>
            <h2 className="heading-section text-foreground mb-4">
              What Our Customers Say
            </h2>
            <div className="flex justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-primary fill-primary" />
              ))}
            </div>
            <p className="text-muted-foreground">Based on 500+ verified reviews</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} variant="compact" />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section text-primary-foreground mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Book your complimentary consultation and discover how our {subProduct.name.toLowerCase()} can transform your home.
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

export default ProductDetail;
