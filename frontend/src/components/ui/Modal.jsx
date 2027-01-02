import { useEffect, useId, useRef } from "react"
import { CloseIcon } from "./Icons"

function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  maxWidth = "max-w-[480px]",
}) {
  const titleId = useId()
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return

    const previousFocus = document.activeElement
    const dialog = dialogRef.current
    dialog?.focus()

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose?.()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKeyDown)
      if (previousFocus && typeof previousFocus.focus === "function") {
        previousFocus.focus()
      }
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-text-primary/30 transition-opacity"
      />

      {/* Dialog panel */}
      <div
        ref={dialogRef}
        tabIndex={-1}
        style={{ boxShadow: "var(--shadow-modal)" }}
        className={`relative z-10 w-full overflow-hidden rounded-[12px] border border-border bg-surface focus:outline-none ${maxWidth}`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border-subtle px-5 py-4">
          <div className="min-w-0">
            <h2
              id={titleId}
              className="text-[16px] font-semibold leading-[22px] text-text-primary"
            >
              {title}
            </h2>
            {description && (
              <p className="mt-0.5 text-[13px] leading-[18px] text-text-secondary">
                {description}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[6px] text-text-secondary transition-colors hover:bg-hover hover:text-text-primary"
          >
            <CloseIcon size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[70vh] overflow-y-auto px-5 py-4">{children}</div>

        {/* Optional footer */}
        {footer && (
          <div className="flex items-center justify-end gap-2.5 border-t border-border-subtle bg-subtle px-5 py-3.5">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}

export default Modal
