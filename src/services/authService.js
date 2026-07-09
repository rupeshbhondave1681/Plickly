import { EXTERNAL_ROUTES } from '../config/routes.js'
import { slugify } from '../utils/slug.js'

/**
 * TODO(backend): once real auth exists, `registerCreator` should POST the
 * form to the API and receive a real profile slug/session back. For now it
 * resolves after a short delay so the UI flow can be built and tested
 * end-to-end ahead of the backend.
 */

export function goToLogin() {
  window.location.href = EXTERNAL_ROUTES.login
}

export async function registerCreator(formValues) {
  await new Promise((resolve) => setTimeout(resolve, 600))
  return { slug: slugify(formValues.firstName, formValues.lastName) }
}

export function goToMemberApp(slug) {
  window.location.href = `${EXTERNAL_ROUTES.appBase}/${slug}`
}
