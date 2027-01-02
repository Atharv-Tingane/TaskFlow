import { useCallback, useEffect, useState } from "react"
import { Link } from "react-router-dom"
import toast from "react-hot-toast"
import PageHeader from "../../components/common/PageHeader"
import ProjectCard from "../../components/projects/ProjectCard"
import ProjectForm from "../../components/projects/ProjectForm"
import TaskRow from "../../components/tasks/TaskRow"
import Button from "../../components/ui/Button"
import EmptyState from "../../components/ui/EmptyState"
import ErrorMessage from "../../components/ui/ErrorMessage"
import LoadingSkeleton, { SkeletonBlock } from "../../components/ui/LoadingSkeleton"
import Modal from "../../components/ui/Modal"
import {
  CheckSquareIcon,
  ClockIcon,
  FolderIcon,
  PlusIcon,
} from "../../components/ui/Icons"
import { useAuth } from "../../hooks/useAuth"
import { extractApiError } from "../../services/api"
import { getDashboardStats } from "../../services/dashboardService"
import { createProject, getProjects } from "../../services/projectService"
import { getAllTasksForProjects, updateTask } from "../../services/taskService"

const INITIAL_STATS = {
  totalProjects: 0,
  totalTasks: 0,
  progressTasks: 0,
  completedTasks: 0,
}

async function fetchDashboardSnapshot(userId) {
  const [statsData, projectsData] = await Promise.all([
    getDashboardStats(),
    getProjects(),
  ])

  const { tasks, projectProgressById } =
    await getAllTasksForProjects(projectsData)

  const sortedProjects = [...projectsData]
    .sort(
      (a, b) =>
        new Date(b.updatedAt || b.createdAt || 0) -
        new Date(a.updatedAt || a.createdAt || 0)
    )
    .slice(0, 3)
    .map((project) => ({
      ...project,
      totalTasks: projectProgressById[project._id]?.totalTasks ?? 0,
      completedTasks: projectProgressById[project._id]?.completedTasks ?? 0,
    }))

  const assignedToUser = userId
    ? tasks.filter(
        (task) => task.assignedTo && String(task.assignedTo) === String(userId)
      )
    : []

  const prioritizedTasks = assignedToUser.length > 0 ? assignedToUser : tasks

  const sortedTasks = [...prioritizedTasks]
    .sort((a, b) => {
      if (a.status === "completed" && b.status !== "completed") return 1
      if (a.status !== "completed" && b.status === "completed") return -1
      if (a.dueDate && b.dueDate) {
        return new Date(a.dueDate) - new Date(b.dueDate)
      }
      if (a.dueDate) return -1
      if (b.dueDate) return 1
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    })
    .slice(0, 6)

  return {
    stats: statsData || INITIAL_STATS,
    recentProjects: sortedProjects,
    myTasks: sortedTasks,
    taskHeading: assignedToUser.length > 0 ? "My Tasks" : "Recent Tasks",
  }
}

