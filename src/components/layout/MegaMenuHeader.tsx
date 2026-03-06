import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import AwningsOfferPopup from "@/components/AwningsOfferPopup";
import logo from "@/assets/logo.png";

// Navigation structure based on customer feedback
const topNavLinks = [
  { name: "About Us", path: "/about" },
  { name: "Gallery", path: "/gallery" },
  { name: "Service Areas", path: "/service-areas" },
  { name: "Testimonials", path: "/testimonials" },
  { name: "Showroom", path: "/showroom", highlight: true },
];

// Product mega-menu categories with subcategories
const productMenuCategories = [
  {
    name: "Indoor",
    slug: "indoor",
    subcategories: [
      { name: "Roller Blinds", slug: "blinds/roller-blinds" },
      { name: "Double Roller Blinds", slug: "blinds/double-roller-blinds" },
      { name: "Sunscreen Blinds", slug: "blinds/sunscreen-blinds" },
      { name: "Sheer Roller Blinds", slug: "blinds/sheer-roller-blinds" },
      
      { name: "Blockout Roller Blinds", slug: "blinds/blockout-blinds" },
      { name: "Blackout Cassette Roller Blinds", slug: "blinds/blackout-cassette-roller-blinds" },
      { name: "Roman Blinds", slug: "curtains/roman-blinds" },
      { name: "Venetian Blinds", slug: "blinds/venetian-blinds" },
      { name: "Vertical Blinds", slug: "blinds/vertical-blinds" },
      { name: "Honeycomb / Cellular Blinds", slug: "blinds/honeycomb-blinds" },
      { name: "Cellular Blinds", slug: "blinds/cellular-blinds" },
      { name: "Panel Glide Blinds", slug: "blinds/panel-glide-blinds" },
      { name: "Skylight Blinds", slug: "blinds/skylight-blinds" },
      { name: "Pelmets", slug: "blinds/pelmets" },
      { name: "Motorised Roller Blinds", slug: "blinds/motorised-roller-blinds" },
    ],
  },
  {
    name: "Rollers",
    slug: "blinds/roller-blinds",
    subcategories: [
      { name: "Blackout Roller Blinds", slug: "blinds/blackout-roller-blinds" },
      { name: "Sheer Roller Blinds", slug: "blinds/sheer-roller-blinds" },
      { name: "Double Roller Blinds", slug: "blinds/double-roller-blinds" },
      { name: "Cassette Roller Blinds", slug: "blinds/cassette-roller-blinds" },
    ],
  },
  {
    name: "Outdoor",
    slug: "outdoor",
    subcategories: [
      { name: "Awnings", slug: "awnings" },
      { name: "Alfresco Zip Screens", slug: "outdoor/alfresco-zip-screens" },
      { name: "Zipscreen Blinds", slug: "awnings/outdoor-blinds" },
      { name: "Cafe Blinds", slug: "awnings/cafe-blinds" },
      { name: "Aluminium Shutters", slug: "shutters/aluminium-shutters" },
      { name: "External Venetians", slug: "outdoor/external-venetians" },
      { name: "Alfresco Blinds", slug: "awnings/outdoor-blinds" },
      { name: "Ziptrack Blinds", slug: "awnings/outdoor-blinds" },
      { name: "Straight Drop Awnings", slug: "awnings/straight-drop-awnings" },
    ],
  },
  {
    name: "Curtains",
    slug: "curtains",
    subcategories: [
      { name: "Sheer Curtains", slug: "curtains/sheer-curtains" },
      { name: "Blockout Curtains", slug: "curtains/blockout-curtains" },
      { name: "Double Curtains", slug: "curtains/double-curtains" },
      { name: "S-Fold Curtains", slug: "curtains/s-fold-curtains" },
      { name: "Linen Curtains", slug: "curtains/linen-curtains" },
      { name: "Pinch Pleat Curtains", slug: "curtains/pinch-pleat-curtains" },
      { name: "Pencil Pleat Curtains", slug: "curtains/pencil-pleat-curtains" },
      { name: "Eyelet Curtains", slug: "curtains/eyelet-curtains" },
      { name: "Curved Curtains", slug: "curtains/curved-curtains" },
      { name: "Designer Curtains and Drapes", slug: "curtains/designer-curtains" },
      { name: "Theatre Curtains", slug: "curtains/theatre-curtains" },
      { name: "Lined Curtains", slug: "curtains/lined-curtains" },
      { name: "Motorised Curtains", slug: "curtains/motorised-curtains" },
      { name: "Decorative Rods and Finials", slug: "curtains/decorative-rods-and-finials" },
    ],
  },
  {
    name: "Awnings",
    slug: "awnings",
    subcategories: [
      { name: "Folding Arm Awnings", slug: "awnings/folding-arm-awnings" },
      { name: "Zipscreen Blinds", slug: "awnings/outdoor-blinds" },
      { name: "Traditional Auto Awnings", slug: "awnings/traditional-awnings" },
      { name: "Pivot Arm Awnings", slug: "awnings/pivot-arm-awnings" },
      { name: "Wire Guided Awnings", slug: "awnings/wire-guided-awnings" },
      { name: "Fixed Guides", slug: "awnings/fixed-guides" },
      { name: "Straight Drop Awnings", slug: "awnings/straight-drop-awnings" },
      { name: "Shopfront Awnings", slug: "awnings/shopfront-awnings" },
      { name: "Dutch Hood", slug: "awnings/dutch-hood" },
      { name: "Wedge Awning", slug: "awnings/wedge-awning" },
      { name: "Motorised Awnings", slug: "awnings/motorised-awnings" },
      { name: "Bow Awning", slug: "awnings/bow-awning" },
      { name: "French Canopy", slug: "awnings/french-canopy" },
    ],
  },
  {
    name: "Shutters",
    slug: "shutters",
    subcategories: [],
  },
  {
    name: "Roof Systems",
    slug: "outdoor/external-roof-systems",
    subcategories: [
      { name: "Louvred Roof System", slug: "roof-systems/louvred-roof-system" },
      { name: "Roman Retractable Pergola", slug: "roof-systems/roman-retractable-pergola" },
      { name: "Tera Roof System", slug: "roof-systems/tera-roof-system" },
      { name: "Folding Arm Awnings", slug: "awnings/folding-arm-awnings" },
      { name: "Frame Conservatory Roof", slug: "roof-systems/frame-conservatory-roof" },
    ],
  },
  {
    name: "Motorisation",
    slug: "motorisation",
    subcategories: [
      { name: "Motorised Roller Blinds", slug: "motorisation/motorised-roller-blinds" },
      { name: "Motorised Curtains", slug: "motorisation/motorised-curtains" },
      { name: "Motorised Outdoor Blinds", slug: "motorisation/motorised-outdoor-blinds" },
      { name: "Motorised Awnings", slug: "awnings/motorised-awnings" },
      { name: "Motorised Skylight Blinds", slug: "blinds/motorised-skylight-blinds" },
      { name: "Accessories", slug: "motorisation/accessories" },
      { name: "Smart Home Integration", slug: "motorisation" },
    ],
  },
];

