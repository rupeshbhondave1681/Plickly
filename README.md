# IndianSocialMediaTalentCommunity

A modern, animated, fully responsive landing page for a creator/talent community platform —
built with **React + Vite**, **Tailwind CSS**, **Framer Motion**, and **react-icons**.

## Architecture

```
src/
├── config/            # Single source of truth for tokens & constants
│   ├── theme.js        Colors + fonts — imported directly by tailwind.config.js
│   ├── routes.js        External URLs (login, member app) — placeholders for now
│   └── site.js          Nav links, social links, footer columns
│
├── data/               # "Mock API" — JSON shaped like future real API responses
│   ├── categories.json
│   ├── spotlightCards.json
│   ├── showcase.json
│   ├── pillars.json
│   ├── steps.json
│   ├── testimonials.json
│   ├── iconRegistry.js  Maps JSON icon keys (e.g. "film-slate") to react-icons
│   └── imageProviders.js  Builds placeholder image URLs (Picsum/DiceBear)
│
├── services/           # All I/O goes through here — nothing else touches JSON/URLs
│   ├── dataService.js   Async getters over data/*.json (swap for fetch() later)
│   └── authService.js   goToLogin / registerCreator / goToMemberApp
│
├── hooks/
│   ├── useAsyncData.js  Generic { data, loading, error } hook for any dataService getter
│   └── useJoinForm.js   All state/validation/submit logic for the join form
│
├── utils/
│   ├── scroll.js         Hash-free smooth scrolling
│   ├── slug.js            Profile slug generation
│   └── validators.js      Form validation rules
│
├── context/
│   └── ThemeContext.jsx  Dark/light theme, persisted to localStorage
│
├── components/
│   ├── layout/           Navbar, Footer — used once, app-wide
│   ├── sections/         One file per page section (Hero, About, Pillars, ...)
│   └── common/           Small reusable pieces (SpotlightCard, FormField, ...)
│
├── App.jsx              Composes sections, code-splits everything below the hero
└── main.jsx              Entry point, wraps app in ThemeProvider + LazyMotion
```

**Every file is under 200 lines.** Sections stay small by delegating the repeated card/tile
markup to a matching component in `components/common/`.

### Why this shape

- **One place for colors**: `src/config/theme.js` is imported directly by `tailwind.config.js`.
  Change a color once, it updates everywhere (Tailwind classes + any JS that needs a raw value).
- **No hardcoded content**: every section pulls its content from `data/*.json` through
  `services/dataService.js`. Nothing is inlined in a component.
- **API-ready**: `dataService.js` getters are already async (`Promise.resolve(json)`). Swapping
  a getter for a real network call (`fetch(`${API_BASE}/pillars`)`) requires no changes anywhere
  else — `useAsyncData` and every component already treat the data as async.
- **Auth-ready**: `services/authService.js` is the only place that knows about login/registration
  URLs (`config/routes.js`). The navbar's **Login** button calls `goToLogin()`; the join form
  calls `registerCreator()` then `goToMemberApp(slug)`. Replace the bodies of those two functions
  with real API calls when the backend exists — no component changes needed.

## Getting started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Wiring up the real backend later

1. **Content** — point `dataService.js` getters at your real API instead of the local JSON files.
2. **Login** — set `EXTERNAL_ROUTES.login` in `config/routes.js` to your real login page/app URL.
3. **Registration** — replace the body of `registerCreator()` in `services/authService.js` with a
   real `POST /register` call; keep returning `{ slug }` so `goToMemberApp(slug)` still works.
4. **Images** — swap the seeds in the JSON files, or point `data/imageProviders.js` at your real
   image CDN instead of Picsum/DiceBear.

## Performance notes

- **LazyMotion**: the app is wrapped in Framer Motion's `LazyMotion` with `domAnimation`
  (`src/main.jsx`); every component uses the lighter `m.*` instead of `motion.*`.
- **Code-splitting**: everything below the hero loads via `React.lazy` + `Suspense`
  (`src/App.jsx`) — first paint only needs Navbar + Hero + marquee JS.
- **Images**: explicit `width`/`height` (no layout shift), `loading="lazy"` except the first hero
  image (`eager` + `fetchpriority="high"`, the likely LCP element), `decoding="async"`.
- **Fonts**: trimmed to only the weights actually used, with `preconnect` for the font and image
  CDNs and a `preload` hint for the hero image.
- **Build**: `vite.config.js` splits vendor code (react, framer-motion, react-icons) into separate
  cacheable chunks and targets `es2020`.

## Content notes

- The old "12,000+ creators / 480+ collaborations" stats strip and the "Do what you love" mission
  banner have been removed — they read as unverifiable claims for a real, unlaunched product and
  are easy to swap back in later (as real, sourced numbers) via a new `data/stats.json` +
  `dataService.getStats()` following the same pattern as everything else here.
- Sections favor images/icons over paragraphs — see `About` (photo mosaic), `Testimonials`
  (avatar-first cards), and `HowItWorks` (icon tiles) for the pattern to follow if you add more.
- Images currently come from **Picsum** (placeholder photography) and **DiceBear** (generated
  avatars) — both free, hotlink-safe services meant for prototyping. Swap them for real creator
  photography before launch (see "Wiring up the real backend later" above).
