import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUp } from "lucide-react";

import { hero } from "@/lib/content";
import { scrollToId } from "@/lib/scroll";

// Appears after the hero; the ring around it fills as the page is read.
export function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 600));

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          onClick={() => scrollToId("top")}
          aria-label={hero.backToTop}
          className="fixed bottom-5 right-5 z-30 grid size-12 place-items-center rounded-full bg-ink text-surface shadow-lift"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.25 }}
        >
          <svg viewBox="0 0 48 48" aria-hidden="true" className="absolute inset-0 -rotate-90">
            <motion.circle
              cx="24"
              cy="24"
              r="22"
              fill="none"
              strokeWidth="2.5"
              className="stroke-brand"
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
          <ArrowUp className="size-5" aria-hidden="true" />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
