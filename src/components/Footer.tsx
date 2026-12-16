import { nav, site } from "@/lib/content";
import { scrollToId } from "@/lib/scroll";
import { DelhiClock } from "./DelhiClock";
import { Socials } from "./Socials";

export function Footer() {
  return (
    <footer className="border-t border-line pb-28 pt-12">
      <div className="container-page grid items-center gap-8 md:grid-cols-[1fr_auto_1fr]">
        <p className="text-small">{site.copyright}</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-2">
            {nav.map((item) => (
              <li key={item.target}>
                <a
                  href={`#${item.target}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId(item.target);
                  }}
                  className="nav-link inline-flex min-h-11 items-center text-sm font-medium"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-wrap items-center gap-4 pr-16 md:justify-end">
          <DelhiClock />
          <Socials />
        </div>
      </div>
    </footer>
  );
}
