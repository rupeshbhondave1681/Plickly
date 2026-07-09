import { useEffect, useState } from 'react'

/**
 * Resolves any async getter (currently `dataService.*`, later a real fetch)
 * into `{ data, loading, error }`. Kept generic so it works the same way
 * whether the getter is backed by local JSON or a live API.
 */
export function useAsyncData(fetcher) {
  const [state, setState] = useState({ data: null, loading: true, error: null })

  useEffect(() => {
    let active = true
    setState({ data: null, loading: true, error: null })

    fetcher()
      .then((data) => {
        if (active) setState({ data, loading: false, error: null })
      })
      .catch((error) => {
        if (active) setState({ data: null, loading: false, error })
      })

    return () => {
      active = false
    }
  }, [fetcher])

  return state
}
