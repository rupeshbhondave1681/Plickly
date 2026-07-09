export default function SectionFallback({ height = '40vh' }) {
  return (
    <div
      style={{ minHeight: height }}
      className="animate-pulse bg-paper-softer dark:bg-ink-soft"
      aria-hidden="true"
    />
  )
}
