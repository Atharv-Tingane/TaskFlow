import { useState } from "react"
import Avatar from "../ui/Avatar"
import Badge from "../ui/Badge"
import Button from "../ui/Button"
import ConfirmationDialog from "../ui/ConfirmationDialog"
import Input from "../ui/Input"
import { TrashIcon, UserPlusIcon } from "../ui/Icons"

const OBJECT_ID_PATTERN = /^[a-f\d]{24}$/i

function resolvePerson(entry, currentUser) {
  if (!entry) return { id: "", name: "Unknown user", subtitle: "" }

  if (typeof entry === "object") {
    return {
      id: entry._id || "",
      name: entry.fullName || entry.username || entry._id || "User",
      subtitle: entry.username ? `@${entry.username}` : entry.email || "",
      avatar: entry.avatar || "",
    }
  }

  const idStr = String(entry)
  if (currentUser && String(currentUser._id) === idStr) {
    return {
      id: idStr,
      name: currentUser.fullName || currentUser.username || "You",
      subtitle: currentUser.username ? `@${currentUser.username}` : idStr,
      avatar: currentUser.avatar || "",
    }
  }

  return {
    id: idStr,
    name: `User ${idStr.slice(-6)}`,
    subtitle: idStr,
    avatar: "",
  }
}

function ProjectMembers({
  owner,
  members = [],
  currentUser,
  isOwner = false,
  onAddMember,
  onRemoveMember,
}) {
  const [userId, setUserId] = useState("")
  const [inputError, setInputError] = useState("")
  const [adding, setAdding] = useState(false)

  const [memberToRemove, setMemberToRemove] = useState(null)
  const [removing, setRemoving] = useState(false)

  const ownerInfo = resolvePerson(owner, currentUser)
  const ownerId = ownerInfo.id

  const memberList = members
    .map((m) => resolvePerson(m, currentUser))
    .filter((m) => m.id && m.id !== ownerId)

  async function handleAddSubmit(event) {
    event.preventDefault()
    const trimmed = userId.trim()

    if (!trimmed) {
      setInputError("User ID is required.")
      return
    }
    if (!OBJECT_ID_PATTERN.test(trimmed)) {
      setInputError("Enter a valid 24-character MongoDB User ID.")
      return
    }
    if (trimmed === ownerId) {
      setInputError("The project owner is already part of this project.")
      return
    }

    setInputError("")
    setAdding(true)
    try {
      await onAddMember?.(trimmed)
      setUserId("")
    } catch (message) {
      setInputError(typeof message === "string" ? message : "Could not add member.")
    } finally {
      setAdding(false)
    }
  }

  async function handleConfirmRemove() {
    if (!memberToRemove) return
    setRemoving(true)
    try {
      await onRemoveMember?.(memberToRemove.id)
      setMemberToRemove(null)
    } finally {
      setRemoving(false)
    }
  }

  return (
    <div className="rounded-[8px] border border-border bg-surface">
      <div className="border-b border-border-subtle px-5 py-3.5">
        <h2 className="text-[15px] font-semibold text-text-primary">
          Members
        </h2>
        <p className="mt-0.5 text-[12px] text-text-secondary">
          {memberList.length + 1}{" "}
          {memberList.length + 1 === 1 ? "person has" : "people have"} access to
          this project.
        </p>
      </div>

      {/* Add member form (owner only) */}
      {isOwner && onAddMember && (
        <form
          onSubmit={handleAddSubmit}
          noValidate
          className="border-b border-border-subtle bg-subtle px-5 py-4"
        >
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start">
            <div className="flex-1">
              <Input
                label="Add member by User ID"
                name="memberUserId"
                placeholder="64f1c2e9b8a1d3..."
                value={userId}
                onChange={(event) => {
                  setUserId(event.target.value)
                  if (inputError) setInputError("")
                }}
                error={inputError}
                hint="Teammates can copy their User ID from their Profile page."
              />
            </div>
            <Button
              type="submit"
              size="md"
              loading={adding}
              className="sm:mt-[26px]"
            >
              <UserPlusIcon size={15} />
              Add Member
            </Button>
          </div>
        </form>
      )}

      {/* Member list */}
      <ul className="divide-y divide-border-subtle">
        {/* Owner row */}
        <li className="flex items-center justify-between gap-3 px-5 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <Avatar name={ownerInfo.name} src={ownerInfo.avatar} size="md" />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="truncate text-[13px] font-medium text-text-primary">
                  {ownerInfo.name}
                </p>
                {currentUser?._id && String(currentUser._id) === ownerId && (
                  <span className="text-[12px] text-text-tertiary">(You)</span>
                )}
              </div>
              <p className="truncate font-mono text-[12px] text-text-secondary">
                {ownerInfo.subtitle}
              </p>
            </div>
          </div>

          <Badge tone="accent">Owner</Badge>
        </li>

        {/* Collaborator rows */}
        {memberList.map((member) => {
          const isCurrent =
            currentUser?._id && String(currentUser._id) === member.id

          return (
            <li
              key={member.id}
              className="flex items-center justify-between gap-3 px-5 py-3"
            >
              <div className="flex min-w-0 items-center gap-3">
                <Avatar name={member.name} src={member.avatar} size="md" />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-[13px] font-medium text-text-primary">
                      {member.name}
                    </p>
                    {isCurrent && (
                      <span className="text-[12px] text-text-tertiary">
                        (You)
                      </span>
                    )}
                  </div>
                  <p className="truncate font-mono text-[12px] text-text-secondary">
                    {member.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <Badge tone="neutral">Member</Badge>
                {isOwner && onRemoveMember && (
                  <button
                    type="button"
                    onClick={() => setMemberToRemove(member)}
                    aria-label={`Remove ${member.name} from project`}
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[6px] text-text-secondary transition-colors hover:bg-danger-bg hover:text-danger"
                  >
                    <TrashIcon size={15} />
                  </button>
                )}
              </div>
            </li>
          )
        })}
      </ul>

      <ConfirmationDialog
        isOpen={Boolean(memberToRemove)}
        onClose={() => setMemberToRemove(null)}
        onConfirm={handleConfirmRemove}
        title="Remove member?"
        description={
          memberToRemove
            ? `Remove ${memberToRemove.name} from this project? They will lose access to its tasks.`
            : ""
        }
        confirmLabel="Remove member"
        loading={removing}
      />
    </div>
  )
}

export default ProjectMembers
