export default function ShopLoading() {
  return (
    <section className="ecom-page space-y-6" aria-busy="true" aria-live="polite">
      <div className="h-8 w-48 animate-pulse rounded-lg bg-white/10" />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="h-56 animate-pulse rounded-3xl border border-white/10 bg-white/5" />
        <div className="h-56 animate-pulse rounded-3xl border border-white/10 bg-white/5" />
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="h-44 animate-pulse rounded-2xl border border-white/10 bg-white/5" />
        <div className="h-44 animate-pulse rounded-2xl border border-white/10 bg-white/5" />
        <div className="h-44 animate-pulse rounded-2xl border border-white/10 bg-white/5" />
      </div>
    </section>
  )
}
