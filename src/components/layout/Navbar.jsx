import { useEffect, useState } from 'react'
import { m } from 'framer-motion'
import { HiOutlineSun, HiOutlineMoon, HiOutlineBars3, HiOutlineXMark, HiOutlineArrowRightOnRectangle } from 'react-icons/hi2'
import { useTheme } from '../../context/ThemeContext.jsx'
import { scrollToId } from '../../utils/scroll.js'
import { goToLogin } from '../../services/authService.js'
import { SITE, NAV_LINKS } from '../../config/site.js'

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goTo = (id) => (e) => {
    e.preventDefault()
    setOpen(false)
    scrollToId(id)
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-paper/80 dark:bg-ink/70 backdrop-blur-lg border-b border-black/5 dark:border-white/10' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-8 h-16 md:h-20">
        <button onClick={goTo('top')} className="flex items-center gap-2 shrink-0">
          <span className="grid place-items-center w-9 h-9 rounded-xl bg-gradient-to-br from-marigold to-rose text-ink font-display font-bold text-sm">
            {SITE.shortName.slice(0, 2)}
          </span>
          <span className="font-display font-semibold tracking-tight text-sm sm:text-base leading-tight text-left">
            {SITE.displayName}
            <span className="block text-[11px] sm:text-xs font-body font-medium text-ink/60 dark:text-paper/60 -mt-0.5">
              {SITE.displaySubName}
            </span>
          </span>
        </button>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <button
              key={l.label}
              onClick={goTo(l.id)}
              className="text-sm font-medium text-ink/70 dark:text-paper/70 hover:text-ink dark:hover:text-paper transition-colors"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="relative grid place-items-center w-10 h-10 rounded-full border border-black/10 dark:border-white/15 hover:border-marigold/60 transition-colors"
          >
            <m.span key={theme} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} transition={{ duration: 0.3 }} className="text-lg">
              {theme === 'dark' ? <HiOutlineSun /> : <HiOutlineMoon />}
            </m.span>
          </button>

          <button
            onClick={goToLogin}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-ink dark:bg-paper text-paper dark:text-ink text-sm font-semibold px-5 py-2.5 hover:shadow-glow transition-shadow"
          >
            Login
            <HiOutlineArrowRightOnRectangle />
          </button>

          <button
            className="md:hidden grid place-items-center w-10 h-10 rounded-full border border-black/10 dark:border-white/15"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <HiOutlineXMark className="text-lg" /> : <HiOutlineBars3 className="text-lg" />}
          </button>
        </div>
      </nav>

      {open && (
        <m.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="md:hidden bg-paper dark:bg-ink border-t border-black/5 dark:border-white/10 overflow-hidden"
        >
          <div className="flex flex-col px-5 py-4 gap-4">
            {NAV_LINKS.map((l) => (
              <button key={l.label} onClick={goTo(l.id)} className="text-left text-sm font-medium text-ink/80 dark:text-paper/80">
                {l.label}
              </button>
            ))}
            <button
              onClick={goToLogin}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-ink dark:bg-paper text-paper dark:text-ink text-sm font-semibold px-5 py-3"
            >
              Login
              <HiOutlineArrowRightOnRectangle />
            </button>
          </div>
        </m.div>
      )}
    </header>
  )
}
