import { Github, Instagram, Linkedin } from "lucide-react";

import { socials, type SocialIcon } from "@/lib/content";

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function Icon({ name }: { name: SocialIcon }) {
  const cls = "size-5";
  if (name === "github") return <Github className={cls} aria-hidden="true" />;
  if (name === "instagram") return <Instagram className={cls} aria-hidden="true" />;
  if (name === "linkedin") return <Linkedin className={cls} aria-hidden="true" />;
  return <XIcon className={cls} />;
}

export function Socials({ className }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-2 ${className ?? ""}`}>
      {socials
        .filter((s) => s.href)
        .map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${s.label} (opens in a new tab)`}
              className="grid size-11 place-items-center rounded-full border border-line bg-surface text-foreground transition-[transform,color,border-color] duration-[250ms] hover:rotate-[8deg] hover:border-brand hover:text-brand-strong"
            >
              <Icon name={s.icon} />
            </a>
          </li>
        ))}
    </ul>
  );
}
