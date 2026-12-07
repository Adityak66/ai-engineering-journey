import { RotateCcw, UserX } from 'lucide-react'

interface EmptyStateProps {
  hasFilters: boolean
  onClearFilters?: () => void
  onRestoreDefault?: () => void
}

function EmptyState({
  hasFilters,
  onClearFilters,
  onRestoreDefault,
}: EmptyStateProps) {
  return (
    <div className="empty-state">
      <span className="empty-icon" aria-hidden="true">
        <UserX size={24} />
      </span>
      <h3>{hasFilters ? 'No matching employees' : 'No employees yet'}</h3>
      <p>
        {hasFilters
          ? 'Try adjusting your search query or department filter.'
          : 'Use the form above to add a team member or restore the sample directory.'}
      </p>
      {hasFilters && onClearFilters && (
        <button type="button" className="btn-secondary" onClick={onClearFilters}>
          <RotateCcw size={15} />
          <span>Clear filters</span>
        </button>
      )}
      {!hasFilters && onRestoreDefault && (
        <button type="button" className="btn-secondary" onClick={onRestoreDefault}>
          <RotateCcw size={15} />
          <span>Restore sample employees</span>
        </button>
      )}
    </div>
  )
}

export default EmptyState
