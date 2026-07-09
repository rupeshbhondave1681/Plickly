import { dataService } from '../../services/dataService.js'
import { useAsyncData } from '../../hooks/useAsyncData.js'
import PillarCard from '../common/PillarCard.jsx'

export default function Pillars() {
  const { data: pillars } = useAsyncData(dataService.getPillars)

  return (
    <section id="pillars" className="relative py-24 sm:py-32 bg-paper-softer dark:bg-ink-soft">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-marigold">What this community is for</span>
          <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl lg:text-[2.5rem] tracking-tight text-balance">
            Four reasons creators stay
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
          {pillars?.map((pillar, i) => (
            <PillarCard key={pillar.id} pillar={pillar} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
