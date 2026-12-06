import type { Employee } from '../types/employee'
import EmployeeCard from './EmployeeCard'

interface EmployeeListProps {
  employees: Employee[]
  onDelete: (id: number) => void
}

function EmployeeList({ employees, onDelete }: EmployeeListProps) {
  return (
    <div className="employee-list">
      {/* Stable employee IDs preserve element identity during filtering and deletion */}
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
