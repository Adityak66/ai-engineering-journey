import Card from './Card'

interface EmptyStateProps {
  title?: string
  message: string
  actionLabel?: string
  onAction?: () => void
}

function EmptyState({
  title = 'No Employees Found',
  message,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <Card className="empty-state-card">
      <h3>{title}</h3>
      <p className="empty-message">{message}</p>
      {actionLabel && onAction && (
        <div className="btn-group">
          <button type="button" className="btn btn-outline" onClick={onAction}>
            {actionLabel}
          </button>
        </div>
      )}
    </Card>
  )
}

export default EmptyState
