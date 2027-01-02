import { useMemo, useState } from "react"
import Button from "../ui/Button"
import Input from "../ui/Input"
import Select from "../ui/Select"
import Textarea from "../ui/Textarea"
import { toDateInputValue } from "../../utils/formatDate"

const PRIORITY_OPTIONS = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
]

const STATUS_OPTIONS = [
  { value: "todo", label: "To Do" },
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
]

function buildAssigneeOptions(project, currentUser) {
  if (!project) {
    return [{ value: "", label: "Unassigned" }]
  }

  const seen = new Set()
  const options = [{ value: "", label: "Unassigned" }]

  const candidates = [project.owner, ...(project.members || [])].filter(Boolean)

  candidates.forEach((entry) => {
    const id = typeof entry === "object" ? entry._id : String(entry)
    if (!id || seen.has(id)) return
    seen.add(id)

    let label
    if (typeof entry === "object" && (entry.fullName || entry.username)) {
      label = entry.fullName || `@${entry.username}`
    } else if (currentUser?._id && String(currentUser._id) === id) {
      label = `${currentUser.fullName || currentUser.username || "You"} (You)`
    } else {
      const isOwnerEntry =
        (typeof project.owner === "object"
          ? project.owner?._id
          : project.owner) === id
      label = `User ${id.slice(-6)}${isOwnerEntry ? " (Owner)" : ""}`
    }

    options.push({ value: id, label })
  })

  return options
}

function TaskForm({
  mode = "create",
  projects = [],
  lockedProject = null,
  initialTask = null,
  currentUser = null,
  submitting = false,
  onSubmit,
  onCancel,
}) {
  const isEdit = mode === "edit"

  const defaultProjectId = useMemo(() => {
    if (lockedProject?._id) return lockedProject._id
    if (initialTask?.project) {
      return typeof initialTask.project === "object"
        ? initialTask.project._id
        : initialTask.project
    }
    return projects[0]?._id || ""
  }, [lockedProject, initialTask, projects])

  const [title, setTitle] = useState(initialTask?.title || "")
  const [description, setDescription] = useState(initialTask?.description || "")
  const [projectId, setProjectId] = useState(defaultProjectId)
  const [priority, setPriority] = useState(initialTask?.priority || "medium")
  const [status, setStatus] = useState(initialTask?.status || "todo")
  const [assignedTo, setAssignedTo] = useState(
    initialTask?.assignedTo
      ? typeof initialTask.assignedTo === "object"
        ? initialTask.assignedTo._id
        : String(initialTask.assignedTo)
      : ""
  )
  const [dueDate, setDueDate] = useState(
    toDateInputValue(initialTask?.dueDate)
  )
  const [errors, setErrors] = useState({})

  const activeProject = useMemo(() => {
    if (lockedProject) return lockedProject
    return projects.find((p) => String(p._id) === String(projectId)) || null
  }, [lockedProject, projects, projectId])

  const assigneeOptions = useMemo(
    () => buildAssigneeOptions(activeProject, currentUser),
    [activeProject, currentUser]
  )

  function handleProjectChange(nextProjectId) {
    setProjectId(nextProjectId)
    // Reset assignee since the previous user may not belong to the new project
    setAssignedTo("")
    if (errors.projectId) {
      setErrors((prev) => ({ ...prev, projectId: undefined }))
    }
  }

  function handleSubmit(event) {
    event.preventDefault()

    const trimmedTitle = title.trim()
    const nextErrors = {}

    if (!trimmedTitle) {
      nextErrors.title = "Task title is required."
    } else if (trimmedTitle.length > 150) {
      nextErrors.title = "Title cannot exceed 150 characters."
    }

    if (!isEdit && !projectId) {
      nextErrors.projectId = "Please select a project."
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setErrors({})

    const payload = {
      title: trimmedTitle,
      description: description.trim(),
      priority,
      assignedTo: assignedTo || null,
      dueDate: dueDate ? new Date(`${dueDate}T00:00:00`).toISOString() : null,
    }

    if (isEdit) {
      payload.status = status
    } else {
      payload.projectId = projectId
    }

    onSubmit?.(payload)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <Input
        label="Task title"
        name="title"
        placeholder="e.g., Draft API documentation"
        value={title}
        onChange={(event) => {
          setTitle(event.target.value)
          if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }))
        }}
        error={errors.title}
        maxLength={150}
        required
        autoFocus
      />

      {!isEdit && !lockedProject && (
        <Select
          label="Project"
          name="projectId"
          value={projectId}
          onChange={(event) => handleProjectChange(event.target.value)}
          error={errors.projectId}
          options={projects.map((p) => ({ value: p._id, label: p.name }))}
          required
        />
      )}

      <Textarea
        label="Description"
        name="description"
        placeholder="Add helpful context, acceptance criteria, or notes..."
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        rows={3}
        hint="Optional"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select
          label="Priority"
          name="priority"
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
          options={PRIORITY_OPTIONS}
        />

        {isEdit ? (
          <Select
            label="Status"
            name="status"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            options={STATUS_OPTIONS}
          />
        ) : (
          <Input
            label="Due date"
            name="dueDate"
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
          />
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select
          label="Assign to"
          name="assignedTo"
          value={assignedTo}
          onChange={(event) => setAssignedTo(event.target.value)}
          options={assigneeOptions}
        />

        {isEdit && (
          <Input
            label="Due date"
            name="dueDate"
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
          />
        )}
      </div>

      <div className="flex items-center justify-end gap-2.5 border-t border-border-subtle pt-4">
        {onCancel && (
          <Button variant="secondary" onClick={onCancel} disabled={submitting}>
            Cancel
          </Button>
        )}
        <Button type="submit" loading={submitting}>
          {isEdit ? "Save Changes" : "Create Task"}
        </Button>
      </div>
    </form>
  )
}

export default TaskForm
