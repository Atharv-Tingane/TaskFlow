import { Link, Navigate } from "react-router-dom"
import LandingNavbar from "../../components/landing/LandingNavbar"
import {
  CollaborationPreview,
  DashboardPreview,
  ProjectsPreview,
  TasksPreview,
} from "../../components/landing/ProductPreviews"
import Reveal from "../../components/landing/Reveal"
import ProjectProgress from "../../components/projects/ProjectProgress"
import Button from "../../components/ui/Button"
import { TaskPriorityBadge, TaskStatusBadge } from "../../components/ui/Badge"
import {
  CheckSquareIcon,
  FolderIcon,
  TaskFlowLogo,
} from "../../components/ui/Icons"
import { useAuth } from "../../hooks/useAuth"

const WORKFLOW_STEPS = [
  {
    number: "01",
    title: "Create a Project",
    description:
      "Start a project and organize the people involved, with clear ownership and optional cover images.",
  },
  {
    number: "02",
    title: "Organize Your Tasks",
    description:
      "Create tasks, set priorities and due dates, and assign responsibilities to project members.",
  },
  {
    number: "03",
    title: "Track Your Progress",
    description:
      "Monitor completion across every project and keep daily work moving from your dashboard.",
  },
]

const CURRENT_YEAR = new Date().getFullYear()

