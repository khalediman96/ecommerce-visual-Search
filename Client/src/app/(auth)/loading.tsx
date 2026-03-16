export default function AuthLoading() {
  return (
    <section className="w-full max-w-md space-y-4" aria-busy="true" aria-live="polite">
      <div className="h-7 w-36 animate-pulse rounded-lg bg-white/10" />
      <div className="h-11 animate-pulse rounded-xl bg-white/10" />
      <div className="h-11 animate-pulse rounded-xl bg-white/10" />
      <div className="h-11 animate-pulse rounded-xl bg-white/10" />
    </section>
  )
}
