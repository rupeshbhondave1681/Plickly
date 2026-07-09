export default function FormField({ id, label, error, hint, ...inputProps }) {
  const inputClass = `w-full rounded-xl border bg-paper dark:bg-ink px-4 py-3 text-sm outline-none transition-colors ${
    error ? 'border-rose focus:border-rose' : 'border-black/15 dark:border-white/20 focus:border-marigold'
  }`

  return (
    <div>
      <label htmlFor={id} className="block text-xs font-medium mb-1.5 text-ink/70 dark:text-paper/70">
        {label}
      </label>
      <input id={id} className={inputClass} {...inputProps} />
      {error ? (
        <p className="mt-1.5 text-xs text-rose">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-ink/45 dark:text-paper/45">{hint}</p>
      ) : null}
    </div>
  )
}
