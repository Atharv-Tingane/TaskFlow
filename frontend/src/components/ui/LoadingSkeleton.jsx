export function SkeletonBlock({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-[6px] bg-hover ${className}`}
    />
  )
}

export function SkeletonCard({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`rounded-[8px] border border-border bg-surface p-5 ${className}`}
    >
      <SkeletonBlock className="h-4 w-2/5" />
      <SkeletonBlock className="mt-3 h-3 w-4/5" />
      <SkeletonBlock className="mt-1.5 h-3 w-3/5" />
      <SkeletonBlock className="mt-5 h-1.5 w-full rounded-full" />
      <div className="mt-4 flex items-center justify-between">
        <SkeletonBlock className="h-6 w-16 rounded-full" />
        <SkeletonBlock className="h-3 w-12" />
      </div>
    </div>
  )
}

export function SkeletonRow({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center gap-4 border-b border-border-subtle px-4 py-3.5 last:border-b-0 ${className}`}
    >
      <SkeletonBlock className="h-4 w-4 rounded-[3px]" />
      <SkeletonBlock className="h-3.5 flex-1 max-w-[260px]" />
      <SkeletonBlock className="hidden h-3 w-24 sm:block" />
      <SkeletonBlock className="h-5 w-16 rounded-[5px]" />
      <SkeletonBlock className="h-5 w-20 rounded-[5px]" />
    </div>
  )
}

function LoadingSkeleton({ variant = "card", count = 3, className = "" }) {
  if (variant === "row") {
    return (
      <div
        role="status"
        aria-label="Loading content"
        className={`rounded-[8px] border border-border bg-surface ${className}`}
      >
        {Array.from({ length: count }).map((_, index) => (
          <SkeletonRow key={index} />
        ))}
      </div>
    )
  }

  return (
    <div
      role="status"
      aria-label="Loading content"
      className={`grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ${className}`}
    >
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  )
}

export default LoadingSkeleton
