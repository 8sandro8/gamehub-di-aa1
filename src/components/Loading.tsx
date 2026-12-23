interface LoadingProps {
  message: string
}

function Loading({ message }: LoadingProps) {
  return (
    <p className="loading" role="status">
      <span className="spinner" aria-hidden="true"></span>
      {message}
    </p>
  )
}

export default Loading
