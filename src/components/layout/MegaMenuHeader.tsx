import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "@/lib/router-compat";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AwningsOfferPopup } from "@/components/LazyPopups";
import { MotorisedBlindsOfferPopup } from "@/components/LazyPopups";
import logo from "@/assets/logo.png";

type Announcement =
  | { id: string; text: string; popup: "zipscreen"; href?: undefined }
  | { id: string; text: string; href: string; popup?: undefined };

const announcements: Announcement[] = [
  { id: "zipscreen", text: "☀️ Save $1,000 on Zipscreen Blinds — Install Before Summer", popup: "zipscreen" as const },
];

// Navigation structure based on customer feedback
const topNavLinks = [
  { name: "Gallery", path: "/gallery" },
  { name: "Projects", path: "/projects" },
  { name: "Learning Centre", path: "/learning-centre" },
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
      
      
      { name: "Roman Blinds", slug: "curtains/roman-blinds" },
      { name: "Skylight Blinds", slug: "blinds/skylight-blinds" },
    ],
  },
  {
    name: "Outdoor",
    slug: "outdoor",
    subcategories: [
      { name: "Awnings", slug: "awnings" },
      { name: "Folding Arm Awnings", slug: "awnings/folding-arm-awnings" },
      { name: "ZipScreens", slug: "outdoor/zipscreens" },
      { name: "External Venetians", slug: "outdoor/external-venetians" },
      { name: "External Roof Systems", slug: "outdoor/external-roof-systems" },
    ],
  },
  {
    name: "Curtains",
    slug: "curtains",
    subcategories: [
      { name: "Sheer Curtains", slug: "curtains/sheer-curtains" },
      { name: "Double Curtains", slug: "curtains/double-curtains" },
    ],
  },
  {
    name: "Shutters",
    slug: "shutters",
    subcategories: [],
  },
  {
    name: "Motorisation",
    slug: "motorisation",
    subcategories: [
      { name: "Motorised Roller Blinds", slug: "motorisation/motorised-roller-blinds" },
      { name: "Motorised Curtains", slug: "motorisation/motorised-curtains" },
      { name: "Motorised Outdoor Blinds", slug: "motorisation/motorised-outdoor-blinds" },
      { name: "Accessories", slug: "motorisation/accessories" },
    ],
  },
];

const MegaMenuHeader = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileActiveCategory, setMobileActiveCategory] = useState<string | null>(null);
  const [showOfferPopup, setShowOfferPopup] = useState(false);
  const [showMotorisedPopup, setShowMotorisedPopup] = useState(false);
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnnouncementIndex((i) => (i + 1) % announcements.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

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
          : "bg-background/95 backdrop-blur-xs"
      }`}
    >
      {/* Rotating Announcement Bar (project case studies stay promotion-free) */}
      {!location.pathname.startsWith("/projects/case-studies/") && <div className="bg-red-600 text-white text-center py-2 px-4 relative overflow-hidden h-12 shadow-md">
        {announcements.map((ann, i) => {
          const className = `text-sm sm:text-base font-bold uppercase tracking-wide hover:underline absolute inset-0 flex items-center justify-center transition-all duration-500 ${
            i === announcementIndex ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
          }`;
          if (ann.href) {
            return (
              <a
                key={ann.id}
                href={ann.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
                onClick={() => {
                  window.dataLayer = window.dataLayer || [];
                  window.dataLayer.push({
                    event: 'banner_click',
                    banner_id: ann.id,
                    banner_text: ann.text,
                    banner_link: ann.href,
                    page_location: window.location.pathname,
                  });
                }}
              >
                {ann.text}
              </a>
            );
          }
          return (
            <button
              key={ann.id}
              onClick={() => {
                if (ann.popup === "zipscreen") setShowOfferPopup(true);
                else setShowMotorisedPopup(true);
              }}
              className={className}
            >
              {ann.text}
            </button>
          );
        })}
      </div>}

      {/* Offer Popups triggered from announcement bar */}
      <AwningsOfferPopup showOnLoad={false} externalOpen={showOfferPopup} onExternalOpenChange={setShowOfferPopup} />
      <MotorisedBlindsOfferPopup showOnLoad={false} externalOpen={showMotorisedPopup} onExternalOpenChange={setShowMotorisedPopup} />

      {/* Top Row - Utility Navigation */}
      <div className="border-b border-border/50">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 md:h-24">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <img decoding="async" 
                src={logo} 
                alt="Tip Top Blinds" 
                className="h-20 md:h-24 w-auto object-contain brightness-0"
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
                      ? "relative px-3 py-1.5 rounded-full border border-accent/40 text-accent bg-accent/5 animate-shimmer-pulse"
                      : location.pathname === link.path
                        ? "text-accent"
                        : "text-foreground/70"
                  }`}
                >
                  {link.highlight && (
                    <span className="pointer-events-none absolute inset-0 rounded-full border border-accent/30 animate-ping-slow opacity-40" />
                  )}
                  <span className="relative">{link.name}</span>
                </Link>
              ))}
              
              {/* Phone */}
              <a
                href="tel:0395444999"
                className="flex items-center space-x-2 text-sm font-semibold text-foreground hover:text-accent transition-colors"
              >
                <Phone className="w-4 h-4 text-accent" />
                <span>(03) 9544 4999</span>
              </a>
              
              <Button asChild variant="brass" size="sm">
                <a href="https://go.tiptopblinds.co/request-a-call-back" target="_blank" rel="noopener noreferrer">Request a Call Back</a>
              </Button>
              <Button asChild variant="premium" size="sm">
                <Link to="/contact">Book Free Measure</Link>
              </Button>
            </div>

            {/* Mobile Controls */}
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
          isMobileMenuOpen ? "max-h-[80vh] overflow-y-auto opacity-100" : "max-h-0 opacity-0 pointer-events-none"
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
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block py-2.5 text-base font-medium transition-colors ${
                link.highlight
                  ? "text-accent font-semibold"
                  : location.pathname === link.path
                    ? "text-accent"
                    : "text-foreground/80"
              }`}
            >
              {link.name}
              {link.highlight && (
                <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-accent/10 text-accent border border-accent/20">
                  Visit us
                </span>
              )}
            </Link>
          ))}
          
          <div className="pt-4 border-t border-border/50 space-y-2">
            <Button asChild variant="brass" className="w-full">
              <a href="https://go.tiptopblinds.co/request-a-call-back" target="_blank" rel="noopener noreferrer">Request a Call Back</a>
            </Button>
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
