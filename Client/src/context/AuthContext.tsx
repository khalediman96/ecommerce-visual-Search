'use client'

import { createContext, useState, useCallback, type ReactNode } from 'react'
import { apiClient } from '@/lib/api'
import { setToken, removeToken } from '@/lib/auth'
import type { User, LoginPayload, RegisterPayload } from '@/types/user'

interface AuthContextValue {
  user: User | null
  loading: boolean
  login: (payload: LoginPayload) => Promise<void>
  register: (payload: RegisterPayload) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(false)

  const login = useCallback(async (payload: LoginPayload) => {
    setLoading(true)
    const { data } = await apiClient.post<{ user: User; token: string }>('/auth/login', payload)
    setToken(data.token)
    setUser(data.user)
    setLoading(false)
  }, [])

  const register = useCallback(async (payload: RegisterPayload) => {
    setLoading(true)
    const { data } = await apiClient.post<{ user: User; token: string }>('/auth/register', payload)
    setToken(data.token)
    setUser(data.user)
    setLoading(false)
  }, [])

  const logout = useCallback(() => {
    removeToken()
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
