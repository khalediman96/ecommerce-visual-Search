export default function UserLoading() {
  return (
    <section className="ecom-page space-y-6" aria-busy="true" aria-live="polite">
      <div className="h-8 w-44 animate-pulse rounded-lg bg-white/10" />
      <div className="grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
        <div className="h-72 animate-pulse rounded-3xl border border-white/10 bg-white/5" />
        <div className="h-72 animate-pulse rounded-3xl border border-white/10 bg-white/5" />
      </div>
    </section>
  )
}
