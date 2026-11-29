/** Smoothly scrolls to a section by element ID or `#hash` href. */
export function scrollToSection(target: string): void {
  const id = target.replace(/^#/, "");
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
