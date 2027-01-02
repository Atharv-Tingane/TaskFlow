import api from "./api"

export async function getProjects() {
  const response = await api.get("/projects")
  return response.data.data || []
}

export async function getProjectById(projectId) {
  const response = await api.get(`/projects/${projectId}`)
  return response.data.data
}

export async function createProject({ name, description = "" }) {
  const response = await api.post("/projects", {
    name: name.trim(),
    description: description.trim(),
  })
  return response.data.data
}

export async function updateProject(projectId, payload) {
  const response = await api.patch(`/projects/${projectId}`, payload)
  return response.data.data
}

export async function deleteProject(projectId) {
  const response = await api.delete(`/projects/${projectId}`)
  return response.data.data
}

export async function addProjectMember(projectId, userId) {
  const response = await api.post(`/projects/${projectId}/members`, {
    userId: userId.trim(),
  })
  return response.data.data
}

export async function removeProjectMember(projectId, memberId) {
  const response = await api.delete(`/projects/${projectId}/members/${memberId}`)
  return response.data.data
}

export async function updateProjectCoverImage(projectId, file) {
  const formData = new FormData()
  formData.append("coverImage", file)
  const response = await api.patch(`/projects/${projectId}/cover`, formData)
  return response.data.data
}
