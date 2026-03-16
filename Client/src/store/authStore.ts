import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, LoginPayload } from '@/types/user'
import { apiClient } from '@/lib/api'
import { setToken, removeToken } from '@/lib/auth'

interface AuthState {
  user: User | null
  loading: boolean
  login: (payload: LoginPayload) => Promise<void>
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      loading: false,
      login: async (payload) => {
        set({ loading: true })
        const { data } = await apiClient.post<{ user: User; token: string }>('/auth/login', payload)
        setToken(data.token)
        set({ user: data.user, loading: false })
      },
      logout: () => {
        removeToken()
        set({ user: null })
      },
    }),
    { name: 'auth-store' }
  )
)
