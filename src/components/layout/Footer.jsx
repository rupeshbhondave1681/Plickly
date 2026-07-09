import { FaInstagram, FaYoutube, FaXTwitter, FaLinkedinIn } from 'react-icons/fa6'
import { scrollToId } from '../../utils/scroll.js'
import { SITE, SOCIAL_LINKS, FOOTER_COLUMNS } from '../../config/site.js'

const SOCIAL_ICONS = {
  instagram: FaInstagram,
  youtube: FaYoutube,
  x: FaXTwitter,
  linkedin: FaLinkedinIn,
}

export default function Footer() {
  const goTo = (id) => (e) => {
    e.preventDefault()
    if (id) scrollToId(id)
  }

  return (
    <footer className="relative border-t border-black/8 dark:border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 pb-12">
          <div>
            <button onClick={goTo('top')} className="flex items-center gap-2 mb-4">
              <span className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-marigold to-rose text-ink font-display font-bold text-sm">
                {SITE.shortName.slice(0, 2)}
              </span>
              <span className="font-display font-semibold text-sm leading-tight text-left">
                {SITE.displayName}
                <span className="block text-xs font-body font-medium text-ink/60 dark:text-paper/60">
                  {SITE.displaySubName}
                </span>
              </span>
            </button>
            <p className="text-sm text-ink/60 dark:text-paper/60 max-w-xs leading-relaxed">
              The community platform where India's creators get discovered, collaborate, and get paid.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {SOCIAL_LINKS.map((s) => {
                const Icon = SOCIAL_ICONS[s.platform]
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    onClick={(e) => e.preventDefault()}
                    aria-label={s.label}
                    className="grid place-items-center w-9 h-9 rounded-full border border-black/10 dark:border-white/15 text-ink/60 dark:text-paper/60 hover:text-marigold hover:border-marigold/50 transition-colors"
                  >
                    <Icon className="text-sm" />
                  </a>
                )
              })}
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-semibold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <button onClick={goTo(l.id)} className="text-sm text-ink/60 dark:text-paper/60 hover:text-ink dark:hover:text-paper transition-colors text-left">
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-black/8 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink/50 dark:text-paper/50">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button onClick={(e) => e.preventDefault()} className="hover:text-ink dark:hover:text-paper transition-colors">Privacy</button>
            <button onClick={(e) => e.preventDefault()} className="hover:text-ink dark:hover:text-paper transition-colors">Terms</button>
            <button onClick={(e) => e.preventDefault()} className="hover:text-ink dark:hover:text-paper transition-colors">Contact</button>
          </div>
        </div>
      </div>
    </footer>
  )
}
