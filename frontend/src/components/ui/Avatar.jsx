function getInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return "?"
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

const SIZE_CLASSES = {
  xs: "h-6 w-6 text-[10px]",
  sm: "h-7 w-7 text-[11px]",
  md: "h-8 w-8 text-xs",
  lg: "h-12 w-12 text-base",
}

function Avatar({ name = "", src = "", size = "md", className = "" }) {
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md

  if (src) {
    return (
      <img
        src={src}
        alt={name || "User avatar"}
        className={`shrink-0 rounded-full border border-border object-cover ${sizeClass} ${className}`}
      />
    )
  }

  return (
    <div
      aria-label={name || "User avatar"}
      className={`inline-flex shrink-0 items-center justify-center rounded-full border border-accent-border bg-accent-subtle font-medium text-accent-text select-none ${sizeClass} ${className}`}
    >
      {getInitials(name)}
    </div>
  )
}

export function AvatarGroup({ users = [], max = 3, size = "xs" }) {
  const visible = users.slice(0, max)
  const remaining = users.length - visible.length

  return (
    <div className="flex items-center -space-x-1.5">
      {visible.map((user, index) => (
        <Avatar
          key={user?._id || user?.id || `${user?.name || "member"}-${index}`}
          name={user?.fullName || user?.name || user?.username || "?"}
          src={user?.avatar || ""}
          size={size}
          className="ring-2 ring-surface"
        />
      ))}
      {remaining > 0 && (
        <span
          className={`inline-flex shrink-0 items-center justify-center rounded-full border border-border bg-subtle font-medium text-text-secondary ring-2 ring-surface ${
            SIZE_CLASSES[size] || SIZE_CLASSES.xs
          }`}
        >
          +{remaining}
        </span>
      )}
    </div>
  )
}

export default Avatar
