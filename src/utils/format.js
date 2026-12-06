export function formatPrice(value) {
  const amount = Number(value)
  if (!Number.isFinite(amount)) return String(value ?? '—')

  return new Intl.NumberFormat('en-RW', { maximumFractionDigits: 2 }).format(amount) + ' RWF'
}

export function formatDate(value) {
  if (!value) return '—'

  return new Intl.DateTimeFormat('en-RW', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value))
}

export function formatDay(value) {
  if (!value) return '—'

  return new Intl.DateTimeFormat('en-RW', { dateStyle: 'medium' }).format(new Date(value))
}

// Turns an API error into one sentence a shopper can read.
export function getErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  const data = error?.response?.data

  if (data?.errors?.length) return data.errors.map(item => item.message).join(' ')
  if (data?.message) return data.message
  if (error?.request && !error?.response) return 'Cannot reach the server. Please check your connection.'
  return fallback
}

export function variantLabel(variant) {
  if (!variant) return ''
  return variant.name || [variant.color, variant.size].filter(Boolean).join(' / ') || variant.sku || 'Variant'
}

export function shortId(id = '') {
  return '#' + id.slice(0, 8).toUpperCase()
}

// Validation errors from the API, keyed by field name: { email: 'Valid email is required.' }
export function getFieldErrors(error) {
  const errors = error?.response?.data?.errors || []
  return Object.fromEntries(errors.map(item => [item.path, item.message]))
}
