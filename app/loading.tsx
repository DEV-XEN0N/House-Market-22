export default function GlobalLoading() {
  return (
    <div className="min-h-screen bg-slate-50 animate-pulse">
      {/* Hero skeleton */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Left copy */}
            <div className="flex-1 w-full space-y-4">
              <div className="h-4 w-32 rounded-full bg-slate-200" />
              <div className="h-10 w-3/4 rounded-xl bg-slate-200" />
              <div className="h-10 w-1/2 rounded-xl bg-slate-200" />
              <div className="h-4 w-full rounded-full bg-slate-200" />
              <div className="h-4 w-5/6 rounded-full bg-slate-200" />
              <div className="flex gap-3 pt-2">
                <div className="h-11 w-36 rounded-lg bg-slate-200" />
                <div className="h-11 w-36 rounded-lg bg-slate-200" />
              </div>
            </div>
            {/* Right card */}
            <div className="flex-1 w-full max-w-md">
              <div className="h-72 rounded-3xl bg-slate-200" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats bar skeleton */}
      <div className="bg-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className="h-8 w-20 rounded-lg bg-slate-300" />
                <div className="h-3 w-24 rounded-full bg-slate-300" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Property type cards skeleton */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col items-center gap-3 mb-10">
          <div className="h-5 w-28 rounded-full bg-slate-200" />
          <div className="h-8 w-64 rounded-xl bg-slate-200" />
          <div className="h-4 w-80 rounded-full bg-slate-200" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="rounded-2xl bg-white border border-slate-100 p-5 flex flex-col items-center gap-3"
            >
              <div className="h-10 w-10 rounded-xl bg-slate-200" />
              <div className="h-3 w-16 rounded-full bg-slate-200" />
              <div className="h-2.5 w-10 rounded-full bg-slate-200" />
            </div>
          ))}
        </div>
      </div>

      {/* Features grid skeleton */}
      <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center gap-3 mb-12">
            <div className="h-5 w-32 rounded-full bg-slate-200" />
            <div className="h-8 w-72 rounded-xl bg-slate-200" />
            <div className="h-4 w-96 rounded-full bg-slate-200" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-6 space-y-3"
              >
                <div className="h-12 w-12 rounded-xl bg-slate-200" />
                <div className="h-4 w-32 rounded-lg bg-slate-200" />
                <div className="space-y-2">
                  <div className="h-3 w-full rounded-full bg-slate-200" />
                  <div className="h-3 w-5/6 rounded-full bg-slate-200" />
                  <div className="h-3 w-4/6 rounded-full bg-slate-200" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
