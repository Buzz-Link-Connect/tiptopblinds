import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import VideoPlaceholder from "@/components/VideoPlaceholder";
import { getProductBySlug } from "@/data/products";
import AwningsOfferPopup from "@/components/AwningsOfferPopup";

// Product gallery images
import rollerBlindsImg from "@/assets/products/roller-blinds.jpg";
import venetianBlindsImg from "@/assets/products/venetian-blinds.jpg";
import romanBlindsImg from "@/assets/products/roman-blinds.jpg";
import sheerCurtainsImg from "@/assets/products/sheer-curtains.jpg";
import plantationShuttersImg from "@/assets/products/plantation-shutters.jpg";
import foldingArmAwningImg from "@/assets/products/folding-arm-awning.jpg";

const productGalleryImages: Record<string, string[]> = {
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

  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0">
          <img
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
              {product.name}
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
              
              <h3 className="heading-subsection text-foreground mb-6">
                Key Benefits
              </h3>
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

              {/* Video Section */}
              <div className="mb-12">
                <h3 className="heading-subsection text-foreground mb-6">
                  Why Choose Our {product.name}?
                </h3>
                {category === "blinds" ? (
                  <div className="aspect-video rounded-sm overflow-hidden bg-secondary">
                    <iframe
                      src="https://www.youtube.com/embed/VZ5_Wbyod10?rel=0&modestbranding=1"
                      title={`Discover the Best ${product.name} for Your Home`}
                      className="w-full h-full"
                      style={{ border: 'none' }}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <VideoPlaceholder 
                    title={`Discover the Benefits of ${product.name}`}
                    description={`Watch our video guide to learn about the features, styles, and customisation options available for our premium ${product.name.toLowerCase()}.`}
                  />
                )}
              </div>

              <h3 className="heading-subsection text-foreground mb-6">
                Explore Our {product.name} Range
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                {product.subProducts.map((subProduct) => (
                  <Link
                    key={subProduct.slug}
                    to={`/products/${product.slug}/${subProduct.slug}`}
                    className="group p-4 bg-secondary rounded-sm hover:bg-secondary/80 transition-colors"
                  >
                    <span className="font-medium text-foreground group-hover:text-accent transition-colors flex items-center justify-between">
                      {subProduct.name}
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </span>
                  </Link>
                ))}
              </div>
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
                  <img
                    src={image}
                    alt={`${product.name} installation example ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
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

      {/* Awnings Offer Popup - show immediately on awnings page, with delay on others */}
      <AwningsOfferPopup triggerDelay={isAwningsPage ? 2000 : 5000} />
    </Layout>
  );
};

export default ProductCategory;
