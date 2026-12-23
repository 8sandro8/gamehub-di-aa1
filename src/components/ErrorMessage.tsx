interface ErrorMessageProps {
  title: string
  message: string
}

function ErrorMessage({ title, message }: ErrorMessageProps) {
  return (
    <div className="error-message" role="alert">
      <h2>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v5" />
          <path d="M12 16h.01" />
        </svg>
        {title}
      </h2>
      <p>{message} Comprueba tu conexión y recarga la página.</p>
    </div>
  )
}

export default ErrorMessage
