import { useState, useEffect } from "react";
import { Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const CALLBACK_URL = "https://go.tiptopblinds.co/request-a-call-back";

const FloatingCallbackButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.a
          href={CALLBACK_URL}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.8, x: -20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0.8, x: -20 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
          className="fixed left-4 bottom-4 md:bottom-24 z-40 flex items-center justify-center gap-2.5 w-[220px] h-[44px] md:w-[240px] md:h-[48px] bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-shadow group"
          aria-label="Request a call back"
        >
          <Phone className="w-5 h-5" />
          <span className="font-medium text-sm whitespace-nowrap">
            Request Call Back
          </span>

          {/* Pulse animation ring */}
          <span className="absolute inset-0 rounded-full bg-primary/30 animate-ping opacity-75" style={{ animationDuration: '2s' }} />
        </motion.a>
      )}
    </AnimatePresence>
  );
};

export default FloatingCallbackButton;
