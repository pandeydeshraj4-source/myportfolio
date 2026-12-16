import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { Award } from "lucide-react";

import certificate from "@/assets/certificate.png.asset.json";
import { about } from "@/lib/content";
import { EASE_OUT_EXPO, revealChild, revealParent, VIEWPORT } from "@/lib/motion";
import { Lightbox } from "./Lightbox";
import { SectionHeading } from "./SectionHeading";

// A card behind double doors: the two leaves swing inward when the card scrolls into view.
function Doorway({ index, children }: { index: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const id = setTimeout(() => setOpen(true), 250 + index * 220);
    return () => clearTimeout(id);
  }, [inView, index]);

  const leaf =
    "door-leaf pointer-events-none absolute inset-y-0 w-1/2 border border-line bg-surface-2 will-change-transform";
  const swing = { duration: 1.1, ease: EASE_OUT_EXPO };

  return (
    <div
      ref={ref}
      className="relative h-full overflow-hidden rounded-card border border-line bg-surface transition-transform duration-300 ease-out hover:-translate-y-1"
      style={{ perspective: 2400 }}
    >
      <div className="flex h-full flex-col px-8 py-9 lg:px-12">{children}</div>
      <motion.div
        aria-hidden="true"
        className={`${leaf} left-0 origin-left rounded-l-card`}
        initial={false}
        animate={{ rotateY: open ? 86 : 0 }}
        transition={swing}
      >
        <span className="absolute inset-3 rounded-l-[1.25rem] rounded-r-md border border-line" />
        <span className="absolute left-6 top-6 font-mono text-xs text-muted-foreground">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="absolute right-4 top-1/2 size-3 -translate-y-1/2 rounded-full bg-brand" />
      </motion.div>
      <motion.div
        aria-hidden="true"
        className={`${leaf} right-0 origin-right rounded-r-card`}
        initial={false}
        animate={{ rotateY: open ? -86 : 0 }}
        transition={swing}
      >
        <span className="absolute inset-3 rounded-l-md rounded-r-[1.25rem] border border-line" />
        <span className="absolute left-4 top-1/2 size-3 -translate-y-1/2 rounded-full bg-brand" />
      </motion.div>
    </div>
  );
}

export function About() {
  const [certOpen, setCertOpen] = useState(false);

  return (
    <section id="about" aria-labelledby="about-heading" className="py-24 outline-hidden sm:py-36">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <SectionHeading id="about-heading" eyebrow={about.eyebrow} heading={about.heading} />
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            variants={revealParent}
            className="space-y-6 text-lg"
          >
            {about.paragraphs.map((p) => (
              <motion.p key={p} variants={revealChild}>
                {p}
              </motion.p>
            ))}
          </motion.div>
        </div>

        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          variants={revealParent}
          className="mt-16 grid gap-6 md:grid-cols-3"
        >
          {about.facts.map((fact, i) => (
            <motion.li key={fact.title} variants={revealChild}>
              <Doorway index={i}>
                <span aria-hidden="true" className="text-3xl">
                  {fact.emoji}
                </span>
                <h3 className="text-h3 mt-5">{fact.title}</h3>
                <p className="mt-1 text-muted-foreground">{fact.detail}</p>
                {"certificate" in fact && fact.certificate ? (
                  <button
                    type="button"
                    onClick={() => setCertOpen(true)}
                    className="mt-4 inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-brand-strong underline-offset-4 hover:underline"
                  >
                    <Award className="size-4" aria-hidden="true" />
                    {about.certificateCta}
                  </button>
                ) : null}
              </Doorway>
            </motion.li>
          ))}
        </motion.ul>

        <div className="mt-16">
          <h3 className="eyebrow">{about.statsHeading}</h3>
          <motion.dl
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            variants={revealParent}
            className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4"
          >
            {about.stats.map((stat) => (
              <motion.div key={stat.label} variants={revealChild} className="flex flex-col-reverse border-t border-line pt-4">
                <dt className="text-small mt-1">{stat.label}</dt>
                <dd>
                  <span className="text-4xl font-semibold tracking-tight tabular-nums sm:text-5xl">{stat.value}</span>
                  {stat.unit ? <span className="ml-1.5 text-sm text-muted-foreground">{stat.unit}</span> : null}
                </dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </div>

      <Lightbox
        image={
          certOpen
            ? {
                src: certificate.url,
                alt: about.certificateAlt,
                width: 898,
                height: 604,
                caption: about.certificateCaption,
              }
            : null
        }
        onClose={() => setCertOpen(false)}
      />
    </section>
  );
}
