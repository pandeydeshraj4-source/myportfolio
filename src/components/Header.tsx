import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";

import { hero, nav, site } from "@/lib/content";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { pauseScroll, scrollToId } from "@/lib/scroll";
import { DelhiClock } from "./DelhiClock";
import { Magnetic } from "./Magnetic";
import { Socials } from "./Socials";
import { ThemeMenu, ThemeSwatches } from "./Theme";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav link of the section the visitor is reading: the last one whose
  // top has passed the upper third of the screen (or the last section at the page's end).
  const [active, setActive] = useState("");
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      const line = window.innerHeight * 0.35;
      let current = "";
      for (const item of nav) {
        const el = document.getElementById(item.target);
        if (el && el.getBoundingClientRect().top <= line) current = item.target;
      }
      const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(atEnd ? (nav[nav.length - 1]?.target ?? current) : current);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    pauseScroll(true);
    return () => pauseScroll(false);
  }, [menuOpen]);

  const go = (target: string) => {
    setMenuOpen(false);
    // Let the menu release the scroll lock before scrolling.
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToId(target)));
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 h-16 border-b backdrop-blur-md transition-[background-color,border-color] duration-300 ease-in-out ${
        scrolled ? "border-line bg-background/80" : "border-transparent bg-transparent"
      }`}
    >
      <div className="container-page grid h-full grid-cols-[auto_1fr_auto] items-center gap-4">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollToId("top");
          }}
          aria-label={`${site.name} — back to top`}
          className="flex h-11 items-center text-lg font-semibold tracking-tight"
        >
          {site.monogram}
        </a>

        <nav aria-label="Main" className="hidden justify-center md:flex">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.target}>
                <a
                  href={`#${item.target}`}
                  onClick={(e) => {
                    e.preventDefault();
                    go(item.target);
                  }}
                  aria-current={active === item.target ? "true" : undefined}
                  className={`nav-link text-sm font-medium transition-colors duration-300 ${
                    active === item.target ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <span className="md:hidden" />

        <div className="flex items-center gap-2 sm:gap-4">
          <DelhiClock className="hidden lg:inline" />
          <ThemeMenu className="hidden sm:block" />
          <Magnetic>
            <button
              type="button"
              onClick={() => go("contact")}
              className="h-11 rounded-full bg-brand px-5 text-sm font-semibold text-surface shadow-brand"
            >
              {hero.hireCta}
            </button>
          </Magnetic>

          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="grid size-11 place-items-center rounded-full border border-line bg-surface md:hidden"
              >
                <Menu className="size-5" aria-hidden="true" />
              </button>
            </Dialog.Trigger>
            <AnimatePresence>
              {menuOpen ? (
                <Dialog.Portal forceMount>
                  <Dialog.Content forceMount asChild aria-describedby={undefined}>
                    <motion.div
                      data-lenis-prevent
                      className="fixed inset-0 z-50 flex flex-col bg-background outline-hidden will-change-transform"
                      initial={{ x: "100%" }}
                      animate={{ x: 0 }}
                      exit={{ x: "100%" }}
                      transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                    >
                      <div className="container-page flex h-16 shrink-0 items-center justify-between">
                        <Dialog.Title className="text-lg font-semibold tracking-tight">
                          {site.monogram}
                          <span className="sr-only"> menu</span>
                        </Dialog.Title>
                        <Dialog.Close
                          aria-label="Close menu"
                          className="grid size-11 place-items-center rounded-full border border-line bg-surface"
                        >
                          <X className="size-5" aria-hidden="true" />
                        </Dialog.Close>
                      </div>
                      <nav aria-label="Mobile" className="container-page flex-1 overflow-y-auto pt-8">
                        <motion.ul
                          initial="hidden"
                          animate="show"
                          variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } } }}
                          className="flex flex-col"
                        >
                          {[...nav, { label: hero.hireCta, target: "contact-form" }].map((item) => (
                            <motion.li
                              key={item.target}
                              variants={{
                                hidden: { opacity: 0, y: 24 },
                                show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT_EXPO } },
                              }}
                              className="border-b border-line"
                            >
                              <a
                                href={`#${item.target}`}
                                onClick={(e) => {
                                  e.preventDefault();
                                  go(item.target === "contact-form" ? "contact" : item.target);
                                }}
                                aria-current={active === item.target ? "true" : undefined}
                                className={`flex min-h-16 items-center justify-between text-4xl font-semibold tracking-tight ${
                                  item.target === "contact-form" ? "text-brand-strong" : ""
                                }`}
                              >
                                {item.label}
                                {active === item.target ? (
                                  <span aria-hidden="true" className="size-2.5 rounded-full bg-brand" />
                                ) : null}
                              </a>
                            </motion.li>
                          ))}
                        </motion.ul>
                      </nav>
                      <div className="container-page shrink-0 space-y-4 py-6">
                        <ThemeSwatches />
                        <div className="flex items-center justify-between">
                          <DelhiClock />
                          <Socials />
                        </div>
                      </div>
                    </motion.div>
                  </Dialog.Content>
                </Dialog.Portal>
              ) : null}
            </AnimatePresence>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
