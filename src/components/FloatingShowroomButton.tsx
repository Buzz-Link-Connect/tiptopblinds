import { useState, useEffect } from "react";
import { CalendarDays } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCalendly } from "@/components/CalendlyPopup";

const FloatingShowroomButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { openCalendly, CalendlyDialog } = useCalendly();

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.button
            onClick={openCalendly}
            initial={{ opacity: 0, scale: 0.8, x: -20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: -20 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            className="fixed left-4 bottom-[5rem] md:bottom-[9.5rem] z-40 flex items-center justify-center gap-2.5 w-[220px] h-[44px] md:w-[240px] md:h-[48px] rounded-full shadow-lg hover:shadow-xl transition-shadow overflow-hidden"
            style={{ backgroundColor: "#000000", color: "#FFFFFF" }}
            aria-label="Book a showroom visit"
          >
            {/* Shimmer sweep animation */}
            <motion.span
              className="absolute inset-0 rounded-full"
              style={{
                background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)",
              }}
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
            />

            {/* Wiggle icon */}
            <motion.span
              animate={{ rotate: [0, -12, 12, -8, 8, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 4, ease: "easeInOut" }}
              className="flex items-center relative z-10"
            >
              <CalendarDays className="w-5 h-5" />
            </motion.span>

            <span className="font-medium text-sm whitespace-nowrap relative z-10">
              Book Showroom Visit
            </span>
          </motion.button>
        )}
      </AnimatePresence>
      <CalendlyDialog />
    </>
  );
};

export default FloatingShowroomButton;
