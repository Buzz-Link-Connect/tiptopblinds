import { Link } from "react-router-dom";
import { ArrowRight, Truck, Clock, Shield, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-end pb-20 overflow-hidden">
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
        <div className="max-w-xl">
          <motion.h1 
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-white mb-5 leading-[1.1] drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            Blinds, Curtains & Shutters — Made for Your Home.
          </motion.h1>
          
          <motion.p 
            className="text-base md:text-lg text-white/85 mb-8 max-w-md leading-relaxed drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            We measure, make and install — so you don't have to worry about a thing.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
          >
            <Button asChild variant="premium" size="xl">
              <Link to="/contact">
                Free Measure & Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="premiumOutline" size="xl">
              <Link to="/products">Our Range</Link>
            </Button>
          </motion.div>

          <motion.div 
            className="flex flex-wrap gap-6 mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.9 }}
          >
            {[
              { icon: Truck, text: "Free Installation" },
              { icon: Clock, text: "70+ Years Experience" },
              { icon: Shield, text: "5 Year Warranty" },
              { icon: Award, text: "Australian Made" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-white/80">
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)]">{text}</span>
              </div>
            ))}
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
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <motion.div 
            className="w-1 h-2 bg-white/50 rounded-full"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
