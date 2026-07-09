import { dataService } from '../../services/dataService.js'
import { useAsyncData } from '../../hooks/useAsyncData.js'
import TestimonialCard from '../common/TestimonialCard.jsx'

export default function Testimonials() {
  const { data: testimonials } = useAsyncData(dataService.getTestimonials)

  return (
    <section id="stories" className="relative py-24 sm:py-32 bg-paper-softer dark:bg-ink-soft">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-marigold">From the community</span>
          <h2 className="mt-4 font-display font-semibold text-3xl sm:text-4xl lg:text-[2.5rem] tracking-tight text-balance">
            Creators who found their stage
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          {testimonials?.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
