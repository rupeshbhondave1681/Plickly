import { dataService } from '../../services/dataService.js'
import { useAsyncData } from '../../hooks/useAsyncData.js'
import { getIcon } from '../../data/iconRegistry.js'

export default function CategoryMarquee() {
  const { data: categories } = useAsyncData(dataService.getCategories)
  const doubled = categories ? [...categories, ...categories] : []

  return (
    <div className="relative border-y border-black/5 dark:border-white/10 bg-paper-softer dark:bg-ink-soft py-5 overflow-hidden mask-fade-x">
      <div className="flex gap-10 w-max animate-marquee-slow">
        {doubled.map((c, i) => {
          const Icon = getIcon(c.icon)
          return (
            <div key={`${c.id}-${i}`} className="flex items-center gap-2.5 text-ink/60 dark:text-paper/60 shrink-0">
              <Icon className="text-xl text-marigold" />
              <span className="font-display font-medium text-sm sm:text-base tracking-tight">{c.label}</span>
              <span className="w-1 h-1 rounded-full bg-current opacity-40 ml-8" />
            </div>
          )
        })}
      </div>
    </div>
  )
}
