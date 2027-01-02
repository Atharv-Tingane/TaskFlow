import { useState } from "react"
import Button from "../ui/Button"
import Input from "../ui/Input"
import Textarea from "../ui/Textarea"

function ProjectForm({
  initialValues = { name: "", description: "" },
  submitLabel = "Create Project",
  submitting = false,
  onSubmit,
  onCancel,
}) {
  const [name, setName] = useState(initialValues.name || "")
  const [description, setDescription] = useState(initialValues.description || "")
  const [errors, setErrors] = useState({})

  function handleSubmit(event) {
    event.preventDefault()

    const trimmedName = name.trim()
    const nextErrors = {}

    if (!trimmedName) {
      nextErrors.name = "Project name is required."
    } else if (trimmedName.length > 100) {
      nextErrors.name = "Project name cannot exceed 100 characters."
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setErrors({})
    onSubmit?.({
      name: trimmedName,
      description: description.trim(),
    })
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <Input
        label="Project name"
        name="name"
        placeholder="e.g., Semester Research App"
        value={name}
        onChange={(event) => {
          setName(event.target.value)
          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
        }}
        error={errors.name}
        maxLength={100}
        required
        autoFocus
      />

      <Textarea
        label="Description"
        name="description"
        placeholder="Briefly describe the scope and goals of this project..."
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        rows={3}
        hint="Optional"
      />

      <div className="flex items-center justify-end gap-2.5 border-t border-border-subtle pt-4">
        {onCancel && (
          <Button variant="secondary" onClick={onCancel} disabled={submitting}>
            Cancel
          </Button>
        )}
        <Button type="submit" loading={submitting}>
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}

export default ProjectForm