function Dashboard() {
  const { user } = useAuth()
  const userId = user?._id ?? null

  const [stats, setStats] = useState(INITIAL_STATS)
  const [recentProjects, setRecentProjects] = useState([])
  const [myTasks, setMyTasks] = useState([])
  const [taskHeading, setTaskHeading] = useState("My Tasks")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [creatingProject, setCreatingProject] = useState(false)

  const applySnapshot = useCallback((snapshot) => {
    setStats(snapshot.stats)
    setRecentProjects(snapshot.recentProjects)
    setMyTasks(snapshot.myTasks)
    setTaskHeading(snapshot.taskHeading)
  }, [])

  const loadDashboard = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const snapshot = await fetchDashboardSnapshot(userId)
      applySnapshot(snapshot)
    } catch (err) {
      setError(
        extractApiError(err, "Unable to load dashboard data from the server.")
      )
    } finally {
      setLoading(false)
    }
  }, [userId, applySnapshot])

  useEffect(() => {
    let active = true

    fetchDashboardSnapshot(userId)
      .then((snapshot) => {
        if (active) {
          setError(null)
          applySnapshot(snapshot)
        }
      })
      .catch((err) => {
        if (active) {
          setError(
            extractApiError(
              err,
              "Unable to load dashboard data from the server."
            )
          )
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [userId, applySnapshot])

  async function handleCreateProject(values) {
    setCreatingProject(true)
    try {
      await createProject(values)
      toast.success("Project created.")
      setIsCreateModalOpen(false)
      await loadDashboard()
    } catch (err) {
      toast.error(extractApiError(err, "Could not create project."))
    } finally {
      setCreatingProject(false)
    }
  }

  async function handleToggleTaskComplete(task) {
    const nextStatus = task.status === "completed" ? "todo" : "completed"

    // Optimistic row update, reverted on error
    setMyTasks((prev) =>
      prev.map((item) =>
        item._id === task._id ? { ...item, status: nextStatus } : item
      )
    )

    try {
      await updateTask(task._id, { status: nextStatus })
      const snapshot = await fetchDashboardSnapshot(userId)
      applySnapshot(snapshot)
    } catch (err) {
      setMyTasks((prev) =>
        prev.map((item) =>
          item._id === task._id ? { ...item, status: task.status } : item
        )
      )
      toast.error(extractApiError(err, "Could not update task status."))
    }
  }

  const welcomeMessage = user?.fullName
    ? `Welcome back, ${user.fullName.split(" ")[0]}. Here is an overview of your workspace.`
    : "Track your projects, tasks, and progress in one place."

  const statItems = [
    {
      label: "Total Projects",
      value: stats.totalProjects ?? 0,
      icon: FolderIcon,
      accentClass: "text-text-secondary",
    },
    {
      label: "Total Tasks",
      value: stats.totalTasks ?? 0,
      icon: CheckSquareIcon,
      accentClass: "text-text-secondary",
    },
    {
      label: "In Progress",
      value: stats.progressTasks ?? 0,
      icon: ClockIcon,
      accentClass: "text-accent",
    },
    {
      label: "Completed",
      value: stats.completedTasks ?? 0,
      icon: CheckSquareIcon,
      accentClass: "text-success",
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <PageHeader
        title="Dashboard"
        description={welcomeMessage}
        actions={
          <Button onClick={() => setIsCreateModalOpen(true)}>
            <PlusIcon size={15} />
            Create Project
          </Button>
        }
      />

      {/* API Error banner */}
      {error && (
        <ErrorMessage
          title="Could not load dashboard"
          message={error}
          onRetry={loadDashboard}
        />
      )}

      {/* Overview Stats */}
      <section aria-label="Workspace overview">
        <div className="grid grid-cols-2 overflow-hidden rounded-[8px] border border-border bg-surface lg:grid-cols-4">
          {statItems.map(({ label, value, icon: Icon, accentClass }, index) => (
            <div
              key={label}
              className={`px-5 py-4 ${
                index % 2 === 1 ? "border-l border-border-subtle" : ""
              } ${
                index >= 2 ? "border-t border-border-subtle lg:border-t-0" : ""
              } ${index === 2 ? "lg:border-l lg:border-border-subtle" : ""}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-medium leading-[16px] text-text-secondary">
                  {label}
                </span>
                <Icon size={15} className={accentClass} />
              </div>

              {loading ? (
                <SkeletonBlock className="mt-2.5 h-8 w-14" />
              ) : (
                <p className="mt-2 text-[28px] font-semibold leading-[32px] tracking-[-0.025em] tabular-nums text-text-primary sm:text-[32px] sm:leading-[36px]">
                  {value}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Recent Projects */}
      <section aria-labelledby="recent-projects-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2
            id="recent-projects-heading"
            className="text-[18px] font-semibold leading-[24px] tracking-[-0.015em] text-text-primary"
          >
            Recent Projects
          </h2>
          <Link
            to="/projects"
            className="text-[13px] font-medium text-text-secondary transition-colors hover:text-text-primary"
          >
            View all
          </Link>
        </div>

        {loading ? (
          <LoadingSkeleton variant="card" count={3} />
        ) : recentProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {recentProjects.map((project) => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<FolderIcon size={18} />}
            title="No projects yet"
            description="Create your first project to start organizing tasks, setting priorities, and collaborating with members."
            action={
              <Button size="sm" onClick={() => setIsCreateModalOpen(true)}>
                <PlusIcon size={14} />
                Create Project
              </Button>
            }
          />
        )}
      </section>

      {/* My Tasks */}
      <section aria-labelledby="my-tasks-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2
            id="my-tasks-heading"
            className="text-[18px] font-semibold leading-[24px] tracking-[-0.015em] text-text-primary"
          >
            {taskHeading}
          </h2>
          <Link
            to="/tasks"
            className="text-[13px] font-medium text-text-secondary transition-colors hover:text-text-primary"
          >
            View all
          </Link>
        </div>

        {loading ? (
          <LoadingSkeleton variant="row" count={4} />
        ) : myTasks.length > 0 ? (
          <div className="overflow-hidden rounded-[8px] border border-border bg-surface">
            <div
              aria-hidden="true"
              className="hidden border-b border-border-subtle bg-subtle px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.05em] text-text-secondary md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_124px_92px_112px] md:gap-4"
            >
              <span>Task</span>
              <span>Project</span>
              <span>Due Date</span>
              <span>Priority</span>
              <span>Status</span>
            </div>

            {myTasks.map((task) => (
              <TaskRow
                key={task._id}
                task={task}
                projectName={task.projectName}
                onToggleComplete={handleToggleTaskComplete}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<CheckSquareIcon size={18} />}
            title="No tasks yet"
            description="Once you create or join a project and add tasks, they will appear here with their due date, priority, and status."
          />
        )}
      </section>

      {/* Create Project Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => !creatingProject && setIsCreateModalOpen(false)}
        title="Create Project"
        description="Set up a new project workspace for your tasks and team."
      >
        <ProjectForm
          submitting={creatingProject}
          onSubmit={handleCreateProject}
          onCancel={() => setIsCreateModalOpen(false)}
        />
      </Modal>
    </div>
  )
}

export default Dashboard
