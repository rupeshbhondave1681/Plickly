/**
 * Placeholder image providers.
 *
 * Picsum (photography) and DiceBear (avatars) are free, hotlink-friendly
 * services meant for exactly this kind of prototyping. When real creator
 * photography / uploaded avatars exist, this is the only file that needs
 * to change — components only ever call `photoUrl()` / `avatarUrl()`.
 */
export function photoUrl(seed, width = 480, height = 600) {
  return `https://picsum.photos/seed/${seed}/${width}/${height}`
}

export function avatarUrl(seed) {
  const bg = 'b6e3f4,c0aede,ffd5dc,ffdfbf'
  return `https://api.dicebear.com/8.x/notionists/svg?seed=${seed}&backgroundColor=${bg}`
}
