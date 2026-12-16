import { useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";

import { projects, webProjects } from "@/lib/content";
import { webShots } from "./webShots";

type WebProject = (typeof webProjects)[number];

// The opened view of a website project: screenshots, the problem, the solution and links.
export function WebProjectDetail({ project }: { project: WebProject }) {
  const [active, setActive] = useState(0);
  const shots = project.shots.flatMap((shot) => {
    const image = webShots[project.slug]?.[shot.id];
    return image ? [{ ...shot, ...image }] : [];
  });
  const shown = shots[active] ?? shots[0];

  return (
    <div className="rounded-card bg-surface-2 p-5 shadow-lift sm:p-8">
      <header className="pr-12">
        <p className="eyebrow">
          {project.kind} · {project.year}
        </p>
        <h3 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{project.title}</h3>
        <p className="mt-2 max-w-2xl text-muted-foreground">{project.blurb}</p>
      </header>

      <div className="mt-6 grid gap-8 lg:grid-cols-[3fr_2fr]">
        <section aria-label={projects.screensLabel} className="min-w-0">
          {shown ? (
            <div className="grid aspect-[16/10] place-items-center overflow-hidden rounded-soft bg-term">
              <img
                key={shown.id}
                src={shown.src}
                alt={shown.alt}
                width={shown.width}
                height={shown.height}
                decoding="async"
                className="size-full object-contain"
              />
            </div>
          ) : null}
          <ul className="mt-3 flex flex-wrap gap-2">
            {shots.map((shot, i) => (
              <li key={shot.id}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  className={`h-11 rounded-full border px-4 text-sm font-medium transition-colors duration-300 ${
                    i === active
                      ? "border-ink bg-ink text-surface"
                      : "border-line bg-surface hover:border-brand hover:text-brand-strong"
                  }`}
                >
                  {shot.label}
                </button>
              </li>
            ))}
          </ul>
        </section>

        <div className="min-w-0 space-y-6">
          <section>
            <h4 className="eyebrow">{projects.problemLabel}</h4>
            <p className="mt-2">{project.problem}</p>
          </section>
          <section>
            <h4 className="eyebrow">{projects.solutionLabel}</h4>
            <p className="mt-2">{project.solution}</p>
          </section>
          <section>
            <h4 className="eyebrow">{projects.stackLabel}</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li key={tech} className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium">
                  {tech}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <section className="mt-8 border-t border-line pt-6">
        <h4 className="eyebrow">{projects.featuresLabel}</h4>
        <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {project.features.map((feature) => (
            <li key={feature} className="flex gap-3">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand" />
              {feature}
            </li>
          ))}
        </ul>
      </section>

      <footer className="mt-8 border-t border-line pt-6">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-surface transition-colors duration-300 hover:bg-brand"
          >
            {projects.liveCta}
            <ArrowUpRight className="size-4" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-ink/25 bg-surface px-6 text-sm font-semibold transition-colors duration-300 hover:border-brand hover:text-brand-strong"
          >
            <Github className="size-4" aria-hidden="true" />
            {projects.sourceCta}
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
        <p className="text-small mt-4 max-w-2xl">{project.note}</p>
      </footer>
    </div>
  );
}
