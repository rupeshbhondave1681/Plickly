/**
 * Scrolls smoothly to a section by id WITHOUT touching the URL (no #hash added).
 */
export function scrollToId(id) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
