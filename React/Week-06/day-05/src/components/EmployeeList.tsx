import type { Employee } from '../types/Employee'
import EmployeeCard from './EmployeeCard'
import EmptyState from './EmptyState'

interface EmployeeListProps {
  employees: Employee[]
  onDelete?: (id: number) => void
  emptyMessage?: string
  onReset?: () => void
}

function EmployeeList({
  employees,
  onDelete,
  emptyMessage = 'No employees match the current filter.',
  onReset,
}: EmployeeListProps) {
  if (employees.length === 0) {
    return (
      <EmptyState
        message={emptyMessage}
        actionLabel={onReset ? 'Reset Filters & Data' : undefined}
        onAction={onReset}
      />
    )
  }

  return (
    <div className="employee-list">
      {/* Use stable unique employee IDs as keys so state and focus stay aligned on deletes */}
      {employees.map((employee) => (
        <EmployeeCard
          key={employee.id}
          employee={employee}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}

export default EmployeeList
