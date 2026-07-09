import { m } from 'framer-motion'
import { getIcon } from '../../data/iconRegistry.js'
import { photoUrl } from '../../data/imageProviders.js'

export default function MosaicTile({ item, index }) {
  const Icon = getIcon(item.icon)

  return (
    <m.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="relative rounded-2xl overflow-hidden aspect-[3/4] group"
    >
      <img
        src={photoUrl(item.imageSeed, 400, 520)}
        alt={item.label}
        width={400}
        height={520}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/0 to-transparent" />
      <span className="absolute top-3 left-3 grid place-items-center w-8 h-8 rounded-full bg-paper/90 text-marigold text-base">
        <Icon />
      </span>
      <p className="absolute bottom-3 left-3 font-display font-semibold text-paper text-sm">{item.label}</p>
    </m.div>
  )
}
