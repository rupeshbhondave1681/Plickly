import { m } from 'framer-motion'
import { HiOutlineArrowRight } from 'react-icons/hi2'
import { dataService } from '../../services/dataService.js'
import { useAsyncData } from '../../hooks/useAsyncData.js'
import { scrollToId } from '../../utils/scroll.js'
import SpotlightCard from '../common/SpotlightCard.jsx'

export default function Hero() {
  const { data: cards } = useAsyncData(dataService.getSpotlightCards)

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 bg-spotlight-light dark:bg-spotlight-dark">
      <div className="absolute inset-0 noise" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center relative z-10">
        <div>
          <m.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/15 px-4 py-1.5 text-xs font-mono uppercase tracking-wider text-ink/60 dark:text-paper/60 mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-jade" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-jade" />
            </span>
            Built for India's creators
          </m.div>

          <m.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="text-balance font-display font-semibold leading-[1.05] tracking-tight text-4xl sm:text-5xl lg:text-6xl xl:text-[4.2rem]"
          >
            Your talent.
            <br />
            <span className="bg-gradient-to-r from-marigold via-marigold-light to-rose bg-clip-text text-transparent">
              Your stage. Your community.
            </span>
          </m.h1>

          <m.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 max-w-xl text-base sm:text-lg text-ink/70 dark:text-paper/70"
          >
            Get discovered. Collaborate on real work. Get paid — no gatekeepers.
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-9 flex flex-col sm:flex-row items-start sm:items-center gap-4"
          >
            <button
              onClick={(e) => { e.preventDefault(); scrollToId('join') }}
              className="group inline-flex items-center gap-2 rounded-full bg-ink dark:bg-paper text-paper dark:text-ink font-semibold px-7 py-3.5 hover:shadow-glow transition-all"
            >
              Join the community
              <HiOutlineArrowRight className="transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={(e) => { e.preventDefault(); scrollToId('how-it-works') }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink/70 dark:text-paper/70 hover:text-ink dark:hover:text-paper px-2 py-3.5"
            >
              See how it works
            </button>
          </m.div>
        </div>

        <div className="relative h-[420px] sm:h-[480px] lg:h-[520px]">
          {cards?.map((card, i) => (
            <SpotlightCard key={card.id} card={card} index={i} />
          ))}
          <div className="absolute inset-0 -z-10 grid place-items-center">
            <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-marigold/20 dark:bg-marigold/10 blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
