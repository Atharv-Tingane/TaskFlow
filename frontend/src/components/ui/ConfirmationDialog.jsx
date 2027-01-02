import Modal from "./Modal"
import Button from "./Button"
import { AlertIcon } from "./Icons"

function ConfirmationDialog({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirm action",
  description = "This action cannot be undone.",
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  variant = "danger",
  loading = false,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={() => !loading && onClose?.()}
      title={title}
      maxWidth="max-w-[420px]"
      footer={
        <>
          <Button
            variant="secondary"
            size="sm"
            onClick={onClose}
            disabled={loading}
          >
            {cancelLabel}
          </Button>
          <Button
            variant={variant}
            size="sm"
            onClick={onConfirm}
            loading={loading}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-danger-border bg-danger-bg text-danger">
          <AlertIcon size={16} />
        </div>
        <p className="text-[13px] leading-[20px] text-text-body">
          {description}
        </p>
      </div>
    </Modal>
  )
}

export default ConfirmationDialog
