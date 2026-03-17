import { useState, useEffect } from "react";
import { CalendarDays } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const FloatingShowroomButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.a
          href="/showroom#book-showroom-visit"
          initial={{ opacity: 0, scale: 0.8, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0.8, x: 20 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
          className="fixed right-4 bottom-4 md:bottom-24 z-40 flex items-center gap-2 px-3 py-2 md:px-4 md:py-3 rounded-full shadow-lg hover:shadow-xl transition-shadow group"
          style={{ backgroundColor: "#787974", color: "#FFFFFF" }}
          aria-label="Book a showroom visit"
        >
          {/* Pulsing ring to draw attention */}
          <span
            className="absolute inset-0 rounded-full opacity-75 animate-ping"
            style={{ backgroundColor: "rgba(120,121,116,0.3)", animationDuration: "2.5s" }}
          />

          {/* Subtle bounce on the icon */}
          <motion.span
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="flex items-center"
          >
            <CalendarDays className="w-5 h-5" />
          </motion.span>

          <span className="font-medium text-sm whitespace-nowrap">
            Book Showroom Visit
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
};

export default FloatingShowroomButton;
