import { m } from 'framer-motion'
import { HiStar } from 'react-icons/hi2'
import { avatarUrl } from '../../data/imageProviders.js'

export default function TestimonialCard({ testimonial, index }) {
  return (
    <m.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="rounded-2xl border border-black/8 dark:border-white/10 bg-paper dark:bg-ink p-6 flex flex-col items-center text-center"
    >
      <img
        src={avatarUrl(testimonial.avatarSeed)}
        alt={testimonial.name}
        width={72}
        height={72}
        loading="lazy"
        decoding="async"
        className="w-[72px] h-[72px] rounded-full bg-paper-softer dark:bg-ink-soft mb-4"
      />
      <div className="flex items-center gap-0.5 text-marigold mb-3">
        {Array.from({ length: 5 }).map((_, s) => (
          <HiStar key={s} className="text-sm" />
        ))}
      </div>
      <p className="text-sm text-ink/75 dark:text-paper/75 leading-relaxed mb-4">"{testimonial.quote}"</p>
      <p className="font-display font-semibold text-sm">{testimonial.name}</p>
      <p className="text-xs text-ink/50 dark:text-paper/50">{testimonial.role}</p>
    </m.div>
  )
}
