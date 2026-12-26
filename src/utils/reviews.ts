import type { Review } from '../types/review'

const STORAGE_PREFIX = 'gamehub-reviews-'

export function getReviews(gameId: number): Review[] {
  try {
    const saved = localStorage.getItem(STORAGE_PREFIX + gameId)
    if (!saved) {
      return []
    }

    const reviews = JSON.parse(saved)
    if (!Array.isArray(reviews)) {
      return []
    }

    const allValid = reviews.every((review) => {
      return (
        review !== null &&
        typeof review === 'object' &&
        typeof review.id === 'number' &&
        typeof review.name === 'string' &&
        typeof review.email === 'string' &&
        typeof review.rating === 'number' &&
        typeof review.comment === 'string' &&
        typeof review.date === 'string' &&
        (review.imageUrl === undefined || typeof review.imageUrl === 'string')
      )
    })
    if (!allValid) {
      return []
    }

    return reviews
  } catch {
    // Si no hay datos o están corruptos, se empieza con la lista vacía
    return []
  }
}

export function saveReviews(gameId: number, reviews: Review[]): boolean {
  try {
    localStorage.setItem(STORAGE_PREFIX + gameId, JSON.stringify(reviews))
    return true
  } catch {
    // Si el navegador no deja guardar, se avisa desde el formulario
    return false
  }
}
