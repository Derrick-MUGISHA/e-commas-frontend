import { useSyncExternalStore } from 'react'

const CHANGE_EVENT = 'local-storage-change'

function read(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved === null ? fallback : saved
  } catch {
    return fallback
  }
}

// Every component that uses the same key re-renders when it changes,
// in this tab (custom event) and in other tabs (storage event).
function subscribe(callback) {
  window.addEventListener('storage', callback)
  window.addEventListener(CHANGE_EVENT, callback)
  return () => {
    window.removeEventListener('storage', callback)
    window.removeEventListener(CHANGE_EVENT, callback)
  }
}

// A JSON value saved in this browser. Returns [value, setValue].
export function useLocalStorage(key, initialValue) {
  // The raw string is compared between renders, so the parsed value is only rebuilt when it changes.
  const raw = useSyncExternalStore(subscribe, () => read(key, null))
  const value = raw === null ? initialValue : JSON.parse(raw)

  function setValue(next) {
    const resolved = typeof next === 'function' ? next(value) : next
    localStorage.setItem(key, JSON.stringify(resolved))
    window.dispatchEvent(new Event(CHANGE_EVENT))
  }

  return [value, setValue]
}
