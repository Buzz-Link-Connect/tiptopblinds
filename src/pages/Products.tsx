import { Link, useParams } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import blindsImage from "@/assets/blinds-living.jpg";
import curtainsImage from "@/assets/curtains-dining.jpg";
import shuttersImage from "@/assets/shutters-bedroom.jpg";
import awningsImage from "@/assets/awnings-outdoor.jpg";

const productData: Record<string, {
  name: string;
  tagline: string;
  description: string;
  image: string;
  benefits: string[];
  options: string[];
  idealFor: string[];
}> = {
  blinds: {
    name: "Blinds",
    tagline: "Contemporary Elegance, Precise Control",
    description: "Our premium blinds collection offers the perfect blend of style and functionality. From sleek roller blinds to classic venetians, each product is custom-made to your exact specifications using only the finest materials.",
    image: blindsImage,
    benefits: [
      "Precise light control and privacy",
      "Wide range of fabrics and finishes",
      "Motorisation options available",
      "Easy to clean and maintain",
      "Child-safe designs",
    ],
    options: [
      "Roller Blinds",
      "Venetian Blinds",
      "Vertical Blinds",
      "Roman Blinds",
      "Honeycomb/Cellular Blinds",
      "Panel Glide Blinds",
    ],
    idealFor: [
      "Living rooms",
      "Bedrooms",
      "Home offices",
      "Commercial spaces",
    ],
  },
  curtains: {
    name: "Curtains",
    tagline: "Timeless Luxury, Effortless Style",
    description: "Transform your interiors with our exquisite curtain collection. From flowing sheers to opulent drapes, our curtains add warmth, texture, and sophistication to any space. Each piece is crafted with meticulous attention to detail.",
    image: curtainsImage,
    benefits: [
      "Superior insulation properties",
      "Extensive fabric library",
      "Custom heading styles",
      "Blockout and sheer options",
      "Professional track systems",
    ],
    options: [
      "Sheer Curtains",
      "Blockout Curtains",
      "S-Fold Curtains",
      "Pinch Pleat Curtains",
      "Eyelet Curtains",
      "Motorised Curtains",
    ],
    idealFor: [
      "Living areas",
      "Master bedrooms",
      "Dining rooms",
      "Media rooms",
    ],
  },
  shutters: {
    name: "Shutters",
    tagline: "Classic Beauty, Enduring Quality",
    description: "Our plantation shutters are the epitome of timeless elegance. Hand-crafted from premium materials, they offer exceptional light control, privacy, and a sophisticated aesthetic that enhances any architectural style.",
    image: shuttersImage,
    benefits: [
      "Adds value to your home",
      "Outstanding durability",
      "Excellent light control",
      "Easy maintenance",
      "Timeless aesthetic appeal",
    ],
    options: [
      "Basswood Shutters",
      "PVC Shutters",
      "Aluminium Shutters",
      "Bi-fold Shutters",
      "Sliding Shutters",
      "Specialty Shapes",
    ],
    idealFor: [
      "Heritage homes",
      "Modern residences",
      "Bathrooms",
      "Kitchen windows",
    ],
  },
  awnings: {
    name: "Awnings",
    tagline: "Outdoor Living, Refined",
    description: "Extend your living space with our premium awning solutions. Designed for Australian conditions, our awnings provide stylish protection from sun and weather while enhancing your outdoor entertaining areas.",
    image: awningsImage,
    benefits: [
      "UV protection",
      "Energy efficiency",
      "Weather resistance",
      "Motorised options",
      "Custom sizing",
    ],
    options: [
      "Folding Arm Awnings",
      "Straight Drop Awnings",
      "Pivot Arm Awnings",
      "Motorised Awnings",
      "Outdoor Blinds",
      "Café Blinds",
    ],
    idealFor: [
      "Patios",
      "Balconies",
      "Alfresco areas",
      "Commercial spaces",
    ],
  },
};

const Products = () => {
  const { category } = useParams();
  
  // If category is specified, show single product page
  if (category && productData[category]) {
    const product = productData[category];
    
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

                <h3 className="heading-subsection text-foreground mb-6">
                  Available Options
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                  {product.options.map((option) => (
                    <div
                      key={option}
                      className="p-4 bg-secondary rounded-sm"
                    >
                      <span className="font-medium text-foreground">{option}</span>
                    </div>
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
        </section>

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
  }

  // Products overview page
  const allProducts = Object.entries(productData);

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-8 text-center">
          <span className="label-uppercase block mb-4">Our Collection</span>
          <h1 className="heading-display text-foreground mb-6">
            Premium Window Furnishings
          </h1>
          <p className="text-body-lg max-w-2xl mx-auto">
            Discover our curated collection of blinds, curtains, shutters, and awnings. 
            Each product is custom-made to perfection.
          </p>
        </div>
      </section>

      {/* Products */}
      <section className="section-padding">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="space-y-16 lg:space-y-24">
            {allProducts.map(([slug, product], index) => (
              <div
                key={slug}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <Link to={`/products/${slug}`} className="block overflow-hidden rounded-sm">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full aspect-[4/3] object-cover transition-transform duration-700 hover:scale-105"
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
                    <Link to={`/products/${slug}`}>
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

export default Products;
