import { useTheme } from "../../hooks/useTheme"
import { MoonIcon, SunIcon } from "./Icons"

function ThemeToggle({ showLabel = false, className = "" }) {
  const { isDark, toggleTheme } = useTheme()
  const label = isDark ? "Light mode" : "Dark mode"

  if (showLabel) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${label.toLowerCase()}`}
        className={`flex w-full cursor-pointer items-center justify-between rounded-[6px] px-2.5 py-2 text-[13px] font-medium text-text-secondary transition-colors hover:bg-hover hover:text-text-primary ${className}`}
      >
        <span className="inline-flex items-center gap-2.5">
          {isDark ? <SunIcon size={16} /> : <MoonIcon size={16} />}
          <span>{label}</span>
        </span>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={`Switch to ${label.toLowerCase()}`}
      aria-label={`Switch to ${label.toLowerCase()}`}
      className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[6px] border border-border bg-surface text-text-secondary transition-colors hover:bg-hover hover:text-text-primary ${className}`}
    >
      {isDark ? <SunIcon size={16} /> : <MoonIcon size={16} />}
    </button>
  )
}

export default ThemeToggle
