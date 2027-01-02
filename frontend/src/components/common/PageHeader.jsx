function PageHeader({ title, description, actions, breadcrumb, className = "" }) {
  return (
    <header
      className={`flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between ${className}`}
    >
      <div className="min-w-0">
        {breadcrumb && <div className="mb-2">{breadcrumb}</div>}
        <h1 className="text-[24px] font-semibold leading-[30px] tracking-[-0.02em] text-text-primary sm:text-[28px] sm:leading-[34px]">
          {title}
        </h1>
        {description && (
          <p className="mt-1 text-[14px] leading-[21px] text-text-secondary">
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          {actions}
        </div>
      )}
    </header>
  )
}

export default PageHeader
