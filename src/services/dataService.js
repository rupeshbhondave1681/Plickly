import categories from '../data/categories.json'
import spotlightCards from '../data/spotlightCards.json'
import showcase from '../data/showcase.json'
import pillars from '../data/pillars.json'
import steps from '../data/steps.json'
import testimonials from '../data/testimonials.json'

/**
 * Every getter here is async on purpose, even though it currently just
 * resolves a local JSON file. When a real backend exists, swap the body
 * of any function for `fetch(`${API_BASE}/...`).then(r => r.json())` —
 * every component using `useAsyncData` needs zero changes.
 */
const mockNetwork = (data) => Promise.resolve(data)

export const dataService = {
  getCategories: () => mockNetwork(categories),
  getSpotlightCards: () => mockNetwork(spotlightCards),
  getShowcase: () => mockNetwork(showcase),
  getPillars: () => mockNetwork(pillars),
  getSteps: () => mockNetwork(steps),
  getTestimonials: () => mockNetwork(testimonials),
}
