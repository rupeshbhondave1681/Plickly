import { m } from 'framer-motion'
import { getIcon } from '../../data/iconRegistry.js'
import { photoUrl } from '../../data/imageProviders.js'

const POSITIONS = [
  'top-2 left-2 sm:left-10',
  'top-16 right-0 sm:right-6',
  'bottom-24 left-0 sm:left-6',
  'bottom-2 right-2 sm:right-16',
]

export default function SpotlightCard({ card, index }) {
  const Icon = getIcon(card.icon)

  return (
    <m.div
      initial={{ opacity: 0, scale: 0.85, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.3 + index * 0.12, ease: 'easeOut' }}
      style={{ '--tilt': `${card.tilt}deg` }}
      className={`absolute ${POSITIONS[index % POSITIONS.length]} w-44 sm:w-52 animate-float`}
    >
      <div
        className="relative rounded-2xl overflow-hidden border border-white/20 dark:border-white/10 shadow-card aspect-[4/5]"
        style={{ transform: `rotate(${card.tilt}deg)` }}
      >
        <img
          src={photoUrl(card.imageSeed, 320, 400)}
          alt={card.label}
          width={320}
          height={400}
          loading={index === 0 ? 'eager' : 'lazy'}
          fetchpriority={index === 0 ? 'high' : 'auto'}
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
        <span className="absolute top-3 left-3 grid place-items-center w-9 h-9 rounded-full bg-paper/90 backdrop-blur text-marigold text-lg">
          <Icon />
        </span>
        <span className="absolute top-3 right-3 text-[10px] font-mono uppercase tracking-wider text-paper/90 bg-ink/40 backdrop-blur px-2 py-1 rounded-full">
          Live
        </span>
        <div className="absolute bottom-0 inset-x-0 p-4">
          <p className="font-display font-semibold text-paper text-lg leading-none">{card.label}</p>
          <p className="text-xs text-paper/75 mt-1">{card.stat}</p>
        </div>
      </div>
    </m.div>
  )
}
