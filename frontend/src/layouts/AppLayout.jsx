import { useState } from "react"
import { NavLink, Outlet } from "react-router-dom"
import Sidebar from "../components/common/Sidebar"
import { useAuth } from "../hooks/useAuth"
import { MenuIcon, TaskFlowLogo } from "../components/ui/Icons"
import ThemeToggle from "../components/ui/ThemeToggle"

function AppLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { user } = useAuth()

  return (
    <div className="flex min-h-screen bg-background text-text-primary">
      <Sidebar
        user={user}
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Compact mobile/tablet top bar */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-surface px-4 lg:hidden">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[6px] border border-border bg-surface text-text-primary transition-colors hover:bg-hover"
            >
              <MenuIcon size={16} />
            </button>
            <NavLink to="/dashboard" className="inline-flex items-center gap-2">
              <TaskFlowLogo size={24} />
              <span className="text-[15px] font-semibold tracking-[-0.02em] text-text-primary">
                TaskFlow
              </span>
            </NavLink>
          </div>

          <ThemeToggle />
        </header>

        <main className="min-w-0 flex-1">
          <div className="mx-auto w-full max-w-[1160px] px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

export default AppLayout
