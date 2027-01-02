import api from "./api"

export async function registerUser({ fullName, username, email, password }) {
  const response = await api.post("/users/register", {
    fullName: fullName.trim(),
    username: username.trim().toLowerCase(),
    email: email.trim().toLowerCase(),
    password,
  })
  return response.data.data
}

export async function loginUser({ identifier, password }) {
  const normalized = identifier.trim().toLowerCase()
  const payload = normalized.includes("@")
    ? { email: normalized, password }
    : { username: normalized, password }

  const response = await api.post("/users/login", payload)
  return response.data.data
}

export async function logoutUser() {
  const response = await api.post("/users/logout")
  return response.data
}

export async function getCurrentUser() {
  const response = await api.get("/users/current-user")
  return response.data.data
}

export async function updateAccountDetails({ fullName, email }) {
  const response = await api.patch("/users/update-account", {
    fullName: fullName.trim(),
    email: email.trim().toLowerCase(),
  })
  return response.data.data
}

export async function changePassword({ oldPassword, newPassword }) {
  const response = await api.post("/users/change-password", {
    oldPassword,
    newPassword,
  })
  return response.data
}

export async function searchUsers(query, { signal } = {}) {
  const response = await api.get("/users/search", {
    params: { query: query.trim() },
    signal,
    timeout: 10000,
  })
  return response.data.data || []
}

export async function updateUserAvatar(file) {
  const formData = new FormData()
  formData.append("avatar", file)
  const response = await api.patch("/users/avatar", formData)
  return response.data.data
}
