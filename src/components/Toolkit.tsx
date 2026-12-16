import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import { toolkit } from "@/lib/content";
import { revealChild, revealParent, VIEWPORT } from "@/lib/motion";
import { useOpenProject } from "./ProjectModal";
import { SectionHeading } from "./SectionHeading";

// Skills as an editorial table: a group per row, each item pointing to where it was used.
export function Toolkit() {
  const openProject = useOpenProject();

  return (
    <section id="toolkit" aria-labelledby="toolkit-heading" className="py-24 outline-hidden sm:py-32">
      <div className="container-page">
        <SectionHeading id="toolkit-heading" eyebrow={toolkit.eyebrow} heading={toolkit.heading} intro={toolkit.intro} />

        <div className="mt-14 border-t border-line">
          {toolkit.groups.map((group, g) => (
            <motion.div
              key={group.title}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
              variants={revealParent}
              className="grid gap-x-8 gap-y-5 border-b border-line py-8 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)]"
            >
              <motion.h3 variants={revealChild} className="flex items-baseline gap-4">
                <span aria-hidden="true" className="font-mono text-xs tabular-nums text-muted-foreground">
                  {String(g + 1).padStart(2, "0")}
                </span>
                <span className="text-h3">{group.title}</span>
              </motion.h3>
              <ul className="flex flex-wrap gap-x-10 gap-y-6">
                {group.items.map((item) => {
                  const slug = item.project;
                  const body = (
                    <>
                      <span className="flex items-center gap-1.5 text-2xl font-medium tracking-tight sm:text-3xl">
                        <span className={slug ? "nav-link" : undefined}>{item.name}</span>
                        {slug ? (
                          <ArrowUpRight
                            className="size-5 shrink-0 text-muted-foreground transition-[color,translate] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-strong"
                            aria-hidden="true"
                          />
                        ) : null}
                      </span>
                      {item.note ? <span className="text-small mt-1 block">{item.note}</span> : null}
                    </>
                  );
                  return (
                    <motion.li key={item.name} variants={revealChild}>
                      {slug ? (
                        <button
                          type="button"
                          onClick={() => openProject(slug)}
                          aria-label={`${item.name} — ${toolkit.openLabel} ${item.note ?? ""}`}
                          className="group block min-h-11 text-left transition-colors duration-300 hover:text-brand-strong"
                        >
                          {body}
                        </button>
                      ) : (
                        <div className="min-h-11">{body}</div>
                      )}
                    </motion.li>
                  );
                })}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
