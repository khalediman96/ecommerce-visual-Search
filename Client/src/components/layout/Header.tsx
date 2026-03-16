 'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { CircleUserRound, LogOut, ShoppingCart } from 'lucide-react'
import { APP_NAME, ROUTES } from '@/lib/constants'
import { getToken, isAuthenticated, removeToken } from '@/lib/auth'
import { ConfirmationModal } from '@/components/ui/confirmation-modal'
import { useCartStore } from '@/store/cartStore'
import type { User } from '@/types/user'

interface ApiResponse<T> {
  status: string
  message: string
  data: T
}

const primaryLinks = [
  { href: ROUTES.HOME, label: 'Home' },
  { href: ROUTES.PRODUCTS, label: 'Products' },
  { href: ROUTES.CATEGORIES, label: 'Categories' },
  { href: ROUTES.VISUAL_SEARCH, label: 'Visual Search' },
]

const prefetchRoutes = [
  ROUTES.HOME,
  ROUTES.PRODUCTS,
  ROUTES.CATEGORIES,
  ROUTES.VISUAL_SEARCH,
  ROUTES.CART,
  ROUTES.CHECKOUT,
  ROUTES.PROFILE,
  ROUTES.WISHLIST,
  ROUTES.ORDERS,
  ROUTES.SETTINGS,
  ROUTES.LOGIN,
  ROUTES.REGISTER,
]

const AUTH_EXPIRED_EVENT = 'auth-expired'

