import { Suspense, lazy } from 'react'
import Navbar from './components/layout/Navbar.jsx'
import Hero from './components/sections/Hero.jsx'
import CategoryMarquee from './components/sections/CategoryMarquee.jsx'
import SectionFallback from './components/common/SectionFallback.jsx'

// Below-the-fold sections are code-split so the first paint only pays for
// the Navbar + Hero + marquee bundle.
const About = lazy(() => import('./components/sections/About.jsx'))
const Pillars = lazy(() => import('./components/sections/Pillars.jsx'))
const HowItWorks = lazy(() => import('./components/sections/HowItWorks.jsx'))
const Testimonials = lazy(() => import('./components/sections/Testimonials.jsx'))
const JoinCommunity = lazy(() => import('./components/sections/JoinCommunity.jsx'))
const Footer = lazy(() => import('./components/layout/Footer.jsx'))

export default function App() {
  return (
    <div className="min-h-screen bg-paper dark:bg-ink text-ink dark:text-paper overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <CategoryMarquee />
        <Suspense fallback={<SectionFallback height="60vh" />}>
          <About />
        </Suspense>
        <Suspense fallback={<SectionFallback height="60vh" />}>
          <Pillars />
        </Suspense>
        <Suspense fallback={<SectionFallback height="50vh" />}>
          <HowItWorks />
        </Suspense>
        <Suspense fallback={<SectionFallback height="50vh" />}>
          <Testimonials />
        </Suspense>
        <Suspense fallback={<SectionFallback height="50vh" />}>
          <JoinCommunity />
        </Suspense>
      </main>
      <Suspense fallback={<SectionFallback height="30vh" />}>
        <Footer />
      </Suspense>
    </div>
  )
}
