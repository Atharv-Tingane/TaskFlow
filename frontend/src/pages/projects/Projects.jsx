import { useCallback, useEffect, useMemo, useState } from "react"
import toast from "react-hot-toast"
import PageHeader from "../../components/common/PageHeader"
import ProjectCard from "../../components/projects/ProjectCard"
import ProjectForm from "../../components/projects/ProjectForm"
import Button from "../../components/ui/Button"
import EmptyState from "../../components/ui/EmptyState"
import ErrorMessage from "../../components/ui/ErrorMessage"
import Input from "../../components/ui/Input"
import LoadingSkeleton from "../../components/ui/LoadingSkeleton"
import Modal from "../../components/ui/Modal"
import { FolderIcon, PlusIcon, SearchIcon } from "../../components/ui/Icons"
import { useAuth } from "../../hooks/useAuth"
import { extractApiError } from "../../services/api"
import { createProject, getProjects } from "../../services/projectService"
import { getAllTasksForProjects } from "../../services/taskService"

const FILTERS = [
  { id: "all", label: "All" },
  { id: "owned", label: "Owned by me" },
  { id: "shared", label: "Shared with me" },
]

async function fetchProjectsWithProgress() {
  const projectsData = await getProjects()
  const { projectProgressById } = await getAllTasksForProjects(projectsData)

  return [...projectsData]
    .sort(
      (a, b) =>
        new Date(b.updatedAt || b.createdAt || 0) -
        new Date(a.updatedAt || a.createdAt || 0)
    )
    .map((project) => ({
      ...project,
      totalTasks: projectProgressById[project._id]?.totalTasks ?? 0,
      completedTasks: projectProgressById[project._id]?.completedTasks ?? 0,
    }))
}

function Projects() {
  const { user } = useAuth()
  const userId = user?._id ?? null

  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [searchQuery, setSearchQuery] = useState("")
  const [activeFilter, setActiveFilter] = useState("all")

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [creating, setCreating] = useState(false)

  const loadProjects = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchProjectsWithProgress()
      setProjects(data)
    } catch (err) {
      setError(extractApiError(err, "Unable to load projects."))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true

    fetchProjectsWithProgress()
      .then((data) => {
        if (active) {
          setError(null)
          setProjects(data)
        }
      })
      .catch((err) => {
        if (active) {
          setError(extractApiError(err, "Unable to load projects."))
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return projects.filter((project) => {
      const ownerId =
        typeof project.owner === "object" ? project.owner?._id : project.owner
      const isOwned = userId && String(ownerId) === String(userId)

      if (activeFilter === "owned" && !isOwned) return false
      if (activeFilter === "shared" && isOwned) return false

      if (query) {
        const matchesName = project.name?.toLowerCase().includes(query)
        const matchesDesc = project.description?.toLowerCase().includes(query)
        if (!matchesName && !matchesDesc) return false
      }

      return true
    })
  }, [projects, searchQuery, activeFilter, userId])

  async function handleCreateProject(values) {
    setCreating(true)
    try {
      await createProject(values)
      toast.success("Project created.")
      setIsCreateModalOpen(false)
      await loadProjects()
    } catch (err) {
      toast.error(extractApiError(err, "Could not create project."))
    } finally {
      setCreating(false)
    }
  }

  const hasFilters = Boolean(searchQuery.trim()) || activeFilter !== "all"

  return (
    <div className="space-y-6">
      <PageHeader
        title="Projects"
        description="Organize your work across personal and shared projects."
        actions={
          <Button onClick={() => setIsCreateModalOpen(true)}>
            <PlusIcon size={15} />
            Create Project
          </Button>
        }
      />

      {error && (
        <ErrorMessage
          title="Could not load projects"
          message={error}
          onRetry={loadProjects}
        />
      )}

      {/* Search & filter toolbar */}
      {!loading && projects.length > 0 && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="w-full sm:max-w-[300px]">
            <Input
              aria-label="Search projects"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              rightSlot={
                <SearchIcon size={14} className="text-text-tertiary" />
              }
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex w-fit items-center rounded-[6px] border border-border bg-subtle p-0.5"
          >
            {FILTERS.map((filter) => {
              const selected = activeFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`cursor-pointer rounded-[5px] px-3 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap ${
                    selected
                      ? "bg-surface text-text-primary border border-border"
                      : "border border-transparent text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Project grid */}
      {loading ? (
        <LoadingSkeleton variant="card" count={6} />
      ) : filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      ) : hasFilters ? (
        <EmptyState
          icon={<SearchIcon size={18} />}
          title="No matching projects"
          description="Try clearing your search or switching the ownership filter."
          action={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setSearchQuery("")
                setActiveFilter("all")
              }}
            >
              Reset filters
            </Button>
          }
        />
      ) : (
        <EmptyState
          icon={<FolderIcon size={18} />}
          title="No projects yet"
          description="Create your first project to organize tasks, assign teammates, and track progress."
          action={
            <Button size="sm" onClick={() => setIsCreateModalOpen(true)}>
              <PlusIcon size={14} />
              Create Project
            </Button>
          }
        />
      )}

      {/* Create Project Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => !creating && setIsCreateModalOpen(false)}
        title="Create Project"
        description="Set up a new project workspace for your tasks and team."
      >
        <ProjectForm
          submitting={creating}
          onSubmit={handleCreateProject}
          onCancel={() => setIsCreateModalOpen(false)}
        />
      </Modal>
    </div>
  )
}

export default Projects
