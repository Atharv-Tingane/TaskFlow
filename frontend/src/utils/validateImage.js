export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]

export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024 // 5 MB

export function validateImageFile(file) {
  if (!file) return "Please select an image file."
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return "Only JPG, PNG, WebP, or GIF images are allowed."
  }
  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return "Image size must be 5 MB or less."
  }
  return null
}
