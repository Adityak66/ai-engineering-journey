import EmployeeCard, { type Employee } from './EmployeeCard'

interface EmployeeListProps {
  employees: Employee[]
  emptyMessage?: string
}

function EmployeeList({
  employees,
  emptyMessage = 'No employees found.',
}: EmployeeListProps) {
  if (employees.length === 0) {
    return <p className="empty-message">{emptyMessage}</p>
  }

  return (
    <div className="employee-list">
      {/* Use a stable unique ID as key instead of the array index */}
      {employees.map((employee) => (
        <EmployeeCard key={employee.id} employee={employee} />
      ))}
    </div>
  )
}

export default EmployeeList
