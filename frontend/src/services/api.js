import axios from "axios"

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1"

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
})

// Let the browser attach the multipart boundary when uploading FormData
api.interceptors.request.use((config) => {
  if (config.data instanceof FormData && config.headers) {
    if (typeof config.headers.delete === "function") {
      config.headers.delete("Content-Type")
    } else {
      delete config.headers["Content-Type"]
    }
  }
  return config
})

let unauthorizedHandler = null

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler
}

// Paths where a 401 is expected (initial session check or failed login)
const IGNORED_401_PATHS = [
  "/users/login",
  "/users/register",
  "/users/current-user",
]

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status
    const requestUrl = error.config?.url || ""
    const isIgnored = IGNORED_401_PATHS.some((path) =>
      requestUrl.includes(path)
    )

    if (status === 401 && !isIgnored && unauthorizedHandler) {
      unauthorizedHandler()
    }

    return Promise.reject(error)
  }
)

/**
 * Extracts a readable message from Axios errors, handling JSON ApiError
 * responses, Zod validation error arrays, Express HTML errors, and network failures.
 */
export function extractApiError(error, fallback = "Something went wrong. Please try again.") {
  if (!error) return fallback

  if (!error.response) {
    return "Cannot reach the server. Please check that the backend is running."
  }

  const data = error.response.data

  if (typeof data === "object" && data !== null) {
    if (Array.isArray(data.errors) && data.errors.length > 0) {
      const firstIssue = data.errors[0]
      if (typeof firstIssue === "string") return firstIssue
      if (firstIssue?.message) return firstIssue.message
    }
    if (data.message) return data.message
  }

  if (typeof data === "string" && data.trim()) {
    // Strip Express default HTML error page (<pre>Error: ...</pre>)
    const preMatch = data.match(/<pre>([\s\S]*?)<\/pre>/i)
    if (preMatch) {
      const firstLine = preMatch[1]
        .split(/<br\s*\/?>|\n/i)[0]
        .replace(/<[^>]+>/g, "")
        .replace(/^Error:\s*/i, "")
        .trim()
      if (firstLine) return firstLine
    }
    if (!data.trim().startsWith("<")) {
      return data.trim()
    }
  }

  return fallback
}

export default api
