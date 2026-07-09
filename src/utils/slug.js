export function slugify(firstName, lastName) {
  const base = `${firstName}-${lastName}`
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
  const suffix = Math.floor(1000 + Math.random() * 9000)
  return `${base}${suffix}`
}
