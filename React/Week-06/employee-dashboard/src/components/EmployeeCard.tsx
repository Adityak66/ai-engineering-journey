import { Trash2 } from 'lucide-react'
import type { Employee } from '../types/employee'

interface EmployeeCardProps {
  employee: Employee
  onDelete: (id: number) => void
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

function EmployeeCard({ employee, onDelete }: EmployeeCardProps) {
  const initials = getInitials(employee.name)
  const formattedSalary = employee.salary.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  })

  return (
    <article className="employee-row">
      <div className="employee-identity">
        <span className="avatar-badge" aria-hidden="true">
          {initials}
        </span>
        <div className="employee-info">
          <h3>{employee.name}</h3>
          <p className="employee-email">{employee.email}</p>
          <p className="employee-dept">
            {employee.department} &middot; EMP{employee.id}
          </p>
        </div>
      </div>

      <div className="employee-actions">
        <div className="salary-block">
          <span className="salary-amount">{formattedSalary}</span>
          <span className="salary-period">per month</span>
        </div>

        <button
          type="button"
          className="btn-icon-danger"
          aria-label={`Delete ${employee.name}`}
          onClick={() => onDelete(employee.id)}
        >
          <Trash2 size={16} />
          <span>Delete</span>
        </button>
      </div>
    </article>
  )
}

export default EmployeeCard
