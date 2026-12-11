import axios from './axios'
import { track } from './learningAnalytics'

export function googleLoginUrl() {
  const baseUrl = import.meta.env.DEV ? 'http://localhost:8081' : ''
  return `${baseUrl}/oauth2/authorization/google`
}

let authCheckInFlight

export function getAuthStatus() {
  if (!authCheckInFlight) {
    authCheckInFlight = axios.get('/api/auth/check', {
      headers: { 'X-XLearning-Visitor': '1' }
    }).finally(() => { authCheckInFlight = undefined })
  }
  return authCheckInFlight
}

export async function checkAuth() {
  try {
    const response = await getAuthStatus()
    window.xLearningAnalytics?.setAuthenticated(response.data.authenticated)
    return response.data.authenticated
  } catch (error) {
    return false
  }
}

export async function login(username, password) {
  const response = await axios.post('/api/auth/login', { username, password })
  track('login', { method: 'email' })
  return response.data
}

export async function register(userData) {
  const response = await axios.post('/api/auth/register', userData)
  return response.data
}

export async function trackGoogleAuth() {
  if (!window.xLearningAnalytics) return

  try {
    const { data } = await axios.post('/api/auth/google-analytics-event')
    if (data?.event === 'login' || data?.event === 'sign_up') {
      track(data.event, { method: 'google' })
    }
  } catch {
    // Analytics failures must not affect the authenticated session.
  }
}

export async function logout() {
  await axios.post('/api/auth/logout')
  window.xLearningAnalytics?.setAuthenticated(false)
}



