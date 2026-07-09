import { m } from 'framer-motion'
import { getIcon } from '../../data/iconRegistry.js'

const ACCENTS = ['text-marigold bg-marigold/10', 'text-rose bg-rose/10', 'text-jade bg-jade/10', 'text-marigold bg-marigold/10']

export default function PillarCard({ pillar, index }) {
  const Icon = getIcon(pillar.icon)

  return (
    <m.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
      className="rounded-3xl border border-black/8 dark:border-white/10 bg-paper dark:bg-ink p-8 sm:p-9"
    >
      <span className={`inline-grid place-items-center w-12 h-12 rounded-2xl text-2xl mb-6 ${ACCENTS[index % ACCENTS.length]}`}>
        <Icon />
      </span>
      <h3 className="font-display font-semibold text-xl sm:text-2xl tracking-tight uppercase mb-3">
        {pillar.title}
      </h3>
      <p className="text-sm sm:text-base text-ink/65 dark:text-paper/65 leading-relaxed max-w-md">
        {pillar.body}
      </p>
    </m.div>
  )
}
