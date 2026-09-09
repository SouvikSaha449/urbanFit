export default function GridSkeleton() {
  return (
    <div className="space-y-6">
      {/* Top Bar Skeleton */}
      <div className="flex items-center justify-between py-3 border-b sm:border-y border-[#efe4dc]/80">
        <div className="h-8 w-28 animate-pulse rounded-full bg-[#f3ede8]" />
        <div className="h-8 w-24 animate-pulse rounded-full bg-[#f3ede8]" />
      </div>

      {/* Grid Skeleton — 2 cols on mobile, matching real ProductGrid */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 sm:gap-y-10 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="flex flex-col space-y-2.5">
            <div className="w-full aspect-[3/4] animate-pulse rounded-[10px] sm:rounded-[14px] bg-[#f3ede8]" />
            <div className="space-y-1.5 pt-0.5">
              <div className="h-3.5 w-3/4 animate-pulse rounded-full bg-[#f3ede8]" />
              <div className="h-3 w-1/3 animate-pulse rounded-full bg-[#f3ede8]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
