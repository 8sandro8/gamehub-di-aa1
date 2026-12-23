interface RatingBadgeProps {
  rating: number
  showMax?: boolean
}

function RatingBadge({ rating, showMax }: RatingBadgeProps) {
  return (
    <span className="rating-badge">
      {rating > 0 ? (
        <>
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" />
          </svg>
          {rating.toFixed(1)}
          {showMax ? ' / 5' : ''}
        </>
      ) : (
        'Sin valorar'
      )}
    </span>
  )
}

export default RatingBadge
