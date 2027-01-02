import { Link } from "react-router-dom"
import { TaskPriorityBadge, TaskStatusBadge } from "../ui/Badge"
import { CalendarIcon, CheckIcon, EditIcon, TrashIcon } from "../ui/Icons"
import { formatDueDate, isTaskOverdue } from "../../utils/formatDate"

function TaskRow({
  task,
  projectName,
  onToggleComplete,
  onEdit,
  onDelete,
}) {
  const { title, status = "todo", priority = "medium", dueDate, project } = task
  const isCompleted = status === "completed"
  const overdue = isTaskOverdue(dueDate, status)
  const resolvedProjectId = typeof project === "object" ? project?._id : project
  const resolvedProjectName =
    projectName || (typeof project === "object" ? project?.name : "") || "—"
  const hasActions = Boolean(onEdit || onDelete)

  const gridTemplate = hasActions
    ? "md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_120px_88px_108px_68px]"
    : "md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_124px_92px_112px]"

  return (
    <div
      className={`group flex flex-col gap-2.5 border-b border-border-subtle px-4 py-3.5 transition-colors last:border-b-0 hover:bg-background md:grid md:items-center md:gap-4 ${gridTemplate}`}
    >
      {/* Task title + status check */}
      <div className="flex min-w-0 items-start gap-3 md:items-center">
        {onToggleComplete ? (
          <button
            type="button"
            onClick={() => onToggleComplete(task)}
            aria-label={
              isCompleted
                ? `Mark "${title}" as to do`
                : `Mark "${title}" as completed`
            }
            className={`mt-0.5 inline-flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded-[3px] border transition-colors md:mt-0 ${
              isCompleted
                ? "border-success bg-success text-white"
                : "border-border-strong bg-surface hover:border-accent"
            }`}
          >
            {isCompleted && <CheckIcon size={11} strokeWidth={2.5} />}
          </button>
        ) : (
          <span
            aria-hidden="true"
            className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border md:mt-0 ${
              isCompleted
                ? "border-success bg-success text-white"
                : "border-border-strong bg-surface"
            }`}
          >
            {isCompleted && <CheckIcon size={11} strokeWidth={2.5} />}
          </span>
        )}

        <div className="min-w-0 flex-1">
          {onEdit ? (
            <button
              type="button"
              onClick={() => onEdit(task)}
              className={`block max-w-full cursor-pointer truncate text-left text-[14px] font-medium leading-[20px] transition-colors hover:text-accent ${
                isCompleted
                  ? "text-text-tertiary line-through"
                  : "text-text-primary"
              }`}
            >
              {title}
            </button>
          ) : (
            <p
              className={`truncate text-[14px] font-medium leading-[20px] ${
                isCompleted
                  ? "text-text-tertiary line-through"
                  : "text-text-primary"
              }`}
            >
              {title}
            </p>
          )}
          {resolvedProjectName !== "—" && (
            <p className="mt-0.5 truncate text-[12px] text-text-secondary md:hidden">
              {resolvedProjectName}
            </p>
          )}
        </div>
      </div>

      {/* Project (desktop column) */}
      <div className="hidden min-w-0 md:block">
        {resolvedProjectId ? (
          <Link
            to={`/projects/${resolvedProjectId}`}
            className="block truncate text-[13px] text-text-secondary transition-colors hover:text-accent"
          >
            {resolvedProjectName}
          </Link>
        ) : (
          <span className="block truncate text-[13px] text-text-secondary">
            {resolvedProjectName}
          </span>
        )}
      </div>

      {/* Metadata row on mobile, columns on desktop */}
      <div className="flex flex-wrap items-center justify-between gap-2 pl-7 md:contents md:pl-0">
        <div className="flex flex-wrap items-center gap-2 md:contents">
          <div
            className={`inline-flex items-center gap-1.5 text-[12px] tabular-nums whitespace-nowrap md:text-[13px] ${
              overdue ? "font-medium text-danger" : "text-text-secondary"
            }`}
          >
            <CalendarIcon size={13} className="shrink-0" />
            <span>{formatDueDate(dueDate)}</span>
          </div>

          <div className="md:flex md:justify-start">
            <TaskPriorityBadge priority={priority} />
          </div>

          <div className="md:flex md:justify-start">
            <TaskStatusBadge status={status} />
          </div>
        </div>

        {hasActions && (
          <div className="flex shrink-0 items-center justify-end gap-1">
            {onEdit && (
              <button
                type="button"
                onClick={() => onEdit(task)}
                aria-label={`Edit "${title}"`}
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[5px] text-text-secondary transition-colors hover:bg-hover hover:text-text-primary md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
              >
                <EditIcon size={14} />
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                onClick={() => onDelete(task)}
                aria-label={`Delete "${title}"`}
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[5px] text-text-secondary transition-colors hover:bg-danger-bg hover:text-danger md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
              >
                <TrashIcon size={14} />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default TaskRow
