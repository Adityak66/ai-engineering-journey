import Card from './Card'

// Shared domain model describing an employee passed via props.
export interface Employee {
  id: number
  name: string
  salary: number
  department: string
  role?: string
}

interface EmployeeCardProps {
  employee: Employee
}

// Props are read-only snapshots; child components must not mutate the received employee object.
function EmployeeCard({ employee }: EmployeeCardProps) {
  const displayRole = employee.role ?? 'Team Member'

  return (
    <Card className="employee-card">
      <h2>{employee.name}</h2>
      <p className="employee-meta">ID: {employee.id}</p>
      <p>
        Department: <strong>{employee.department}</strong>
      </p>
      <p>Role: {displayRole}</p>
      <p className="employee-salary">
        Salary: ₹{employee.salary.toLocaleString('en-IN')}
      </p>
    </Card>
  )
}

export default EmployeeCard
