const VARIANT_CLASSES = {
  primary:
    "bg-accent text-white border border-transparent hover:bg-accent-hover disabled:bg-hover disabled:text-text-tertiary",
  secondary:
    "bg-surface text-text-primary border border-border hover:bg-hover disabled:text-text-tertiary disabled:hover:bg-surface",
  ghost:
    "bg-transparent text-text-secondary border border-transparent hover:bg-hover hover:text-text-primary disabled:text-text-tertiary disabled:hover:bg-transparent",
  danger:
    "bg-danger text-white border border-transparent hover:opacity-90 disabled:bg-danger-bg disabled:text-danger/60",
  "danger-subtle":
    "bg-danger-bg text-danger border border-danger-border hover:bg-danger hover:text-white hover:border-danger disabled:opacity-60",
}

const SIZE_CLASSES = {
  sm: "h-8 px-3 text-[13px] gap-1.5 rounded-[6px]",
  md: "h-9 px-3.5 text-[13px] gap-2 rounded-[6px]",
}

function Button({
  type = "button",
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  children,
  ...props
}) {
  const isDisabled = disabled || loading

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={`inline-flex shrink-0 cursor-pointer items-center justify-center font-medium leading-none transition-colors disabled:cursor-not-allowed ${
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary
      } ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`}
      {...props}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {children}
    </button>
  )
}

export default Button
