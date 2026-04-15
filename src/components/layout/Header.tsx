import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { productCategories } from "@/data/products";
import logo from "@/assets/logo.png";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
    setMobileProductsOpen(false);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    // { name: "Gallery", path: "/gallery" }, // Temporarily hidden until images are re-uploaded
    { name: "Service Areas", path: "/service-areas" },
    { name: "Blog", path: "/blog" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-soft py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 lg:px-8">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img 
              src={logo} 
              alt="Tip Top Blinds" 
              className="h-10 md:h-12 w-auto object-contain brightness-0"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8" ref={dropdownRef}>
            <Link
              to="/"
              className={`text-sm font-medium tracking-wide transition-colors duration-300 hover:text-accent ${
                location.pathname === "/" ? "text-accent" : "text-foreground/80"
              }`}
            >
              Home
            </Link>
            
            {/* Products Dropdown */}
            <div className="relative">
              <button
                onClick={() => setActiveDropdown(activeDropdown === "products" ? null : "products")}
                className={`flex items-center gap-1 text-sm font-medium tracking-wide transition-colors duration-300 hover:text-accent ${
                  location.pathname.startsWith("/products") ? "text-accent" : "text-foreground/80"
                }`}
              >
                Products
                <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === "products" ? "rotate-180" : ""}`} />
              </button>
              
              {activeDropdown === "products" && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-background border border-border rounded-sm shadow-medium py-2 z-50">
                  <Link
                    to="/products"
                    className="block px-4 py-2 text-sm text-foreground hover:bg-secondary hover:text-accent transition-colors"
                  >
                    All Products
                  </Link>
                  <div className="border-t border-border my-2" />
                  {productCategories.map((category) => (
                    <div key={category.slug} className="group">
                      <Link
                        to={`/products/${category.slug}`}
                        className="block px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary hover:text-accent transition-colors"
                      >
                        {category.name}
                      </Link>
                      <div className="pl-4">
                        {category.subProducts.slice(0, 4).map((subProduct) => (
                          <Link
                            key={subProduct.slug}
                            to={`/products/${category.slug}/${subProduct.slug}`}
                            className="block px-4 py-1.5 text-xs text-muted-foreground hover:bg-secondary hover:text-accent transition-colors"
                          >
                            {subProduct.name}
                          </Link>
                        ))}
                        {category.subProducts.length > 4 && (
                          <Link
                            to={`/products/${category.slug}`}
                            className="block px-4 py-1.5 text-xs text-accent hover:bg-secondary transition-colors"
                          >
                            View all {category.name.toLowerCase()} →
                          </Link>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {navLinks.slice(1).map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium tracking-wide transition-colors duration-300 hover:text-accent ${
                  location.pathname === link.path
                    ? "text-accent"
                    : "text-foreground/80"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:0395444999"
              className="flex items-center space-x-2 text-sm font-semibold text-foreground hover:text-accent transition-colors"
            >
              <Phone className="w-4 h-4 text-accent" />
              <span>(03) 9544 4999</span>
            </a>
            <Button asChild variant="premium">
              <Link to="/contact">Book Free Measure</Link>
            </Button>
          </div>

          {/* Mobile Call Button & Menu Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <a
              href="tel:0395444999"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-accent text-accent-foreground hover:bg-accent/90 transition-colors"
              aria-label="Call us"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-foreground"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isMobileMenuOpen ? "max-h-[600px] opacity-100 mt-4" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-background rounded-sm shadow-medium p-6 space-y-2">
            <Link
              to="/"
              className={`block text-base font-medium transition-colors py-2 ${
                location.pathname === "/" ? "text-accent" : "text-foreground/80"
              }`}
            >
              Home
            </Link>
            
            {/* Mobile Products Accordion */}
            <div>
              <button
                onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                className={`flex items-center justify-between w-full text-base font-medium transition-colors py-2 ${
                  location.pathname.startsWith("/products") ? "text-accent" : "text-foreground/80"
                }`}
              >
                Products
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileProductsOpen ? "rotate-180" : ""}`} />
              </button>
              
              {mobileProductsOpen && (
                <div className="pl-4 space-y-1 mt-2">
                  <Link
                    to="/products"
                    className="block text-sm text-muted-foreground hover:text-accent py-1"
                  >
                    All Products
                  </Link>
                  {productCategories.map((category) => (
                    <Link
                      key={category.slug}
                      to={`/products/${category.slug}`}
                      className="block text-sm text-muted-foreground hover:text-accent py-1"
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {navLinks.slice(1).map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`block text-base font-medium transition-colors py-2 ${
                  location.pathname === link.path
                    ? "text-accent"
                    : "text-foreground/80"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-border">
              <Button asChild variant="premium" className="w-full">
                <Link to="/contact">Book Free Measure</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
