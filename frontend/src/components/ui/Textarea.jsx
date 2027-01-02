import { useId } from "react"

function Textarea({ label, error, hint, id, rows = 3, className = "", ...props }) {
  const generatedId = useId()
  const textareaId = id || generatedId
  const messageId = error || hint ? `${textareaId}-message` : undefined

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={textareaId}
          className="mb-1.5 block text-[13px] font-medium leading-[18px] text-text-primary"
        >
          {label}
        </label>
      )}

      <textarea
        id={textareaId}
        rows={rows}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={messageId}
        className={`w-full resize-y rounded-[6px] border bg-surface px-3 py-2 text-[13px] leading-[19px] text-text-primary placeholder:text-text-tertiary transition-colors focus:outline-none focus-visible:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-subtle disabled:text-text-tertiary ${
          error
            ? "border-danger focus:border-danger focus:ring-danger/20"
            : "border-border hover:border-border-strong focus:border-accent focus:ring-accent/20"
        } ${className}`}
        {...props}
      />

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

export default Textarea
