'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import {
  BellRing,
  LogOut,
  Mail,
  MonitorSmartphone,
  ShieldAlert,
  Sparkles,
  Tags,
} from 'lucide-react'
import { apiClient } from '@/lib/api'
import { getToken, removeToken } from '@/lib/auth'
import { ROUTES } from '@/lib/constants'
import { BooleanRadioGroup } from '@/components/ui/boolean-radio-group'
import { ConfirmationModal } from '@/components/ui/confirmation-modal'
import type { User } from '@/types/user'

interface PreferenceState {
  orderUpdates: boolean
  emailPromotions: boolean
  priceDropAlerts: boolean
  compactCards: boolean
}

const preferenceStorageKey = 'user-settings-preferences'

const initialPreferences: PreferenceState = {
  orderUpdates: true,
  emailPromotions: false,
  priceDropAlerts: true,
  compactCards: false,
}

interface ApiResponse<T> {
  status: string
  message: string
  data: T
}

const preferenceMeta: Record<
  keyof PreferenceState,
  { label: string; description: string; icon: typeof BellRing }
> = {
  orderUpdates: {
    label: 'Order updates',
    description: 'Stay on top of confirmations, progress changes, and delivery milestones.',
    icon: BellRing,
  },
  emailPromotions: {
    label: 'Email promotions',
    description: 'Receive curated campaigns and limited-time recommendations by email.',
    icon: Mail,
  },
  priceDropAlerts: {
    label: 'Price drop alerts',
    description: 'Get notified when saved items fall into your preferred range.',
    icon: Tags,
  },
  compactCards: {
    label: 'Compact product cards',
    description: 'Use a tighter browsing layout for denser product discovery.',
    icon: MonitorSmartphone,
  },
}

