import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "motion/react";

import { intro, site } from "@/lib/content";
import { EASE_OUT_EXPO, EASE_REVEAL, INTRO_CURTAIN, LOADER_DURATION } from "@/lib/motion";

const SEEN_KEY = "intro-seen";
const words = site.name.split(" ");

// The opening sequence: the name rises letter by letter over a counter, then the dark
// curtain lifts off the page. It plays once per browser session and can be skipped.
export function Loader({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(true);
  const count = useMotionValue(0);
  const label = useTransform(count, (v) => String(Math.round(v)).padStart(3, "0"));
  const progress = useTransform(count, (v) => v / 100);
  const done = useRef(onDone);
  done.current = onDone;
  const finished = useRef(false);

  // The page starts its own reveal as the curtain begins to lift.
  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Private browsing: the intro simply plays again next time.
    }
    setVisible(false);
    done.current();
  }, []);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) !== null;
    } catch {
      seen = false;
    }
    if (seen) {
      finish();
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const controls = animate(count, 100, {
      duration: reduce ? 0.2 : LOADER_DURATION,
      ease: "easeOut",
      onComplete: finish,
    });
    return () => controls.stop();
  }, [count, finish]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          id="loader"
          className="fixed inset-0 z-[100] flex flex-col bg-stage text-stage-fg will-change-transform [--brand:var(--stage-accent)]"
          initial="hidden"
          animate="show"
          exit="exit"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.035, delayChildren: 0.1 } },
            exit: { y: "-100%", transition: { duration: INTRO_CURTAIN, ease: EASE_OUT_EXPO, delay: 0.1 } },
          }}
        >
          <p role="status" className="sr-only">
            {intro.loading}
          </p>
          <div className="container-page flex h-16 shrink-0 items-center justify-between text-xs font-medium uppercase tracking-[0.15em] text-stage-dim">
            <span>{site.monogram}</span>
            <span>
              {intro.label} · {intro.year}
            </span>
          </div>

          <motion.div
            aria-hidden="true"
            className="container-page flex flex-1 flex-col justify-center"
            style={{ transformPerspective: 1200 }}
            variants={{ exit: { opacity: 0, scale: 1.08, rotateX: -8, transition: { duration: 0.45, ease: EASE_OUT_EXPO } } }}
          >
            <p className="text-display">
              {words.map((word, w) => (
                <span key={w} className="mr-[0.22em] inline-block overflow-hidden whitespace-nowrap pb-[0.08em] align-bottom">
                  {word.split("").map((char, c) => (
                    <motion.span
                      key={c}
                      className="inline-block will-change-transform"
                      variants={{
                        hidden: { y: "110%" },
                        show: { y: 0, transition: { duration: 0.9, ease: EASE_REVEAL } },
                      }}
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
              ))}
            </p>
          </motion.div>

          <div className="container-page shrink-0 pb-8">
            <div className="flex items-end justify-between gap-6">
              <motion.span aria-hidden="true" className="font-mono text-sm tabular-nums text-stage-dim">
                {label}
              </motion.span>
              <button
                type="button"
                onClick={finish}
                className="nav-link min-h-11 text-sm font-medium text-stage-fg"
              >
                {intro.skip}
              </button>
            </div>
            <div className="mt-3 h-px w-full overflow-hidden bg-stage-line">
              <motion.div className="h-full origin-left bg-stage-accent will-change-transform" style={{ scaleX: progress }} />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
