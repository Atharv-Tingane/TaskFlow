import { useCallback, useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import toast from "react-hot-toast"
import PageHeader from "../../components/common/PageHeader"
import TaskFilters from "../../components/tasks/TaskFilters"
import TaskForm from "../../components/tasks/TaskForm"
import TaskRow from "../../components/tasks/TaskRow"
import Button from "../../components/ui/Button"
import ConfirmationDialog from "../../components/ui/ConfirmationDialog"
import EmptyState from "../../components/ui/EmptyState"
import ErrorMessage from "../../components/ui/ErrorMessage"
import LoadingSkeleton from "../../components/ui/LoadingSkeleton"
import Modal from "../../components/ui/Modal"
import {
  CheckSquareIcon,
  FolderIcon,
  PlusIcon,
  SearchIcon,
} from "../../components/ui/Icons"
import { useAuth } from "../../hooks/useAuth"
import { extractApiError } from "../../services/api"
import { getProjects } from "../../services/projectService"
import {
  createTask,
  deleteTask,
  getAllTasksForProjects,
  updateTask,
} from "../../services/taskService"

const PRIORITY_RANK = { high: 0, medium: 1, low: 2 }

async function fetchWorkspaceTasks() {
  const projects = await getProjects()
  const { tasks } = await getAllTasksForProjects(projects)
  return { projects, tasks }
}

function Tasks() {
  const { user } = useAuth()
  const userId = user?._id ?? null

  const [projects, setProjects] = useState([])
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [scope, setScope] = useState("all") // "all" | "assigned"
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")
  const [projectFilter, setProjectFilter] = useState("all")
  const [sortBy, setSortBy] = useState("newest")

  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [saving, setSaving] = useState(false)

  const [deletingTask, setDeletingTask] = useState(null)
  const [deleting, setDeleting] = useState(false)

  const loadTasks = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchWorkspaceTasks()
      setProjects(data.projects)
      setTasks(data.tasks)
    } catch (err) {
      setError(extractApiError(err, "Unable to load tasks."))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true

    fetchWorkspaceTasks()
      .then((data) => {
        if (active) {
          setError(null)
          setProjects(data.projects)
          setTasks(data.tasks)
        }
      })
      .catch((err) => {
        if (active) {
          setError(extractApiError(err, "Unable to load tasks."))
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    const filtered = tasks.filter((task) => {
      if (scope === "assigned") {
        if (!userId || String(task.assignedTo) !== String(userId)) return false
      }
      if (statusFilter !== "all" && task.status !== statusFilter) return false
      if (priorityFilter !== "all" && task.priority !== priorityFilter) {
        return false
      }
      if (projectFilter !== "all") {
        const taskProjectId =
          typeof task.project === "object" ? task.project?._id : task.project
        if (String(taskProjectId) !== String(projectFilter)) return false
      }
      if (query) {
        const matchesTitle = task.title?.toLowerCase().includes(query)
        const matchesDesc = task.description?.toLowerCase().includes(query)
        const matchesProject = task.projectName?.toLowerCase().includes(query)
        if (!matchesTitle && !matchesDesc && !matchesProject) return false
      }
      return true
    })

    return [...filtered].sort((a, b) => {
      if (sortBy === "due-asc") {
        if (a.dueDate && b.dueDate) {
          return new Date(a.dueDate) - new Date(b.dueDate)
        }
        if (a.dueDate) return -1
        if (b.dueDate) return 1
      }
      if (sortBy === "due-desc") {
        if (a.dueDate && b.dueDate) {
          return new Date(b.dueDate) - new Date(a.dueDate)
        }
        if (a.dueDate) return -1
        if (b.dueDate) return 1
      }
      if (sortBy === "priority") {
        const diff =
          (PRIORITY_RANK[a.priority] ?? 3) - (PRIORITY_RANK[b.priority] ?? 3)
        if (diff !== 0) return diff
      }
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    })
  }, [
    tasks,
    scope,
    userId,
    searchQuery,
    statusFilter,
    priorityFilter,
    projectFilter,
    sortBy,
  ])

  async function handleCreateTask(payload) {
    setSaving(true)
    try {
      await createTask(payload)
      toast.success("Task created.")
      setIsCreateOpen(false)
      await loadTasks()
    } catch (err) {
      toast.error(extractApiError(err, "Could not create task."))
    } finally {
      setSaving(false)
    }
  }

  async function handleUpdateTask(payload) {
    if (!editingTask) return
    setSaving(true)
    try {
      await updateTask(editingTask._id, payload)
      toast.success("Task updated.")
      setEditingTask(null)
      await loadTasks()
    } catch (err) {
      toast.error(extractApiError(err, "Could not update task."))
    } finally {
      setSaving(false)
    }
  }

  async function handleToggleComplete(task) {
    const nextStatus = task.status === "completed" ? "todo" : "completed"

    setTasks((prev) =>
      prev.map((item) =>
        item._id === task._id ? { ...item, status: nextStatus } : item
      )
    )

    try {
      await updateTask(task._id, { status: nextStatus })
    } catch (err) {
      setTasks((prev) =>
        prev.map((item) =>
          item._id === task._id ? { ...item, status: task.status } : item
        )
      )
      toast.error(extractApiError(err, "Could not update task status."))
    }
  }

  async function handleConfirmDelete() {
    if (!deletingTask) return
    setDeleting(true)
    try {
      await deleteTask(deletingTask._id)
      setTasks((prev) => prev.filter((item) => item._id !== deletingTask._id))
      setDeletingTask(null)
      toast.success("Task deleted.")
    } catch (err) {
      toast.error(extractApiError(err, "Could not delete task."))
    } finally {
      setDeleting(false)
    }
  }

  function resetFilters() {
    setSearchQuery("")
    setStatusFilter("all")
    setPriorityFilter("all")
    setProjectFilter("all")
    setScope("all")
  }

  const hasActiveFilters =
    scope !== "all" ||
    Boolean(searchQuery.trim()) ||
    statusFilter !== "all" ||
    priorityFilter !== "all" ||
    projectFilter !== "all"

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Tasks"
        description="Track, filter, assign, and update tasks across all your projects."
        actions={
          projects.length > 0 && (
            <Button onClick={() => setIsCreateOpen(true)}>
              <PlusIcon size={15} />
              Create Task
            </Button>
          )
        }
      />

      {error && (
        <ErrorMessage
          title="Could not load tasks"
          message={error}
          onRetry={loadTasks}
        />
      )}

      {!loading && tasks.length > 0 && (
        <div className="space-y-3">
          {/* Scope tabs */}
          <div
            role="tablist"
            aria-label="Task scope"
            className="inline-flex w-fit items-center rounded-[6px] border border-border bg-subtle p-0.5"
          >
            {[
              { id: "all", label: "All Tasks" },
              { id: "assigned", label: "Assigned to Me" },
            ].map((tab) => {
              const selected = scope === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setScope(tab.id)}
                  className={`cursor-pointer rounded-[5px] px-3 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap ${
                    selected
                      ? "border border-border bg-surface text-text-primary"
                      : "border border-transparent text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          <TaskFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            priorityFilter={priorityFilter}
            onPriorityChange={setPriorityFilter}
            projectFilter={projectFilter}
            onProjectChange={setProjectFilter}
            projects={projects}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onReset={resetFilters}
          />
        </div>
      )}

      {loading ? (
        <LoadingSkeleton variant="row" count={5} />
      ) : projects.length === 0 ? (
        <EmptyState
          icon={<FolderIcon size={18} />}
          title="Create a project first"
          description="Tasks belong to projects. Create your first project to start adding and tracking tasks."
          action={
            <Link to="/projects">
              <Button size="sm">Go to Projects</Button>
            </Link>
          }
        />
      ) : filteredTasks.length > 0 ? (
        <div className="overflow-hidden rounded-[8px] border border-border bg-surface">
          <div
            aria-hidden="true"
            className="hidden border-b border-border-subtle bg-subtle px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.05em] text-text-secondary md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_120px_88px_108px_68px] md:gap-4"
          >
            <span>Task</span>
            <span>Project</span>
            <span>Due Date</span>
            <span>Priority</span>
            <span>Status</span>
            <span className="text-right">Actions</span>
          </div>

          {filteredTasks.map((task) => (
            <TaskRow
              key={task._id}
              task={task}
              projectName={task.projectName}
              onToggleComplete={handleToggleComplete}
              onEdit={setEditingTask}
              onDelete={setDeletingTask}
            />
          ))}
        </div>
      ) : hasActiveFilters ? (
        <EmptyState
          icon={<SearchIcon size={18} />}
          title="No matching tasks"
          description="Try clearing your search or adjusting the active filters."
          action={
            <Button variant="secondary" size="sm" onClick={resetFilters}>
              Reset filters
            </Button>
          }
        />
      ) : (
        <EmptyState
          icon={<CheckSquareIcon size={18} />}
          title="No tasks yet"
          description="Create your first task to assign work, set due dates, and track progress."
          action={
            <Button size="sm" onClick={() => setIsCreateOpen(true)}>
              <PlusIcon size={14} />
              Create Task
            </Button>
          }
        />
      )}

      {/* Create Task Modal */}
      <Modal
        isOpen={isCreateOpen}
        onClose={() => !saving && setIsCreateOpen(false)}
        title="Create Task"
        description="Add a new task to one of your projects."
      >
        <TaskForm
          mode="create"
          projects={projects}
          currentUser={user}
          submitting={saving}
          onSubmit={handleCreateTask}
          onCancel={() => setIsCreateOpen(false)}
        />
      </Modal>

      {/* Edit Task Modal */}
      <Modal
        isOpen={Boolean(editingTask)}
        onClose={() => !saving && setEditingTask(null)}
        title="Edit Task"
        description="Update task details, status, priority, or assignee."
      >
        {editingTask && (
          <TaskForm
            key={editingTask._id}
            mode="edit"
            projects={projects}
            initialTask={editingTask}
            currentUser={user}
            submitting={saving}
            onSubmit={handleUpdateTask}
            onCancel={() => setEditingTask(null)}
          />
        )}
      </Modal>

      {/* Delete Task Confirmation */}
      <ConfirmationDialog
        isOpen={Boolean(deletingTask)}
        onClose={() => setDeletingTask(null)}
        onConfirm={handleConfirmDelete}
        title="Delete task?"
        description={
          deletingTask
            ? `Permanently delete "${deletingTask.title}"? This action cannot be undone.`
            : ""
        }
        confirmLabel="Delete Task"
        loading={deleting}
      />
    </div>
  )
}

export default Tasks
