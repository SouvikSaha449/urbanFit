export default function GridSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-14 animate-pulse rounded-[24px] bg-[#f3ede8]" />
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-[420px] animate-pulse rounded-[28px] bg-[#f3ede8]" />
        ))}
      </div>
    </div>
  )
}
