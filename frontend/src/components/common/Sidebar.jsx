import { useEffect } from "react"
import { NavLink } from "react-router-dom"
import Avatar from "../ui/Avatar"
import ThemeToggle from "../ui/ThemeToggle"
import {
  CheckSquareIcon,
  CloseIcon,
  DashboardIcon,
  FolderIcon,
  TaskFlowLogo,
  UserIcon,
} from "../ui/Icons"

const navigation = [
  { name: "Dashboard", path: "/dashboard", icon: DashboardIcon },
  { name: "Projects", path: "/projects", icon: FolderIcon },
  { name: "My Tasks", path: "/tasks", icon: CheckSquareIcon },
  { name: "Profile", path: "/profile", icon: UserIcon },
]

function SidebarContent({ user, onNavigate, onClose, showClose = false }) {
  const displayName = user?.fullName || "Account"
  const secondaryText = user?.username ? `@${user.username}` : "Sign in to sync"

  return (
    <div className="flex h-full flex-col bg-sidebar px-4 py-5">
      {/* Brand header */}
      <div className="mb-7 flex items-center justify-between px-2">
        <NavLink
          to="/dashboard"
          onClick={onNavigate}
          className="inline-flex items-center gap-2.5 rounded-[6px] focus-visible:outline-offset-4"
        >
          <TaskFlowLogo size={26} />
          <span className="text-[16px] font-semibold tracking-[-0.02em] text-text-primary">
            TaskFlow
          </span>
        </NavLink>

        {showClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[6px] text-text-secondary transition-colors hover:bg-hover hover:text-text-primary"
          >
            <CloseIcon size={16} />
          </button>
        )}
      </div>

      {/* Primary navigation */}
      <nav aria-label="Main navigation" className="flex-1 space-y-1">
        {navigation.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-2.5 rounded-[6px] border px-2.5 py-2 text-[13px] font-medium transition-colors ${
                isActive
                  ? "border-border bg-surface text-text-primary"
                  : "border-transparent text-text-secondary hover:bg-hover hover:text-text-primary"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={16}
                  className={isActive ? "text-accent" : "text-text-secondary"}
                />
                <span>{name}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Theme toggle & account footer */}
      <div className="space-y-2 border-t border-border pt-3">
        <ThemeToggle showLabel />

        <NavLink
          to="/profile"
          onClick={onNavigate}
          className="flex items-center gap-2.5 rounded-[6px] px-2 py-1.5 transition-colors hover:bg-hover"
        >
          <Avatar
            name={displayName}
            src={user?.avatar || ""}
            size="md"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-medium text-text-primary">
              {displayName}
            </p>
            <p className="truncate text-[12px] text-text-secondary">
              {secondaryText}
            </p>
          </div>
        </NavLink>
      </div>
    </div>
  )
}

function Sidebar({ user = null, isOpen = false, onClose }) {
  // Allow closing the mobile drawer with Escape
  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose?.()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, onClose])

  return (
    <>
      {/* Desktop & laptop persistent sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[248px] shrink-0 border-r border-border lg:block">
        <SidebarContent user={user} />
      </aside>

      {/* Tablet & mobile slide-over drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-text-primary/25 transition-opacity"
          />
          <aside
            className="relative z-50 h-full w-[264px] max-w-[82vw] border-r border-border bg-sidebar"
            style={{ boxShadow: "var(--shadow-modal)" }}
          >
            <SidebarContent
              user={user}
              showClose
              onClose={onClose}
              onNavigate={onClose}
            />
          </aside>
        </div>
      )}
    </>
  )
}

export default Sidebar
