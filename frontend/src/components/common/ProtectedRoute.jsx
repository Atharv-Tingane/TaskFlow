import { Navigate, Outlet, useLocation } from "react-router-dom"
import { useAuth } from "../../hooks/useAuth"
import { TaskFlowLogo } from "../ui/Icons"

function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading) {
    return (
      <div
        role="status"
        aria-label="Checking session"
        className="flex min-h-screen flex-col items-center justify-center gap-3 bg-background text-text-secondary"
      >
        <TaskFlowLogo size={32} />
        <p className="text-[13px]">Loading workspace…</p>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return <Outlet />
}

export default ProtectedRoute
