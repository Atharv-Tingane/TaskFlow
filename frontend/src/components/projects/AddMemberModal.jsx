import { useEffect, useRef, useState } from "react"
import Avatar from "../ui/Avatar"
import Badge from "../ui/Badge"
import Button from "../ui/Button"
import ErrorMessage from "../ui/ErrorMessage"
import Input from "../ui/Input"
import Modal from "../ui/Modal"
import { SearchIcon, UserPlusIcon } from "../ui/Icons"
import { extractApiError } from "../../services/api"
import { searchUsers } from "../../services/authService"

function toFriendlyMemberError(error, fallback) {
  const status = error?.response?.status
  if (!error?.response) {
    return "Unable to reach the server. Please check your connection and try again."
  }
  if (status === 403) {
    return "Only the project owner can add members."
  }
  if (status === 404) {
    return "The selected user or project could not be found."
  }
  if (status === 409) {
    return "This user is already a member of the project."
  }
  if (status === 400) {
    const raw = extractApiError(error, fallback)
    return /objectid|cast|mongoose/i.test(raw) ? fallback : raw
  }
  return fallback
}

function AddMemberModal({
  isOpen,
  onClose,
  ownerId,
  existingMemberIds = [],
  onAddMember,
}) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState([])
  const [searching, setSearching] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const [searchError, setSearchError] = useState("")
  const [addingUserId, setAddingUserId] = useState(null)
  const [retryCount, setRetryCount] = useState(0)

  const requestSeqRef = useRef(0)

  const trimmedQuery = query.trim()
  const memberIdSet = new Set(existingMemberIds.map((id) => String(id)))

  // Reset modal state when closed
  function handleClose() {
    if (addingUserId) return
    setQuery("")
    setResults([])
    setSearching(false)
    setHasSearched(false)
    setSearchError("")
    onClose?.()
  }

  // Debounced user search (200ms) with AbortController cancellation
  useEffect(() => {
    if (!isOpen || !trimmedQuery) return

    const controller = new AbortController()
    const requestId = ++requestSeqRef.current

    const timer = window.setTimeout(async () => {
      setSearching(true)
      setSearchError("")
      try {
        const users = await searchUsers(trimmedQuery, {
          signal: controller.signal,
        })
        if (requestId === requestSeqRef.current) {
          setResults(users)
          setHasSearched(true)
        }
      } catch (err) {
        if (err?.name === "CanceledError" || err?.code === "ERR_CANCELED") {
          return
        }
        if (requestId === requestSeqRef.current) {
          setResults([])
          setHasSearched(true)
          setSearchError(
            toFriendlyMemberError(
              err,
              err?.code === "ECONNABORTED"
                ? "Search timed out. Please check your backend connection and try again."
                : "Unable to search users right now. Please try again."
            )
          )
        }
      } finally {
        if (requestId === requestSeqRef.current) {
          setSearching(false)
        }
      }
    }, 200)

    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [isOpen, trimmedQuery, retryCount])

  async function handleSelectAdd(selectedUser) {
    setAddingUserId(selectedUser._id)
    try {
      await onAddMember?.(selectedUser)
      handleClose()
    } catch (err) {
      setSearchError(
        toFriendlyMemberError(err, "Could not add this user to the project.")
      )
    } finally {
      setAddingUserId(null)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Add Members"
      description="Search for registered TaskFlow users by username or email."
      maxWidth="max-w-[500px]"
    >
      <div className="space-y-4">
        <Input
          label="Search users"
          name="memberSearch"
          type="search"
          placeholder="Search by username or email..."
          value={query}
          onChange={(event) => {
            const next = event.target.value
            setQuery(next)
            setSearchError("")
            if (!next.trim()) {
              setResults([])
              setHasSearched(false)
              setSearching(false)
            }
          }}
          autoFocus
          rightSlot={
            searching ? (
              <span
                aria-hidden="true"
                className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-accent border-t-transparent"
              />
            ) : (
              <SearchIcon size={14} className="text-text-tertiary" />
            )
          }
        />

        {searchError && (
          <ErrorMessage
            title="Could not complete request"
            message={searchError}
            onRetry={
              trimmedQuery
                ? () => setRetryCount((count) => count + 1)
                : undefined
            }
          />
        )}

        {/* States & Search Results */}
        {!trimmedQuery ? (
          <div className="rounded-[8px] border border-dashed border-border bg-subtle px-4 py-8 text-center">
            <p className="text-[13px] text-text-secondary">
              Enter a username or email address to find existing TaskFlow users.
            </p>
          </div>
        ) : searching && results.length === 0 ? (
          <div
            role="status"
            aria-label="Searching users"
            className="rounded-[8px] border border-border bg-subtle px-4 py-8 text-center"
          >
            <p className="text-[13px] text-text-secondary">Searching users…</p>
          </div>
        ) : hasSearched && !searchError && results.length === 0 ? (
          <div className="rounded-[8px] border border-dashed border-border bg-subtle px-4 py-8 text-center">
            <p className="text-[13px] font-medium text-text-primary">
              No matching users found
            </p>
            <p className="mt-1 text-[12px] text-text-secondary">
              Try a different username or email address.
            </p>
          </div>
        ) : results.length > 0 ? (
          <ul
            aria-label="Matching users"
            className="divide-y divide-border-subtle overflow-hidden rounded-[8px] border border-border bg-surface"
          >
            {results.map((resultUser) => {
              const id = String(resultUser._id)
              const isOwnerRow = ownerId && String(ownerId) === id
              const isAlreadyMember = memberIdSet.has(id)
              const isAddingThis = addingUserId === resultUser._id

              return (
                <li
                  key={id}
                  className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar
                      name={resultUser.fullName || resultUser.username}
                      src={resultUser.avatar || ""}
                      size="md"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-medium text-text-primary">
                        {resultUser.fullName || resultUser.username}
                      </p>
                      <p className="truncate text-[12px] text-text-secondary">
                        @{resultUser.username} · {resultUser.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center justify-end">
                    {isOwnerRow ? (
                      <Badge tone="accent">Owner</Badge>
                    ) : isAlreadyMember ? (
                      <Badge tone="neutral">Already added</Badge>
                    ) : (
                      <Button
                        size="sm"
                        loading={isAddingThis}
                        disabled={Boolean(addingUserId) && !isAddingThis}
                        onClick={() => handleSelectAdd(resultUser)}
                      >
                        <UserPlusIcon size={14} />
                        Add
                      </Button>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        ) : null}
      </div>
    </Modal>
  )
}

export default AddMemberModal
