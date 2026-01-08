import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowRight, Check, ArrowLeft } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { getProductBySlug, getSubProductBySlug } from "@/data/products";

const ProductDetail = () => {
  const { category, product: productSlug } = useParams();
  
  const categoryData = category ? getProductBySlug(category) : undefined;
  const subProduct = category && productSlug ? getSubProductBySlug(category, productSlug) : undefined;
  
  if (!categoryData || !subProduct) {
    return <Navigate to="/products" replace />;
  }

  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0">
          <img
            src={categoryData.image}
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
              {subProduct.name}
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
