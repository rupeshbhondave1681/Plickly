/**
 * Site-level constants used by layout components (Navbar, Footer).
 * Kept separate from `data/*.json` because these describe navigation
 * structure, not content a future CMS/API would own.
 */
export const SITE = {
  name: 'IndianSocialMediaTalentCommunity',
  shortName: 'ISMTC',
  displayName: 'Indian Social Media',
  displaySubName: 'Talent Community',
}

export const NAV_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'What you get', id: 'pillars' },
  { label: 'How it works', id: 'how-it-works' },
  { label: 'Stories', id: 'stories' },
]

export const SOCIAL_LINKS = [
  { platform: 'instagram', href: '#', label: 'Instagram' },
  { platform: 'youtube', href: '#', label: 'YouTube' },
  { platform: 'x', href: '#', label: 'X' },
  { platform: 'linkedin', href: '#', label: 'LinkedIn' },
]

export const FOOTER_COLUMNS = [
  {
    title: 'Community',
    links: [
      { label: 'About us', id: 'about' },
      { label: 'How it works', id: 'how-it-works' },
      { label: 'Success stories', id: 'stories' },
      { label: 'Talent categories', id: null },
    ],
  },
  {
    title: 'For creators',
    links: [
      { label: 'Create a profile', id: 'join' },
      { label: 'Competitions', id: null },
      { label: 'Monetization', id: 'pillars' },
      { label: 'Verified badge', id: null },
    ],
  },
  {
    title: 'For brands',
    links: [
      { label: 'Find talent', id: null },
      { label: 'Post a brief', id: null },
      { label: 'Collaboration guide', id: 'pillars' },
      { label: 'Pricing', id: null },
    ],
  },
]
