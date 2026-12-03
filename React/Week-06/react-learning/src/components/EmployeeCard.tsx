import type { Employee } from '../types/Employee'
import Card from './Card'

export type { Employee }

interface EmployeeCardProps {
  employee: Employee
  onDelete?: (id: number) => void
}

function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/)
  if (parts.length === 0 || !parts[0]) {
    return 'EM'
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase()
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

// Props are read-only; deletion triggers the parent callback rather than mutating data here.
function EmployeeCard({ employee, onDelete }: EmployeeCardProps) {
  const displayRole = employee.role ?? 'Team Member'
  const initials = getInitials(employee.name)

  return (
    <Card className="employee-card">
      <div className="employee-card-top">
        <span className="employee-initials" aria-hidden="true">
          {initials}
        </span>
        <div>
          <h2>{employee.name}</h2>
          <p className="employee-meta">
            {employee.department} &middot; EMP{employee.id}
          </p>
        </div>
      </div>

      <p>Role: {displayRole}</p>
      <p className="employee-salary">
        ₹{employee.salary.toLocaleString('en-IN')}
      </p>

      {onDelete && (
        <div className="btn-group">
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => onDelete(employee.id)}
          >
            Delete
          </button>
        </div>
      )}
    </Card>
  )
}

export default EmployeeCard
