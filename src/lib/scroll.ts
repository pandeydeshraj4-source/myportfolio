import type Lenis from "lenis";

// Browser-only reference to the smooth-scroll instance (set by <SmoothScroll />).
let lenis: Lenis | null = null;
const HEADER_OFFSET = 64;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function pauseScroll(paused: boolean) {
  if (!lenis) return;
  if (paused) lenis.stop();
  else lenis.start();
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) {
    // Lenis already subtracts the page's scroll-padding-top (the header height).
    lenis.scrollTo(el);
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET + 1;
    window.scrollTo({ top, behavior: "auto" });
  }
  // Move keyboard focus with the scroll so the next Tab continues from the section.
  el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}