function Landing() {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div
        role="status"
        aria-label="Checking session"
        className="flex min-h-screen flex-col items-center justify-center gap-3 bg-background text-text-secondary"
      >
        <TaskFlowLogo size={32} />
        <p className="text-[13px]">Loading workspace…</p>
      </div>
    )
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <div className="min-h-screen bg-background text-text-primary">
      {/* Section 1: Navigation Bar */}
      <LandingNavbar />

      <main>
        {/* Section 2: Hero */}
        <section className="mx-auto max-w-[1160px] px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pt-24">
          <div className="mx-auto max-w-[720px] text-center">
            <h1 className="text-[36px] font-semibold leading-[1.08] tracking-[-0.035em] text-text-primary sm:text-[52px] lg:text-[60px]">
              Bring your projects and tasks together.
            </h1>

            <p className="mx-auto mt-5 max-w-[540px] text-[16px] leading-[1.6] text-text-secondary sm:text-[18px]">
              Plan projects, organize tasks, collaborate with your team, and
              keep track of progress in one place.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {isAuthenticated ? (
                <Link to="/dashboard" className="w-full sm:w-auto">
                  <Button className="h-11 w-full px-6 text-[14px] sm:w-auto">
                    Open Dashboard
                  </Button>
                </Link>
              ) : (
                <Link to="/register" className="w-full sm:w-auto">
                  <Button className="h-11 w-full px-6 text-[14px] sm:w-auto">
                    Get Started
                  </Button>
                </Link>
              )}

              <a href="#features" className="w-full sm:w-auto">
                <Button
                  variant="secondary"
                  className="h-11 w-full px-6 text-[14px] sm:w-auto"
                >
                  Explore Features
                </Button>
              </a>
            </div>

            <p className="mt-4 text-[13px] text-text-tertiary">
              Everything you need to keep your work organized.
            </p>
          </div>

          {/* Framed Product Preview */}
          <Reveal className="mt-12 sm:mt-16" delay={80}>
            <DashboardPreview />
          </Reveal>
        </section>

        {/* Section 3: Product Showcase */}
        <section
          aria-labelledby="showcase-heading"
          className="border-t border-border bg-surface py-20 sm:py-28"
        >
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-[560px]">
              <h2
                id="showcase-heading"
                className="text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-text-primary sm:text-[36px]"
              >
                Built for calm, focused execution.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-text-secondary sm:text-[16px]">
                No cluttered menus or noisy charts. Just the views you actually
                use to plan, assign, and finish work.
              </p>
            </Reveal>

            <div className="mt-16 space-y-20 sm:space-y-24">
              {/* Showcase 1: Dashboard */}
              <Reveal className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-5">
                  <p className="text-[12px] font-medium uppercase tracking-[0.06em] text-accent">
                    Dashboard
                  </p>
                  <h3 className="mt-2.5 text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-text-primary">
                    A clear snapshot the moment you open your workspace.
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-text-secondary">
                    Check total projects, tasks in progress, and completed work
                    together — alongside recent projects and upcoming due dates.
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <div className="rounded-[12px] border border-border bg-background p-5 sm:p-6">
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {[
                        { label: "Projects", value: "3" },
                        { label: "Tasks", value: "21" },
                        { label: "In Progress", value: "6", accent: true },
                        { label: "Completed", value: "12", success: true },
                      ].map((stat) => (
                        <div
                          key={stat.label}
                          className="rounded-[8px] border border-border bg-surface px-4 py-3.5"
                        >
                          <p className="text-[11px] font-medium text-text-secondary">
                            {stat.label}
                          </p>
                          <p
                            className={`mt-1.5 text-[26px] font-semibold leading-none tabular-nums ${
                              stat.accent
                                ? "text-accent"
                                : stat.success
                                  ? "text-success"
                                  : "text-text-primary"
                            }`}
                          >
                            {stat.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 rounded-[8px] border border-border bg-surface p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-[13px] font-semibold text-text-primary">
                          Semester App
                        </span>
                        <span className="text-[12px] tabular-nums text-text-secondary">
                          7 of 10 done
                        </span>
                      </div>
                      <ProjectProgress
                        completed={7}
                        total={10}
                        showLabel={false}
                      />
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Showcase 2: Project Management */}
              <Reveal className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="order-2 lg:order-1 lg:col-span-7">
                  <ProjectsPreview />
                </div>

                <div className="order-1 lg:order-2 lg:col-span-5">
                  <p className="text-[12px] font-medium uppercase tracking-[0.06em] text-accent">
                    Project Management
                  </p>
                  <h3 className="mt-2.5 text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-text-primary">
                    Every project organized with clear ownership and scope.
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-text-secondary">
                    Separate projects you own from those shared with you, search
                    instantly, customize cover images, and track real completion
                    progress from each project page.
                  </p>
                </div>
              </Reveal>

              {/* Showcase 3: Task Management */}
              <Reveal className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-5">
                  <p className="text-[12px] font-medium uppercase tracking-[0.06em] text-accent">
                    Task Management
                  </p>
                  <h3 className="mt-2.5 text-[24px] font-semibold leading-[1.2] tracking-[-0.02em] text-text-primary">
                    Prioritize what matters and keep deadlines visible.
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-text-secondary">
                    Create tasks inside any project, assign teammates, filter by
                    status or priority, and mark items complete directly from
                    your task list.
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <TasksPreview />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Section 4: Features (varied 2x2 editorial layout) */}
        <section
          id="features"
          aria-labelledby="features-heading"
          className="border-t border-border bg-background py-20 sm:py-28"
        >
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-[560px]">
              <h2
                id="features-heading"
                className="text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-text-primary sm:text-[36px]"
              >
                Everything works together naturally.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-text-secondary sm:text-[16px]">
                Core workflows designed to stay fast and straightforward for
                both solo work and small teams.
              </p>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-[12px] border border-border bg-surface md:grid-cols-2">
              {/* Feature 1: Project Management */}
              <Reveal className="flex flex-col justify-between gap-6 border-b border-border p-7 sm:p-8 md:border-r">
                <div>
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-border bg-subtle text-accent">
                    <FolderIcon size={17} />
                  </div>
                  <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.015em] text-text-primary">
                    Project Management
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-text-secondary">
                    Keep every project organized with clear ownership, members,
                    and progress.
                  </p>
                </div>

                <div className="rounded-[8px] border border-border bg-background p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-semibold text-text-primary">
                      Portfolio Redesign
                    </span>
                    <span className="text-[11px] font-medium text-text-secondary">
                      4 / 6 tasks
                    </span>
                  </div>
                  <ProjectProgress
                    completed={4}
                    total={6}
                    showLabel={false}
                    className="mt-3"
                  />
                </div>
              </Reveal>

              {/* Feature 2: Task Management */}
              <Reveal
                delay={60}
                className="flex flex-col justify-between gap-6 border-b border-border p-7 sm:p-8"
              >
                <div>
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-border bg-subtle text-accent">
                    <CheckSquareIcon size={17} />
                  </div>
                  <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.015em] text-text-primary">
                    Task Management
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-text-secondary">
                    Create tasks, set priorities, assign responsibilities, and
                    track completion.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 rounded-[8px] border border-border bg-background p-4">
                  <TaskPriorityBadge priority="high" />
                  <TaskPriorityBadge priority="medium" />
                  <TaskPriorityBadge priority="low" />
                  <span className="mx-1 hidden h-4 w-px bg-border sm:inline-block" />
                  <TaskStatusBadge status="todo" />
                  <TaskStatusBadge status="in-progress" />
                  <TaskStatusBadge status="completed" />
                </div>
              </Reveal>

              {/* Feature 3: Team Collaboration */}
              <Reveal className="flex flex-col justify-between gap-6 border-b border-border p-7 sm:p-8 md:border-b-0 md:border-r">
                <div>
                  <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-text-primary">
                    Team Collaboration
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-text-secondary">
                    Bring your team together and keep project work accessible to
                    the right people. Search registered users by username or
                    email and add them in seconds.
                  </p>
                </div>

                <CollaborationPreview />
              </Reveal>

              {/* Feature 4: Progress Tracking */}
              <Reveal
                delay={60}
                className="flex flex-col justify-between gap-6 p-7 sm:p-8"
              >
                <div>
                  <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-text-primary">
                    Progress Tracking
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-text-secondary">
                    See what&apos;s completed, what&apos;s in progress, and what
                    needs attention across every project you&apos;re part of.
                  </p>
                </div>

                <div className="space-y-3.5 rounded-[8px] border border-border bg-background p-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[12px]">
                      <span className="font-medium text-text-primary">
                        Semester App
                      </span>
                      <span className="tabular-nums text-text-secondary">
                        70%
                      </span>
                    </div>
                    <ProjectProgress
                      completed={7}
                      total={10}
                      showLabel={false}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[12px]">
                      <span className="font-medium text-text-primary">
                        Research Sprint
                      </span>
                      <span className="tabular-nums text-success">100%</span>
                    </div>
                    <ProjectProgress
                      completed={5}
                      total={5}
                      showLabel={false}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[12px]">
                      <span className="font-medium text-text-primary">
                        Portfolio Redesign
                      </span>
                      <span className="tabular-nums text-text-secondary">
                        67%
                      </span>
                    </div>
                    <ProjectProgress
                      completed={4}
                      total={6}
                      showLabel={false}
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Section 5: How It Works */}
        <section
          id="how-it-works"
          aria-labelledby="how-it-works-heading"
          className="border-t border-border bg-surface py-20 sm:py-28"
        >
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-[560px]">
              <h2
                id="how-it-works-heading"
                className="text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-text-primary sm:text-[36px]"
              >
                From planning to progress.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-text-secondary sm:text-[16px]">
                Set up a project in minutes and keep everyone aligned through
                every stage of work.
              </p>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 gap-8 border-t border-border pt-10 md:grid-cols-3 md:gap-10">
              {WORKFLOW_STEPS.map((step, index) => (
                <Reveal key={step.number} delay={index * 70}>
                  <p className="text-[13px] font-semibold tabular-nums tracking-[0.04em] text-accent">
                    {step.number}
                  </p>
                  <h3 className="mt-3 text-[19px] font-semibold tracking-[-0.015em] text-text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-text-secondary">
                    {step.description}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* About note (gives #about navbar link real destination) */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="border-t border-border bg-background py-16 sm:py-20"
        >
          <Reveal className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
              <div className="md:col-span-4">
                <h2
                  id="about-heading"
                  className="text-[13px] font-semibold uppercase tracking-[0.06em] text-text-secondary"
                >
                  About TaskFlow
                </h2>
              </div>
              <div className="md:col-span-8">
                <p className="text-[17px] leading-[1.6] text-text-primary sm:text-[19px]">
                  TaskFlow is a focused project and task management application
                  built for students managing academic work, solo developers
                  tracking personal builds, and small teams collaborating on
                  shared deliverables.
                </p>
                <p className="mt-4 text-[14px] leading-[1.65] text-text-secondary">
                  Designed with restraint and built on the MERN stack with
                  cookie-based JWT authentication, Zod validation, and MongoDB
                  aggregation for live progress tracking.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Section 6: Final CTA */}
        <section
          aria-labelledby="final-cta-heading"
          className="border-t border-border bg-surface py-20 sm:py-28"
        >
          <Reveal className="mx-auto max-w-[640px] px-4 text-center sm:px-6">
            <h2
              id="final-cta-heading"
              className="text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-text-primary sm:text-[42px]"
            >
              Make room for better work.
            </h2>
            <p className="mx-auto mt-4 max-w-[460px] text-[15px] leading-[1.6] text-text-secondary sm:text-[16px]">
              Bring your projects, tasks, and team into one organized workspace.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {isAuthenticated ? (
                <Link to="/dashboard" className="w-full sm:w-auto">
                  <Button className="h-11 w-full px-6 text-[14px] sm:w-auto">
                    Open Dashboard
                  </Button>
                </Link>
              ) : (
                <>
                  <Link to="/register" className="w-full sm:w-auto">
                    <Button className="h-11 w-full px-6 text-[14px] sm:w-auto">
                      Get Started
                    </Button>
                  </Link>
                  <Link
                    to="/login"
                    className="inline-flex h-11 items-center justify-center rounded-[6px] px-5 text-[14px] font-medium text-text-secondary transition-colors hover:bg-hover hover:text-text-primary"
                  >
                    Sign In
                  </Link>
                </>
              )}
            </div>
          </Reveal>
        </section>
      </main>

      {/* Section 7: Footer */}
      <footer className="border-t border-border bg-background">
        <div className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2 lg:col-span-2">
              <Link to="/" className="inline-flex items-center gap-2.5">
                <TaskFlowLogo size={24} />
                <span className="text-[15px] font-semibold tracking-[-0.02em] text-text-primary">
                  TaskFlow
                </span>
              </Link>
              <p className="mt-3 max-w-[320px] text-[13px] leading-[1.6] text-text-secondary">
                Organize projects, assign tasks, and track progress in one calm,
                focused workspace.
              </p>
            </div>

            <div>
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.05em] text-text-primary">
                Product
              </h3>
              <ul className="mt-3 space-y-2 text-[13px] text-text-secondary">
                <li>
                  <a
                    href="#features"
                    className="transition-colors hover:text-text-primary"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#how-it-works"
                    className="transition-colors hover:text-text-primary"
                  >
                    How It Works
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="transition-colors hover:text-text-primary"
                  >
                    About
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.05em] text-text-primary">
                Resources
              </h3>
              <ul className="mt-3 space-y-2 text-[13px] text-text-secondary">
                <li>
                  <a
                    href="https://github.com/Atharv-Tingane/Backend_Rev"
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-text-primary"
                  >
                    GitHub Repository
                  </a>
                </li>
                <li>
                  <span
                    className="text-text-tertiary"
                    title="Privacy Policy page has not been created yet"
                  >
                    Privacy Policy (Not yet published)
                  </span>
                </li>
                <li>
                  <span
                    className="text-text-tertiary"
                    title="Terms of Service page has not been created yet"
                  >
                    Terms of Service (Not yet published)
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-[12px] text-text-tertiary sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; {CURRENT_YEAR} TaskFlow. All rights reserved.</p>
            <p>Built with React, Vite, Express, and MongoDB.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Landing
