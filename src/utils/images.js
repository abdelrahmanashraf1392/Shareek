export const MAX_PHOTOS = 3
const MAX_SIDE = 800
const QUALITY = 0.7

export function shrinkImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = reject
    reader.onload = () => {
      const img = new Image()
      img.onerror = reject
      img.onload = () => {
        const scale = Math.min(1, MAX_SIDE / Math.max(img.width, img.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        const ctx = canvas.getContext('2d')
        ctx.fillStyle = '#fff'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', QUALITY))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

export function photoStyle(listing, index = 0) {
  const src = listing.images?.[index] ?? listing.images?.[0]
  if (!src) return { background: listing.tone }
  return { backgroundImage: `url("${src}")`, backgroundSize: 'cover', backgroundPosition: 'center' }
}
