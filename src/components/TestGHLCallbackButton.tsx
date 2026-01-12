import { useState } from "react";
import { PhoneCall } from "lucide-react";
import { motion } from "framer-motion";
import GHLCallbackModal from "./GHLCallbackModal";

const TestGHLCallbackButton = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        onClick={() => setIsModalOpen(true)}
        className="fixed right-4 bottom-24 z-50 flex items-center gap-2 px-4 py-3 bg-accent text-accent-foreground rounded-full shadow-lg hover:shadow-xl transition-shadow group"
        aria-label="Test GHL Form"
      >
        <PhoneCall className="w-5 h-5" />
        <span className="font-medium text-sm whitespace-nowrap">
          Test GHL Form
        </span>
        
        {/* Pulse animation ring */}
        <span className="absolute inset-0 rounded-full bg-accent/30 animate-ping opacity-75" style={{ animationDuration: '2s' }} />
      </motion.button>

      <GHLCallbackModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </>
  );
};

export default TestGHLCallbackButton;
