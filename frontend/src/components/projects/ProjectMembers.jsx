import { useState } from "react"
import Avatar from "../ui/Avatar"
import Badge from "../ui/Badge"
import Button from "../ui/Button"
import ConfirmationDialog from "../ui/ConfirmationDialog"
import AddMemberModal from "./AddMemberModal"
import { TrashIcon, UserPlusIcon } from "../ui/Icons"

function resolvePerson(entry, currentUser, knownUsersById = {}) {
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

  const known = knownUsersById[idStr]
  if (known) {
    return {
      id: idStr,
      name: known.fullName || known.username || idStr,
      subtitle: known.username
        ? `@${known.username}${known.email ? ` · ${known.email}` : ""}`
        : known.email || idStr,
      avatar: known.avatar || "",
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
  knownUsersById = {},
  isOwner = false,
  onAddMember,
  onRemoveMember,
}) {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [memberToRemove, setMemberToRemove] = useState(null)
  const [removing, setRemoving] = useState(false)

  const ownerInfo = resolvePerson(owner, currentUser, knownUsersById)
  const ownerId = ownerInfo.id

  const memberList = members
    .map((m) => resolvePerson(m, currentUser, knownUsersById))
    .filter((m) => m.id && m.id !== ownerId)

  const existingMemberIds = memberList.map((m) => m.id)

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
      <div className="flex flex-col gap-3 border-b border-border-subtle px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-[15px] font-semibold text-text-primary">
            Members
          </h2>
          <p className="mt-0.5 text-[12px] text-text-secondary">
            {memberList.length + 1}{" "}
            {memberList.length + 1 === 1 ? "person has" : "people have"} access
            to this project.
          </p>
        </div>

        {isOwner && onAddMember && (
          <Button
            size="sm"
            onClick={() => setIsAddModalOpen(true)}
            className="w-fit"
          >
            <UserPlusIcon size={14} />
            Add Member
          </Button>
        )}
      </div>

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
              <p className="truncate text-[12px] text-text-secondary">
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
                  <p className="truncate text-[12px] text-text-secondary">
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

      {/* Add Members Search Modal */}
      {isOwner && onAddMember && (
        <AddMemberModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          ownerId={ownerId}
          existingMemberIds={existingMemberIds}
          onAddMember={onAddMember}
        />
      )}

      {/* Remove Member Confirmation */}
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
