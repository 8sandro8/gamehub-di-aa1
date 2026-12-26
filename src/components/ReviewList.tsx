import RatingBadge from './RatingBadge'
import type { Review } from '../types/review'

interface ReviewListProps {
  reviews: Review[]
}

function ReviewList({ reviews }: ReviewListProps) {
  if (reviews.length === 0) {
    return <p className="review-empty">Todavía no hay reseñas de este juego.</p>
  }

  return (
    <div className="review-list">
      {reviews.map((review) => (
        <article key={review.id} className="review-item">
          <div className="review-item-header">
            <h3>{review.name}</h3>
            <RatingBadge rating={review.rating} showMax />
          </div>
          <p className="review-date">{review.date}</p>
          <p className="review-comment">{review.comment}</p>
        </article>
      ))}
    </div>
  )
}

export default ReviewList
