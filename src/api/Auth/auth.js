import request from '../config/config'

const AUTH = '/auth/users'

export async function registerUser(body) {
  const { data } = await request.post(`${AUTH}/register`, body)
  return data
}

export async function verifyEmail(body) {
  const { data } = await request.post(`${AUTH}/verify-email`, body)
  return data
}

export async function resendVerification(email) {
  const { data } = await request.post(`${AUTH}/resend-verification`, { email })
  return data
}

export async function loginUser(body) {
  const { data } = await request.post(`${AUTH}/login`, body)
  return data
}

export async function logoutUser() {
  const { data } = await request.post(`${AUTH}/logout`)
  return data
}

export async function logoutAllDevices() {
  const { data } = await request.post(`${AUTH}/logout-all`)
  return data
}

export async function forgotPassword(email) {
  const { data } = await request.post(`${AUTH}/forgot-password`, { email })
  return data
}

export async function resetPassword(body) {
  const { data } = await request.post(`${AUTH}/reset-password`, body)
  return data
}

export async function changePassword(body) {
  const { data } = await request.post(`${AUTH}/change-password`, body)
  return data
}

// Returns the signed-in user, or null when nobody is signed in.
export async function getMe(signal) {
  try {
    const { data } = await request.get(`${AUTH}/me`, { signal })
    return data.data.user
  } catch (error) {
    if (error.response?.status === 401) return null
    throw error
  }
}

export async function getSessions(signal) {
  const { data } = await request.get(`${AUTH}/sessions`, { signal })
  return data.data.sessions
}
