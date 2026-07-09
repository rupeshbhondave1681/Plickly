import { dataService } from '../../services/dataService.js'
import { useAsyncData } from '../../hooks/useAsyncData.js'
import StepCard from '../common/StepCard.jsx'

export default function HowItWorks() {
  const { data: steps } = useAsyncData(dataService.getSteps)

  return (
    <section id="how-it-works" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-marigold">The path</span>
          <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl lg:text-[2.5rem] tracking-tight text-balance">
            Three steps to your first payout
          </h2>
        </div>

        <div className="relative grid sm:grid-cols-3 gap-6">
          <div className="hidden sm:block absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-transparent via-black/15 dark:via-white/15 to-transparent" />
          {steps?.map((step, i) => (
            <StepCard key={step.id} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
