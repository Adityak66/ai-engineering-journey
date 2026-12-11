import type { Employee } from '../types/employee'

interface EmployeeCardProps {
  employee: Employee
}

function EmployeeCard({ employee }: EmployeeCardProps) {
  const formattedSalary = employee.salary.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  })

  return (
    <article className="employee-card">
      <div className="employee-card-header">
        <div>
          <h3>{employee.name}</h3>
          <p className="employee-email">{employee.email}</p>
        </div>
        <span
          className={`status-badge ${
            employee.isActive ? 'badge-active' : 'badge-inactive'
          }`}
        >
          {employee.isActive ? 'Active' : 'Inactive'}
        </span>
      </div>

      <div className="employee-meta-row">
        <span>
          {employee.department} &middot; {employee.employmentType} &middot; EMP
          {employee.id}
        </span>
        <strong>{formattedSalary} / mo</strong>
      </div>
    </article>
  )
}

export default EmployeeCard
