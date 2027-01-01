import { NavLink } from "react-router-dom"

const navigation = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: "⌂",
  },
  {
    name: "Projects",
    path: "/projects",
    icon: "▦",
  },
  {
    name: "My Tasks",
    path: "/tasks",
    icon: "☷",
  },
  {
    name: "Profile",
    path: "/profile",
    icon: "○",
  },
]

function Sidebar() {
  return (
    <aside className="flex h-screen w-62 shrink-0 flex-col border-r border-border bg-surface px-5 py-6">

      {/* Logo */}
      <div className="mb-10 px-2">
        <h1 className="text-2xl font-bold tracking-tight text-text-primary">
          TaskFlow
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-accent/10 text-accent"
                  : "text-text-secondary hover:bg-background hover:text-text-primary"
              }`
            }
          >
            <span className="w-5 text-center text-lg">
              {item.icon}
            </span>

            {item.name}
          </NavLink>
        ))}
      </nav>

      {/* User information */}
      <div className="border-t border-border pt-5">
        <div className="flex items-center gap-3 px-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-sm font-semibold text-accent">
            AT
          </div>

          <div>
            <p className="text-sm font-semibold text-text-primary">
              User Name
            </p>
            <p className="text-xs text-text-secondary">
              Personal Account
            </p>
          </div>
        </div>
      </div>

    </aside>
  )
}

export default Sidebar