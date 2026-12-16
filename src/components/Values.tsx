import { motion } from "motion/react";
import { Eye, Hammer, Layers, Sparkles } from "lucide-react";

import { values, type ValueIcon } from "@/lib/content";
import { revealChild, revealParent, VIEWPORT } from "@/lib/motion";
import { SectionHeading } from "./SectionHeading";

const icons: Record<ValueIcon, typeof Eye> = { hammer: Hammer, layers: Layers, eye: Eye, sparkles: Sparkles };

export function Values() {
  return (
    <section aria-labelledby="values-heading" className="py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading id="values-heading" eyebrow={values.eyebrow} heading={values.heading} />
        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          variants={revealParent}
          className="mt-12 grid gap-4 md:grid-cols-2"
        >
          {values.items.map((item) => {
            const Icon = icons[item.icon];
            return (
              <motion.li key={item.title} variants={revealChild}>
                <div className="group h-full rounded-card border border-line bg-surface p-8 shadow-card transition-[transform,box-shadow,border-color] duration-300 ease-in-out hover:-translate-y-1.5 hover:border-brand hover:shadow-lift">
                  <span className="grid size-12 place-items-center rounded-soft bg-surface-2 text-brand-strong transition-colors duration-300 group-hover:bg-brand group-hover:text-surface">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-8 text-2xl font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-muted-foreground">{item.line}</p>
                </div>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
