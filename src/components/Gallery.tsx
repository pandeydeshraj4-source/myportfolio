import { useMemo, useState } from "react";
import { motion } from "motion/react";

import certificate from "@/assets/certificate.png.asset.json";
import photo from "@/assets/photo.jpg.asset.json";
import { gallery } from "@/lib/content";
import { revealChild, revealParent } from "@/lib/motion";
import { projectSources } from "@/lib/projectSources";
import { Lightbox, type LightboxImage } from "./Lightbox";
import { useOpenProject } from "./ProjectModal";
import { SectionHeading } from "./SectionHeading";
import { TerminalOutput, toUnits } from "./Terminal";

const images = {
  photo: { src: photo.url, width: 928, height: 1000 },
  certificate: { src: certificate.url, width: 898, height: 604 },
} as const;

function Snapshot({ slug }: { slug: string }) {
  const source = projectSources[slug];
  const units = useMemo(() => toUnits(source?.output ?? ""), [source]);
  if (!source) return null;
  return (
    <div className="bg-term p-5 text-left text-term-text">
      <div className="mb-3 flex items-center gap-1.5" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-brand" />
        <span className="size-2.5 rounded-full bg-code-keyword" />
        <span className="size-2.5 rounded-full bg-code-string" />
        <span className="ml-2 truncate font-mono text-[0.6875rem] text-term-dim">{source.file}</span>
      </div>
      <pre className="max-h-64 overflow-hidden whitespace-pre-wrap break-words font-mono text-xs leading-5">
        <TerminalOutput units={units} />
      </pre>
    </div>
  );
}

export function Gallery() {
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);
  const openProject = useOpenProject();

  return (
    <section aria-labelledby="gallery-heading" className="py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading id="gallery-heading" eyebrow={gallery.eyebrow} heading={gallery.heading} intro={gallery.intro} />
        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          variants={revealParent}
          className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3"
        >
          {gallery.items.map((item) => (
            <motion.li key={item.caption} variants={revealChild} className="mb-4 break-inside-avoid">
              <button
                type="button"
                aria-label={
                  item.kind === "snapshot" ? `Open project: ${item.caption}` : `View larger: ${item.caption}`
                }
                onClick={() => {
                  if (item.kind === "snapshot") openProject(item.slug);
                  else setLightbox({ ...images[item.kind], alt: item.alt, caption: item.caption });
                }}
                className="group block w-full overflow-hidden rounded-card border border-line bg-surface text-left"
              >
                <span className="block overflow-hidden">
                  <span className="block transition-transform duration-[600ms] ease-in-out will-change-transform group-hover:scale-105">
                    {item.kind === "snapshot" ? (
                      <Snapshot slug={item.slug} />
                    ) : (
                      <img
                        src={images[item.kind].src}
                        alt={item.alt}
                        width={images[item.kind].width}
                        height={images[item.kind].height}
                        loading="lazy"
                        decoding="async"
                        className="block h-auto w-full"
                      />
                    )}
                  </span>
                </span>
                <span className="block px-5 py-4 text-sm font-medium">{item.caption}</span>
              </button>
            </motion.li>
          ))}
        </motion.ul>
      </div>
      <Lightbox image={lightbox} onClose={() => setLightbox(null)} />
    </section>
  );
}
