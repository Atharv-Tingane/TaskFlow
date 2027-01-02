import { useState } from "react"
import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import PageHeader from "../../components/common/PageHeader"
import Avatar from "../../components/ui/Avatar"
import Button from "../../components/ui/Button"
import ErrorMessage from "../../components/ui/ErrorMessage"
import Input from "../../components/ui/Input"
import {
  CheckIcon,
  EyeIcon,
  EyeOffIcon,
  LogoutIcon,
} from "../../components/ui/Icons"
import { useAuth } from "../../hooks/useAuth"
import { extractApiError } from "../../services/api"
import {
  changePassword,
  updateAccountDetails,
} from "../../services/authService"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Profile() {
  const navigate = useNavigate()
  const { user, updateUser, logout } = useAuth()

  // Account details form
  const [fullName, setFullName] = useState(user?.fullName || "")
  const [email, setEmail] = useState(user?.email || "")
  const [accountErrors, setAccountErrors] = useState({})
  const [accountApiError, setAccountApiError] = useState("")
  const [savingAccount, setSavingAccount] = useState(false)

  // Change password form
  const [oldPassword, setOldPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showOld, setShowOld] = useState(false)
  const [showNew, setShowNew] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [passwordErrors, setPasswordErrors] = useState({})
  const [passwordApiError, setPasswordApiError] = useState("")
  const [savingPassword, setSavingPassword] = useState(false)

  // Copy User ID & Logout state
  const [copiedId, setCopiedId] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)

  const accountUnchanged =
    fullName.trim() === (user?.fullName || "") &&
    email.trim().toLowerCase() === (user?.email || "").toLowerCase()

  async function handleCopyId() {
    if (!user?._id) return
    try {
      await navigator.clipboard.writeText(user._id)
      setCopiedId(true)
      toast.success("User ID copied.")
      setTimeout(() => setCopiedId(false), 2000)
    } catch {
      toast.error("Could not copy User ID.")
    }
  }

  async function handleAccountSubmit(event) {
    event.preventDefault()
    setAccountApiError("")

    const nextErrors = {}
    if (!fullName.trim()) {
      nextErrors.fullName = "Full name is required."
    }
    if (!email.trim()) {
      nextErrors.email = "Email address is required."
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = "Enter a valid email address."
    }

    if (Object.keys(nextErrors).length > 0) {
      setAccountErrors(nextErrors)
      return
    }

    setAccountErrors({})
    setSavingAccount(true)

    try {
      const updated = await updateAccountDetails({ fullName, email })
      updateUser(updated)
      setFullName(updated.fullName || "")
      setEmail(updated.email || "")
      toast.success("Account details updated.")
    } catch (err) {
      setAccountApiError(
        extractApiError(err, "Could not update account details.")
      )
    } finally {
      setSavingAccount(false)
    }
  }

  async function handlePasswordSubmit(event) {
    event.preventDefault()
    setPasswordApiError("")

    const nextErrors = {}
    if (!oldPassword) {
      nextErrors.oldPassword = "Current password is required."
    }
    if (!newPassword) {
      nextErrors.newPassword = "New password is required."
    } else if (newPassword.length < 6) {
      nextErrors.newPassword = "New password must be at least 6 characters."
    } else if (newPassword === oldPassword) {
      nextErrors.newPassword = "New password must differ from current password."
    }
    if (!confirmPassword) {
      nextErrors.confirmPassword = "Please confirm your new password."
    } else if (newPassword !== confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match."
    }

    if (Object.keys(nextErrors).length > 0) {
      setPasswordErrors(nextErrors)
      return
    }

    setPasswordErrors({})
    setSavingPassword(true)

    try {
      await changePassword({ oldPassword, newPassword })
      setOldPassword("")
      setNewPassword("")
      setConfirmPassword("")
      toast.success("Password changed successfully.")
    } catch (err) {
      setPasswordApiError(
        extractApiError(err, "Could not change password.")
      )
    } finally {
      setSavingPassword(false)
    }
  }

  async function handleLogout() {
    setLoggingOut(true)
    try {
      await logout()
      toast.success("Signed out.")
      navigate("/login", { replace: true })
    } catch (err) {
      toast.error(extractApiError(err, "Could not sign out."))
      setLoggingOut(false)
    }
  }

  return (
    <div className="max-w-[760px] space-y-6">
      <PageHeader
        title="Profile"
        description="Manage your account details, password, and session."
      />

      {/* Profile Overview */}
      <section className="rounded-[8px] border border-border bg-surface p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <Avatar
              name={user?.fullName || user?.username || "User"}
              src={user?.avatar || ""}
              size="lg"
            />
            <div className="min-w-0">
              <h2 className="truncate text-[17px] font-semibold leading-[22px] text-text-primary">
                {user?.fullName || "Account"}
              </h2>
              <p className="mt-0.5 truncate text-[13px] text-text-secondary">
                {user?.username ? `@${user.username}` : ""}
                {user?.username && user?.email ? " · " : ""}
                {user?.email || ""}
              </p>
            </div>
          </div>
        </div>

        {/* Shareable User ID for adding to projects */}
        {user?._id && (
          <div className="mt-5 flex flex-col gap-2 rounded-[6px] border border-border-subtle bg-subtle px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-[0.04em] text-text-secondary">
                User ID (share to join projects)
              </p>
              <p className="mt-0.5 truncate font-mono text-[12px] text-text-primary">
                {user._id}
              </p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleCopyId}
              className="w-fit"
            >
              {copiedId ? (
                <>
                  <CheckIcon size={14} className="text-success" />
                  Copied
                </>
              ) : (
                "Copy ID"
              )}
            </Button>
          </div>
        )}
      </section>

      {/* Update Account Details */}
      <section className="rounded-[8px] border border-border bg-surface p-5 sm:p-6">
        <div className="mb-5">
          <h2 className="text-[15px] font-semibold text-text-primary">
            Account details
          </h2>
          <p className="mt-0.5 text-[13px] text-text-secondary">
            Update the name and email address associated with your account.
          </p>
        </div>

        <form onSubmit={handleAccountSubmit} noValidate className="space-y-4">
          {accountApiError && (
            <ErrorMessage title="Update failed" message={accountApiError} />
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="Full name"
              name="fullName"
              value={fullName}
              onChange={(event) => {
                setFullName(event.target.value)
                if (accountErrors.fullName) {
                  setAccountErrors((prev) => ({ ...prev, fullName: undefined }))
                }
                if (accountApiError) setAccountApiError("")
              }}
              error={accountErrors.fullName}
              required
            />

            <Input
              label="Username"
              name="username"
              value={user?.username || ""}
              disabled
              hint="Username cannot be changed."
            />
          </div>

          <Input
            label="Email address"
            name="email"
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              if (accountErrors.email) {
                setAccountErrors((prev) => ({ ...prev, email: undefined }))
              }
              if (accountApiError) setAccountApiError("")
            }}
            error={accountErrors.email}
            required
          />

          <div className="flex justify-end border-t border-border-subtle pt-4">
            <Button
              type="submit"
              disabled={accountUnchanged}
              loading={savingAccount}
            >
              Save changes
            </Button>
          </div>
        </form>
      </section>

      {/* Change Password */}
      <section className="rounded-[8px] border border-border bg-surface p-5 sm:p-6">
        <div className="mb-5">
          <h2 className="text-[15px] font-semibold text-text-primary">
            Change password
          </h2>
          <p className="mt-0.5 text-[13px] text-text-secondary">
            Use a strong password with at least 6 characters.
          </p>
        </div>

        <form onSubmit={handlePasswordSubmit} noValidate className="space-y-4">
          {passwordApiError && (
            <ErrorMessage
              title="Password change failed"
              message={passwordApiError}
            />
          )}

          <Input
            label="Current password"
            name="oldPassword"
            type={showOld ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter current password"
            value={oldPassword}
            onChange={(event) => {
              setOldPassword(event.target.value)
              if (passwordErrors.oldPassword) {
                setPasswordErrors((prev) => ({
                  ...prev,
                  oldPassword: undefined,
                }))
              }
              if (passwordApiError) setPasswordApiError("")
            }}
            error={passwordErrors.oldPassword}
            required
            rightSlot={
              <button
                type="button"
                onClick={() => setShowOld((prev) => !prev)}
                aria-label={showOld ? "Hide password" : "Show password"}
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[4px] text-text-secondary transition-colors hover:bg-hover hover:text-text-primary"
              >
                {showOld ? <EyeOffIcon size={15} /> : <EyeIcon size={15} />}
              </button>
            }
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="New password"
              name="newPassword"
              type={showNew ? "text" : "password"}
              autoComplete="new-password"
              placeholder="At least 6 characters"
              value={newPassword}
              onChange={(event) => {
                setNewPassword(event.target.value)
                if (passwordErrors.newPassword) {
                  setPasswordErrors((prev) => ({
                    ...prev,
                    newPassword: undefined,
                  }))
                }
                if (passwordApiError) setPasswordApiError("")
              }}
              error={passwordErrors.newPassword}
              required
              rightSlot={
                <button
                  type="button"
                  onClick={() => setShowNew((prev) => !prev)}
                  aria-label={showNew ? "Hide password" : "Show password"}
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[4px] text-text-secondary transition-colors hover:bg-hover hover:text-text-primary"
                >
                  {showNew ? <EyeOffIcon size={15} /> : <EyeIcon size={15} />}
                </button>
              }
            />

            <Input
              label="Confirm new password"
              name="confirmPassword"
              type={showConfirm ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Re-enter new password"
              value={confirmPassword}
              onChange={(event) => {
                setConfirmPassword(event.target.value)
                if (passwordErrors.confirmPassword) {
                  setPasswordErrors((prev) => ({
                    ...prev,
                    confirmPassword: undefined,
                  }))
                }
                if (passwordApiError) setPasswordApiError("")
              }}
              error={passwordErrors.confirmPassword}
              required
              rightSlot={
                <button
                  type="button"
                  onClick={() => setShowConfirm((prev) => !prev)}
                  aria-label={showConfirm ? "Hide password" : "Show password"}
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[4px] text-text-secondary transition-colors hover:bg-hover hover:text-text-primary"
                >
                  {showConfirm ? (
                    <EyeOffIcon size={15} />
                  ) : (
                    <EyeIcon size={15} />
                  )}
                </button>
              }
            />
          </div>

          <div className="flex justify-end border-t border-border-subtle pt-4">
            <Button type="submit" loading={savingPassword}>
              Update password
            </Button>
          </div>
        </form>
      </section>

      {/* Session / Sign out */}
      <section className="flex flex-col gap-3 rounded-[8px] border border-border bg-surface p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h2 className="text-[15px] font-semibold text-text-primary">
            Sign out
          </h2>
          <p className="mt-0.5 text-[13px] text-text-secondary">
            End your current session on this browser.
          </p>
        </div>

        <Button
          variant="danger-subtle"
          loading={loggingOut}
          onClick={handleLogout}
          className="w-fit"
        >
          <LogoutIcon size={15} />
          Sign out
        </Button>
      </section>
    </div>
  )
}

export default Profile
