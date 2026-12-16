import { projects, webProjects } from "@/lib/content";
import { projectSources } from "@/lib/projectSources";
import { webShots } from "./webShots";

export type Segment = { text: string; typed: boolean };

type Base = {
  slug: string;
  title: string;
  blurb: string;
  tags: readonly string[];
  /** e.g. "Website" or "Python program" */
  kind: string;
  /** e.g. "2026" or "97 lines" */
  meta: string;
  /** Text in the preview's title bar: a file name or a web address. */
  label: string;
  /** Link to the source on GitHub. */
  source: string;
};

export type WorkItem =
  | (Base & { type: "web"; image: string; imageAlt: string })
  | (Base & { type: "code"; lines: Segment[][] | null });

// Recorded output → lines of segments; text between ⟦ ⟧ was typed in by the user.
export function parseOutput(output: string, max = 12): Segment[][] {
  return output
    .split("\n")
    .slice(0, max)
    .map((line) => {
      const segments: Segment[] = [];
      const pattern = /⟦(.*?)⟧/g;
      let last = 0;
      let match: RegExpExecArray | null;
      while ((match = pattern.exec(line))) {
        if (match.index > last) segments.push({ text: line.slice(last, match.index), typed: false });
        segments.push({ text: match[1] ?? "", typed: true });
        last = match.index + match[0].length;
      }
      if (last < line.length) segments.push({ text: line.slice(last), typed: false });
      return segments;
    });
}

const web: WorkItem[] = webProjects.map((project) => {
  const cover = project.shots[0];
  return {
    type: "web",
    slug: project.slug,
    title: project.title,
    blurb: project.blurb,
    tags: project.tags,
    kind: project.kind,
    meta: project.year,
    label: project.liveLabel,
    source: project.repo,
    image: webShots[project.slug]?.[cover.id]?.src ?? "",
    imageAlt: cover.alt,
  };
});

const code: WorkItem[] = projects.items.flatMap((project) => {
  const source = projectSources[project.slug];
  if (!source) return [];
  return [
    {
      type: "code",
      slug: project.slug,
      title: project.title,
      blurb: project.blurb,
      tags: project.tags,
      kind: projects.pythonKind,
      meta: `${source.lines} ${projects.linesUnit}`,
      label: source.file,
      source: source.url,
      lines: source.output === null ? null : parseOutput(source.output),
    },
  ];
});

/** Every project, websites first. */
export const allItems: WorkItem[] = [...web, ...code];
/** The projects shown as panels in the gallery. */
export const stageItems: WorkItem[] = allItems.slice(0, web.length + projects.featuredCount);
