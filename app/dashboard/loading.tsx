export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-slate-50 animate-pulse">

      {/* ── Page Header Skeleton ─────────────────────────────────── */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Avatar + greeting */}
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-2xl bg-slate-200" />
              <div className="space-y-2">
                <div className="h-3 w-24 rounded-full bg-slate-200" />
                <div className="h-6 w-48 rounded-lg bg-slate-200" />
                <div className="h-3 w-36 rounded-full bg-slate-200" />
              </div>
            </div>
            {/* CTA button */}
            <div className="h-10 w-40 rounded-lg bg-slate-200 self-start sm:self-auto" />
          </div>
        </div>
      </div>

      {/* ── Body ─────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* Stats Grid Skeleton */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="rounded-2xl bg-white border border-slate-100 p-5 flex flex-col gap-4"
            >
              <div className="flex items-start justify-between">
                <div className="h-11 w-11 rounded-xl bg-slate-200" />
                <div className="h-6 w-20 rounded-full bg-slate-200" />
              </div>
              <div className="space-y-2">
                <div className="h-7 w-16 rounded-lg bg-slate-200" />
                <div className="h-3 w-24 rounded-full bg-slate-200" />
              </div>
            </div>
          ))}
        </div>

        {/* Main content row */}
        <div className="flex flex-col xl:flex-row gap-8">

          {/* ── Listings Table Skeleton ───────────────────────────── */}
          <div className="flex-1 min-w-0 rounded-2xl bg-white border border-slate-100 overflow-hidden">

            {/* Table header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 sm:px-6 pt-5 pb-4 border-b border-slate-100">
              <div className="space-y-1.5">
                <div className="h-5 w-28 rounded-lg bg-slate-200" />
                <div className="h-3 w-20 rounded-full bg-slate-200" />
              </div>
              {/* Tab pills */}
              <div className="flex items-center gap-1.5">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-7 w-14 rounded-lg bg-slate-200" />
                ))}
              </div>
            </div>

            {/* Table head row */}
            <div className="bg-slate-50 px-6 py-3 flex items-center gap-4 border-b border-slate-100">
              <div className="flex-1 h-3 w-20 rounded-full bg-slate-200" />
              <div className="hidden sm:block w-24 h-3 rounded-full bg-slate-200" />
              <div className="w-24 h-3 rounded-full bg-slate-200" />
              <div className="hidden md:block w-16 h-3 rounded-full bg-slate-200" />
              <div className="hidden md:block w-16 h-3 rounded-full bg-slate-200" />
              <div className="hidden lg:block w-20 h-3 rounded-full bg-slate-200" />
            </div>

            {/* Table rows */}
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="flex items-center gap-4 px-5 sm:px-6 py-4 border-b border-slate-50 last:border-0"
              >
                {/* Property cell */}
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="h-10 w-10 shrink-0 rounded-xl bg-slate-200" />
                  <div className="space-y-1.5 min-w-0">
                    <div className="h-4 w-40 rounded-lg bg-slate-200" />
                    <div className="h-3 w-28 rounded-full bg-slate-200" />
                  </div>
                </div>

                {/* Price */}
                <div className="hidden sm:block space-y-1">
                  <div className="h-4 w-20 rounded-lg bg-slate-200" />
                  <div className="h-3 w-14 rounded-full bg-slate-200" />
                </div>

                {/* Status badge */}
                <div className="h-6 w-20 rounded-full bg-slate-200" />

                {/* Views */}
                <div className="hidden md:block h-4 w-12 rounded-lg bg-slate-200" />

                {/* Inquiries */}
                <div className="hidden md:block h-4 w-10 rounded-lg bg-slate-200" />

                {/* Date */}
                <div className="hidden lg:block h-3 w-20 rounded-full bg-slate-200" />

                {/* Actions */}
                <div className="h-8 w-8 rounded-lg bg-slate-200 shrink-0" />
              </div>
            ))}

            {/* Table footer */}
            <div className="border-t border-slate-100 px-5 sm:px-6 py-3 flex items-center justify-between">
              <div className="h-3 w-36 rounded-full bg-slate-200" />
              <div className="h-3 w-28 rounded-full bg-slate-200" />
            </div>
          </div>

          {/* ── Sidebar Skeleton ──────────────────────────────────── */}
          <aside className="xl:w-80 shrink-0 space-y-6">

            {/* Quick links card */}
            <div className="rounded-2xl bg-white border border-slate-100 p-5 space-y-4">
              <div className="h-4 w-24 rounded-full bg-slate-200" />
              <div className="space-y-2">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex items-center gap-3 rounded-xl px-3 py-2.5">
                    <div className="h-6 w-6 rounded-lg bg-slate-200 shrink-0" />
                    <div className="flex-1 h-4 rounded-lg bg-slate-200" />
                    <div className="h-4 w-4 rounded bg-slate-200 shrink-0" />
                  </div>
                ))}
              </div>
            </div>

            {/* Activity feed card */}
            <div className="rounded-2xl bg-white border border-slate-100 p-5 space-y-4">
              <div className="h-4 w-32 rounded-full bg-slate-200" />
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-full bg-slate-200 shrink-0" />
                    <div className="flex-1 space-y-1.5 pt-1">
                      <div className="h-3.5 w-full rounded-full bg-slate-200" />
                      <div className="h-3.5 w-4/5 rounded-full bg-slate-200" />
                      <div className="h-2.5 w-16 rounded-full bg-slate-200" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upgrade CTA card */}
            <div className="rounded-2xl bg-slate-200 p-5 space-y-3">
              <div className="h-3 w-16 rounded-full bg-slate-300" />
              <div className="h-5 w-40 rounded-lg bg-slate-300" />
              <div className="space-y-1.5">
                <div className="h-3 w-full rounded-full bg-slate-300" />
                <div className="h-3 w-5/6 rounded-full bg-slate-300" />
              </div>
              <div className="h-10 w-full rounded-lg bg-slate-300 mt-2" />
            </div>

          </aside>
        </div>
      </div>
    </div>
  );
}
