import type Lenis from "lenis";

/**
 * Smoothly scrolls to a DOM element by ID using Lenis when available,
 * falling back to native scrollIntoView.
 */
export function scrollToElementById(
  id: string,
  lenis?: Lenis,
  offset = -76
): void {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) {
    lenis.scrollTo(el, { offset, duration: 1.15 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
