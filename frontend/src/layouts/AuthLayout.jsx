import { TaskFlowLogo } from "../components/ui/Icons"
import ThemeToggle from "../components/ui/ThemeToggle"

function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-background px-4 py-10">
      <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-[400px]">
        {/* Brand mark */}
        <div className="mb-7 flex items-center justify-center gap-2.5">
          <TaskFlowLogo size={28} />
          <span className="text-[19px] font-semibold tracking-[-0.025em] text-text-primary">
            TaskFlow
          </span>
        </div>

        {/* Auth card */}
        <div className="rounded-[10px] border border-border bg-surface px-6 py-7 sm:px-7">
          <div className="mb-6">
            <h1 className="text-[21px] font-semibold leading-[26px] tracking-[-0.02em] text-text-primary">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-1 text-[13px] leading-[19px] text-text-secondary">
                {subtitle}
              </p>
            )}
          </div>

          {children}
        </div>

        {footer && (
          <div className="mt-5 text-center text-[13px] text-text-secondary">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}

export default AuthLayout
