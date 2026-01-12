import { useState, useEffect } from "react";
import { Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import CallbackRequestModal from "./CallbackRequestModal";

const FloatingCallbackButton = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling past the hero section (approx 500px)
      setIsVisible(window.scrollY > 500);
    };

    // Check initial scroll position
    handleScroll();
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, x: -20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: -20 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            onClick={() => setIsModalOpen(true)}
            className="fixed left-4 bottom-4 md:bottom-24 z-50 flex items-center gap-2 px-3 py-2 md:px-4 md:py-3 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-shadow group"
            aria-label="Request a call back"
          >
            <Phone className="w-5 h-5" />
            <span className="font-medium text-sm whitespace-nowrap">
              Request Call Back
            </span>
            
            {/* Pulse animation ring */}
            <span className="absolute inset-0 rounded-full bg-primary/30 animate-ping opacity-75" style={{ animationDuration: '2s' }} />
          </motion.button>
        )}
      </AnimatePresence>

      <CallbackRequestModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </>
  );
};

export default FloatingCallbackButton;