export function Header() {
  const router = useRouter()
  const pathname = usePathname()
  const cartHydrated = useCartStore((state) => state.hydrated)
  const cartItems = useCartStore((state) => state.items)
  const [mounted, setMounted] = useState(false)
  const [authenticated, setAuthenticated] = useState(false)
  const [userProfile, setUserProfile] = useState<Pick<User, 'name' | 'email'> | null>(null)
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)

  const prefetchRoute = (href: string) => {
    void router.prefetch(href)
  }

  useEffect(() => {
    const timer = window.setTimeout(() => {
      prefetchRoutes.forEach((route) => {
        void router.prefetch(route)
      })
    }, 250)

    return () => {
      window.clearTimeout(timer)
    }
  }, [router])

  useEffect(() => {
    const handleAuthExpired = () => {
      setAuthenticated(false)
      setUserProfile(null)
      setShowLogoutConfirm(false)

      if (pathname !== ROUTES.LOGIN) {
        router.replace(ROUTES.LOGIN)
      }
    }

    window.addEventListener(AUTH_EXPIRED_EVENT, handleAuthExpired)

    return () => {
      window.removeEventListener(AUTH_EXPIRED_EVENT, handleAuthExpired)
    }
  }, [pathname, router])

  useEffect(() => {
    let active = true

    const fetchProfile = async () => {
      const token = getToken()
      if (!token) {
        if (active) setUserProfile(null)
        return
      }

      try {
        const { data } = await axios.get<ApiResponse<User>>(
          `${process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000/api'}/users/me`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        if (active) {
          setUserProfile({
            name: data.data.name,
            email: data.data.email,
          })
        }
      } catch {
        if (active) setUserProfile(null)
      }
    }

    const syncAuthState = () => {
      const authState = isAuthenticated()
      setAuthenticated(authState)

      if (!authState) {
        setUserProfile(null)
        return
      }

      void fetchProfile()
    }

    setMounted(true)
    syncAuthState()

    window.addEventListener('storage', syncAuthState)
    window.addEventListener('auth-change', syncAuthState)

    return () => {
      active = false
      window.removeEventListener('storage', syncAuthState)
      window.removeEventListener('auth-change', syncAuthState)
    }
  }, [])

  const showPrimaryLinks = mounted && authenticated
  const linksToRender = showPrimaryLinks ? primaryLinks : [{ href: ROUTES.HOME, label: 'Home' }]
  const showCenteredLinks = linksToRender.length > 0
  const cartTypeCount = cartItems.length
  const profileInitials =
    userProfile?.name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('') || 'VS'

  const openLogoutConfirmation = () => {
    setShowLogoutConfirm(true)
  }

  const closeLogoutConfirmation = () => {
    setShowLogoutConfirm(false)
  }

  const handleLogout = () => {
    setShowLogoutConfirm(false)
    removeToken()
    setAuthenticated(false)
    setUserProfile(null)
    router.push(ROUTES.HOME)
    router.refresh()
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[var(--color-surface)]/95 text-white backdrop-blur">
      <div className="mx-auto flex max-w-[95%] items-center justify-between px-5 py-4 md:px-8">
        <Link
          href={ROUTES.HOME}
          onMouseEnter={() => prefetchRoute(ROUTES.HOME)}
          className="text-2xl font-black tracking-tight"
        >
          {APP_NAME}
        </Link>

        {showCenteredLinks ? (
          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            {linksToRender.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onMouseEnter={() => prefetchRoute(link.href)}
                className="transition-colors hover:text-[var(--color-primary)]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        ) : <div className="hidden md:block" />}

        <div className="flex items-center gap-3">
          {mounted && authenticated ? (
            <>
              <Link
                href={ROUTES.CART}
                aria-label="Open cart"
                onMouseEnter={() => prefetchRoute(ROUTES.CART)}
                className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                <ShoppingCart className="h-5 w-5" />
                {cartHydrated && cartTypeCount > 0 ? (
                  <span className="absolute -right-1 -top-1 min-w-[1.2rem] rounded-full bg-[var(--color-primary)] px-1.5 py-0.5 text-center text-[10px] font-bold leading-none text-[var(--color-surface)]">
                    {cartTypeCount > 99 ? '99+' : cartTypeCount}
                  </span>
                ) : null}
              </Link>

              <Link
                href={ROUTES.PROFILE}
                aria-label="Open profile"
                onMouseEnter={() => prefetchRoute(ROUTES.PROFILE)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-sm font-bold text-white transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                {userProfile ? profileInitials : <CircleUserRound className="h-5 w-5" />}
              </Link>

              <div className="hidden md:block">
                <p className="text-sm font-semibold text-white">{userProfile?.name ?? 'Signed in user'}</p>
                <p className="text-xs text-white/70">{userProfile?.email ?? 'Account active'}</p>
              </div>

              <button
                type="button"
                onClick={openLogoutConfirmation}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:border-red-300/70 hover:text-red-100"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href={ROUTES.LOGIN}
                onMouseEnter={() => prefetchRoute(ROUTES.LOGIN)}
                className="rounded-full border border-white/30 px-4 py-1.5 text-sm font-semibold transition-colors hover:border-white hover:bg-white/10"
              >
                Sign in
              </Link>
              <Link
                href={ROUTES.REGISTER}
                onMouseEnter={() => prefetchRoute(ROUTES.REGISTER)}
                className="rounded-full bg-[var(--color-primary)] px-4 py-1.5 text-sm font-semibold text-[var(--color-surface)] transition-opacity hover:opacity-90"
              >
                Create account
              </Link>
            </>
          )}
        </div>
      </div>

      {showCenteredLinks ? (
        <div className="border-t border-white/10 px-5 py-2 text-xs md:hidden">
          <div className="mx-auto flex max-w-[95%] items-center gap-4 overflow-x-auto">
            {linksToRender.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onMouseEnter={() => prefetchRoute(link.href)}
                className="whitespace-nowrap text-white/85"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}

      <ConfirmationModal
        isOpen={showLogoutConfirm}
        eyebrow="Confirm Action"
        title="Log out now?"
        description="You will be signed out of your account on this device."
        confirmLabel="Logout"
        cancelLabel="Cancel"
        tone="danger"
        onConfirm={handleLogout}
        onCancel={closeLogoutConfirmation}
      />
    </header>
  )
}


