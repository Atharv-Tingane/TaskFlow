import { useId } from "react"

function Input({
  label,
  error,
  hint,
  id,
  className = "",
  rightSlot,
  ...props
}) {
  const generatedId = useId()
  const inputId = id || generatedId
  const messageId = error || hint ? `${inputId}-message` : undefined

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-[13px] font-medium leading-[18px] text-text-primary"
        >
          {label}
        </label>
      )}

      <div className="relative">
        <input
          id={inputId}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={messageId}
          className={`h-9 w-full rounded-[6px] border bg-surface px-3 text-[13px] text-text-primary placeholder:text-text-tertiary transition-colors focus:outline-none focus-visible:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-subtle disabled:text-text-tertiary ${
            error
              ? "border-danger focus:border-danger focus:ring-danger/20"
              : "border-border hover:border-border-strong focus:border-accent focus:ring-accent/20"
          } ${rightSlot ? "pr-9" : ""} ${className}`}
          {...props}
        />

        {rightSlot && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-2">
            {rightSlot}
          </div>
        )}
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

export default Input
