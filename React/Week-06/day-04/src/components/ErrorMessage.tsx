interface ErrorMessageProps {
  message: string | null
  onDismiss?: () => void
}

// Returning null renders nothing when there is no active error message.
function ErrorMessage({ message, onDismiss }: ErrorMessageProps) {
  if (!message) {
    return null
  }

  return (
    <div className="status-banner status-error" role="alert">
      <span>{message}</span>
      {onDismiss && (
        <button type="button" className="btn btn-outline" onClick={onDismiss}>
          Dismiss
        </button>
      )}
    </div>
  )
}

export default ErrorMessage
