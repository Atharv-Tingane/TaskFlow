import Button from "../ui/Button"
import Input from "../ui/Input"
import Select from "../ui/Select"
import { SearchIcon } from "../ui/Icons"

const STATUS_FILTERS = [
  { value: "all", label: "All statuses" },
  { value: "todo", label: "To Do" },
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
]

const PRIORITY_FILTERS = [
  { value: "all", label: "All priorities" },
  { value: "high", label: "High priority" },
  { value: "medium", label: "Medium priority" },
  { value: "low", label: "Low priority" },
]

const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "due-asc", label: "Due date (soonest)" },
  { value: "due-desc", label: "Due date (latest)" },
  { value: "priority", label: "Priority (high first)" },
]

function TaskFilters({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange,
  priorityFilter,
  onPriorityChange,
  projectFilter = "all",
  onProjectChange,
  projects = [],
  sortBy,
  onSortChange,
  onReset,
}) {
  const showProjectFilter = Boolean(onProjectChange) && projects.length > 0

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    statusFilter !== "all" ||
    priorityFilter !== "all" ||
    (showProjectFilter && projectFilter !== "all")

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="w-full lg:max-w-[260px]">
        <Input
          aria-label="Search tasks"
          placeholder="Search tasks..."
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          rightSlot={<SearchIcon size={14} className="text-text-tertiary" />}
        />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
        {showProjectFilter && (
          <div className="sm:w-[160px]">
            <Select
              aria-label="Filter by project"
              value={projectFilter}
              onChange={(event) => onProjectChange(event.target.value)}
              options={[
                { value: "all", label: "All projects" },
                ...projects.map((p) => ({ value: p._id, label: p.name })),
              ]}
            />
          </div>
        )}

        <div className="sm:w-[140px]">
          <Select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(event) => onStatusChange(event.target.value)}
            options={STATUS_FILTERS}
          />
        </div>

        <div className="sm:w-[146px]">
          <Select
            aria-label="Filter by priority"
            value={priorityFilter}
            onChange={(event) => onPriorityChange(event.target.value)}
            options={PRIORITY_FILTERS}
          />
        </div>

        <div className="sm:w-[164px]">
          <Select
            aria-label="Sort tasks"
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value)}
            options={SORT_OPTIONS}
          />
        </div>

        {hasActiveFilters && onReset && (
          <Button variant="ghost" size="sm" onClick={onReset}>
            Clear
          </Button>
        )}
      </div>
    </div>
  )
}

export default TaskFilters
