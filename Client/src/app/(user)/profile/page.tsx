'use client'

import { FormEvent, useEffect, useState } from 'react'
import Link from 'next/link'
import axios from 'axios'
import {
  CalendarDays,
  Heart,
  Mail,
  Package,
  Settings,
  ShieldCheck,
  UserRound,
} from 'lucide-react'
import { apiClient } from '@/lib/api'
import { getToken } from '@/lib/auth'
import { ROUTES } from '@/lib/constants'
import type { User } from '@/types/user'

interface ApiResponse<T> {
  status: string
  message: string
  data: T
}

interface ProfileForm {
  name: string
  email: string
}

const emptyForm: ProfileForm = {
  name: '',
  email: '',
}

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

export default function ProfilePage() {
  const [ready, setReady] = useState(false)
  const [token, setToken] = useState<string | null>(null)
  const [profile, setProfile] = useState<User | null>(null)
  const [form, setForm] = useState<ProfileForm>(emptyForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  useEffect(() => {
    const authToken = getToken()
    setToken(authToken)
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    if (!token) {
      setLoading(false)
      return
    }

    let active = true

    async function fetchProfile() {
      try {
        const { data } = await apiClient.get<ApiResponse<User>>('/users/me', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (!active) return
        setProfile(data.data)
        setForm({
          name: data.data.name,
          email: data.data.email,
        })
      } catch (err) {
        if (!active) return
        if (axios.isAxiosError(err)) {
          setError(err.response?.data?.message ?? 'Unable to load your profile.')
        } else {
          setError('Unable to load your profile.')
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    void fetchProfile()

    return () => {
      active = false
    }
  }, [ready, token])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!token) return

    setSaving(true)
    setError(null)
    setSuccess(null)

    try {
      const { data } = await apiClient.patch<ApiResponse<User>>('/users/me', form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      setProfile(data.data)
      setSuccess('Profile updated successfully.')
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message ?? 'Unable to update profile.')
      } else {
        setError('Unable to update profile.')
      }
    } finally {
      setSaving(false)
    }
  }

  if (!ready || loading) {
    return <p className="text-sm text-white/70">Loading profile...</p>
  }

  if (!token) {
    return (
      <section className="ecom-page space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6">
        <h1 className="text-3xl font-black text-white">Profile</h1>
        <p className="text-sm text-white/80">Sign in to view and update your account details.</p>
        <Link
          href={ROUTES.LOGIN}
          className="inline-block rounded-xl bg-[var(--color-primary)] px-4 py-2.5 text-sm font-bold text-[var(--color-surface)]"
        >
          Go to login
        </Link>
      </section>
    )
  }

  const displayName = profile?.name || form.name || 'VisualShop User'
  const displayEmail = profile?.email || form.email || 'No email on file'
  const profileInitials = getInitials(displayName) || 'VS'
  const memberSince = profile ? new Date(profile.createdAt).toLocaleDateString() : 'N/A'

  return (
    <section className="ecom-page space-y-6">
      <header className="rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_top_left,#8A9A5B40_0%,transparent_34%),linear-gradient(135deg,#2A363D_0%,#36454F_60%,#42525B_100%)] p-6 shadow-xl">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-white/10 text-2xl font-black text-white shadow-lg">
              {profileInitials}
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/65">User Profile</p>
              <h1 className="text-3xl font-black text-white">{displayName}</h1>

              <div className="flex flex-col gap-2 text-sm text-white/80 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <span className="inline-flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[var(--color-primary)]" />
                  {displayEmail}
                </span>
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[var(--color-primary)]" />
                  {profile?.role ?? 'user'} account
                </span>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:min-w-[320px]">
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-white/60">Member Since</p>
              <p className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-white">
                <CalendarDays className="h-4 w-4 text-[var(--color-primary)]" />
                {memberSince}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-white/60">Account Status</p>
              <p className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-white">
                <ShieldCheck className="h-4 w-4 text-[var(--color-primary)]" />
                Active and ready
              </p>
            </div>
          </div>
        </div>
      </header>

      {error ? <p className="rounded-lg bg-red-500/15 px-3 py-2 text-sm text-red-200">{error}</p> : null}
      {success ? <p className="rounded-lg bg-emerald-500/15 px-3 py-2 text-sm text-emerald-100">{success}</p> : null}

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.5fr)_360px] xl:items-stretch">
        <form onSubmit={handleSubmit} className="flex h-full flex-col gap-5 rounded-2xl border border-white/10 bg-white/5 p-5">
          <div>
            <h2 className="text-xl font-extrabold text-white">Edit Profile Details</h2>
            <p className="mt-1 text-sm text-white/70">Keep your personal details accurate so your account stays easy to manage.</p>
          </div>

          <label className="block text-sm text-white/85">
            <span className="inline-flex items-center gap-2 font-semibold text-white/85">
              <UserRound className="h-4 w-4 text-[var(--color-primary)]" />
              Full name
            </span>
            <input
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
              className="mt-2 w-full rounded-xl border border-white/20 bg-black/15 px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--color-primary)]"
            />
          </label>

          <label className="block text-sm text-white/85">
            <span className="inline-flex items-center gap-2 font-semibold text-white/85">
              <Mail className="h-4 w-4 text-[var(--color-primary)]" />
              Email address
            </span>
            <input
              type="email"
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
              className="mt-2 w-full rounded-xl border border-white/20 bg-black/15 px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--color-primary)]"
            />
          </label>

          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-[var(--color-primary)] px-5 py-3 text-sm font-bold text-[var(--color-surface)] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? 'Saving changes...' : 'Save changes'}
          </button>
        </form>

        <aside className="flex h-full flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
          <div>
            <h2 className="text-xl font-extrabold text-white">Account Summary</h2>
            <p className="mt-1 text-sm text-white/70">A quick snapshot of your current account details and shortcuts.</p>
          </div>

          <div className="space-y-2 rounded-2xl border border-white/10 bg-black/15 p-3">
            <div className="flex items-center justify-between gap-3 rounded-xl px-2 py-2 text-sm text-white/85">
              <span className="inline-flex items-center gap-2 text-white/70">
                <UserRound className="h-4 w-4 text-[var(--color-primary)]" />
                Name
              </span>
              <span className="text-right font-semibold text-white">{displayName}</span>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl px-2 py-2 text-sm text-white/85">
              <span className="inline-flex items-center gap-2 text-white/70">
                <Mail className="h-4 w-4 text-[var(--color-primary)]" />
                Email
              </span>
              <span className="text-right font-semibold text-white">{displayEmail}</span>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl px-2 py-2 text-sm text-white/85">
              <span className="inline-flex items-center gap-2 text-white/70">
                <ShieldCheck className="h-4 w-4 text-[var(--color-primary)]" />
                Role
              </span>
              <span className="text-right font-semibold capitalize text-white">{profile?.role ?? 'user'}</span>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl px-2 py-2 text-sm text-white/85">
              <span className="inline-flex items-center gap-2 text-white/70">
                <CalendarDays className="h-4 w-4 text-[var(--color-primary)]" />
                Member since
              </span>
              <span className="text-right font-semibold text-white">{memberSince}</span>
            </div>
          </div>

          <div className="mt-auto space-y-2">
            <Link
              href={ROUTES.ORDERS}
              className="flex items-center justify-between rounded-lg border border-white/20 px-3 py-2 text-sm font-semibold text-white transition hover:border-[var(--color-primary)]"
            >
              <span className="inline-flex items-center gap-2">
                <Package className="h-4 w-4 text-[var(--color-primary)]" />
                View orders
              </span>
              <span className="text-white/45">&gt;</span>
            </Link>
            <Link
              href={ROUTES.WISHLIST}
              className="flex items-center justify-between rounded-lg border border-white/20 px-3 py-2 text-sm font-semibold text-white transition hover:border-[var(--color-primary)]"
            >
              <span className="inline-flex items-center gap-2">
                <Heart className="h-4 w-4 text-[var(--color-primary)]" />
                Open wishlist
              </span>
              <span className="text-white/45">&gt;</span>
            </Link>
            <Link
              href={ROUTES.SETTINGS}
              className="flex items-center justify-between rounded-lg border border-white/20 px-3 py-2 text-sm font-semibold text-white transition hover:border-[var(--color-primary)]"
            >
              <span className="inline-flex items-center gap-2">
                <Settings className="h-4 w-4 text-[var(--color-primary)]" />
                Account settings
              </span>
              <span className="text-white/45">&gt;</span>
            </Link>
          </div>
        </aside>
      </div>
    </section>
  )
}
