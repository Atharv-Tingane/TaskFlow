import { Link } from "react-router-dom"
import { AvatarGroup } from "../ui/Avatar"
import { ChevronRightIcon } from "../ui/Icons"
import ProjectProgress from "./ProjectProgress"

function ProjectCard({ project }) {
  const {
    _id,
    name,
    description,
    coverImage,
    members = [],
    completedTasks = 0,
    totalTasks = 0,
  } = project

  const hasUserObjects =
    members.length > 0 && typeof members[0] === "object" && members[0] !== null
  const memberCount = members.length

  return (
    <article className="group flex flex-col overflow-hidden rounded-[8px] border border-border bg-surface transition-colors hover:border-border-strong">
      {coverImage && (
        <Link to={`/projects/${_id}`} className="block border-b border-border-subtle">
          <img
            src={coverImage}
            alt={`${name} cover`}
            className="h-28 w-full object-cover"
          />
        </Link>
      )}

      <div className="flex flex-1 flex-col p-5">
        <div className="flex-1">
          <Link
            to={`/projects/${_id}`}
            className="block text-[15px] font-semibold leading-[20px] tracking-[-0.01em] text-text-primary transition-colors group-hover:text-accent"
          >
            {name}
          </Link>
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-[19px] text-text-secondary">
            {description || "No description provided."}
          </p>
        </div>

        <ProjectProgress
          completed={completedTasks}
          total={totalTasks}
          className="mt-5"
        />

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-border-subtle pt-3.5">
          <div className="min-w-0">
            {hasUserObjects ? (
              <AvatarGroup users={members} max={3} size="xs" />
            ) : (
              <span className="text-[12px] text-text-secondary">
                {memberCount === 0
                  ? "Just you"
                  : `${memberCount} ${memberCount === 1 ? "member" : "members"}`}
              </span>
            )}
          </div>

          <Link
            to={`/projects/${_id}`}
            className="inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-accent transition-colors hover:text-accent-hover"
          >
            Open
            <ChevronRightIcon size={14} />
          </Link>
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
