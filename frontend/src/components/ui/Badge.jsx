const STATUS_STYLES = {
  todo: {
    label: "To Do",
    classes: "bg-neutral-bg text-neutral-text border-neutral-border",
    dot: "bg-neutral-text",
  },
  "in-progress": {
    label: "In Progress",
    classes: "bg-accent-subtle text-accent-text border-accent-border",
    dot: "bg-accent",
  },
  completed: {
    label: "Completed",
    classes: "bg-success-bg text-success border-success-border",
    dot: "bg-success",
  },
}

const PRIORITY_STYLES = {
  low: {
    label: "Low",
    classes: "bg-neutral-bg text-neutral-text border-neutral-border",
    bar: "bg-text-tertiary",
  },
  medium: {
    label: "Medium",
    classes: "bg-warning-bg text-warning border-warning-border",
    bar: "bg-warning",
  },
  high: {
    label: "High",
    classes: "bg-danger-bg text-danger border-danger-border",
    bar: "bg-danger",
  },
}

export function TaskStatusBadge({ status = "todo", className = "" }) {
  const config = STATUS_STYLES[status] || STATUS_STYLES.todo
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[5px] border px-2 py-0.5 text-[11px] font-medium leading-[14px] whitespace-nowrap ${config.classes} ${className}`}
    >
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  )
}

export function TaskPriorityBadge({ priority = "medium", className = "" }) {
  const config = PRIORITY_STYLES[priority] || PRIORITY_STYLES.medium
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[5px] border px-2 py-0.5 text-[11px] font-medium leading-[14px] whitespace-nowrap ${config.classes} ${className}`}
    >
      <span aria-hidden="true" className={`h-2 w-0.5 rounded-full ${config.bar}`} />
      {config.label}
    </span>
  )
}

function Badge({ tone = "neutral", children, className = "" }) {
  const toneClasses = {
    neutral: "bg-neutral-bg text-neutral-text border-neutral-border",
    accent: "bg-accent-subtle text-accent-text border-accent-border",
    success: "bg-success-bg text-success border-success-border",
    warning: "bg-warning-bg text-warning border-warning-border",
    danger: "bg-danger-bg text-danger border-danger-border",
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[5px] border px-2 py-0.5 text-[11px] font-medium leading-[14px] whitespace-nowrap ${
        toneClasses[tone] || toneClasses.neutral
      } ${className}`}
    >
      {children}
    </span>
  )
}

export default Badge
