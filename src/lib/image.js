export const MAX_PHOTO_MB = 5
const PHOTO_TYPES = ['image/png', 'image/jpeg']

export function getPhotoError(file) {
  if (!PHOTO_TYPES.includes(file.type)) return 'Unsupported file. Use a PNG or JPG image.'
  if (file.size > MAX_PHOTO_MB * 1024 * 1024) {
    return `Image is too large. Use a PNG or JPG under ${MAX_PHOTO_MB}MB.`
  }
  return ''
}

export function loadImage(url) {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('Could not read this image.'))
    image.src = url
  })
}

// Draws a square region of the image and returns it as a small JPEG data URL.
export function cropToDataUrl(image, { x, y, size }, outputSize = 320) {
  const canvas = document.createElement('canvas')
  canvas.width = outputSize
  canvas.height = outputSize
  const context = canvas.getContext('2d')
  context.fillStyle = '#ffffff'
  context.fillRect(0, 0, outputSize, outputSize)
  context.drawImage(image, x, y, size, size, 0, 0, outputSize, outputSize)
  return canvas.toDataURL('image/jpeg', 0.9)
}
