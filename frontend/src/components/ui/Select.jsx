import { useId } from "react"
import { ChevronDownIcon } from "./Icons"

function Select({
  label,
  error,
  hint,
  id,
  options = [],
  className = "",
  children,
  ...props
}) {
  const generatedId = useId()
  const selectId = id || generatedId
  const messageId = error || hint ? `${selectId}-message` : undefined

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={selectId}
          className="mb-1.5 block text-[13px] font-medium leading-[18px] text-text-primary"
        >
          {label}
        </label>
      )}

      <div className="relative">
        <select
          id={selectId}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={messageId}
          className={`h-9 w-full appearance-none rounded-[6px] border bg-surface pl-3 pr-8 text-[13px] text-text-primary transition-colors focus:outline-none focus-visible:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-subtle disabled:text-text-tertiary ${
            error
              ? "border-danger focus:border-danger focus:ring-danger/20"
              : "border-border hover:border-border-strong focus:border-accent focus:ring-accent/20"
          } ${className}`}
          {...props}
        >
          {children ||
            options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
        </select>

        <span className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-text-secondary">
          <ChevronDownIcon size={14} />
        </span>
      </div>

      {error ? (
        <p id={messageId} className="mt-1 text-[12px] leading-[16px] text-danger">
          {error}
        </p>
      ) : hint ? (
        <p
          id={messageId}
          className="mt-1 text-[12px] leading-[16px] text-text-secondary"
        >
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export default Select
