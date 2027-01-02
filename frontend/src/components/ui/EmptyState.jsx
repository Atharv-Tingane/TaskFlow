function EmptyState({ icon, title, description, action, className = "" }) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-[8px] border border-dashed border-border-strong bg-surface px-6 py-12 text-center ${className}`}
    >
      {icon && (
        <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-[8px] border border-border bg-subtle text-text-secondary">
          {icon}
        </div>
      )}
      <h3 className="text-[15px] font-semibold text-text-primary">{title}</h3>
      {description && (
        <p className="mt-1.5 max-w-sm text-[13px] leading-[19px] text-text-secondary">
          {description}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

export default EmptyState
