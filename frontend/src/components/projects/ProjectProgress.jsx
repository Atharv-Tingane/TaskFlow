function ProjectProgress({ completed = 0, total = 0, showLabel = true, className = "" }) {
  const safeTotal = Math.max(0, total)
  const safeCompleted = Math.min(Math.max(0, completed), safeTotal)
  const percent = safeTotal > 0 ? Math.round((safeCompleted / safeTotal) * 100) : 0

  return (
    <div className={className}>
      {showLabel && (
        <div className="mb-1.5 flex items-center justify-between gap-2 text-[12px] leading-[16px]">
          <span className="text-text-secondary">
            Progress · <span className="tabular-nums">{safeCompleted}</span> of{" "}
            <span className="tabular-nums">{safeTotal}</span> tasks
          </span>
          <span className="font-medium tabular-nums text-text-primary">
            {percent}%
          </span>
        </div>
      )}

      <div
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Project progress: ${percent}%`}
        className="h-1.5 w-full overflow-hidden rounded-full bg-hover"
      >
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}

export default ProjectProgress
