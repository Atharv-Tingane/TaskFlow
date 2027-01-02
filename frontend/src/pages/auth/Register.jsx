import { useState } from "react"
import { Link, Navigate, useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import AuthLayout from "../../layouts/AuthLayout"
import Button from "../../components/ui/Button"
import Input from "../../components/ui/Input"
import ErrorMessage from "../../components/ui/ErrorMessage"
import { EyeIcon, EyeOffIcon } from "../../components/ui/Icons"
import { useAuth } from "../../hooks/useAuth"
import { extractApiError } from "../../services/api"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Register() {
  const navigate = useNavigate()
  const { register, isAuthenticated, isLoading } = useAuth()

  const [form, setForm] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [apiError, setApiError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  if (!isLoading && isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (apiError) setApiError("")
  }

  function validate() {
    const nextErrors = {}

    if (!form.fullName.trim()) {
      nextErrors.fullName = "Full name is required."
    }

    const trimmedUsername = form.username.trim()
    if (!trimmedUsername) {
      nextErrors.username = "Username is required."
    } else if (trimmedUsername.length < 3) {
      nextErrors.username = "Username must be at least 3 characters."
    } else if (/\s/.test(trimmedUsername)) {
      nextErrors.username = "Username cannot contain spaces."
    }

    const trimmedEmail = form.email.trim()
    if (!trimmedEmail) {
      nextErrors.email = "Email address is required."
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = "Enter a valid email address."
    }

    if (!form.password) {
      nextErrors.password = "Password is required."
    } else if (form.password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters."
    }

    if (!form.confirmPassword) {
      nextErrors.confirmPassword = "Please confirm your password."
    } else if (form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match."
    }

    return nextErrors
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setApiError("")

    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setErrors({})
    setSubmitting(true)

    try {
      await register({
        fullName: form.fullName,
        username: form.username,
        email: form.email,
        password: form.password,
      })
      toast.success("Account created. Please sign in.")
      navigate("/login", {
        replace: true,
        state: { email: form.email.trim().toLowerCase() },
      })
    } catch (err) {
      setApiError(
        extractApiError(err, "Could not create account. Please try again.")
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Create account"
      subtitle="Start organizing projects and tasks with TaskFlow."
      footer={
        <p>
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-accent transition-colors hover:text-accent-hover"
          >
            Sign in
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {apiError && (
          <ErrorMessage title="Registration failed" message={apiError} />
        )}

        <Input
          label="Full name"
          name="fullName"
          type="text"
          autoComplete="name"
          placeholder="Enter your full name"
          value={form.fullName}
          onChange={(event) => updateField("fullName", event.target.value)}
          error={errors.fullName}
          required
          autoFocus
        />

        <Input
          label="Username"
          name="username"
          type="text"
          autoComplete="username"
          placeholder="yourname"
          value={form.username}
          onChange={(event) => updateField("username", event.target.value)}
          error={errors.username}
          hint="Lowercase letters and numbers, no spaces"
          required
        />

        <Input
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={(event) => updateField("email", event.target.value)}
          error={errors.email}
          required
        />

        <Input
          label="Password"
          name="password"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          placeholder="At least 6 characters"
          value={form.password}
          onChange={(event) => updateField("password", event.target.value)}
          error={errors.password}
          required
          rightSlot={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[4px] text-text-secondary transition-colors hover:bg-hover hover:text-text-primary"
            >
              {showPassword ? <EyeOffIcon size={15} /> : <EyeIcon size={15} />}
            </button>
          }
        />

        <Input
          label="Confirm password"
          name="confirmPassword"
          type={showConfirmPassword ? "text" : "password"}
          autoComplete="new-password"
          placeholder="Re-enter your password"
          value={form.confirmPassword}
          onChange={(event) =>
            updateField("confirmPassword", event.target.value)
          }
          error={errors.confirmPassword}
          required
          rightSlot={
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={
                showConfirmPassword ? "Hide password" : "Show password"
              }
              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[4px] text-text-secondary transition-colors hover:bg-hover hover:text-text-primary"
            >
              {showConfirmPassword ? (
                <EyeOffIcon size={15} />
              ) : (
                <EyeIcon size={15} />
              )}
            </button>
          }
        />

        <Button
          type="submit"
          loading={submitting}
          className="mt-2 w-full"
        >
          Create account
        </Button>
      </form>
    </AuthLayout>
  )
}

export default Register
