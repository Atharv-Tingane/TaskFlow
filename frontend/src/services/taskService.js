import api from "./api"

export async function createTask(payload) {
  const response = await api.post("/tasks", payload)
  return response.data.data
}

export async function getProjectTasks(projectId, params = {}) {
  const response = await api.get(`/tasks/project/${projectId}`, { params })
  return response.data.data
}

export async function getTaskById(taskId) {
  const response = await api.get(`/tasks/${taskId}`)
  return response.data.data
}

export async function updateTask(taskId, payload) {
  const response = await api.patch(`/tasks/${taskId}`, payload)
  return response.data.data
}

export async function deleteTask(taskId) {
  const response = await api.delete(`/tasks/${taskId}`)
  return response.data.data
}

/**
 * Backend exposes tasks per project (GET /tasks/project/:projectId).
 * Aggregates tasks across accessible projects and computes per-project progress.
 */
export async function getAllTasksForProjects(projects = [], params = {}) {
  if (!projects.length) {
    return { tasks: [], projectProgressById: {} }
  }

  const results = await Promise.allSettled(
    projects.map((project) =>
      getProjectTasks(project._id, { limit: 100, ...params })
    )
  )

  const tasks = []
  const projectProgressById = {}

  results.forEach((result, index) => {
    const project = projects[index]
    if (result.status !== "fulfilled") {
      projectProgressById[project._id] = { totalTasks: 0, completedTasks: 0 }
      return
    }

    const projectTasks = result.value?.tasks || []
    const totalTasks =
      result.value?.pagination?.totalTasks ?? projectTasks.length
    const completedTasks = projectTasks.filter(
      (task) => task.status === "completed"
    ).length

    projectProgressById[project._id] = { totalTasks, completedTasks }

    projectTasks.forEach((task) => {
      tasks.push({
        ...task,
        projectName: project.name,
      })
    })
  })

  return { tasks, projectProgressById }
}
