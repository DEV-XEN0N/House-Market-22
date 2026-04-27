export default function PostHouseLoading() {
  return (
    <div className="min-h-screen bg-slate-50 animate-pulse">

      {/* ── Page Header Skeleton ─────────────────────────────────── */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="space-y-2">
            <div className="h-3 w-32 rounded-full bg-slate-200" />
            <div className="h-8 w-48 rounded-xl bg-slate-200" />
            <div className="h-3 w-72 rounded-full bg-slate-200" />
          </div>
        </div>
      </div>

      {/* ── Form Body ────────────────────────────────────────────── */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

        {/* ── Step Progress Card Skeleton ──────────────────────────── */}
        <div className="rounded-2xl bg-white border border-slate-100 shadow-card p-5 sm:p-6">
          {/* Desktop stepper */}
          <div className="hidden sm:flex items-center w-full">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className={["flex items-center", i < 4 ? "flex-1" : ""].join(" ")}
              >
                <div className="flex flex-col items-center gap-1.5">
                  <div className="h-10 w-10 rounded-full bg-slate-200" />
                  <div className="h-3 w-12 rounded-full bg-slate-200" />
                </div>
                {i < 4 && (
                  <div className="flex-1 h-0.5 mx-3 mb-5 rounded-full bg-slate-200" />
                )}
              </div>
            ))}
          </div>

          {/* Mobile stepper */}
          <div className="flex sm:hidden items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-slate-200" />
              <div className="space-y-1.5">
                <div className="h-4 w-24 rounded-lg bg-slate-200" />
                <div className="h-3 w-32 rounded-full bg-slate-200" />
              </div>
            </div>
            <div className="h-3 w-16 rounded-full bg-slate-200" />
          </div>

          {/* Mobile progress track */}
          <div className="sm:hidden mt-3 h-1.5 w-full rounded-full bg-slate-200" />
        </div>

        {/* ── Form Card Skeleton ───────────────────────────────────── */}
        <div className="rounded-2xl bg-white border border-slate-100 shadow-card p-6 sm:p-8">

          {/* Step heading */}
          <div className="flex items-start gap-4 mb-7">
            <div className="h-12 w-12 shrink-0 rounded-2xl bg-slate-200" />
            <div className="space-y-2">
              <div className="h-6 w-52 rounded-lg bg-slate-200" />
              <div className="h-3 w-36 rounded-full bg-slate-200" />
            </div>
          </div>

          {/* ── Step 1 Skeleton — Basics ─────────────────────────── */}
          <div className="space-y-6">

            {/* Title input */}
            <div className="space-y-2">
              <div className="h-3.5 w-24 rounded-full bg-slate-200" />
              <div className="h-11 w-full rounded-lg bg-slate-200" />
              <div className="h-2.5 w-10 rounded-full bg-slate-200 ml-auto" />
            </div>

            {/* Listing type cards */}
            <div className="space-y-2">
              <div className="h-3.5 w-24 rounded-full bg-slate-200" />
              <div className="grid grid-cols-2 gap-3">
                {[...Array(2)].map((_, i) => (
                  <div
                    key={i}
                    className="h-28 rounded-xl bg-slate-200 border-2 border-slate-100"
                  />
                ))}
              </div>
            </div>

            {/* Property type grid */}
            <div className="space-y-2">
              <div className="h-3.5 w-28 rounded-full bg-slate-200" />
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="h-24 rounded-xl bg-slate-200 border-2 border-slate-100"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* ── Navigation Row ───────────────────────────────────── */}
          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
            {/* Back button */}
            <div className="h-10 w-24 rounded-lg bg-slate-200" />

            {/* Step dots */}
            <div className="flex items-center gap-2">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className={[
                    "h-1.5 rounded-full bg-slate-200",
                    i === 0 ? "w-6" : "w-2",
                  ].join(" ")}
                />
              ))}
            </div>

            {/* Continue button */}
            <div className="h-10 w-28 rounded-lg bg-slate-200" />
          </div>
        </div>

        {/* ── Help note skeleton ───────────────────────────────────── */}
        <div className="flex justify-center">
          <div className="h-3 w-64 rounded-full bg-slate-200" />
        </div>

      </div>
    </div>
  );
}
