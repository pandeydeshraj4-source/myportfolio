# Desh Raj Pandey — My Story

A single-page personal portfolio: loader, sticky header with a live Delhi clock and theme menu, hero,
ability card, about, spacious project gallery (code + recorded demo + GitHub link), scroll-driven story timeline, values,
gallery, quote, contact form and footer.

## Stack

TanStack Start (React 19, TypeScript, Vite) · Tailwind CSS v4 · Motion (Framer Motion) · Lenis ·
Onest via Google Fonts · Lovable Cloud for the contact form.

## Run it

```bash
bun install
bun run dev      # http://localhost:8080
bun run test     # unit tests
bun run build    # production build
```

## Edit the content

| What | Where |
| --- | --- |
| Every piece of text, links, socials, themes list | `src/lib/content.ts` |
| Animation easings, springs and timings | `src/lib/motion.ts` |
| Colours, themes, type scale | `src/styles.css` |
| Python project code and recorded output | `src/lib/projectSources.ts` |
| Portrait, photo, certificate | `src/assets/*.asset.json` |

To hide a social link, leave its `href` empty in `content.ts`. To add a project, add its file and
recorded output to `projectSources.ts` and a matching entry (same `slug`) to `projects.items`.

## Components

`src/components/`: `Loader`, `Header`, `Hero`, `AbilityCard`, `About`, `Timeline`, `Values`, `Projects`,
`ProjectModal`, `Gallery`, `Quote`, `Contact`, `Footer`, plus helpers (`Modal`, `Lightbox`, `Magnetic`,
`DelhiClock`, `Theme`, `Terminal`, `CodeBlock`, `CalculatorDemo`, `BackToTop`, `SmoothScroll`).

## Contact form

Messages are validated (`src/lib/contact.schema.ts`), saved to the `contact_submissions` table and the
project's owner is notified by email (`src/lib/contact.functions.ts`).

## Source archive

The source ZIP includes source code, configuration, dependency lockfile, downloaded media, and the
Python project files with their recorded outputs. Asset pointers in the archive use local media paths
so its images do not depend on the Lovable preview. Dependencies, build output, Git metadata, and
private environment values are intentionally excluded. See `EXPORT-GUIDE.md` inside the ZIP for setup
and the services that still require configuration outside Lovable.

## Deploy

Publish from Lovable (Publish button, top right). A custom domain can be connected in
Project settings → Domains.
