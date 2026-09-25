import { motion } from "framer-motion";
import { ReactNode, useEffect } from "react";

interface PageTransitionProps {
  children: ReactNode;
}

const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
  },
  exit: {
    opacity: 0,
    y: -20,
  },
};

const pageTransition = {
  type: "tween" as const,
  ease: "anticipate" as const,
  duration: 0.4,
};

// The first page a visitor lands on is server-rendered and must be visible
// immediately (fast first paint / LCP). Only animate on later in-app navigations.
let hasMountedOnce = false;

const PageTransition = ({ children }: PageTransitionProps) => {
  const skipInitial = !hasMountedOnce;
  useEffect(() => {
    hasMountedOnce = true;
  }, []);
  return (
    <motion.div
      initial={skipInitial ? false : "initial"}
      animate="animate"
      exit="exit"
      variants={pageVariants}
      transition={pageTransition}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
