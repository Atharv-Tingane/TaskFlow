import { useCallback, useEffect, useRef, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import toast from "react-hot-toast"
import PageHeader from "../../components/common/PageHeader"
import ProjectForm from "../../components/projects/ProjectForm"
import ProjectMembers from "../../components/projects/ProjectMembers"
import ProjectProgress from "../../components/projects/ProjectProgress"
import TaskForm from "../../components/tasks/TaskForm"
import TaskRow from "../../components/tasks/TaskRow"
import Button from "../../components/ui/Button"
import ConfirmationDialog from "../../components/ui/ConfirmationDialog"
import EmptyState from "../../components/ui/EmptyState"
import ErrorMessage from "../../components/ui/ErrorMessage"
import LoadingSkeleton, { SkeletonBlock } from "../../components/ui/LoadingSkeleton"
import Modal from "../../components/ui/Modal"
import {
  ArrowLeftIcon,
  CheckSquareIcon,
  EditIcon,
  ImageIcon,
  PlusIcon,
  TrashIcon,
} from "../../components/ui/Icons"
import { useAuth } from "../../hooks/useAuth"
import { extractApiError } from "../../services/api"
import {
  addProjectMember,
  deleteProject,
  getProjectById,
  getProjects,
  removeProjectMember,
  updateProject,
  updateProjectCoverImage,
} from "../../services/projectService"
import { validateImageFile } from "../../utils/validateImage"
import {
  createTask,
  deleteTask,
  getProjectTasks,
  updateTask,
} from "../../services/taskService"

async function fetchProjectWithFallback(projectId) {
  let project

  try {
    project = await getProjectById(projectId)
  } catch (err) {
    // Fallback to accessible project list when backend getProjectById fails
    const status = err.response?.status
    if (status === 403 || status === 404) {
      throw err
    }
    const allProjects = await getProjects()
    project = allProjects.find((p) => String(p._id) === String(projectId)) || null
    if (!project) {
      throw err
    }
  }

  const tasksData = await getProjectTasks(projectId, { limit: 100 })
  return {
    project,
    tasks: tasksData?.tasks || [],
  }
}

function ProjectDetails() {
  const { projectId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [project, setProject] = useState(null)
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [isEditOpen, setIsEditOpen] = useState(false)
  const [saving, setSaving] = useState(false)

  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [savingTask, setSavingTask] = useState(false)
  const [deletingTask, setDeletingTask] = useState(null)
  const [isDeletingTask, setIsDeletingTask] = useState(false)
  const [knownUsersById, setKnownUsersById] = useState({})
  const [uploadingCover, setUploadingCover] = useState(false)
  const coverInputRef = useRef(null)

  async function handleCoverChange(event) {
    const file = event.target.files?.[0]
    event.target.value = ""
    if (!file) return

    const validationError = validateImageFile(file)
    if (validationError) {
      toast.error(validationError)
      return
    }

    setUploadingCover(true)
    try {
      const updated = await updateProjectCoverImage(projectId, file)
      setProject(updated)
      toast.success("Cover image updated.")
    } catch (err) {
      toast.error(extractApiError(err, "Could not upload cover image."))
    } finally {
      setUploadingCover(false)
    }
  }

  const loadDetails = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchProjectWithFallback(projectId)
      setProject(data.project)
      setTasks(data.tasks)
    } catch (err) {
      setError(extractApiError(err, "Unable to load project details."))
    } finally {
      setLoading(false)
    }
  }, [projectId])

  useEffect(() => {
    let active = true

    fetchProjectWithFallback(projectId)
      .then((data) => {
        if (active) {
          setError(null)
          setProject(data.project)
          setTasks(data.tasks)
        }
      })
      .catch((err) => {
        if (active) {
          setError(extractApiError(err, "Unable to load project details."))
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [projectId])

  const ownerId =
    project && typeof project.owner === "object"
      ? project.owner?._id
      : project?.owner
  const isOwner = Boolean(
    user?._id && ownerId && String(user._id) === String(ownerId)
  )

  const totalTasks = tasks.length
  const completedTasks = tasks.filter((t) => t.status === "completed").length
  const inProgressTasks = tasks.filter((t) => t.status === "in-progress").length
  const todoTasks = tasks.filter((t) => t.status === "todo").length

  async function handleUpdateProject(values) {
    setSaving(true)
    try {
      const updated = await updateProject(projectId, values)
      setProject(updated)
      setIsEditOpen(false)
      toast.success("Project updated.")
    } catch (err) {
      toast.error(extractApiError(err, "Could not update project."))
    } finally {
      setSaving(false)
    }
  }

  async function handleDeleteProject() {
    setDeleting(true)
    try {
      await deleteProject(projectId)
      toast.success("Project deleted.")
      navigate("/projects", { replace: true })
    } catch (err) {
      toast.error(extractApiError(err, "Could not delete project."))
    } finally {
      setDeleting(false)
    }
  }

  async function handleAddMember(selectedUser) {
    const updated = await addProjectMember(projectId, selectedUser._id)
    setKnownUsersById((prev) => ({
      ...prev,
      [String(selectedUser._id)]: selectedUser,
    }))
    setProject(updated)
    toast.success(
      `${selectedUser.fullName || selectedUser.username} added to project.`
    )
  }

  async function handleRemoveMember(memberId) {
    try {
      const updated = await removeProjectMember(projectId, memberId)
      setProject(updated)
      toast.success("Member removed from project.")
    } catch (err) {
      toast.error(extractApiError(err, "Could not remove member."))
    }
  }

  async function handleCreateTask(payload) {
    setSavingTask(true)
    try {
      const created = await createTask(payload)
      setTasks((prev) => [created, ...prev])
      setIsCreateTaskOpen(false)
      toast.success("Task created.")
    } catch (err) {
      toast.error(extractApiError(err, "Could not create task."))
    } finally {
      setSavingTask(false)
    }
  }

  async function handleUpdateTask(payload) {
    if (!editingTask) return
    setSavingTask(true)
    try {
      const updated = await updateTask(editingTask._id, payload)
      setTasks((prev) =>
        prev.map((item) => (item._id === updated._id ? updated : item))
      )
      setEditingTask(null)
      toast.success("Task updated.")
    } catch (err) {
      toast.error(extractApiError(err, "Could not update task."))
    } finally {
      setSavingTask(false)
    }
  }

  async function handleToggleTaskComplete(task) {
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

  async function handleConfirmDeleteTask() {
    if (!deletingTask) return
    setIsDeletingTask(true)
    try {
      await deleteTask(deletingTask._id)
      setTasks((prev) => prev.filter((item) => item._id !== deletingTask._id))
      setDeletingTask(null)
      toast.success("Task deleted.")
    } catch (err) {
      toast.error(extractApiError(err, "Could not delete task."))
    } finally {
      setIsDeletingTask(false)
    }
  }

  const breadcrumb = (
    <Link
      to="/projects"
      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-text-secondary transition-colors hover:text-text-primary"
    >
      <ArrowLeftIcon size={14} />
      Back to Projects
    </Link>
  )

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="space-y-2">
          {breadcrumb}
          <SkeletonBlock className="h-8 w-64" />
          <SkeletonBlock className="h-4 w-96 max-w-full" />
        </div>
        <SkeletonBlock className="h-24 w-full rounded-[8px]" />
        <LoadingSkeleton variant="row" count={4} />
      </div>
    )
  }

  if (error || !project) {
    return (
      <div className="space-y-6">
        <PageHeader title="Project Details" breadcrumb={breadcrumb} />
        <ErrorMessage
          title="Could not load project"
          message={error || "Project not found."}
          onRetry={loadDetails}
        />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title={project.name}
        description={project.description || "No description provided."}
        breadcrumb={breadcrumb}
        actions={
          <>
            <Button size="sm" onClick={() => setIsCreateTaskOpen(true)}>
              <PlusIcon size={14} />
              Add Task
            </Button>
            {isOwner && (
              <>
                <input
                  ref={coverInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleCoverChange}
                  className="hidden"
                  aria-label="Upload project cover image"
                />
                <Button
                  variant="secondary"
                  size="sm"
                  loading={uploadingCover}
                  onClick={() => coverInputRef.current?.click()}
                >
                  <ImageIcon size={14} />
                  {project.coverImage ? "Change cover" : "Add cover"}
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setIsEditOpen(true)}
                >
                  <EditIcon size={14} />
                  Edit
                </Button>
                <Button
                  variant="danger-subtle"
                  size="sm"
                  onClick={() => setIsDeleteOpen(true)}
                >
                  <TrashIcon size={14} />
                  Delete
                </Button>
              </>
            )}
          </>
        }
      />

      {/* Project Cover Banner */}
      {project.coverImage && (
        <div className="overflow-hidden rounded-[8px] border border-border bg-surface">
          <img
            src={project.coverImage}
            alt={`${project.name} cover`}
            className="h-44 w-full object-cover sm:h-52"
          />
        </div>
      )}

      {/* Progress & Task Counts */}
      <section className="rounded-[8px] border border-border bg-surface p-5">
        <ProjectProgress completed={completedTasks} total={totalTasks} />

        <div className="mt-5 grid grid-cols-2 gap-4 border-t border-border-subtle pt-4 sm:grid-cols-4">
          {[
            { label: "Total Tasks", value: totalTasks },
            { label: "To Do", value: todoTasks },
            { label: "In Progress", value: inProgressTasks },
            { label: "Completed", value: completedTasks },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-[12px] text-text-secondary">{stat.label}</p>
              <p className="mt-1 text-[20px] font-semibold tabular-nums text-text-primary">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Project Tasks */}
      <section aria-labelledby="project-tasks-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2
            id="project-tasks-heading"
            className="text-[18px] font-semibold leading-[24px] tracking-[-0.015em] text-text-primary"
          >
            Tasks
          </h2>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setIsCreateTaskOpen(true)}
          >
            <PlusIcon size={14} />
            New Task
          </Button>
        </div>

        {tasks.length > 0 ? (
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

            {tasks.map((task) => (
              <TaskRow
                key={task._id}
                task={task}
                projectName={project.name}
                onToggleComplete={handleToggleTaskComplete}
                onEdit={setEditingTask}
                onDelete={setDeletingTask}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<CheckSquareIcon size={18} />}
            title="No tasks in this project yet"
            description="Add your first task to assign work, set priorities, and track project progress."
            action={
              <Button size="sm" onClick={() => setIsCreateTaskOpen(true)}>
                <PlusIcon size={14} />
                Add Task
              </Button>
            }
          />
        )}
      </section>

      {/* Project Members */}
      <ProjectMembers
        owner={project.owner}
        members={project.members}
        currentUser={user}
        knownUsersById={knownUsersById}
        isOwner={isOwner}
        onAddMember={handleAddMember}
        onRemoveMember={handleRemoveMember}
      />

      {/* Edit Project Modal */}
      <Modal
        isOpen={isEditOpen}
        onClose={() => !saving && setIsEditOpen(false)}
        title="Edit Project"
        description="Update the name or description of this project."
      >
        <ProjectForm
          initialValues={{
            name: project.name,
            description: project.description || "",
          }}
          submitLabel="Save Changes"
          submitting={saving}
          onSubmit={handleUpdateProject}
          onCancel={() => setIsEditOpen(false)}
        />
      </Modal>

      {/* Delete Project Confirmation */}
      <ConfirmationDialog
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDeleteProject}
        title="Delete project?"
        description={`This will permanently delete "${project.name}" and all ${totalTasks} associated ${
          totalTasks === 1 ? "task" : "tasks"
        }. This action cannot be undone.`}
        confirmLabel="Delete Project"
        loading={deleting}
      />

      {/* Create Task Modal */}
      <Modal
        isOpen={isCreateTaskOpen}
        onClose={() => !savingTask && setIsCreateTaskOpen(false)}
        title="Add Task"
        description={`Create a new task inside "${project.name}".`}
      >
        <TaskForm
          mode="create"
          lockedProject={project}
          currentUser={user}
          submitting={savingTask}
          onSubmit={handleCreateTask}
          onCancel={() => setIsCreateTaskOpen(false)}
        />
      </Modal>

      {/* Edit Task Modal */}
      <Modal
        isOpen={Boolean(editingTask)}
        onClose={() => !savingTask && setEditingTask(null)}
        title="Edit Task"
        description="Update task details, status, priority, or assignee."
      >
        {editingTask && (
          <TaskForm
            key={editingTask._id}
            mode="edit"
            lockedProject={project}
            initialTask={editingTask}
            currentUser={user}
            submitting={savingTask}
            onSubmit={handleUpdateTask}
            onCancel={() => setEditingTask(null)}
          />
        )}
      </Modal>

      {/* Delete Task Confirmation */}
      <ConfirmationDialog
        isOpen={Boolean(deletingTask)}
        onClose={() => setDeletingTask(null)}
        onConfirm={handleConfirmDeleteTask}
        title="Delete task?"
        description={
          deletingTask
            ? `Permanently delete "${deletingTask.title}"? This action cannot be undone.`
            : ""
        }
        confirmLabel="Delete Task"
        loading={isDeletingTask}
      />
    </div>
  )
}

export default ProjectDetails
