import { useState } from "react"
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import AuthLayout from "../../layouts/AuthLayout"
import Button from "../../components/ui/Button"
import Input from "../../components/ui/Input"
import ErrorMessage from "../../components/ui/ErrorMessage"
import { EyeIcon, EyeOffIcon } from "../../components/ui/Icons"
import { useAuth } from "../../hooks/useAuth"
import { extractApiError } from "../../services/api"

function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login, isAuthenticated, isLoading } = useAuth()

  const initialEmail = location.state?.email || ""
  const redirectPath = location.state?.from?.pathname || "/dashboard"

  const [identifier, setIdentifier] = useState(initialEmail)
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [apiError, setApiError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  if (!isLoading && isAuthenticated) {
    return <Navigate to={redirectPath} replace />
  }

  function validate() {
    const nextErrors = {}

    if (!identifier.trim()) {
      nextErrors.identifier = "Email or username is required."
    }
    if (!password) {
      nextErrors.password = "Password is required."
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
      await login({ identifier, password })
      toast.success("Signed in successfully.")
      navigate(redirectPath, { replace: true })
    } catch (err) {
      setApiError(
        extractApiError(err, "Invalid credentials. Please try again.")
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Sign in"
      subtitle="Enter your email or username to access your workspace."
      footer={
        <p>
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            className="font-medium text-accent transition-colors hover:text-accent-hover"
          >
            Create one
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {apiError && <ErrorMessage title="Sign in failed" message={apiError} />}

        <Input
          label="Email or username"
          name="identifier"
          type="text"
          autoComplete="username"
          placeholder="you@example.com"
          value={identifier}
          onChange={(event) => {
            setIdentifier(event.target.value)
            if (errors.identifier) {
              setErrors((prev) => ({ ...prev, identifier: undefined }))
            }
            if (apiError) setApiError("")
          }}
          error={errors.identifier}
          required
          autoFocus={!initialEmail}
        />

        <Input
          label="Password"
          name="password"
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value)
            if (errors.password) {
              setErrors((prev) => ({ ...prev, password: undefined }))
            }
            if (apiError) setApiError("")
          }}
          error={errors.password}
          required
          autoFocus={Boolean(initialEmail)}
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

        <Button
          type="submit"
          loading={submitting}
          className="mt-2 w-full"
        >
          Sign in
        </Button>
      </form>
    </AuthLayout>
  )
}

export default Login
