import { useState } from 'react'
import ReviewForm from './ReviewForm'
import ReviewList from './ReviewList'
import type { Review, ReviewFormData } from '../types/review'
import { getReviews, saveReviews } from '../utils/reviews'

interface ReviewSectionProps {
  gameId: number
}

function ReviewSection({ gameId }: ReviewSectionProps) {
  const [reviews, setReviews] = useState<Review[]>(() => getReviews(gameId))

  const handleSave = (data: ReviewFormData, imageUrl: string): boolean => {
    const today = new Date()
    const newReview: Review = {
      id: today.getTime(),
      name: data.name,
      email: data.email,
      rating: Number(data.rating),
      comment: data.comment,
      date: today.toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    }
    if (imageUrl) {
      newReview.imageUrl = imageUrl
    }

    const updatedReviews = [newReview, ...reviews]
    const saved = saveReviews(gameId, updatedReviews)
    if (saved) {
      setReviews(updatedReviews)
    }
    return saved
  }

  return (
    <section className="review-section" aria-label="Reseñas">
      <h2>Reseñas</h2>
      <ReviewForm onSave={handleSave} />
      <ReviewList reviews={reviews} />
    </section>
  )
}

export default ReviewSection
