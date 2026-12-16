import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { ArrowUpRight, Github } from "lucide-react";

import { projects, webProjects } from "@/lib/content";
import { projectSources } from "@/lib/projectSources";
import { CalculatorDemo } from "./CalculatorDemo";
import { CodeBlock } from "./CodeBlock";
import { Modal } from "./Modal";
import { Terminal } from "./Terminal";
import { WebProjectDetail } from "./work/WebProjectDetail";

const OpenProjectContext = createContext<(slug: string) => void>(() => {});
export const useOpenProject = () => useContext(OpenProjectContext);

const OpenSlugContext = createContext<string | null>(null);
/** Slug of the project whose dialog is open, or null. */
export const useOpenSlug = () => useContext(OpenSlugContext);

// Holds the one project dialog; project cards and gallery tiles open it by slug.
export function ProjectModalProvider({ children }: { children: ReactNode }) {
  const [slug, setSlug] = useState<string | null>(null);
  // Keep the last project while the dialog animates out.
  const [last, setLast] = useState<string | null>(null);
  const open = useCallback((next: string) => {
    setLast(next);
    setSlug(next);
  }, []);

  const meta = projects.items.find((p) => p.slug === last);
  const source = last ? projectSources[last] : undefined;
  const website = webProjects.find((p) => p.slug === last);

  return (
    <OpenProjectContext.Provider value={open}>
      <OpenSlugContext.Provider value={slug}>{children}</OpenSlugContext.Provider>
      <Modal
        open={slug !== null}
        onClose={() => setSlug(null)}
        title={website ? website.title : meta ? `${meta.title} — code and demo` : "Project"}
        className="w-full max-w-5xl"
      >
        {website ? <WebProjectDetail key={website.slug} project={website} /> : null}
        {meta && source ? (
          <div className="rounded-card bg-surface-2 p-5 shadow-lift sm:p-8">
            <header className="pr-12">
              <p className="eyebrow">{source.file}</p>
              <h3 className="mt-2 text-3xl font-semibold tracking-tight">{meta.title}</h3>
              <p className="mt-2 max-w-2xl text-muted-foreground">{meta.blurb}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {meta.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium">
                    {tag}
                  </li>
                ))}
              </ul>
            </header>

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <section aria-label={projects.codeLabel} className="min-w-0">
                <h4 className="eyebrow mb-3">{projects.codeLabel}</h4>
                <CodeBlock key={source.file} code={source.code} file={source.file} />
              </section>
              <section aria-label={projects.demoLabel} className="min-w-0">
                <h4 className="eyebrow mb-3">{projects.demoLabel}</h4>
                {source.output !== null ? (
                  <>
                    <Terminal key={source.file} output={source.output} file={source.file} />
                    <p className="text-small mt-3">{projects.demoNote}</p>
                  </>
                ) : (
                  <>
                    <CalculatorDemo />
                    <p className="text-small mt-3 text-center">{projects.liveNote}</p>
                  </>
                )}
              </section>
            </div>

            <footer className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
              <a
                href={source.url}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-surface transition-colors duration-300 hover:bg-brand"
              >
                <Github className="size-4" aria-hidden="true" />
                {projects.githubCta}
                <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </footer>
          </div>
        ) : null}
      </Modal>
    </OpenProjectContext.Provider>
  );
}
