/**
 * Single source of truth for design tokens.
 *
 * tailwind.config.js imports this directly, so a color only ever needs to
 * change in one place. If any JS ever needs a raw color value (charts,
 * canvas, meta theme-color, etc.) import it from here too instead of
 * hardcoding a hex value.
 */

export const colors = {
  ink: {
    DEFAULT: '#0B0F14',
    soft: '#131920',
    softer: '#1B222B',
  },
  paper: {
    DEFAULT: '#FBF9F6',
    soft: '#FFFFFF',
    softer: '#F1EDE6',
  },
  marigold: {
    DEFAULT: '#FF7A1A',
    light: '#FFA34D',
    dark: '#E2650A',
  },
  rose: {
    DEFAULT: '#E8367B',
    light: '#F4649D',
  },
  jade: {
    DEFAULT: '#29D398',
  },
}

export const fonts = {
  display: ['"Bricolage Grotesque"', '"Inter"', 'sans-serif'],
  body: ['"Inter"', 'sans-serif'],
  mono: ['"JetBrains Mono"', 'monospace'],
}