const MegaMenuHeader = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileActiveCategory, setMobileActiveCategory] = useState<string | null>(null);
  const [showOfferPopup, setShowOfferPopup] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<number | null>(null);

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
    setMobileActiveCategory(null);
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

  const handleMouseEnter = (categorySlug: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setActiveDropdown(categorySlug);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = window.setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/98 backdrop-blur-md shadow-soft"
          : "bg-background/95 backdrop-blur-sm"
      }`}
    >
      {/* Announcement Bar */}
      <div className="bg-red-700 text-white text-center py-2 px-4">
        <button
          onClick={() => setShowOfferPopup(true)}
          className="text-xs sm:text-sm font-semibold uppercase tracking-wide hover:underline"
        >
          🔥 Limited Time: 40% Off Motorisation Sale — Shop Now
        </button>
      </div>

      {/* Offer Popup triggered from announcement bar */}
      <AwningsOfferPopup showOnLoad={false} externalOpen={showOfferPopup} onExternalOpenChange={setShowOfferPopup} />

      {/* Top Row - Utility Navigation */}
      <div className="border-b border-border/50">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-12">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <img 
                src={logo} 
                alt="Tip Top Blinds" 
                className="h-14 md:h-16 w-auto object-contain brightness-0"
              />
            </Link>

            {/* Top Navigation Links - Desktop */}
            <div className="hidden lg:flex items-center space-x-6">
              {topNavLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-colors duration-300 hover:text-accent ${
                    link.highlight 
                      ? "text-accent hover:text-primary" 
                      : location.pathname === link.path 
                        ? "text-accent" 
                        : "text-foreground/70"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              
              {/* Phone */}
              <a
                href="tel:0395487744"
                className="flex items-center space-x-2 text-sm font-semibold text-foreground hover:text-accent transition-colors"
              >
                <Phone className="w-4 h-4 text-accent" />
                <span>(03) 9548 7744</span>
              </a>
              
              <Button asChild variant="premium" size="sm">
                <Link to="/contact">Book Free Measure</Link>
              </Button>
            </div>

            {/* Mobile Controls */}
            <div className="lg:hidden flex items-center gap-2">
              <a
                href="tel:0395487744"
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
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Second Row - Product Mega Menu (Dark Background) */}
      <div className="hidden lg:block bg-[hsl(0_0%_15%)] border-b border-white/10" ref={dropdownRef}>
        <div className="container mx-auto px-6 lg:px-8">
          <nav className="flex items-center justify-center space-x-1">
            {productMenuCategories.map((category) => (
              <div
                key={category.slug}
                className="relative"
                onMouseEnter={() => category.subcategories.length > 0 ? handleMouseEnter(category.slug) : undefined}
                onMouseLeave={category.subcategories.length > 0 ? handleMouseLeave : undefined}
              >
                {category.subcategories.length === 0 ? (
                  <Link
                    to={`/products/${category.slug}`}
                    className={`flex items-center gap-1 px-4 py-3 text-sm font-semibold tracking-wide uppercase transition-colors duration-300 hover:text-white text-white/75`}
                  >
                    {category.name}
                  </Link>
                ) : (
                  <>
                    <button
                      className={`flex items-center gap-1 px-4 py-3 text-sm font-semibold tracking-wide uppercase transition-colors duration-300 hover:text-white ${
                        activeDropdown === category.slug ? "text-white" : "text-white/75"
                      }`}
                    >
                      {category.name}
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === category.slug ? "rotate-180" : ""}`} />
                    </button>
                    
                    {/* Dropdown */}
                    {activeDropdown === category.slug && (
                      <div 
                        className="absolute top-full left-0 mt-0 min-w-[240px] bg-background border border-border/50 shadow-medium py-3 z-50 animate-fade-in"
                        onMouseEnter={() => handleMouseEnter(category.slug)}
                        onMouseLeave={handleMouseLeave}
                      >
                        {category.subcategories.map((sub) => (
                          <Link
                            key={sub.name}
                            to={`/products/${sub.slug}`}
                            className="block px-5 py-2 text-sm text-foreground/80 hover:bg-secondary hover:text-accent transition-colors"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isMobileMenuOpen ? "max-h-[80vh] overflow-y-auto opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        {/* Product Categories - Dark background matching desktop */}
        <div className="bg-[hsl(0_0%_15%)] border-t border-white/10 p-4 space-y-1">
          {productMenuCategories.map((category) => (
            <div key={category.slug}>
              {category.subcategories.length === 0 ? (
                <Link
                  to={`/products/${category.slug}`}
                  className="flex items-center justify-between w-full py-3 text-base font-semibold uppercase tracking-wide font-serif text-white/85 hover:text-white transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {category.name}
                </Link>
              ) : (
                <>
                  <button
                    onClick={() => setMobileActiveCategory(mobileActiveCategory === category.slug ? null : category.slug)}
                    className="flex items-center justify-between w-full py-3 text-base font-semibold uppercase tracking-wide font-serif text-white/85"
                  >
                    {category.name}
                    <ChevronDown className={`w-4 h-4 text-white/60 transition-transform ${mobileActiveCategory === category.slug ? "rotate-180" : ""}`} />
                  </button>
                  
                  {mobileActiveCategory === category.slug && (
                    <div className="pl-4 pb-2 space-y-1">
                      {category.subcategories.map((sub) => (
                        <Link
                          key={sub.name}
                          to={`/products/${sub.slug}`}
                          className="block py-1.5 text-sm text-white/60 hover:text-white transition-colors"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
        
        {/* Utility Links - Light background */}
        <div className="bg-background p-4 space-y-1">
          {topNavLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`block py-2.5 text-base font-medium transition-colors ${
                location.pathname === link.path ? "text-accent" : "text-foreground/80"
              }`}
            >
              {link.name}
            </Link>
          ))}
          
          <div className="pt-4 border-t border-border/50">
            <Button asChild variant="premium" className="w-full">
              <Link to="/contact">Book Free Measure & Quote</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default MegaMenuHeader;
