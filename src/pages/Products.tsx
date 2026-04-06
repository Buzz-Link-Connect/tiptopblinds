import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Scale } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { productCategories } from "@/data/products";
import LazyImage from "@/components/LazyImage";
import ProductComparison from "@/components/ProductComparison";
import AwningsOfferPopup from "@/components/AwningsOfferPopup";

const Products = () => {
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  useEffect(() => {
    document.title = "Window Furnishings | Blinds, Curtains, Shutters & Awnings | Tip Top Blinds";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', "Browse our complete range of premium window furnishings. Blinds, curtains, shutters & awnings. Custom made in Melbourne. Free measure & quote.");
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', "Window Furnishings | Blinds, Curtains, Shutters & Awnings | Tip Top Blinds");
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', "Browse our complete range of premium window furnishings. Blinds, curtains, shutters & awnings. Custom made in Melbourne. Free measure & quote.");
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', "https://tiptopblinds.com.au/products");
    const s = document.createElement("script"); s.type = "application/ld+json"; s.id = "products-jsonld";
    s.textContent = JSON.stringify({"@context":"https://schema.org","@graph":[{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://tiptopblinds.com.au"},{"@type":"ListItem","position":2,"name":"Products","item":"https://tiptopblinds.com.au/products"}]},{"@type":"CollectionPage","name":"Premium Window Furnishings Melbourne","description":"Browse our complete range of blinds, curtains, shutters and awnings. Custom made in Melbourne.","url":"https://tiptopblinds.com.au/products","isPartOf":{"@id":"https://tiptopblinds.com.au/#website"},"about":{"@type":"LocalBusiness","@id":"https://tiptopblinds.com.au/#business"}}]});
    document.head.appendChild(s);
    return () => { document.getElementById("products-jsonld")?.remove(); document.title = "Tip Top Blinds | Premium Window Furnishings Melbourne"; };
  }, []);

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <span className="label-uppercase block mb-4">Our Collection</span>
          <h1 className="heading-display text-foreground mb-6">
            Premium Window Furnishings
          </h1>
          <p className="text-body-lg max-w-2xl mx-auto mb-8">
            Discover our curated collection of blinds, curtains, shutters, and awnings. 
            Each product is custom-made to perfection.
          </p>
          <Button
            onClick={() => setIsCompareOpen(true)}
            variant="premiumOutline"
            size="lg"
          >
            <Scale className="w-4 h-4 mr-2" />
            Compare Products
          </Button>
        </div>
      </section>

      {/* Products */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="space-y-16 lg:space-y-24">
            {productCategories.map((product, index) => (
              <div
                key={product.slug}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <Link to={`/products/${product.slug}`} className="block overflow-hidden rounded-sm">
                    <LazyImage
                      src={product.image}
                      alt={product.name}
                      className="w-full aspect-[4/3] object-cover transition-transform duration-700 hover:scale-105"
                      placeholderClassName="aspect-[4/3]"
                    />
                  </Link>
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <span className="label-uppercase block mb-4">{product.tagline}</span>
                  <h2 className="heading-section text-foreground mb-4">
                    {product.name}
                  </h2>
                  <p className="text-body mb-6">
                    {product.description}
                  </p>
                  <Button asChild variant="premiumOutline" size="lg">
                    <Link to={`/products/${product.slug}`}>
                      Explore {product.name}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <h2 className="heading-section text-foreground mb-6">
            Not Sure Which Product Is Right for You?
          </h2>
          <p className="text-body-lg mb-8 max-w-xl mx-auto">
            Our expert consultants will help you choose the perfect window furnishings for your home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => setIsCompareOpen(true)}
              variant="premiumOutline"
              size="xl"
            >
              <Scale className="w-5 h-5 mr-2" />
              Compare Products
            </Button>
            <Button asChild variant="brass" size="xl">
              <Link to="/contact">
                Book Your Free Consultation
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Product Comparison Modal */}
      <ProductComparison
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
      />

      {/* Awnings Offer Popup */}
      <AwningsOfferPopup triggerDelay={3000} />
    </Layout>
  );
};

export default Products;
