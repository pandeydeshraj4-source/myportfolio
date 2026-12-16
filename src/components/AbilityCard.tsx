import { useEffect, useState, type PointerEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { IdCard, RotateCw } from "lucide-react";

import portrait from "@/assets/portrait.webp.asset.json";
import { abilityCard, hero, toolkit } from "@/lib/content";
import { SPRING_FLIP, SPRING_TILT, TILT_MAX } from "@/lib/motion";
import { Modal } from "./Modal";

const groups = toolkit.groups.slice(0, abilityCard.backGroups);
const face = "overflow-hidden rounded-card bg-ink text-surface shadow-lift [backface-visibility:hidden]";

// The light that follows the pointer across a face.
function Sheen({ background }: { background: MotionValue<string> }) {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 mix-blend-overlay"
      style={{ background }}
    />
  );
}

function TiltCard() {
  const reduce = useReducedMotion();
  const [flipped, setFlipped] = useState(false);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const mx = useMotionValue(50);
  const my = useMotionValue(30);
  const rotateX = useSpring(rx, SPRING_TILT);
  const tiltY = useSpring(ry, SPRING_TILT);
  const flip = useSpring(0, SPRING_FLIP);
  // Tilt and flip share one axis, so the card can lean while it turns over.
  const rotateY = useTransform([tiltY, flip], ([tilt, turn]: number[]) => (tilt ?? 0) + (turn ?? 0));
  const sheen = useMotionTemplate`radial-gradient(circle at ${mx}% ${my}%, color-mix(in oklab, var(--surface-2) 75%, transparent), transparent 55%)`;

  useEffect(() => {
    const target = flipped ? 180 : 0;
    if (reduce) flip.jump(target);
    else flip.set(target);
  }, [flipped, flip, reduce]);

  // Mouse and touch both arrive as pointer events; a finger dragged sideways tilts the card.
  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    ry.set((px - 0.5) * 2 * TILT_MAX);
    rx.set((0.5 - py) * 2 * TILT_MAX);
    mx.set((flipped ? 1 - px : px) * 100);
    my.set(py * 100);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div className="flex flex-col items-center gap-5">
      <div
        className="touch-pan-y"
        style={{ perspective: 1000 }}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onPointerCancel={onLeave}
      >
        <motion.div
          data-testid="ability-card"
          data-flipped={flipped}
          className="relative w-[min(22rem,86vw)] will-change-transform"
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        >
          {/* Front */}
          <article className={`relative ${face}`} aria-hidden={flipped} inert={flipped}>
            <div className="relative h-56 overflow-hidden bg-linear-to-br from-brand to-brand-strong">
              <p className="absolute left-6 top-6 text-xs font-medium uppercase tracking-[0.15em] text-surface/85">
                {abilityCard.kicker}
              </p>
              <img
                src={portrait.url}
                alt=""
                width={928}
                height={940}
                className="absolute -bottom-6 right-0 h-60 w-auto"
              />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-semibold tracking-tight">
                {abilityCard.title} <span className="text-surface/60">·</span>{" "}
                <span className="text-brand">{abilityCard.role}</span>
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-surface/85">
                {abilityCard.lines.map((line) => (
                  <li key={line} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
                    {line}
                  </li>
                ))}
              </ul>
              <dl className="mt-6 grid grid-cols-3 gap-2 border-t border-surface/15 pt-4">
                {abilityCard.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-[0.6875rem] uppercase tracking-[0.15em] text-surface/60">{stat.label}</dt>
                    <dd className="text-sm font-semibold">{stat.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 font-mono text-[0.6875rem] tracking-widest text-surface/50">{abilityCard.serial}</p>
            </div>
            <Sheen background={sheen} />
          </article>

          {/* Back */}
          <article
            className={`absolute inset-0 flex flex-col p-6 [transform:rotateY(180deg)] ${face}`}
            aria-hidden={!flipped}
            inert={!flipped}
          >
            <div className="flex items-center justify-between text-xs font-medium uppercase tracking-[0.15em] text-surface/70">
              <span>{abilityCard.backKicker}</span>
              <span className="text-brand">{abilityCard.role}</span>
            </div>
            <dl className="mt-5 flex-1 space-y-4 overflow-hidden">
              {groups.map((group) => (
                <div key={group.title} className="border-t border-surface/15 pt-3">
                  <dt className="text-[0.6875rem] uppercase tracking-[0.15em] text-surface/60">{group.title}</dt>
                  <dd className="mt-1.5 text-[0.9375rem] font-medium leading-snug">
                    {group.items.map((item) => item.name).join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 font-mono text-[0.6875rem] tracking-widest text-surface/50">{abilityCard.serial}</p>
            <Sheen background={sheen} />
          </article>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={() => setFlipped((value) => !value)}
        aria-pressed={flipped}
        className="inline-flex h-11 items-center gap-2 rounded-full bg-surface-2 px-5 text-sm font-semibold text-foreground shadow-lift transition-transform duration-200 hover:scale-105"
      >
        <RotateCw className="size-4" aria-hidden="true" />
        {flipped ? abilityCard.flipBackCta : abilityCard.flipCta}
      </button>
    </div>
  );
}

export function AbilityCard() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="nav-link inline-flex h-12 items-center gap-2 px-2 text-sm font-semibold"
      >
        <IdCard className="size-4" aria-hidden="true" />
        {hero.abilityCta}
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title={`${abilityCard.title} — ${abilityCard.kicker}`}>
        <TiltCard />
      </Modal>
    </>
  );
}
