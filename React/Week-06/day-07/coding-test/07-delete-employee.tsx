import { useState } from 'react'

interface Employee {
  id: number
  name: string
}

interface EmployeeRowProps {
  employee: Employee
  onDelete: (id: number) => void
}

function EmployeeRow({ employee, onDelete }: EmployeeRowProps) {
  return (
    <li>
      <span>{employee.name}</span>
      <button type="button" onClick={() => onDelete(employee.id)}>
        Delete
      </button>
    </li>
  )
}

function DeleteEmployeeDemo() {
  const [employees, setEmployees] = useState<Employee[]>([
    { id: 101, name: 'Rahul' },
    { id: 102, name: 'Priya' },
    { id: 103, name: 'Amit' },
  ])

  function handleDelete(id: number) {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id))
  }

  return (
    <ul>
      {employees.map((emp) => (
        <EmployeeRow key={emp.id} employee={emp} onDelete={handleDelete} />
      ))}
    </ul>
  )
}

export default DeleteEmployeeDemo
