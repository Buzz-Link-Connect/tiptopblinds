import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-start pt-32 md:pt-36 overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 bg-background">
        <div className="absolute inset-0 overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none min-w-full min-h-full w-auto h-auto object-cover"
            
            ref={(el) => { if (el) el.playbackRate = 0.75; }}
          >
            <source src="/videos/hero-banner.mp4" type="video/mp4" />
          </video>
        </div>
        
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.span 
            className="label-uppercase inline-block mb-6 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Premium Window Furnishings
          </motion.span>
          
          <motion.h1 
            className="heading-display text-white mb-6 drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            Beautifully Crafted Window Furnishings for Exceptional Homes
          </motion.h1>
          
          <motion.p 
            className="text-body-lg mb-10 max-w-xl text-white/90 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]"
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
