import { useEffect, useState, type PointerEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowDownRight, Pause, Play } from "lucide-react";

import portrait from "@/assets/portrait.webp.asset.json";
import { hero } from "@/lib/content";
import { EASE_OUT_EXPO, EASE_REVEAL, FLIP_INTERVAL, HERO_DELAY, HERO_SETTLE, SPRING_POINTER } from "@/lib/motion";
import { scrollToId } from "@/lib/scroll";
import { AbilityCard } from "./AbilityCard";
import { useReady } from "./ReadyContext";

const nameWords = hero.name.split(" ");
const charCount = hero.name.replace(/\s/g, "").length;
const roleWords = hero.role.split(" ");
// The role line starts as the name finishes; later items follow it.
const ROLE_DELAY = HERO_DELAY + charCount * 0.03 + 0.25;
const AFTER_ROLE = ROLE_DELAY + roleWords.length * 0.04 + 0.1;

const fadeUp = (delay: number) => ({
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_REVEAL, delay } },
});

// A tear-off desk calendar: every 2.4s the top page flips down to show the next skill.
function SkillFlip() {
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState(0);
  const [playing, setPlaying] = useState(false);
  const total = hero.skills.length;

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setIndex((i) => {
        setPrev(i);
        return (i + 1) % total;
      });
    }, FLIP_INTERVAL);
    return () => clearInterval(id);
  }, [playing, total]);

  const half = "absolute inset-x-0 h-1/2 overflow-hidden bg-surface-2";
  const face = "absolute inset-x-0 flex h-[200%] items-center justify-center px-4 text-center text-lg font-semibold text-brand-strong";
  const page = (text: string | undefined, part: "top" | "bottom") => (
    <span className={`${face} ${part === "top" ? "top-0" : "bottom-0"}`}>
      <span className="truncate">{text}</span>
    </span>
  );

  return (
    <div className="flex items-end gap-3">
      <span className="sr-only">
        {hero.skillsLabel}: {hero.skills.join(", ")}
      </span>
      <div aria-hidden="true" className="relative w-[min(20rem,100%)] min-w-0 pt-2">
        {/* binder rings */}
        <span className="absolute left-[22%] top-0 z-10 h-4 w-1.5 rounded-full bg-ink" />
        <span className="absolute right-[22%] top-0 z-10 h-4 w-1.5 rounded-full bg-ink" />
        <div className="overflow-hidden rounded-xl border border-line shadow-lift">
          <div className="flex h-7 items-center justify-between bg-brand px-4 text-[0.6875rem] font-semibold uppercase tracking-[0.15em] text-surface">
            <span>{hero.skillsLabel}</span>
            <span className="tabular-nums">
              {String(index + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
            </span>
          </div>
          <div className="relative h-16 bg-surface-2" style={{ perspective: 500 }}>
            {/* resting pages */}
            <div className={`${half} top-0`}>{page(hero.skills[index], "top")}</div>
            <div className={`${half} bottom-0`}>{page(hero.skills[prev], "bottom")}</div>
            {/* the page that flips: its front falls away, its back lands on the bottom half */}
            <motion.div
              key={`top-${index}`}
              className={`${half} top-0 origin-bottom will-change-transform`}
              style={{ backfaceVisibility: "hidden" }}
              initial={{ rotateX: 0 }}
              animate={{ rotateX: -90 }}
              transition={{ duration: 0.25, ease: "easeIn" }}
            >
              {page(hero.skills[prev], "top")}
            </motion.div>
            <motion.div
              key={`bottom-${index}`}
              className={`${half} bottom-0 origin-top will-change-transform`}
              style={{ backfaceVisibility: "hidden" }}
              initial={{ rotateX: 90 }}
              animate={{ rotateX: 0 }}
              transition={{ duration: 0.25, ease: "easeOut", delay: 0.25 }}
            >
              {page(hero.skills[index], "bottom")}
            </motion.div>
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? "Pause skills" : "Play skills"}
        className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-surface-2/60 text-muted-foreground transition-colors hover:text-foreground"
      >
        {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
      </button>
    </div>
  );
}

export function Hero() {
  const ready = useReady();
  const state = ready ? "show" : "hidden";

  // The portrait and the warm light behind it drift with the mouse, for a sense of depth.
  const px = useSpring(useMotionValue(0), SPRING_POINTER);
  const py = useSpring(useMotionValue(0), SPRING_POINTER);
  const portraitX = useTransform(px, (v) => v * -22);
  const portraitY = useTransform(py, (v) => v * -12);
  const glowX = useTransform(px, (v) => v * 70);
  const glowY = useTransform(py, (v) => v * 50);
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      id="top"
      aria-label="Introduction"
      onPointerMove={onPointerMove}
      className="hero-mist relative isolate flex min-h-dvh flex-col overflow-hidden pt-16 outline-hidden"
    >
      <div aria-hidden="true" className="grain -z-10" />

      {/* The whole scene tips back into place as the intro curtain lifts. */}
      <motion.div
        className="container-page relative z-10 flex flex-1 flex-col justify-center pb-10 pt-10 will-change-transform lg:pb-28"
        style={{ transformPerspective: 1400 }}
        initial={{ rotateX: 7, scale: 1.05, y: 36 }}
        animate={ready ? { rotateX: 0, scale: 1, y: 0 } : { rotateX: 7, scale: 1.05, y: 36 }}
        transition={{ duration: HERO_SETTLE, ease: EASE_OUT_EXPO }}
      >
        <motion.div
          className="flex flex-wrap items-center gap-x-6 gap-y-3"
          initial="hidden"
          animate={state}
          variants={fadeUp(HERO_DELAY)}
        >
          <p className="eyebrow">{hero.eyebrow}</p>
          {hero.availability ? (
            <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface-2/60 py-1.5 pl-3 pr-4 text-sm font-medium">
              <span aria-hidden="true" className="relative grid size-2 place-items-center">
                <span className="absolute size-2 animate-pulse-dot rounded-full bg-brand" />
                <span className="size-2 rounded-full bg-brand" />
              </span>
              {hero.availability}
            </p>
          ) : null}
        </motion.div>

        <motion.h1
          aria-label={hero.name}
          className="text-display mt-6"
          initial="hidden"
          animate={state}
          variants={{ show: { transition: { staggerChildren: 0.03, delayChildren: HERO_DELAY } } }}
        >
          {nameWords.map((word, w) => (
            <span key={w} aria-hidden="true" className="inline-block whitespace-nowrap">
              {word.split("").map((char, c) => (
                <motion.span
                  key={c}
                  className="inline-block will-change-transform"
                  variants={{
                    hidden: { y: 40, opacity: 0 },
                    show: { y: 0, opacity: 1, transition: { duration: 0.8, ease: EASE_REVEAL } },
                  }}
                >
                  {char}
                </motion.span>
              ))}
              {w < nameWords.length - 1 ? <span className="inline-block">&nbsp;</span> : null}
            </span>
          ))}
        </motion.h1>

        <div className="mt-8 max-w-xl lg:max-w-[52%]">
          <motion.p
            aria-label={hero.role}
            className="text-lg font-medium sm:text-xl"
            initial="hidden"
            animate={state}
            variants={{ show: { transition: { staggerChildren: 0.04, delayChildren: ROLE_DELAY } } }}
          >
            {roleWords.map((word, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                className="inline-block"
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_REVEAL } },
                }}
              >
                {word}&nbsp;
              </motion.span>
            ))}
          </motion.p>

          <motion.div className="mt-5" initial="hidden" animate={state} variants={fadeUp(AFTER_ROLE)}>
            <SkillFlip />
          </motion.div>

          <motion.p
            className="mt-5 text-base text-muted-foreground sm:text-lg"
            initial="hidden"
            animate={state}
            variants={fadeUp(AFTER_ROLE + 0.1)}
          >
            {hero.intro}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-3"
            initial="hidden"
            animate={state}
            variants={fadeUp(AFTER_ROLE + 0.2)}
          >
            <button
              type="button"
              onClick={() => scrollToId("projects")}
              className="h-12 rounded-full bg-ink px-6 text-sm font-semibold text-surface transition-colors duration-300 hover:bg-brand"
            >
              {hero.primaryCta}
            </button>
            <button
              type="button"
              onClick={() => scrollToId("contact")}
              className="h-12 rounded-full border border-ink/25 bg-surface-2/60 px-6 text-sm font-semibold transition-colors duration-300 hover:border-brand hover:text-brand-strong"
            >
              {hero.secondaryCta}
            </button>
            <AbilityCard />
          </motion.div>
        </div>

        {/* Portrait: below the text on small screens, bottom-right on large ones. */}
        <motion.div
          className="pointer-events-none relative mx-auto mt-10 w-[min(20rem,78vw)] lg:absolute lg:bottom-0 lg:right-[clamp(1.25rem,4vw,3rem)] lg:-z-10 lg:mx-0 lg:mt-0 lg:w-[min(34rem,42vw,72vh)]"
          initial="hidden"
          animate={state}
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { duration: 1.2, ease: EASE_REVEAL, delay: HERO_DELAY + 0.3 } },
          }}
        >
          <motion.div
            aria-hidden="true"
            className="absolute inset-x-[8%] bottom-0 top-[18%] rounded-t-full bg-brand/15 blur-2xl"
            style={{ x: glowX, y: glowY }}
          />
          <motion.div style={{ x: portraitX, y: portraitY }}>
          <img
            src={portrait.url}
            alt={hero.portraitAlt}
            width={928}
            height={940}
            fetchPriority="high"
            decoding="async"
            className="portrait-fade relative block h-auto w-full animate-float will-change-transform"
          />
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.button
        type="button"
        onClick={() => scrollToId("projects")}
        className="absolute bottom-6 left-[clamp(1.25rem,4vw,3rem)] z-10 hidden min-h-11 items-center gap-4 text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground transition-colors hover:text-foreground lg:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ duration: 0.6, delay: AFTER_ROLE + 0.4 }}
      >
        <span aria-hidden="true" className="relative block h-10 w-px overflow-hidden bg-line">
          <span className="absolute inset-x-0 top-0 h-1/3 animate-scroll-dot bg-brand" />
        </span>
        {hero.scrollLabel}
        <ArrowDownRight className="size-4" aria-hidden="true" />
      </motion.button>
    </section>
  );
}
