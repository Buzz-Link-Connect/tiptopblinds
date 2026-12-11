import { useState, useEffect } from "react";
import { Download, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import BrochureLeadCapture from "./BrochureLeadCapture";

const FloatingBrochureButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Show the button after 2 seconds of scrolling or page load
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (isDismissed) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="fixed left-4 bottom-[13.5rem] z-40 hidden md:flex flex-row-reverse items-center gap-2"
        >
          <button
            onClick={() => setIsDismissed(true)}
            className="p-1.5 rounded-full bg-muted/80 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Dismiss brochure button"
          >
            <X className="w-3 h-3" />
          </button>
          <BrochureLeadCapture
            variant="premium"
            size="default"
            className="w-[240px] h-[48px] rounded-full shadow-lg hover:shadow-xl transition-shadow"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FloatingBrochureButton;
