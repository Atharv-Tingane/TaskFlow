import { useState } from "react"
import Avatar, { AvatarGroup } from "../ui/Avatar"
import Badge, { TaskPriorityBadge, TaskStatusBadge } from "../ui/Badge"
import ProjectProgress from "../projects/ProjectProgress"
import {
  CalendarIcon,
  CheckIcon,
  CheckSquareIcon,
  ClockIcon,
  DashboardIcon,
  FolderIcon,
  PlusIcon,
  SearchIcon,
  TaskFlowLogo,
  UserIcon,
  UserPlusIcon,
} from "../ui/Icons"

/* Clearly illustrative preview data used solely to showcase the real TaskFlow UI. */

const SAMPLE_PROJECTS = [
  {
    name: "Semester App",
    description: "Final-year mobile and web capstone covering APIs, UI, and testing.",
    completed: 7,
    total: 10,
    members: [{ name: "Aarav Patel" }, { name: "Maya Chen" }, { name: "Rohan Das" }],
  },
  {
    name: "Portfolio Redesign",
    description: "Refresh typography, case study pages, and responsive breakpoints.",
    completed: 4,
    total: 6,
    members: [{ name: "Aarav Patel" }, { name: "Neha Kulkarni" }],
  },
  {
    name: "Research Sprint",
    description: "Literature notes, dataset cleanup, and weekly advisor review tasks.",
    completed: 5,
    total: 5,
    members: [{ name: "Maya Chen" }, { name: "Daniel Kim" }],
  },
]

const SAMPLE_TASKS = [
  {
    id: "preview-1",
    title: "Finalize authentication middleware tests",
    project: "Semester App",
    dueDate: "Jan 6",
    priority: "high",
    status: "in-progress",
  },
  {
    id: "preview-2",
    title: "Prepare sprint demo slide outline",
    project: "Research Sprint",
    dueDate: "Jan 9",
    priority: "medium",
    status: "todo",
  },
  {
    id: "preview-3",
    title: "Audit mobile navigation spacing",
    project: "Portfolio Redesign",
    dueDate: "Jan 12",
    priority: "low",
    status: "completed",
  },
  {
    id: "preview-4",
    title: "Review database indexing plan",
    project: "Semester App",
    dueDate: "Jan 15",
    priority: "medium",
    status: "todo",
  },
]

