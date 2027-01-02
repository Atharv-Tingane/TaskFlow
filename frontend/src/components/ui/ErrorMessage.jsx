import Button from "./Button"
import { AlertIcon } from "./Icons"

function ErrorMessage({
  title = "Something went wrong",
  message = "Unable to load this information right now. Please try again.",
  onRetry,
  className = "",
}) {
  return (
    <div
      role="alert"
      className={`flex flex-col gap-3 rounded-[8px] border border-danger-border bg-danger-bg px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between ${className}`}
    >
      <div className="flex items-start gap-2.5">
        <AlertIcon size={16} className="mt-0.5 text-danger" />
        <div>
          <p className="text-[13px] font-semibold text-danger">{title}</p>
          {message && (
            <p className="mt-0.5 text-[13px] text-text-body">{message}</p>
          )}
        </div>
      </div>

      {onRetry && (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  )
}

export default ErrorMessage
