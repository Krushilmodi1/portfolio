export const UNLOCK_SECTIONS_EVENT = "portfolio:unlock-sections";
export const SECTION_MOUNTED_EVENT = "portfolio:section-mounted";

export function unlockAllSections() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(UNLOCK_SECTIONS_EVENT));
  }
}
