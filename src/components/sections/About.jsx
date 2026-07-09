import { m } from 'framer-motion'
import { dataService } from '../../services/dataService.js'
import { useAsyncData } from '../../hooks/useAsyncData.js'
import MosaicTile from '../common/MosaicTile.jsx'

export default function About() {
  const { data: showcase } = useAsyncData(dataService.getShowcase)

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-12"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-marigold">Why we exist</span>
          <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl lg:text-[2.5rem] leading-tight tracking-tight text-balance">
            A stage that pays attention.
          </h2>
        </m.div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
          {showcase?.map((item, i) => (
            <MosaicTile key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