export function DashboardPreview() {
  return (
    <div
      role="img"
      aria-label="Preview of the TaskFlow dashboard showing workspace statistics, recent projects, and task list with sample data"
      className="overflow-hidden rounded-[12px] border border-border bg-background"
      style={{ boxShadow: "var(--shadow-modal)" }}
    >
      {/* Subtle window chrome */}
      <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
        </div>
        <span className="text-[11px] font-medium text-text-tertiary">
          TaskFlow · Sample workspace preview
        </span>
        <div className="w-10" aria-hidden="true" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr]">
        {/* Mini sidebar */}
        <div
          aria-hidden="true"
          className="hidden flex-col border-r border-border bg-sidebar p-4 lg:flex"
        >
          <div className="mb-6 flex items-center gap-2 px-1.5">
            <TaskFlowLogo size={22} />
            <span className="text-[14px] font-semibold tracking-[-0.02em] text-text-primary">
              TaskFlow
            </span>
          </div>

          <div className="flex-1 space-y-1">
            {[
              { label: "Dashboard", icon: DashboardIcon, active: true },
              { label: "Projects", icon: FolderIcon, active: false },
              { label: "My Tasks", icon: CheckSquareIcon, active: false },
              { label: "Profile", icon: UserIcon, active: false },
            ].map(({ label, icon: Icon, active }) => (
              <div
                key={label}
                className={`flex items-center gap-2 rounded-[6px] border px-2.5 py-1.5 text-[12px] font-medium ${
                  active
                    ? "border-border bg-surface text-text-primary"
                    : "border-transparent text-text-secondary"
                }`}
              >
                <Icon
                  size={14}
                  className={active ? "text-accent" : "text-text-secondary"}
                />
                <span>{label}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 border-t border-border pt-3.5 px-1">
            <Avatar name="Aarav Patel" size="sm" />
            <div className="min-w-0">
              <p className="truncate text-[12px] font-medium text-text-primary">
                Aarav Patel
              </p>
              <p className="truncate text-[11px] text-text-secondary">
                @aarav
              </p>
            </div>
          </div>
        </div>

        {/* Main preview content */}
        <div className="space-y-5 p-4 sm:p-6">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[18px] font-semibold leading-[22px] tracking-[-0.02em] text-text-primary sm:text-[20px]">
                Dashboard
              </p>
              <p className="mt-0.5 text-[12px] text-text-secondary">
                Track your projects, tasks, and progress in one place.
              </p>
            </div>
            <div className="inline-flex h-8 items-center gap-1.5 rounded-[6px] bg-accent px-3 text-[12px] font-medium text-white">
              <PlusIcon size={13} />
              Create Project
            </div>
          </div>

          {/* 4-cell overview strip */}
          <div className="grid grid-cols-2 overflow-hidden rounded-[8px] border border-border bg-surface sm:grid-cols-4">
            {[
              { label: "Total Projects", value: "3", icon: FolderIcon, color: "text-text-secondary" },
              { label: "Total Tasks", value: "21", icon: CheckSquareIcon, color: "text-text-secondary" },
              { label: "In Progress", value: "6", icon: ClockIcon, color: "text-accent" },
              { label: "Completed", value: "12", icon: CheckSquareIcon, color: "text-success" },
            ].map(({ label, value, icon: Icon, color }, idx) => (
              <div
                key={label}
                className={`px-3.5 py-3 ${
                  idx % 2 === 1 ? "border-l border-border-subtle" : ""
                } ${
                  idx >= 2 ? "border-t border-border-subtle sm:border-t-0" : ""
                } ${idx === 2 ? "sm:border-l sm:border-border-subtle" : ""}`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className="text-[11px] font-medium text-text-secondary">
                    {label}
                  </span>
                  <Icon size={13} className={color} />
                </div>
                <p className="mt-1.5 text-[22px] font-semibold leading-none tabular-nums text-text-primary">
                  {value}
                </p>
              </div>
            ))}
          </div>

          {/* Recent Projects */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {SAMPLE_PROJECTS.map((project) => (
              <div
                key={project.name}
                className="flex flex-col rounded-[8px] border border-border bg-surface p-3.5"
              >
                <p className="text-[13px] font-semibold text-text-primary">
                  {project.name}
                </p>
                <p className="mt-1 line-clamp-2 text-[11px] leading-[16px] text-text-secondary">
                  {project.description}
                </p>
                <ProjectProgress
                  completed={project.completed}
                  total={project.total}
                  className="mt-3.5"
                />
                <div className="mt-3 flex items-center justify-between border-t border-border-subtle pt-2.5">
                  <AvatarGroup users={project.members} max={3} size="xs" />
                  <span className="text-[11px] font-medium text-accent">
                    Open
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Compact task list */}
          <div className="overflow-hidden rounded-[8px] border border-border bg-surface">
            <div className="hidden border-b border-border-subtle bg-subtle px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.05em] text-text-secondary sm:grid sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_80px_96px] sm:gap-3">
              <span>Task</span>
              <span>Project</span>
              <span>Priority</span>
              <span>Status</span>
            </div>
            {SAMPLE_TASKS.slice(0, 3).map((task) => {
              const done = task.status === "completed"
              return (
                <div
                  key={task.id}
                  className="flex flex-col gap-1.5 border-b border-border-subtle px-3.5 py-2.5 last:border-b-0 sm:grid sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_80px_96px] sm:items-center sm:gap-3"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] border ${
                        done
                          ? "border-success bg-success text-white"
                          : "border-border-strong bg-surface"
                      }`}
                    >
                      {done && <CheckIcon size={10} strokeWidth={2.5} />}
                    </span>
                    <span
                      className={`truncate text-[12px] font-medium ${
                        done
                          ? "text-text-tertiary line-through"
                          : "text-text-primary"
                      }`}
                    >
                      {task.title}
                    </span>
                  </div>
                  <span className="hidden truncate text-[12px] text-text-secondary sm:block">
                    {task.project}
                  </span>
                  <div className="flex items-center gap-2 pl-6 sm:contents sm:pl-0">
                    <TaskPriorityBadge priority={task.priority} />
                    <TaskStatusBadge status={task.status} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export function ProjectsPreview() {
  return (
    <div
      aria-label="Preview of TaskFlow project management cards"
      className="rounded-[12px] border border-border bg-background p-4 sm:p-6"
    >
      <div className="mb-4 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex h-8 w-full max-w-[230px] items-center justify-between rounded-[6px] border border-border bg-surface px-2.5 text-[12px] text-text-tertiary">
          <span>Search projects...</span>
          <SearchIcon size={13} />
        </div>
        <div className="inline-flex w-fit items-center rounded-[6px] border border-border bg-subtle p-0.5 text-[11px] font-medium">
          <span className="rounded-[4px] border border-border bg-surface px-2.5 py-1 text-text-primary">
            All
          </span>
          <span className="px-2.5 py-1 text-text-secondary">Owned by me</span>
          <span className="px-2.5 py-1 text-text-secondary">Shared</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {SAMPLE_PROJECTS.slice(0, 2).map((project) => (
          <div
            key={project.name}
            className="flex flex-col rounded-[8px] border border-border bg-surface p-4"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-[14px] font-semibold text-text-primary">
                {project.name}
              </p>
              <Badge tone="accent">Owner</Badge>
            </div>
            <p className="mt-1.5 text-[12px] leading-[18px] text-text-secondary">
              {project.description}
            </p>
            <ProjectProgress
              completed={project.completed}
              total={project.total}
              className="mt-4"
            />
            <div className="mt-3.5 flex items-center justify-between border-t border-border-subtle pt-3">
              <AvatarGroup users={project.members} max={3} size="xs" />
              <span className="text-[12px] font-medium text-accent">Open</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function TasksPreview() {
  const [tasks, setTasks] = useState(SAMPLE_TASKS)

  function toggleTask(taskId) {
    setTasks((prev) =>
      prev.map((item) =>
        item.id === taskId
          ? {
              ...item,
              status: item.status === "completed" ? "todo" : "completed",
            }
          : item
      )
    )
  }

  return (
    <div
      aria-label="Interactive preview of TaskFlow task management"
      className="rounded-[12px] border border-border bg-background p-4 sm:p-6"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center rounded-[6px] border border-border bg-subtle p-0.5 text-[11px] font-medium">
          <span className="rounded-[4px] border border-border bg-surface px-2.5 py-1 text-text-primary">
            All Tasks
          </span>
          <span className="px-2.5 py-1 text-text-secondary">
            Assigned to Me
          </span>
        </div>
        <span className="text-[11px] text-text-tertiary">
          Click a checkbox to try it
        </span>
      </div>

      <div className="overflow-hidden rounded-[8px] border border-border bg-surface">
        {tasks.map((task) => {
          const done = task.status === "completed"
          return (
            <div
              key={task.id}
              className="flex flex-col gap-2 border-b border-border-subtle px-4 py-3 last:border-b-0 sm:grid sm:grid-cols-[minmax(0,1.8fr)_88px_82px_102px] sm:items-center sm:gap-3"
            >
              <button
                type="button"
                onClick={() => toggleTask(task.id)}
                className="flex min-w-0 cursor-pointer items-center gap-2.5 text-left"
              >
                <span
                  className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border transition-colors ${
                    done
                      ? "border-success bg-success text-white"
                      : "border-border-strong bg-surface hover:border-accent"
                  }`}
                >
                  {done && <CheckIcon size={11} strokeWidth={2.5} />}
                </span>
                <span
                  className={`truncate text-[13px] font-medium ${
                    done
                      ? "text-text-tertiary line-through"
                      : "text-text-primary"
                  }`}
                >
                  {task.title}
                </span>
              </button>

              <div className="flex flex-wrap items-center gap-2 pl-6 sm:contents sm:pl-0">
                <span className="inline-flex items-center gap-1 text-[12px] tabular-nums text-text-secondary">
                  <CalendarIcon size={12} />
                  {task.dueDate}
                </span>
                <TaskPriorityBadge priority={task.priority} />
                <TaskStatusBadge status={task.status} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function CollaborationPreview() {
  const members = [
    { name: "Aarav Patel", handle: "@aarav", role: "Owner", tone: "accent" },
    { name: "Maya Chen", handle: "@maya", role: "Member", tone: "neutral" },
    { name: "Rohan Das", handle: "@rohan", role: "Member", tone: "neutral" },
  ]

  return (
    <div className="overflow-hidden rounded-[8px] border border-border bg-surface">
      <div className="flex items-center justify-between border-b border-border-subtle px-4 py-2.5">
        <span className="text-[12px] font-semibold text-text-primary">
          Members
        </span>
        <span className="inline-flex items-center gap-1 rounded-[5px] bg-accent px-2 py-1 text-[11px] font-medium text-white">
          <UserPlusIcon size={12} />
          Add Member
        </span>
      </div>
      <div className="divide-y divide-border-subtle">
        {members.map((member) => (
          <div
            key={member.handle}
            className="flex items-center justify-between gap-3 px-4 py-2.5"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <Avatar name={member.name} size="sm" />
              <div className="min-w-0">
                <p className="truncate text-[12px] font-medium text-text-primary">
                  {member.name}
                </p>
                <p className="truncate text-[11px] text-text-secondary">
                  {member.handle}
                </p>
              </div>
            </div>
            <Badge tone={member.tone}>{member.role}</Badge>
          </div>
        ))}
      </div>
    </div>
  )
}
