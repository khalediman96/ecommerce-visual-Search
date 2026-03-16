import Link from 'next/link'
import { LoginForm } from '@/components/auth/LoginForm'
import { ROUTES } from '@/lib/constants'

export default function LoginPage() {
  return (
    <section>
      <h1 className="text-2xl font-black text-white">Welcome back</h1>
      <p className="mt-1 text-sm text-white/80">Sign in to continue your visual shopping journey.</p>
      <div className="mt-6">
        <LoginForm />
      </div>
      <p className="mt-5 text-sm text-white/80">
        New here?{' '}
        <Link href={ROUTES.REGISTER} className="font-semibold text-[var(--color-primary)] hover:underline">
          Create an account
        </Link>
      </p>
      <p className="mt-2 text-sm text-white/80">
        <Link href={ROUTES.FORGOT_PASSWORD} className="font-semibold text-white hover:underline">
          Forgot your password?
        </Link>
      </p>
    </section>
  )
}
