import { Link } from "@/lib/router-compat";
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";
import logo from "@/assets/logo.png";
import { SHOWROOM_HOURS } from "@/data/showroomHours";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <img decoding="async" 
                src={logo} 
                alt="Tip Top Blinds" 
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6">
              Premium window furnishings for exceptional Australian homes. 
              Crafted with care, installed with precision.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/tiptopblinds"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 hover:text-accent transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/tiptopblinds"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 hover:text-accent transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://au.linkedin.com/company/tiptop-blinds"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 hover:text-accent transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { name: "About Us", path: "/about" },
                { name: "Our Products", path: "/products" },
                { name: "Projects", path: "/projects" },
                { name: "Learning Centre", path: "/learning-centre" },
                { name: "Blog", path: "/blog" },
                { name: "Testimonials", path: "/testimonials" },
                { name: "Contact", path: "/contact" },
              ].map(
                ({ name: link, path }) => (
                  <li key={link}>
                    <Link
                      to={path}
                      className="text-primary-foreground/70 text-sm hover:text-accent transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-6">
              Products
            </h4>
            <ul className="space-y-3">
              {["Blinds", "Curtains", "Shutters", "Awnings", "Custom Solutions"].map(
                (product) => (
                  <li key={product}>
                    <Link
                      to={`/products/${product.toLowerCase().replace(" ", "-")}`}
                      className="text-primary-foreground/70 text-sm hover:text-accent transition-colors"
                    >
                      {product}
                    </Link>
                  </li>
                )
              )}
            </ul>

            <h4 className="text-sm font-semibold tracking-wider uppercase mt-8 mb-6">
              Projects
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/projects" className="text-primary-foreground/70 text-sm hover:text-accent transition-colors">
                  All Projects
                </Link>
              </li>
              <li>
                <Link to="/projects/commercial" className="text-primary-foreground/70 text-sm hover:text-accent transition-colors">
                  Commercial Projects
                </Link>
              </li>
              <li>
                <Link to="/projects/residential" className="text-primary-foreground/70 text-sm hover:text-accent transition-colors">
                  Residential Projects
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-6">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <Phone className="w-4 h-4 mt-1 text-accent" />
                <div>
                  <p className="text-sm text-primary-foreground/70">Call Us</p>
                  <a
                    href="tel:0395444999"
                    className="text-sm font-medium hover:text-accent transition-colors"
                  >
                    (03) 9544 4999
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-4 h-4 mt-1 text-accent" />
                <div>
                  <p className="text-sm text-primary-foreground/70">Email</p>
                  <a
                    href="mailto:info@tiptopblinds.com.au"
                    className="text-sm font-medium hover:text-accent transition-colors"
                  >
                    info@tiptopblinds.com.au
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 mt-1 text-accent" />
                <div>
                  <p className="text-sm text-primary-foreground/70">Showroom</p>
                  <Link to="/showroom" className="hover:text-accent transition-colors">
                    <p className="text-sm font-medium">46–50 Buckland Street</p>
                  </Link>
                  <p className="text-sm font-medium"><Link to="/service-areas/clayton" className="hover:text-accent transition-colors">Clayton</Link>, VIC 3168</p>
                </div>
              </li>
            </ul>
            <div className="mt-5 text-xs text-primary-foreground/70">
              <p className="mb-2 font-medium text-primary-foreground">Opening hours</p>
              <div className="space-y-1">
                {SHOWROOM_HOURS.map((hours) => (
                  <p key={hours.label}>{hours.shortLabel}: {hours.display}</p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-primary-foreground/10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-primary-foreground/80">
              © {currentYear} Tip Top Blinds. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link
                to="/privacy"
                className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
