import axios from 'axios'
import { removeToken } from '@/lib/auth'

const AUTH_EXPIRED_EVENT = 'auth-expired'
let hasDispatchedAuthExpired = false

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000/api',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined' && !hasDispatchedAuthExpired) {
        hasDispatchedAuthExpired = true
        removeToken()
        window.dispatchEvent(new Event(AUTH_EXPIRED_EVENT))

        window.setTimeout(() => {
          hasDispatchedAuthExpired = false
        }, 1000)
      }
    }
    return Promise.reject(error)
  }
)
