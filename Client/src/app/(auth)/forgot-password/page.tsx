'use client'

import { FormEvent, useState } from 'react'
import axios from 'axios'
import Link from 'next/link'
import { apiClient } from '@/lib/api'
import { ROUTES } from '@/lib/constants'

interface ForgotPasswordResponse {
  status: string
  message: string
}

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [feedback, setFeedback] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitting(true)
    setFeedback(null)

    try {
      const response = await apiClient.post<ForgotPasswordResponse>('/auth/forgot-password', { email })
      setFeedback(response.data.message)
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setFeedback(err.response?.data?.message ?? 'Could not send reset email. Please try again.')
      } else {
        setFeedback('Could not send reset email. Please try again.')
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section>
      <h1 className="text-2xl font-black text-white">Reset your password</h1>
      <p className="mt-1 text-sm text-white/80">Enter your account email to receive a reset link.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="space-y-2">
          <label htmlFor="forgot-email" className="text-sm font-semibold text-white/90">
            Email
          </label>
          <input
            id="forgot-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-xl border border-white/20 bg-black/15 px-4 py-3 text-white outline-none transition focus:border-[var(--color-primary)]"
            placeholder="you@example.com"
          />
        </div>

        {feedback ? (
          <p className="rounded-lg bg-white/10 px-3 py-2 text-sm text-white/90">{feedback}</p>
        ) : null}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-[var(--color-primary)] px-4 py-3 text-sm font-bold text-[var(--color-surface)] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Sending reset link...' : 'Send reset link'}
        </button>
      </form>

      <p className="mt-5 text-sm text-white/80">
        Remembered your password?{' '}
        <Link href={ROUTES.LOGIN} className="font-semibold text-[var(--color-primary)] hover:underline">
          Back to sign in
        </Link>
      </p>
    </section>
  )
}
