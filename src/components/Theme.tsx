import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, Palette } from "lucide-react";

import { themes } from "@/lib/content";
import { EASE_OUT_EXPO } from "@/lib/motion";

type ThemeId = (typeof themes.options)[number]["id"];
const DEFAULT: ThemeId = "sand";
const isTheme = (value: string | null | undefined): value is ThemeId =>
  themes.options.some((option) => option.id === value);

const ThemeContext = createContext<{ theme: ThemeId; setTheme: (id: ThemeId) => void }>({
  theme: DEFAULT,
  setTheme: () => {},
});

// The chosen theme is a data-theme attribute on <html>, remembered in this browser.
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>(DEFAULT);

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    if (isTheme(current)) setThemeState(current);
  }, []);

  const setTheme = useCallback((id: ThemeId) => {
    setThemeState(id);
    document.documentElement.setAttribute("data-theme", id);
    try {
      localStorage.setItem("theme", id);
    } catch {
      // Private browsing: the theme still applies for this visit.
    }
  }, []);

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}

// Small preview of a theme: its page colour with a dot of its accent.
function Swatch({ id }: { id: ThemeId }) {
  return (
    <span
      data-theme={id}
      aria-hidden="true"
      className="grid size-6 shrink-0 place-items-center rounded-full border border-line bg-background"
    >
      <span className="size-2.5 rounded-full bg-brand" />
    </span>
  );
}

// Header control: opens on hover, focus or click.
export function ThemeMenu({ className }: { className?: string }) {
  const { theme, setTheme } = useContext(ThemeContext);
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`relative ${className ?? ""}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-surface/70 px-4 text-sm font-medium"
      >
        <Palette className="size-4" aria-hidden="true" />
        {themes.label}
        <ChevronDown
          className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div
            className="absolute right-0 top-full z-50 pt-2"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
          >
            <ul
              role="menu"
              aria-label={themes.label}
              className="w-48 rounded-soft border border-line bg-surface-2 p-1.5 shadow-lift"
            >
              {themes.options.map((option) => (
                <li key={option.id} role="none">
                  <button
                    type="button"
                    role="menuitemradio"
                    aria-checked={theme === option.id}
                    onClick={() => setTheme(option.id)}
                    className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-medium hover:bg-surface"
                  >
                    <Swatch id={option.id} />
                    <span className="flex-1">{option.label}</span>
                    {theme === option.id ? <Check className="size-4 text-brand-strong" aria-hidden="true" /> : null}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

// Row of theme choices for the mobile menu.
export function ThemeSwatches() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <div role="radiogroup" aria-label={themes.label} className="flex flex-wrap items-center gap-2">
      {themes.options.map((option) => (
        <button
          key={option.id}
          type="button"
          role="radio"
          aria-checked={theme === option.id}
          onClick={() => setTheme(option.id)}
          className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-3 text-sm font-medium ${
            theme === option.id ? "border-brand bg-surface-2" : "border-line bg-surface"
          }`}
        >
          <Swatch id={option.id} />
          {option.label}
        </button>
      ))}
    </div>
  );
}
