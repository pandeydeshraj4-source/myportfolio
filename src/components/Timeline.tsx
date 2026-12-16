import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

import { timeline } from "@/lib/content";
import { EASE_REVEAL, SPRING_SCROLL } from "@/lib/motion";
import { revealChild, revealParent, VIEWPORT } from "@/lib/motion";

function useIsDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => setDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return desktop;
}

const pad = (n: number) => String(n).padStart(2, "0");

export function Timeline() {
  const listRef = useRef<HTMLOListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const desktop = useIsDesktop();
  const total = timeline.entries.length;
  const [active, setActive] = useState(0);
  const current = timeline.entries[active];

  // The line draws, and the progress dot travels, as the list scrolls through the middle of the screen.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 55%", "end 55%"] });
  const progress = useSpring(scrollYProgress, SPRING_SCROLL);
  const dotTop = useTransform(progress, (v) => `${Math.max(0, Math.min(1, v)) * 100}%`);
  const dial = useTransform(progress, [0, 1], [0, 150]);
  const dialBack = useTransform(progress, [0, 1], [0, -90]);

  // The chapter in focus is the last entry whose top has crossed that line.
  useMotionValueEvent(scrollYProgress, "change", () => {
    const line = window.innerHeight * 0.55;
    let index = 0;
    itemRefs.current.forEach((el, i) => {
      if (el && el.getBoundingClientRect().top <= line) index = i;
    });
    setActive(index);
  });

  return (
    <section id="story" aria-labelledby="story-heading" className="overflow-x-clip bg-surface py-24 outline-hidden sm:py-32">
      <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        {/* Sticky panel: stays in place and shows the year of the chapter being read. */}
        <div className="relative lg:sticky lg:top-28 lg:self-start">
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -z-0 hidden size-[40rem] -translate-x-1/2 -translate-y-1/2 lg:block">
            <motion.svg viewBox="0 0 400 400" className="absolute inset-0 size-full text-line will-change-transform" style={{ rotate: dial }}>
              <circle cx="200" cy="200" r="196" fill="none" stroke="currentColor" strokeWidth="6" strokeDasharray="1 37" />
              <circle cx="200" cy="200" r="150" fill="none" stroke="currentColor" strokeWidth="0.75" />
              <circle cx="200" cy="200" r="104" fill="none" stroke="currentColor" strokeWidth="5" strokeDasharray="1 21" />
            </motion.svg>
            <motion.svg viewBox="0 0 400 400" className="absolute inset-0 size-full text-line will-change-transform" style={{ rotate: dialBack }}>
              <circle cx="200" cy="200" r="172" fill="none" stroke="currentColor" strokeWidth="0.75" />
              <circle cx="200" cy="200" r="128" fill="none" stroke="currentColor" strokeWidth="5" strokeDasharray="1 29" />
              <circle cx="200" cy="200" r="78" fill="none" stroke="currentColor" strokeWidth="0.75" />
            </motion.svg>
          </div>

          <motion.div initial="hidden" whileInView="show" viewport={VIEWPORT} variants={revealParent} className="relative">
            <motion.p variants={revealChild} className="eyebrow">
              {timeline.eyebrow}
            </motion.p>
            <motion.h2 variants={revealChild} id="story-heading" className="text-h2 mt-4">
              {timeline.heading}
            </motion.h2>
          </motion.div>

          <div aria-hidden="true" className="relative mt-6 hidden lg:block">
            <div className="h-[clamp(7rem,13vw,11rem)] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.p
                  key={current?.year}
                  className="text-[clamp(7rem,13vw,11rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums will-change-transform"
                  initial={{ y: "70%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-70%", opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE_REVEAL }}
                >
                  {current?.year}
                </motion.p>
              </AnimatePresence>
            </div>
            <div className="mt-4 h-7 overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.p
                  key={active}
                  className="font-mono text-sm uppercase tracking-[0.15em] text-brand-strong"
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE_REVEAL }}
                >
                  {current?.title}
                </motion.p>
              </AnimatePresence>
            </div>
            <div className="mt-6 flex items-center gap-4">
              <p className="text-sm tabular-nums">
                <span className="font-semibold">{pad(active + 1)}</span>
                <span className="text-muted-foreground"> / {pad(total)}</span>
              </p>
              <div className="h-0.5 w-40 overflow-hidden rounded-full bg-line">
                <motion.div className="h-full origin-left bg-ink will-change-transform" style={{ scaleX: progress }} />
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          {/* Small screens: a pinned chapter counter instead of the big year. */}
          <div className="pointer-events-none sticky top-20 z-20 flex justify-center pb-8 lg:hidden">
            <p className="rounded-full border border-line bg-surface-2/85 px-4 py-2 text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground shadow-card backdrop-blur-md">
              {timeline.pillLabel} ·{" "}
              <span className="tabular-nums text-foreground">
                {pad(active + 1)} / {pad(total)}
              </span>
            </p>
          </div>

          <ol ref={listRef} className="relative">
            <div aria-hidden="true" className="absolute inset-y-0 left-[7px] w-0.5 bg-line">
              <motion.div className="absolute inset-0 origin-top bg-ink will-change-transform" style={{ scaleY: progress }} />
              <motion.div
                className="absolute left-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand ring-4 ring-brand/25"
                style={{ top: dotTop }}
              />
            </div>

            {timeline.entries.map((entry, i) => {
              const on = i === active;
              return (
                <li
                  key={entry.title}
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  aria-current={on ? "step" : undefined}
                  className="relative grid grid-cols-[16px_minmax(0,1fr)] gap-x-6 pb-10 last:pb-0 sm:gap-x-10 lg:pb-16"
                >
                  <motion.span
                    aria-hidden="true"
                    className="mt-9 size-4 rounded-full border-[3px] border-surface bg-ink"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.4, ease: EASE_REVEAL }}
                  />
                  <motion.article
                    className="will-change-transform"
                    initial={desktop ? { opacity: 0, x: 40, y: 0 } : { opacity: 0, x: 0, y: 40 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: EASE_REVEAL }}
                  >
                    <div
                      className={`rounded-card border p-7 transition-[background-color,border-color,box-shadow] duration-500 sm:p-9 ${
                        on ? "border-brand bg-surface-2 shadow-lift" : "border-line bg-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="inline-block rounded-full bg-brand px-3 py-1 text-xs font-semibold tabular-nums text-surface">
                          {entry.year}
                        </span>
                        <span className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                          {timeline.chapterLabel} {pad(i + 1)}
                        </span>
                      </div>
                      <h3 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">{entry.title}</h3>
                      <p className="mt-3 text-muted-foreground sm:text-lg">{entry.description}</p>
                    </div>
                  </motion.article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
