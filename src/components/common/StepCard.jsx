import { m } from 'framer-motion'
import { getIcon } from '../../data/iconRegistry.js'

export default function StepCard({ step, index }) {
  const Icon = getIcon(step.icon)

  return (
    <m.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative rounded-2xl border border-black/8 dark:border-white/10 bg-paper dark:bg-ink p-6 text-center sm:text-left"
    >
      <span className="relative z-10 inline-grid place-items-center w-16 h-16 rounded-2xl bg-gradient-to-br from-marigold to-rose text-ink text-2xl mb-5">
        <Icon />
      </span>
      <h3 className="font-display font-semibold text-lg mb-1.5">{step.title}</h3>
      <p className="text-sm text-ink/65 dark:text-paper/65 leading-relaxed">{step.body}</p>
    </m.div>
  )
}
