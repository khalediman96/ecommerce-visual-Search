import Link from 'next/link'
import { RegisterForm } from '@/components/auth/RegisterForm'
import { ROUTES } from '@/lib/constants'

export default function RegisterPage() {
  return (
    <section>
      <h1 className="text-2xl font-black text-white">Create your account</h1>
      <p className="mt-1 text-sm text-white/80">Start searching products with images in seconds.</p>
      <div className="mt-6">
        <RegisterForm />
      </div>
      <p className="mt-5 text-sm text-white/80">
        Already have an account?{' '}
        <Link href={ROUTES.LOGIN} className="font-semibold text-[var(--color-primary)] hover:underline">
          Sign in
        </Link>
      </p>
    </section>
  )
}
