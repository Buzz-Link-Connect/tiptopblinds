import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import blindsImage from "@/assets/blinds-living.jpg";
import curtainsImage from "@/assets/curtains-dining.jpg";
import shuttersImage from "@/assets/shutters-bedroom.jpg";
import awningsImage from "@/assets/awnings-outdoor.jpg";

const products = [
  {
    name: "Blinds",
    description: "Modern roller, venetian, and vertical blinds for every room.",
    image: blindsImage,
    slug: "blinds",
  },
  {
    name: "Curtains",
    description: "Luxurious drapes and sheers that add warmth and elegance.",
    image: curtainsImage,
    slug: "curtains",
  },
  {
    name: "Shutters",
    description: "Timeless plantation shutters for classic sophistication.",
    image: shuttersImage,
    slug: "shutters",
  },
  {
    name: "Awnings",
    description: "Outdoor shade solutions for patios and entertaining areas.",
    image: awningsImage,
    slug: "awnings",
  },
];

const ProductsOverview = () => {
  return (
    <section className="section-padding">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="label-uppercase block mb-4">Our Collection</span>
          <h2 className="heading-section text-foreground mb-6">
            Window Furnishings for Every Style
          </h2>
          <p className="text-body-lg">
            From contemporary minimalism to timeless elegance, discover the 
            perfect window treatments for your home.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <Link
              key={product.name}
              to={`/products/${product.slug}`}
              className="group relative aspect-[4/3] overflow-hidden rounded-sm"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/30 to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                <h3 className="font-serif text-2xl lg:text-3xl font-medium text-primary-foreground mb-2">
                  {product.name}
                </h3>
                <p className="text-primary-foreground/80 text-sm mb-4">
                  {product.description}
                </p>
                <span className="inline-flex items-center text-sm font-medium text-accent group-hover:text-brass-light transition-colors">
                  Explore {product.name}
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsOverview;
