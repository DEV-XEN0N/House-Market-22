export default function BrowseHousesLoading() {
  return (
    <div className="min-h-screen bg-slate-50 animate-pulse">
      {/* Page Header Skeleton */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="h-3 w-24 rounded-full bg-slate-200" />
              <div className="h-8 w-52 rounded-xl bg-slate-200" />
              <div className="h-3 w-32 rounded-full bg-slate-200" />
            </div>
            <div className="flex items-center gap-3">
              <div className="h-10 w-24 rounded-lg bg-slate-200" />
              <div className="h-10 w-36 rounded-lg bg-slate-200" />
            </div>
          </div>
          {/* Search bar skeleton */}
          <div className="mt-4 max-w-xl h-11 rounded-lg bg-slate-200" />
        </div>
      </div>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Filter Sidebar Skeleton */}
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="rounded-2xl bg-white border border-slate-100 p-5 space-y-6 sticky top-24">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="h-4 w-16 rounded-full bg-slate-200" />
                <div className="h-4 w-16 rounded-full bg-slate-200" />
              </div>

              {/* Listing type */}
              <div className="space-y-2">
                <div className="h-3 w-24 rounded-full bg-slate-200" />
                <div className="h-10 w-full rounded-lg bg-slate-200" />
              </div>

              {/* Property type */}
              <div className="space-y-2">
                <div className="h-3 w-28 rounded-full bg-slate-200" />
                <div className="flex flex-wrap gap-2">
                  {[...Array(7)].map((_, i) => (
                    <div key={i} className="h-7 w-16 rounded-full bg-slate-200" />
                  ))}
                </div>
              </div>

              {/* City select */}
              <div className="space-y-2">
                <div className="h-3 w-12 rounded-full bg-slate-200" />
                <div className="h-10 w-full rounded-lg bg-slate-200" />
              </div>

              {/* Price range */}
              <div className="space-y-2">
                <div className="h-3 w-32 rounded-full bg-slate-200" />
                <div className="h-4 w-full rounded-full bg-slate-200" />
              </div>

              {/* Min beds */}
              <div className="space-y-2">
                <div className="h-3 w-28 rounded-full bg-slate-200" />
                <div className="flex gap-2">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="h-9 w-9 rounded-lg bg-slate-200" />
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Listings Grid Skeleton */}
          <div className="flex-1 min-w-0">
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {[...Array(9)].map((_, i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-white border border-slate-100 overflow-hidden shadow-card"
                >
                  {/* Image placeholder */}
                  <div className="h-48 bg-slate-200" />

                  {/* Card body */}
                  <div className="p-4 space-y-3">
                    {/* Type + rating row */}
                    <div className="flex items-center justify-between">
                      <div className="h-5 w-16 rounded-full bg-slate-200" />
                      <div className="h-4 w-12 rounded-full bg-slate-200" />
                    </div>

                    {/* Title */}
                    <div className="h-5 w-3/4 rounded-lg bg-slate-200" />

                    {/* Location */}
                    <div className="h-3 w-1/2 rounded-full bg-slate-200" />

                    {/* Amenities row */}
                    <div className="flex gap-3 pt-2 border-t border-slate-100">
                      <div className="h-3 w-14 rounded-full bg-slate-200" />
                      <div className="h-3 w-14 rounded-full bg-slate-200" />
                      <div className="h-3 w-16 rounded-full bg-slate-200" />
                    </div>

                    {/* Price + CTA */}
                    <div className="flex items-center justify-between pt-1">
                      <div className="h-7 w-20 rounded-lg bg-slate-200" />
                      <div className="h-9 w-24 rounded-lg bg-slate-200" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
