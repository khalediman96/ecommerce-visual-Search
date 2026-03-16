'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import { apiClient } from '@/lib/api'
import { ROUTES } from '@/lib/constants'

interface AuthApiResponse {
  status: string
  message: string
  data: {
    token: string
  }
}

export function RegisterForm() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setSubmitting(true)
    setError(null)

    try {
      await apiClient.post<AuthApiResponse>('/auth/register', {
        name,
        email,
        password,
      })
      router.push(ROUTES.LOGIN)
      router.refresh()
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message ?? 'Registration failed. Please try again.')
      } else {
        setError('Registration failed. Please try again.')
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="register-name" className="text-sm font-semibold text-white/90">
          Full name
        </label>
        <input
          id="register-name"
          type="text"
          autoComplete="name"
          required
          minLength={2}
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="w-full rounded-xl border border-white/20 bg-black/15 px-4 py-3 text-white outline-none transition focus:border-[var(--color-primary)]"
          placeholder="Jane Doe"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="register-email" className="text-sm font-semibold text-white/90">
          Email
        </label>
        <input
          id="register-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="w-full rounded-xl border border-white/20 bg-black/15 px-4 py-3 text-white outline-none transition focus:border-[var(--color-primary)]"
          placeholder="you@example.com"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="register-password" className="text-sm font-semibold text-white/90">
          Password
        </label>
        <input
          id="register-password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="w-full rounded-xl border border-white/20 bg-black/15 px-4 py-3 text-white outline-none transition focus:border-[var(--color-primary)]"
          placeholder="At least 8 characters"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="register-confirm-password" className="text-sm font-semibold text-white/90">
          Confirm password
        </label>
        <input
          id="register-confirm-password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          className="w-full rounded-xl border border-white/20 bg-black/15 px-4 py-3 text-white outline-none transition focus:border-[var(--color-primary)]"
          placeholder="Repeat your password"
        />
      </div>

      {error ? <p className="rounded-lg bg-red-500/15 px-3 py-2 text-sm text-red-200">{error}</p> : null}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-xl bg-[var(--color-primary)] px-4 py-3 text-sm font-bold text-[var(--color-surface)] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? 'Creating account...' : 'Create account'}
      </button>
    </form>
  )
}
