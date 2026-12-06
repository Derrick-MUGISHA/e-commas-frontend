import { useSearchParams } from 'react-router-dom'

// Filters and page number kept in the URL, so lists can be shared and survive a reload.
// defaults: { page: '1', status: '' } -> [{ page, status }, update]
export function useQueryParams(defaults) {
  const [params, setParams] = useSearchParams()

  const values = Object.fromEntries(
    Object.entries(defaults).map(([key, fallback]) => [key, params.get(key) ?? fallback]),
  )

  function update(changes) {
    setParams(previous => {
      const next = new URLSearchParams(previous)

      Object.entries(changes).forEach(([key, value]) => {
        if (value === '' || value === undefined || String(value) === defaults[key]) next.delete(key)
        else next.set(key, value)
      })

      // A new filter starts again from the first page.
      if (!('page' in changes)) next.delete('page')
      return next
    }, { replace: true })
  }

  return [values, update]
}

// Drops empty values so they are not sent to the API.
export function cleanParams(values) {
  return Object.fromEntries(Object.entries(values).filter(([, value]) => value !== '' && value !== undefined))
}
