const SHORT_DATE = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
})

const FULL_DATE = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
})

export function formatDueDate(dateValue) {
  if (!dateValue) return "No due date"
  const date = new Date(dateValue)
  if (Number.isNaN(date.getTime())) return "No due date"

  const currentYear = new Date().getFullYear()
  return date.getFullYear() === currentYear
    ? SHORT_DATE.format(date)
    : FULL_DATE.format(date)
}

export function isTaskOverdue(dateValue, status) {
  if (!dateValue || status === "completed") return false
  const date = new Date(dateValue)
  if (Number.isNaN(date.getTime())) return false

  const endOfDueDay = new Date(date)
  endOfDueDay.setHours(23, 59, 59, 999)
  return endOfDueDay < new Date()
}

export function toDateInputValue(dateValue) {
  if (!dateValue) return ""
  const date = new Date(dateValue)
  if (Number.isNaN(date.getTime())) return ""
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}
