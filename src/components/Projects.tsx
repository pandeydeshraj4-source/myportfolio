import { motion } from "motion/react";
import { ArrowUpRight, Github } from "lucide-react";

import { projects, site } from "@/lib/content";
import { revealChild, revealParent } from "@/lib/motion";
import { useOpenProject } from "./ProjectModal";
import { allItems, stageItems, type WorkItem } from "./work/items";
import { PanelPreview } from "./work/PanelPreview";

const two = (n: number) => String(n).padStart(2, "0");
const previewTones = ["bg-work-warm", "bg-work-sage", "bg-work-blue"] as const;
const featuredSlugs = new Set(stageItems.map((item) => item.slug));
const experiments = allItems.filter((item) => !featuredSlugs.has(item.slug));

export function Projects() {
  const openProject = useOpenProject();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative rounded-t-[2.5rem] bg-stage py-24 text-stage-fg outline-hidden sm:rounded-t-[4rem] sm:py-36"
    >
      <div className="container-page">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={revealParent}
          className="grid gap-8 border-b border-stage-line pb-12 lg:grid-cols-[7fr_5fr] lg:items-end lg:pb-16"
        >
          <div>
            <motion.p variants={revealChild} className="text-xs font-medium uppercase tracking-[0.18em] text-stage-accent">
              {projects.eyebrow}
            </motion.p>
            <motion.h2 variants={revealChild} id="projects-heading" className="text-h2 mt-5 max-w-xl">
              {projects.heading}
            </motion.h2>
          </div>
          <motion.p variants={revealChild} className="max-w-lg text-base leading-relaxed text-stage-dim sm:text-lg">
            {projects.intro}
          </motion.p>
        </motion.div>

        <ul aria-label={projects.stageLabel} className="mt-14 grid gap-x-10 gap-y-16 lg:grid-cols-2 lg:gap-y-20">
          {stageItems.map((item, index) => (
            <motion.li
              key={item.slug}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
              variants={revealChild}
              className={`min-w-0 ${item.type === "web" ? "lg:col-span-2" : ""}`}
            >
              <FeaturedCard item={item} index={index} onOpen={() => openProject(item.slug)} />
            </motion.li>
          ))}
        </ul>

        <div className="mt-24 border-t border-stage-line pt-12 sm:mt-36 sm:pt-16">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {projects.indexHeading} <span className="ml-2 align-top font-mono text-sm text-stage-dim">({experiments.length})</span>
            </h3>
            <a href={site.githubRepo} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-stage-dim transition-colors hover:text-stage-accent">
              <Github className="size-4" aria-hidden="true" />
              {projects.repoCta}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {experiments.map((item, index) => (
              <li key={item.slug} className="group grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center rounded-2xl border-2 border-stage-line bg-stage-2 p-5 transition-colors hover:border-stage-accent sm:p-7">
                <button type="button" onClick={() => openProject(item.slug)} aria-label={`${projects.openProject}: ${item.title}`} className="min-w-0 text-left">
                  <span className="font-mono text-xs text-stage-accent">{two(stageItems.length + index + 1)} · {item.meta}</span>
                  <span className="mt-3 block text-xl font-semibold tracking-tight">{item.title}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-stage-dim">{item.tags.join(" · ")}</span>
                </button>
                <a href={item.source} target="_blank" rel="noreferrer noopener" aria-label={`${projects.githubCta}: ${item.title}`} className="ml-4 grid size-11 shrink-0 place-items-center rounded-xl border border-stage-line text-stage-dim transition-colors hover:border-stage-accent hover:text-stage-accent">
                  <Github className="size-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function FeaturedCard({ item, index, onOpen }: { item: WorkItem; index: number; onOpen: () => void }) {
  const website = item.type === "web";
  return (
    <article className={`h-full rounded-[2rem] border-2 border-stage-line bg-stage-2/50 p-4 transition-colors hover:border-stage-accent sm:p-6 ${website ? "grid gap-8 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-center lg:gap-10" : "flex flex-col"}`}>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`${projects.openProject}: ${item.title}`}
        className={`group relative block w-full overflow-hidden rounded-2xl border border-stage-line p-5 sm:p-8 ${previewTones[index % previewTones.length] ?? "bg-work-warm"}`}
      >
        <span aria-hidden="true" className="absolute left-5 top-4 font-mono text-[0.625rem] tracking-widest text-stage-fg/60">{two(index + 1)}</span>
        <span className="block pt-5 transition-transform duration-500 group-hover:-translate-y-2">
          <PanelPreview item={item} />
        </span>
        <span aria-hidden="true" className="absolute right-4 top-4 grid size-9 place-items-center rounded-xl border border-stage-fg/25 bg-stage/30 text-stage-fg transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight className="size-4" />
        </span>
      </button>
      <div className={`flex min-w-0 flex-1 flex-col ${website ? "" : "mt-7"}`}>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-stage-dim">
          <span className="text-stage-accent">{two(index + 1)}</span>
          <span>{item.kind}</span><span aria-hidden="true">/</span><span>{item.meta}</span>
        </p>
        <h3 className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{item.title}</h3>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-stage-dim">{item.blurb}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {item.tags.map((tag) => <li key={tag} className="rounded-full border border-stage-line px-3 py-1.5 text-xs text-stage-dim">{tag}</li>)}
        </ul>
        <div className="mt-auto pt-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stage-line pt-5">
          <button type="button" onClick={onOpen} aria-label={`${projects.openProject}: ${item.title}`} className="inline-flex min-h-11 items-center gap-3 rounded-xl border border-stage-accent/60 bg-stage px-4 text-sm font-semibold transition-colors hover:bg-stage-accent hover:text-stage">
            {projects.openProject}<ArrowUpRight className="size-4" aria-hidden="true" />
          </button>
          <a href={item.source} target="_blank" rel="noreferrer noopener" aria-label={`${projects.githubCta}: ${item.title}`} className="grid size-11 place-items-center rounded-xl border border-stage-line text-stage-dim transition-colors hover:border-stage-accent hover:text-stage-accent">
            <Github className="size-4" aria-hidden="true" />
          </a>
        </div>
        </div>
      </div>
    </article>
  );
}
