import axios from 'axios'

export const request = axios.create({
  // Same-origin by default (see vercel.json): cross-site cookies are blocked by browsers.
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  // The API keeps the session in httpOnly cookies, so every request must send them.
  withCredentials: true,
  headers: {
    Accept: 'application/json',
  },
})

// Requests that must never trigger a token refresh (they would loop or make no sense).
const NO_REFRESH = ['/auth/users/login', '/auth/users/refresh', '/auth/users/logout']

let refreshing = null

// When the access token has expired, get a new one once and repeat the original request.
request.interceptors.response.use(
  response => response,
  async error => {
    const { config, response } = error
    const canRefresh = response?.status === 401
      && config
      && !config.retried
      && response.data?.code !== 'TOKEN_REVOKED'
      && !NO_REFRESH.some(path => config.url?.includes(path))

    if (!canRefresh) return Promise.reject(error)

    config.retried = true
    refreshing ??= request.post('/auth/users/refresh').finally(() => { refreshing = null })

    try {
      await refreshing
    } catch {
      return Promise.reject(error)
    }
    return request(config)
  },
)

export default request
