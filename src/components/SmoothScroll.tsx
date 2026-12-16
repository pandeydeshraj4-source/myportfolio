import { useEffect } from "react";
import Lenis from "lenis";

import { setLenis } from "@/lib/scroll";

// Lenis smooth scrolling. Skipped for visitors who prefer reduced motion.
export function SmoothScroll({ enabled }: { enabled: boolean }) {
  useEffect(() => {
    if (!enabled) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, duration: 1.1 });
    setLenis(lenis);
    return () => {
      setLenis(null);
      lenis.destroy();
    };
  }, [enabled]);
  return null;
}
