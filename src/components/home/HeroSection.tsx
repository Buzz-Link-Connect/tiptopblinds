import { Link } from "react-router-dom";
import { ArrowRight, Shield, Award, Clock, Truck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const trustBadges = [
  { icon: Star, text: "500+ 5-Star Reviews", highlight: true, link: "/testimonials" },
  { icon: Shield, text: "5 Year Warranty" },
  { icon: Award, text: "70+ Years Experience" },
  { icon: Truck, text: "Free Installation" },
  { icon: Clock, text: "Australian Made" },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-start pt-32 md:pt-36 overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 bg-background">
        <div className="absolute inset-0 overflow-hidden">
          <iframe
            src="https://www.youtube.com/embed/YmUfvsrlLhs?autoplay=1&mute=1&loop=1&playlist=YmUfvsrlLhs&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&vq=hd1080&hd=1"
            title="Hero background video"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none min-w-full min-h-full w-auto h-auto"
            style={{ 
              border: 'none',
              aspectRatio: '16/9',
              width: 'max(100%, 177.78vh)',
              height: 'max(100%, 56.25vw)',
            }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          />
        </div>
        {/* Darker overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/75 to-background/40" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.span 
            className="label-uppercase inline-block mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Premium Window Furnishings
          </motion.span>
          
          <motion.h1 
            className="heading-display text-foreground mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            Beautifully Crafted Window Furnishings for Exceptional Homes
          </motion.h1>
          
          <motion.p 
            className="text-body-lg mb-10 max-w-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            Transform your living spaces with bespoke blinds, curtains, shutters, 
            and awnings. Expertly measured, custom made, and professionally installed.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
          >
            <Button asChild variant="premium" size="xl">
              <Link to="/contact">
                Book a Free Measure & Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="premiumOutline" size="xl">
              <Link to="/products">Explore Our Range</Link>
            </Button>
          </motion.div>

          {/* Trust Badges */}
          <motion.div 
            className="flex flex-wrap gap-4 md:gap-6 mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1 }}
          >
            {trustBadges.map((badge, index) => {
              const BadgeContent = (
                <>
                  <motion.div
                    animate={badge.highlight ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <badge.icon className={`w-4 h-4 ${badge.highlight ? 'text-primary fill-primary' : 'text-primary'}`} />
                  </motion.div>
                  <span className="text-sm font-medium text-foreground">{badge.text}</span>
                </>
              );

              const badgeClasses = `flex items-center gap-2 backdrop-blur-sm border rounded-full px-4 py-2 transition-all duration-300 ${
                badge.highlight 
                  ? 'bg-primary/10 border-primary/30 hover:bg-primary/20 hover:border-primary/50 cursor-pointer' 
                  : 'bg-background/60 border-border/50'
              }`;

              return badge.link ? (
                <Link key={index} to={badge.link} className={badgeClasses}>
                  {BadgeContent}
                </Link>
              ) : (
                <div key={index} className={badgeClasses}>
                  {BadgeContent}
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ 
          opacity: { duration: 0.5, delay: 1.2 },
          y: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex items-start justify-center p-2">
          <motion.div 
            className="w-1 h-2 bg-foreground/50 rounded-full"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