export default function SettingsPage() {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [token, setToken] = useState<string | null>(null)
  const [profileName, setProfileName] = useState('')
  const [preferences, setPreferences] = useState<PreferenceState>(initialPreferences)
  const [deleting, setDeleting] = useState(false)
  const [showLogoutModal, setShowLogoutModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleteConfirmText, setDeleteConfirmText] = useState('')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setMounted(true)
    setToken(getToken())

    const savedPreferences = localStorage.getItem(preferenceStorageKey)
    if (!savedPreferences) return

    try {
      const parsed = JSON.parse(savedPreferences) as Partial<PreferenceState>
      setPreferences((current) => ({ ...current, ...parsed }))
    } catch {
      localStorage.removeItem(preferenceStorageKey)
    }
  }, [])

  useEffect(() => {
    if (!mounted) return
    localStorage.setItem(preferenceStorageKey, JSON.stringify(preferences))
  }, [mounted, preferences])

  useEffect(() => {
    if (!token) {
      setProfileName('')
      return
    }

    let active = true

    async function fetchProfileName() {
      try {
        const { data } = await apiClient.get<ApiResponse<User>>('/users/me', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (!active) return
        setProfileName(data.data.name ?? '')
      } catch {
        if (!active) return
        setProfileName('')
      }
    }

    void fetchProfileName()

    return () => {
      active = false
    }
  }, [token])

  const activeCount = useMemo(() => {
    return Object.values(preferences).filter(Boolean).length
  }, [preferences])

  const inactiveCount = Object.keys(preferences).length - activeCount

  const updatePreference = (key: keyof PreferenceState, value: boolean) => {
    setPreferences((current) => ({ ...current, [key]: value }))
  }

  const requiredDeleteText = profileName.trim() || 'DELETE'
  const canConfirmDeletion =
    requiredDeleteText.length > 0 &&
    deleteConfirmText.trim().length > 0 &&
    deleteConfirmText.trim() === requiredDeleteText

  const openLogoutConfirmation = () => {
    setShowDeleteModal(false)
    setShowLogoutModal(true)
  }

  const closeLogoutConfirmation = () => {
    setShowLogoutModal(false)
  }

  const handleLogout = () => {
    setShowLogoutModal(false)
    removeToken()
    router.push(ROUTES.LOGIN)
    router.refresh()
  }

  const openDeleteConfirmation = () => {
    if (!token) {
      setError('Please sign in before deleting your account.')
      return
    }

    setShowLogoutModal(false)
    setDeleteConfirmText('')
    setShowDeleteModal(true)
  }

  const closeDeleteConfirmation = () => {
    if (deleting) return
    setShowDeleteModal(false)
    setDeleteConfirmText('')
  }

  const handleDeleteAccount = async () => {
    if (!canConfirmDeletion || !token) return

    setShowDeleteModal(false)

    setDeleting(true)
    setError(null)

    try {
      await apiClient.delete<ApiResponse<null>>('/users/me', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      removeToken()
      router.push(ROUTES.REGISTER)
      router.refresh()
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message ?? 'Unable to delete account right now.')
      } else {
        setError('Unable to delete account right now.')
      }
    } finally {
      setDeleting(false)
    }
  }

  if (!mounted) {
    return <p className="text-sm text-white/70">Loading settings...</p>
  }

  return (
    <section className="ecom-page space-y-6">
      <header className="rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_top_left,#8A9A5B40_0%,transparent_32%),linear-gradient(135deg,#2A363D_0%,#36454F_60%,#42525B_100%)] p-6 shadow-xl">
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(280px,360px)] xl:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Preferences and Security</p>
            <h1 className="mt-2 text-3xl font-black text-white">Settings</h1>
            <p className="mt-3 max-w-2xl text-sm text-white/80">
              Fine-tune alerts, email behavior, and browsing density while keeping account actions within reach.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-white/60">Active Preferences</p>
              <p className="mt-2 inline-flex items-center gap-2 text-lg font-bold text-white">
                <Sparkles className="h-5 w-5 text-[var(--color-primary)]" />
                {activeCount}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/15 p-4">
              <p className="text-xs uppercase tracking-[0.14em] text-white/60">Inactive Preferences</p>
              <p className="mt-2 inline-flex items-center gap-2 text-lg font-bold text-white">
                <ShieldAlert className="h-5 w-5 text-[var(--color-primary)]" />
                {inactiveCount}
              </p>
            </div>
          </div>
        </div>
      </header>

      {error ? <p className="rounded-lg bg-red-500/15 px-3 py-2 text-sm text-red-200">{error}</p> : null}

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.5fr)_360px] xl:items-stretch">
        <div className="h-full space-y-3 rounded-2xl border border-white/10 bg-white/5 p-5">
          <div>
            <h2 className="text-xl font-extrabold text-white">Preferences</h2>
            <p className="mt-1 text-sm text-white/70">Control how your account communicates and how catalog browsing feels.</p>
          </div>

          {(Object.keys(preferences) as Array<keyof PreferenceState>).map((key) => {
            const meta = preferenceMeta[key]
            const Icon = meta.icon

            return (
              <div
                key={key}
                className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/15 px-4 py-4 text-sm text-white/85"
              >
                <span className="flex min-w-0 items-start gap-3">
                  <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[var(--color-primary)]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold text-white">{meta.label}</span>
                    <span className="mt-1 block text-xs leading-5 text-white/65">{meta.description}</span>
                  </span>
                </span>

                <BooleanRadioGroup
                  name={`setting-${key}`}
                  ariaLabel={meta.label}
                  value={preferences[key]}
                  onChange={(value) => updatePreference(key, value)}
                  className="shrink-0"
                />
              </div>
            )
          })}
        </div>

        <aside className="flex h-full flex-col space-y-3 rounded-2xl border border-white/10 bg-white/5 p-5">
          <div>
            <h2 className="text-xl font-extrabold text-white">Account Actions</h2>
            <p className="mt-1 text-sm text-white/70">Secure shortcuts for sign-out and account removal.</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/15 p-4 text-sm text-white/75">
            <p className="inline-flex items-center gap-2 font-semibold text-white">
              <ShieldAlert className="h-4 w-4 text-[var(--color-primary)]" />
              Security reminder
            </p>
            <p className="mt-2 leading-6 text-white/70">
              Deleting your account is permanent. Signing out will only remove the local session from this browser.
            </p>
          </div>

          <div className="mt-auto space-y-3">
            <button
              type="button"
              onClick={openLogoutConfirmation}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 px-4 py-3 text-sm font-bold text-white transition hover:border-[var(--color-primary)]"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
            <button
              type="button"
              onClick={openDeleteConfirmation}
              disabled={deleting || !token}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-300/50 px-4 py-3 text-sm font-bold text-red-100 transition hover:bg-red-300/15 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <ShieldAlert className="h-4 w-4" />
              {deleting ? 'Deleting account...' : 'Delete account'}
            </button>
            {!token ? <p className="text-xs text-white/70">Sign in to enable secure account actions.</p> : null}
          </div>
        </aside>
      </div>

      <ConfirmationModal
        isOpen={showLogoutModal}
        eyebrow="Confirm Action"
        title="Sign out now?"
        description="You will be signed out of your account on this device."
        confirmLabel="Sign out"
        cancelLabel="Cancel"
        onConfirm={handleLogout}
        onCancel={closeLogoutConfirmation}
      />

      <ConfirmationModal
        isOpen={showDeleteModal}
        eyebrow="Danger Zone"
        title="Delete account permanently?"
        description="This action is irreversible and removes your account data from this app."
        confirmLabel={deleting ? 'Deleting account...' : 'Delete account'}
        cancelLabel="Cancel"
        tone="danger"
        closeOnBackdropClick={!deleting}
        confirmDisabled={!canConfirmDeletion || deleting}
        onConfirm={handleDeleteAccount}
        onCancel={closeDeleteConfirmation}
      >
        <div className="rounded-xl border border-white/15 bg-black/20 p-3">
          <p className="text-xs text-white/70">
            Type <span className="font-bold text-white">{requiredDeleteText || 'your account name'}</span> to confirm account deletion.
          </p>
          <input
            value={deleteConfirmText}
            onChange={(event) => setDeleteConfirmText(event.target.value)}
            disabled={deleting}
            placeholder="Type account name"
            className="mt-3 w-full rounded-xl border border-white/20 bg-black/15 px-4 py-2.5 text-sm text-white outline-none transition focus:border-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-60"
          />
        </div>
      </ConfirmationModal>
    </section>
  )
}
