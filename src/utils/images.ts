// RAWG sirve una versión recortada si la ruta lleva /media/crop/600/400/
export function getCroppedImage(url: string): string {
  if (url.includes('/media/games/')) {
    return url.replace('/media/games/', '/media/crop/600/400/games/')
  }
  return url
}
